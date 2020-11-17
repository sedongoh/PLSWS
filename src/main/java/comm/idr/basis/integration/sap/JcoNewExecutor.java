package idr.basis.integration.sap;

/*
 * ------------------------------------------------------------------------------
 * ----------------------------------------------------------------------------
 */
import java.math.BigDecimal;
import java.sql.Types;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.sap.mw.jco.JCO;

import idr.extend.util.DateUtil;
import idr.extend.util.StringUtil;
import idr.extend.util.XmlUtil;

/**
 * <pre>
 * JCo를 이용한 SAP 연동 지원 Util Class이다.
 * </pre>
 *
 */
public class JcoNewExecutor {

    private static Logger logger = LoggerFactory.getLogger(JcoNewExecutor.class);

    private String SID = "";

    private JCO.Client client = null;

    private JCO.Function function = null;

    private JCO.ParameterList parameterList = null;

    private JCO.ParameterList outputList = null;

    private JCO.ParameterList tableList = null;

    private Map<String, Object> outputListData = null;

    private Map<String, Object> tableListData = new HashMap<String, Object>();

    private Map<String, Object> tableListMetaData = new HashMap<String, Object>();

    protected int stateCode = 0;

    protected String messageType = "";

    protected String stateMSG = "";

    protected String aName = "";

    private String OUTPUT_ITEM = "OUTPUT/RETURN";

    private JcoConnector connector = null;

    public JcoNewExecutor(JcoConnector connector) {
        this.connector = connector;
    }

    /**
     * SAP 모듈에서 리턴한 결과 code와 message를 설정한다.
     *
     * @param code
     *            결과 코드
     * @param message
     *            메세지
     */
    public void brokenError(int code, String message){
        stateCode = code;
        stateMSG = message;
    }

    /**
     * 상태코드 정보를 리턴한다.
     *
     * @return int
     */
    public int getStateCode(){
        return stateCode;
    }

    public String getStateMSG(){
        return stateMSG;
    }

    public String getMessageType(){
        return messageType;
    }

    public String getSID(){
        return SID;
    }

    public void setSID(String newValue){
        SID = newValue;
    }

    public String getTableName(){
        return aName;
    }

    /**
     * JCo Client를 초기화 한다.
     *
     */
    public void initClient(String sid){
        try{
            SID = sid;
            client = connector.getClient(sid);
        }catch(Exception e){
            createErrLog(e);
            connector.releaseClient(client);
            client = null;
        }
    }

    /**
     * <pre>
     * Handler에 등록된 SAP 모듈을 invoke한다.
     *
     * </pre>
     *
     * @return Map<String, Object>
     */
    public Map<String, Object> invokeFunction() throws Exception{

        try{
            client.execute(function);
            outputList = function.getExportParameterList();
            tableList = function.getTableParameterList();

            if(outputList != null){
                logger.debug("############################# ouput list #############################");
                logger.debug(outputList.toString());
            }

            if(tableList != null){
                logger.debug("############################# table list #############################");
                logger.debug(tableList.toString());
            }

            if(stateCode != 0){
                JCO.Table messageResult = tableList.getTable("MESSAGE");
                messageType = messageResult.getString("MSGTP");
                stateMSG += messageResult.getString("CONTS");
            }else{
                outputListData = new HashMap<String, Object>();

                if(outputList == null)
                    logger.debug("<=========== OuputParamList is null ============>");
                else{
                    if(parameterList != null){
                        logger.debug(parameterList.toString());
                    }

                    int count = outputList.getFieldCount();
                    for(int i = 0; i < count; i++){
                        String key = outputList.getName(i);
                        outputListData.put(key, outputList.getValue(key));
                    }
                }

                if(tableList != null){
                    getResultMultiData();
                }
            }
        }catch(Exception e){
            logger.error("JCOHandler.invokeFunction() Exception : " + e.toString());
            createErrLog(e);
            throw e;
        } finally {
            connector.releaseClient(client);
        }

        return outputListData;
    }

    /**
    * <pre>
    * Handler에 등록된 SAP 모듈을 invoke한다.
    *
    * </pre>
    * @return Map<String, Object>
    */
    public void invokeSingleFunction(String functionName){
        try{
            client.execute(functionName, parameterList, outputList);
            if(checkABAPException(function) > 0){
                throw new Exception("ABAP broken exceptions.\n You must check ABAP.");
            }
        }catch(Exception e){
            logger.error("JCOHandler.invokeSingleFunction() Exception : " + e.toString());
        } finally {
            connector.releaseClient(client);
        }
    }

    public int checkABAPException(JCO.Function function){
        JCO.AbapException[] abapExceptions = new JCO.AbapException[0];
        try{
            abapExceptions = function.getExceptionList();
            for(int i = 0; i < abapExceptions.length; i++){
                logger.debug("       --- ABAP Exception[" + i + "] ---");
                logger.debug("       " + abapExceptions.toString());
            }
        }catch(Exception e){
            abapExceptions = new JCO.AbapException[0];
        }
        return abapExceptions.length;
    }

    /**
     * <pre>
     * 수행이 완료된 JCo Client를 자원해제 시킨다.
     *
     * </pre>
     *
     * @return Map<String, Object>
     */
    public void releaseClient(){
        if(client != null){
            connector.releaseClient(client);
            client = null;
        }
    }

    /**
     * <pre>
     * SAP 모듈을 초기화 하고, 해당 모듈이 포함하는 Import param 정보와 export param 정보를 설정한다.
     *
     * </pre>
     *
     * @param functionName
     *            SAP 모듈 명
     */
    public void initFunction(String functionName) throws Exception{
        try{
            function = cFunction(functionName);
            parameterList = function.getImportParameterList();

            if(parameterList == null)
                logger.debug("<=========== InputParamList is null ============>");
            else{
                logger.debug("<=========== InputParamList ============>");
                logger.debug(parameterList.toString());
            }
            outputList = function.getExportParameterList();

            if(outputList == null)
                logger.debug("<=========== OuputParamList is null ============>");
            else{
                logger.debug("<=========== OuputParamList ============>");
                logger.debug(outputList.toString());
            }
            tableList = function.getTableParameterList();
            if(tableList == null)
                logger.debug("<=========== TableParamList is null ============>");
            else{
                logger.debug("<=========== TableParamList ============>");
                logger.debug(tableList.toString());
            }
        }catch(Exception e){
            createErrLog(e);
            throw e;
        }
    }

    /**
     * <pre>
     * Import Parameter에 String 값을 설정한다.
     *
     * </pre>
     *
     * @param parameterName
     *            현재 Function의 파라미터 명
     * @param value
     *            설정값
     */
    public void setInputValue(String parameterName, Object value) throws Exception{
        try{
            parameterList.setValue(value, parameterName);
        }catch(Exception e){
            logger.error("setInputValue() Exception : " + e.toString());
            throw e;
        }
    }

    /**
     * <pre>
     * Import Parameter에 Date 값을 설정한다.
     *
     * </pre>
     *
     * @param parameterName
     *            현재 Function의 파라미터 명
     * @param value
     *            설정값
     */
    public void setInputValue(String parameterName, Date value) throws Exception{
        try{
            parameterList.setValue(value, parameterName);
        }catch(Exception e){
            logger.error("setInputValue() Exception : " + e.toString());
            throw e;
        }
    }

    /**
     * <pre>
     * Export Parameter에 String 값을 설정한다.
     *
     * </pre>
     *
     * @param parameterName
     *            현재 Function의 Export 파라미터 명
     */
    public void addOutputValue(String parameterName) throws Exception{
        try{
            outputList.addInfo(parameterName, JCO.TYPE_CHAR, 255);
        }catch(Exception e){
            logger.error("addOutputValue() Exception : " + e.toString());
            throw e;
        }
    }

    /**
     * <pre>
     * 결과 집합에서 param 에 해당하는 결과 값을 리턴한다.
     *
     * </pre>
     *
     * @param param
     *            현재 Function의 Export 파라미터 명
     */
    public String getOutputValue(String param) throws Exception{
        try{
            return outputList.getString(param);
        }catch(Exception e){
            logger.error("getOutputValue() Exception : " + e.toString());
            throw e;
        }
    }

    /**
     * <pre>
     * Output Param List를 반환한다.
     * </pre>
     *
     */
    public JCO.ParameterList getExportParameterList() {
        return outputList;
    }

    /**
     * <pre>
     * 결과 집합에서 param 에 해당하는 결과 값을 리턴한다.
     *
     * </pre>
     *
     * @param param
     *            현재 Function의 Export 파라미터 명
     */
    public Map<String, Object> getOutputItemValue() throws Exception{
        try{
            String xml = outputList.toXML();
            Map<String, Object> input = new HashMap<String, Object>();
            input.put("result", xml);
            input.put("xPath", OUTPUT_ITEM);
            List<Map<String, Object>> mData = XmlUtil.XmlToMultiByValue(input);
            return mData.get(0);
        }catch(Exception e){
            logger.error("getOutputValue() Exception : " + e.toString());
            throw e;
        }
    }

    /**
     * <pre>
     * Structure 구조의 Export Parameter List를 리턴받는다.
     *
     * </pre>
     */
    public JCO.Structure getStructure(String strId) throws Exception{
        return function.getExportParameterList().getStructure(strId);
    }

    public JCO.Table getTable(String tableId) throws Exception{
        return function.getTableParameterList().getTable(tableId);
    }

    /**
     * <pre>
     * Table 구조의 Export Parameter List를 리턴받는다.
     *
     * </pre>
     */
    public JCO.Function cFunction(String name) throws Exception{
         return connector.createFunction(SID, name);

        /*
        JCO.Function func = null;
        try{
            if(repository == null){
                throw new Exception("Repository not ready.");
            }else{
                func = repository.getFunctionTemplate(name.toUpperCase()).getFunction();
            }
        }catch(Exception ex){
            ex.getMessage();
            logger.error("Exception : " + ex.toString());
            createErrLog(ex);
            throw new Exception(name + "don't exist.\nYou must check function name.");
        }
        return func;
        */
    }

    /**
     * <pre>
     * Import Parameter에 필요한 정보를 Map<String, Object> 형태로 설정한다.
     *
     * </pre>
     */
    public void setInputParam(Map<String, Object> inputData) throws Exception{

        if(parameterList == null)
            return;

        int count = parameterList.getFieldCount();

        for(int i = 0; i < count; i++){
            int type = parameterList.getType(i);
            String key = parameterList.getName(i);
            String value = StringUtil.getText(inputData.get(key));

            // 데이터형 오류 확인
            if(!chkValidType(key, value, type))
                return;

            if(type == JCO.TYPE_DATE){
                if(StringUtil.getText(inputData.get(key)).length() == 8){
                    Date pData = DateUtil.toDate(value);
                    setInputValue(key, pData);
                }
            }else if(type == JCO.TYPE_BCD || type == JCO.TYPE_FLOAT || type == JCO.TYPE_INT || type == JCO.TYPE_INT1
                    || type == JCO.TYPE_INT2 || type == JCO.TYPE_NUM){
                if(value.indexOf("E") > 0){
                    BigDecimal realValue = new BigDecimal(value);
                    setInputValue(key, realValue.toString());
                }else{
                    setInputValue(key, value);
                }
            }else if(type == JCO.TYPE_STRUCTURE){
            	JCO.Structure inputStruct = parameterList.getStructure(i);
            	for (JCO.FieldIterator e = inputStruct.fields(); e.hasMoreElements(); ) {
                     JCO.Field field = e.nextField();
                     //System.out.println(field.getName() + ":" + inputData.get(field.getName()));
                     inputStruct.setValue(inputData.get(field.getName()), field.getName());
                }
            }else
                setInputValue(key, value);

            setInputValue(key, inputData.get(key));
            logger.debug("JCO Input Parameter (" + inputData.get(key) + ") set to Field (" + key + ").");
        }
    }

    /**
     * <pre>
     * Structure 구조의 Import Parameter에 필요한 정보를 Map<String, Object> 형태로 설정한다.
     *
     * </pre>
     */
    public void setTableParam(String stName, List<Map<String, Object>> inputMData) throws Exception{

        JCO.Table inputTable = function.getTableParameterList().getTable(stName);
        int count = inputTable.getFieldCount();

        for(int j = 0; j < inputMData.size(); j++){
            logger.debug("JCO Input Structure Row ==============> " + j + ".");

            inputTable.appendRow();
            for(int i = 0; i < count; i++){
                String key = inputTable.getName(i);
                int type = inputTable.getType(i);
                String value = StringUtil.getText(inputMData.get(j).get(key));

                // 데이터형 오류 확인
                if(!chkValidType(key, value, type))
                    return;

                if(type == JCO.TYPE_DATE){
                    if(StringUtil.getText(inputMData.get(j).get(key)).length() == 8){
                        Date pData = DateUtil.toDate(StringUtil.getText(inputMData.get(j).get(key)));
                        inputTable.setValue(pData, key);
                    }
                }else if(type == JCO.TYPE_BCD || type == JCO.TYPE_FLOAT || type == JCO.TYPE_INT
                        || type == JCO.TYPE_INT1 || type == JCO.TYPE_INT2 || type == JCO.TYPE_NUM){
                    if(value.indexOf("E") > 0){
                        BigDecimal realValue = new BigDecimal(value);
                        inputTable.setValue(realValue.toString(), key);
                    }else{
                        inputTable.setValue(value, key);
                    }
                }else{
                    inputTable.setValue(value, key);
                }
                logger.debug("JCO Input Structure (" + inputMData.get(j).get(key) + ") set to Field (" + key + ").");
            }
        }
        logger.debug(inputTable.toString());
    }

    // 데이터형 오류 확인
    public boolean chkValidType(String key, String value, int type) throws Exception{
        if(type == JCO.TYPE_DATE){
            if(!value.equals("")){
                if(!DateUtil.isValid(value)){
                    logger.debug("[ERROR]expected JCo Data Type (DATE) : " + key + " but value is " + value + "!!!");
                    return false;
                }
            }
        }else if(type == JCO.TYPE_NUM || type == JCO.TYPE_FLOAT || type == JCO.TYPE_INT){
            if(!value.equals("")){
                try{
                    Long.parseLong(value);
                }catch(Exception ex){
                    logger.debug("[ERROR]expected JCo Data Type (NUMBER) : " + key + " but value is " + value + "!!!");
                    return false;
                }
            }
        }else if(type == JCO.TYPE_STRING || type == JCO.TYPE_CHAR || type == JCO.TYPE_BYTE){
        }else if(type == JCO.TYPE_TIME){
        }
        return true;
    }

    public void setTableParam(String stName, Map<String, Object> inputData) throws Exception{
        List<Map<String, Object>> mData = new ArrayList<Map<String, Object>>();
        mData.add(inputData);
        setTableParam(stName, mData);

    }

    /**
     * <pre>
     * table 구조로 리턴된 결과 값을 List<Map<String, Object>> 형태로 리턴받는다.
     *
     * </pre>
     */
    private void getResultMultiData() throws Exception{

        int tableSize = tableList.getNumFields();

        if(tableSize == 1){
            JCO.Table resultTable = tableList.getTable(0);

            String tName = resultTable.getName();
            String tName2 = tableList.getField(0).getName();

            List<Map<String, Object>> tempMData = new ArrayList<Map<String, Object>>();
            Map<String, Object> tempMetaData = new HashMap<String, Object>();
            int fieldSize = resultTable.getFieldCount();
            for(int i = 0; i < fieldSize; i++){
                JCO.Field field = resultTable.getField(i);
                String columnType = "";

                String columnName = field.getName();
                if(field.getType() == 1)
                    columnType = Types.DATE + "";
                else
                    columnType = Types.VARCHAR + "";

                String columnSize = field.getLength() + "";
                if(field.getType() == JCO.TYPE_CHAR)
                    columnSize = (field.getLength() * 2) + "";
                String columnScale = field.getDecimals() + "";

                tempMetaData.put(columnName, columnType + "|" + columnSize + "|" + columnScale);

            }
            logger.debug("############################# Meta Data for GAUCE start #############################");
            logger.debug(tempMetaData.toString());
            logger.debug("############################# Meta Data for GAUCE end #############################");

            // Loop over all rows
            logger.debug("<----------------------- " + tName + " result start --------------------------->");
            if(resultTable.getNumRows() > 0){
                do{
                    Map<String, Object> data = new HashMap<String, Object>();
                    String dateType ;
                    // Loop over all columns in the current row
                    for(JCO.FieldIterator e = resultTable.fields(); e.hasMoreElements();){
                        JCO.Field field = e.nextField();
                        //                        logger.debug(field.getName() + ":\t" + field.getString());
                        if(field.getType() == 1){// DATE Type인 경우
                            dateType = StringUtil.getText(field.getString());
                            dateType = StringUtil.replace(dateType, "-", "") ;
                            dateType = StringUtil.replace(dateType, "00000000", "") ;
                            dateType = StringUtil.replace(dateType, "00000101", "") ;
                            data.put(field.getName(), dateType);
                        }else{
                            dateType = StringUtil.getText(field.getString());       //원화만 쓰므로 .00으로 들어오는 소숫점은 없앤다.
                            if(field.getType() == 2||field.getType() == 0){
                                dateType = StringUtil.replace(dateType, ".00000", "") ;       //원화만 쓰므로 .00으로 들어오는 소숫점은 없앤다.
                                dateType = StringUtil.replace(dateType, ".0000", "") ;       //원화만 쓰므로 .00으로 들어오는 소숫점은 없앤다.
                                dateType = StringUtil.replace(dateType, ".000", "") ;       //원화만 쓰므로 .00으로 들어오는 소숫점은 없앤다.
                                dateType = StringUtil.replace(dateType, ".00", "") ;       //원화만 쓰므로 .00으로 들어오는 소숫점은 없앤다.
                            }
                            data.put(field.getName(), dateType);
                        }
                    } // for
                    tempMData.add(data);
                }while(resultTable.nextRow());
            }
            logger.debug("<----------------------- " + tName + " result end --------------------------->");

            aName = tName;

            tableListData.put(tName, tempMData);
            tableListData.put(tName2, tempMData);
            tableListMetaData.put(tName, tempMetaData);
            tableListMetaData.put(tName2, tempMetaData);
        }

        if(tableSize > 1){
            for(int i = 0; i < tableSize; i++){
                JCO.Table resultTable = tableList.getTable(i);
                String tName = resultTable.getName();
                String tName2 = tableList.getField(i).getName();
                if(!tName.equals("ZIFS_RETURN")){
                    aName = tName;
                }

                List<Map<String, Object>> tempMData = new ArrayList<Map<String, Object>>();
                Map<String, Object> tempMetaData = new HashMap<String, Object>();
                int fieldSize = resultTable.getFieldCount();

                for(int j = 0; j < fieldSize; j++){
                    JCO.Field field = resultTable.getField(j);
                    String columnType = "";

                    String columnName = field.getName();
                    if(field.getType() == 1)
                        columnType = Types.DATE + "";
                    else
                        columnType = Types.VARCHAR + "";

                    String columnSize = field.getLength() + "";
                    if(field.getType() == JCO.TYPE_CHAR)
                        columnSize = (field.getLength() * 2) + "";
                    String columnScale = field.getDecimals() + "";

                    tempMetaData.put(columnName, columnType + "|" + columnSize + "|" + columnScale);

                }
                tableListMetaData.put(tName, tempMetaData);
                tableListMetaData.put(tName2, tempMetaData);
                logger.debug("############################# Meta Data for GAUCE start #############################");
                logger.debug(tempMetaData.toString());
                logger.debug("############################# Meta Data for GAUCE end #############################");

                logger.debug("<----------------------- " + tName + " result start --------------------------->");

                if(resultTable.getNumRows() > 0){
                    do{
                        Map<String, Object> data = new HashMap<String, Object>();
                        String dateType ;
                        // Loop over all columns in the current row
                        for(JCO.FieldIterator e = resultTable.fields(); e.hasMoreElements();){
                            JCO.Field field = e.nextField();
                            //                            logger.debug(field.getName() + ":\t" + field.getString());

                            if(field.getType() == 1){// DATE Type인 경우
                                dateType = StringUtil.getText(field.getString());
                                dateType = StringUtil.replace(dateType, "-", "") ;
                                dateType = StringUtil.replace(dateType, "00000000", "") ;
                                dateType = StringUtil.replace(dateType, "00000101", "") ;
                                data.put(field.getName(), dateType);
//                                if(field.getString() == "0000-00-00") {
//                                    data.put(field.getName(), StringUtil.replace(field.getString(), "0000-00-00", ""));   //일자형인경우 "00000000" >> ""로 표시함
//                                }else{
//                                    data.put(field.getName(), StringUtil.replace(field.getString(), "-", ""));
//                                }
                            }else{
                                dateType = StringUtil.getText(field.getString());
                                if(field.getType() == 2 ||field.getType() == 0 ){
                                    dateType = StringUtil.replace(dateType, ".00000", "") ;       //원화만 쓰므로 .00으로 들어오는 소숫점은 없앤다.
                                    dateType = StringUtil.replace(dateType, ".0000", "") ;       //원화만 쓰므로 .00으로 들어오는 소숫점은 없앤다.
                                    dateType = StringUtil.replace(dateType, ".000", "") ;       //원화만 쓰므로 .00으로 들어오는 소숫점은 없앤다.
                                    dateType = StringUtil.replace(dateType, ".00", "") ;       //원화만 쓰므로 .00으로 들어오는 소숫점은 없앤다.
                                }
                                data.put(field.getName(), dateType);
                            }

                        } // for
                        tempMData.add(data);
                    }while(resultTable.nextRow());
                }
                logger.debug("<----------------------- " + tName + " result end --------------------------->");
                tableListData.put(tName, tempMData);
                tableListData.put(tName2, tempMData);
            }
        }
    }

    /**
     * <pre>
     * table 구조로 리턴된 결과 값을 List<Map<String, Object>> 형태로 리턴받는다.
     *
     * </pre>
     */
    public List<Map<String, Object>> getResultMultiData(String tableName) throws Exception{
        return (List<Map<String, Object>>)(tableListData.get(tableName));
    }

    /**
     * <pre>
     * table 구조로 리턴된 결과 값을 List<Map<String, Object>> 형태로 리턴받는다.
     *
     * </pre>
     */
    public Map<String, Object> getResultMetaData(String tableName) throws Exception{
        return (Map<String, Object>)(tableListMetaData.get(tableName));
    }

    private void createErrLog(Exception e){
        try{
            Map<String, Object> inputData = new HashMap<String, Object>();
            if(function == null)
                inputData.put("errFuncNm", "INIT_SAP_CLIENT");
            else
                inputData.put("errFuncNm", function.getName());
            inputData.put("errCd", stateCode);
            inputData.put("errDsc", stateMSG);
            inputData.put("errStack", e.toString());
        }catch(Exception sape){
            logger.error("DB Log Fail : JCo 연동 모듈 로그 작성에 실패하였습니다.");
            logger.error(sape.toString());
        }
    }

    public JCO.ParameterList getImportParameterList(){
        return parameterList;
    }

    public JCO.ParameterList getTableList(){
        return tableList;
    }
}
