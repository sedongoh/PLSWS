package idr.common.sapSave.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sap.mw.jco.JCO;

import idr.basis.data.GridData;
import idr.basis.data.RowStatus;
import idr.basis.integration.sap.JcoConnector;
import idr.basis.integration.sap.JcoNewExecutor;
import idr.extend.core.exception.BizException;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 :
 * 프로그램 : MapUtil
 * 설    명 :
 * 작 성 자 :
 * 작성일자 :
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 *
 * @version 1.0
 */
@Service("SapSaveService")
public class SapSaveService {
    //@Autowired
    private JcoConnector connector;

//    @Autowired
//    private EssEapprService service;
    /**
     * log 처리를 위한 변수 선언
     */
    private final Logger logger = LoggerFactory.getLogger(SapSaveService.class);
    /**
     * 단일Table 단일건처리
     */
    public void sapSave(String RfcNm, String TableNm, GridData<HashMap> gridData) throws Exception {
        List<Map<String, Object>> resultListC = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListU = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListD = new ArrayList<Map<String, Object>>();
        Map<String, Object> inputMap = new HashMap();

//        String ZdocId = null ;

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        int size = gridData.size();

        for(int i=0; i<size; i++) {
//            ZdocId = "";
//            ZdocId = StringUtil.getText(gridData.get(i).get("ZDOCID"));
            if(gridData.getStatusOf(i) == RowStatus.INSERT) {
                resultListC.add(gridData.get(i));
            } else if (gridData.getStatusOf(i) == RowStatus.UPDATE) {
                resultListU.add(gridData.get(i));
            }else if (gridData.getStatusOf(i) == RowStatus.DELETE) {
                resultListD.add(gridData.get(i));
            }
        }
        if (resultListC.size() > 0) {
            executor.initClient("bqs");     //SID
            executor.initFunction(RfcNm);   //RFC명

            inputMap.put("I_ACTIO" , "C");     //R : 조회, C : 신규, U : 수정, D : 삭제
            executor.setInputParam(inputMap);
            executor.setTableParam(TableNm, resultListC);
            executor.invokeFunction();
            JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
            try{

                if(returnStructure.getString("TYPE").equals("E") ) {
//                    if(!ZdocId.equals("")) {
//                        Map<String, Object> inputParam = new HashMap<String, Object>();
//                        inputParam.put("SAP_ID" , ZdocId);
//                        inputParam.put("DCS_STS" , "D");
//                        service.retrieveSetApprStatus(inputParam);
//                    }
                    throw new Exception(returnStructure.getString("MESSAGE"));
                }

            }catch(Exception se){
                throw new BizException(se.getMessage());    //error시 Xplatform 화면으로 Return
            }

            executor.releaseClient();
        }

        if (resultListU.size() > 0) {
            executor.initClient("bqs");
            executor.initFunction(RfcNm);

            inputMap.put("I_ACTIO" , "U");     //R : 조회, C : 신규, U : 수정, D : 삭제
            executor.setInputParam(inputMap);
            executor.setTableParam(TableNm, resultListU);
            executor.invokeFunction();

            JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
            try{

                if(returnStructure.getString("TYPE").equals("E") ) {
                    throw new Exception(returnStructure.getString("MESSAGE"));
                }

            }catch(Exception se){
                throw new BizException(se.getMessage());    //error시 Xplatform 화면으로 Return
            }

            executor.releaseClient();
        }

        if (resultListD.size() > 0) {
            executor.initClient("bqs");
            executor.initFunction(RfcNm);

            inputMap.put("I_ACTIO" , "D");     //R : 조회, C : 신규, U : 수정, D : 삭제
            executor.setInputParam(inputMap);
            executor.setTableParam(TableNm, resultListD);
            executor.invokeFunction();

            JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
            try{

                if(returnStructure.getString("TYPE").equals("E") ) {
                    throw new Exception(returnStructure.getString("MESSAGE"));
                }

            }catch(Exception se){
                throw new BizException(se.getMessage());    //error시 Xplatform 화면으로 Return
            }

            executor.releaseClient();
        }
    }
    /**
     * 멀티Table 단일건처리
     */
    public void sapSave(String RfcNm, String TableNmS, List<GridData<HashMap>> gridData) throws Exception {
        String[] TableNm = TableNmS.split(",");
        int size = gridData.size();

        Map<String, Object> inputMap = new HashMap();
        List<Map<String, Object>> resultListC = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListU = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListD = new ArrayList<Map<String, Object>>();

//        String ZdocId = null ;

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        executor.initClient("bqs");
        executor.initFunction(RfcNm);
        for(int j=0; j<size; j++) {
            int sizeSub = gridData.get(j).size();

            for(int i=0; i<sizeSub; i++) {
//                ZdocId = "";
//                ZdocId = StringUtil.getText(gridData.get(j).get(i).get("ZDOCID"));
                if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                    resultListC.add(gridData.get(j).get(i));
                } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                    resultListU.add(gridData.get(j).get(i));
                }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                    resultListD.add(gridData.get(j).get(i));
                }
            }
            if (resultListC.size() > 0) {
                inputMap.put("I_ACTIO" , "C");
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListC);
            }
            if (resultListU.size() > 0) {
                inputMap.put("I_ACTIO" , "U");
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListU);
            }
            if (resultListD.size() > 0) {
                inputMap.put("I_ACTIO" , "D");
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListD);
            }
            resultListC.clear() ;
            resultListU.clear() ;
            resultListD.clear() ;
        }

        executor.invokeFunction();

        JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
        try{

            if(returnStructure.getString("TYPE").equals("E") ) {
//                if(!ZdocId.equals("")) {
//                    Map<String, Object> inputParam = new HashMap<String, Object>();
//                    inputParam.put("SAP_ID" , ZdocId);
//                    inputParam.put("DCS_STS" , "D");
//                    service.retrieveSetApprStatus(inputParam);
//                }
                throw new Exception(returnStructure.getString("MESSAGE"));
            }

        }catch(Exception se){
            throw new BizException(se.getMessage());    //error처리
        }

        executor.releaseClient();
    }
    /**
     * 멀티Table 단일건처리 Actio 별도 처리
     */
    public void sapSaveAto(String RfcNm, String TableNmS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) throws Exception {
        String[] TableNm = TableNmS.split(",");
        int size = gridData.size();
        String Actio = StringUtil.getText(inputParam.get("I_ACTIO")) ;
        String essObj = StringUtil.getText(inputParam.get("I_ESSOBJ")) ;
        String essId = StringUtil.getText(inputParam.get("I_ESSID")) ;
        String gubun = StringUtil.getText(inputParam.get("I_GUBUN")) ;
        String pernr = StringUtil.getText(inputParam.get("I_PERNR")) ;
//        String ZdocId = null ;

        Map<String, Object> inputMap = new HashMap();
        List<Map<String, Object>> resultListC = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListU = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListD = new ArrayList<Map<String, Object>>();

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        executor.initClient("bqs");
        executor.initFunction(RfcNm);
        for(int j=0; j<size; j++) {
            int sizeSub = gridData.get(j).size();

            for(int i=0; i<sizeSub; i++) {
//                ZdocId = "";
//                ZdocId = StringUtil.getText(gridData.get(j).get(i).get("ZDOCID"));
                if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                    resultListC.add(gridData.get(j).get(i));
                } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                    resultListU.add(gridData.get(j).get(i));
                }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                    resultListD.add(gridData.get(j).get(i));
                }
            }
            if (resultListC.size() > 0) {
                inputMap.put("I_ACTIO" , Actio);
                inputMap.put("I_GUBUN" , gubun);
                inputMap.put("I_ESSID" , essId);
                inputMap.put("I_ESSOBJ" , essObj);
                inputMap.put("I_PERNR" , pernr);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListC);
            }
            if (resultListU.size() > 0) {
                inputMap.put("I_ACTIO" , Actio);
                inputMap.put("I_GUBUN" , gubun);
                inputMap.put("I_ESSID" , essId);
                inputMap.put("I_ESSOBJ" , essObj);
                inputMap.put("I_PERNR" , pernr);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListU);
            }
            if (resultListD.size() > 0) {
                inputMap.put("I_ACTIO" , Actio);
                inputMap.put("I_GUBUN" , gubun);
                inputMap.put("I_ESSID" , essId);
                inputMap.put("I_ESSOBJ" , essObj);
                inputMap.put("I_PERNR" , pernr);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListD);
            }
            resultListC.clear() ;
            resultListU.clear() ;
            resultListD.clear() ;
        }

        executor.invokeFunction();

        JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
        try{

            if(returnStructure.getString("TYPE").equals("E") ) {
//                if(!ZdocId.equals("")) {
//                    inputParam.put("SAP_ID" , ZdocId);
//                    inputParam.put("DCS_STS" , "D");
//                    service.retrieveSetApprStatus(inputParam);
//                }
                throw new Exception(returnStructure.getString("MESSAGE"));
            }

        }catch(Exception se){
            throw new BizException(se.getMessage());    //error처리
        }

        executor.releaseClient();
    }

    /**
     * 멀티Table 단일건처리 Confirm 별도 처리
     */
    public void sapSaveCfr(String RfcNm, String TableNmS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) throws Exception {
        String[] TableNm = TableNmS.split(",");
        int size = gridData.size();
        String Confm = StringUtil.getText(inputParam.get("I_CONFM")) ;

        Map<String, Object> inputMap = new HashMap();
        List<Map<String, Object>> resultListC = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListU = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListD = new ArrayList<Map<String, Object>>();
//        String ZdocId = null ;

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        executor.initClient("bqs");
        executor.initFunction(RfcNm);
        for(int j=0; j<size; j++) {
            int sizeSub = gridData.get(j).size();

            for(int i=0; i<sizeSub; i++) {
//                ZdocId = "";
//                ZdocId = StringUtil.getText(gridData.get(j).get(i).get("ZDOCID"));
                if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                    resultListC.add(gridData.get(j).get(i));
                } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                    resultListU.add(gridData.get(j).get(i));
                }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                    resultListD.add(gridData.get(j).get(i));
                }
            }
            if (resultListC.size() > 0) {
                inputMap.put("I_ACTIO" , "C");
                inputMap.put("I_CONFM" , Confm);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListC);
            }
            if (resultListU.size() > 0) {
                inputMap.put("I_ACTIO" , "U");
                inputMap.put("I_CONFM" , Confm);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListU);
            }
            if (resultListD.size() > 0) {
                inputMap.put("I_ACTIO" , "D");
                inputMap.put("I_CONFM" , Confm);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListD);
            }
            resultListC.clear() ;
            resultListU.clear() ;
            resultListD.clear() ;
        }

        executor.invokeFunction();

        JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
        try{

            if(returnStructure.getString("TYPE").equals("E") ) {
//                if(!ZdocId.equals("")) {
//                    Map<String, Object> inputParamDoc = new HashMap<String, Object>();
//                    inputParamDoc.put("SAP_ID" , ZdocId);
//                    inputParamDoc.put("DCS_STS" , "D");
//                    service.retrieveSetApprStatus(inputParamDoc);
//                }
                throw new Exception(returnStructure.getString("MESSAGE"));
            }

        }catch(Exception se){
            throw new BizException(se.getMessage());    //error처리
        }

        executor.releaseClient();
    }
    /**
     * 멀티Table 단일건처리 Confirm 별도 처리
     */
    public void sapSaveObj(String RfcNm, String TableNmS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) throws Exception {
        String[] TableNm = TableNmS.split(",");
        int size = gridData.size();
        String actio = StringUtil.getText(inputParam.get("I_ACTIO")) ;
        String essObj = StringUtil.getText(inputParam.get("I_ESSOBJ")) ;
        String essId = StringUtil.getText(inputParam.get("I_ESSID")) ;
        String gubun = StringUtil.getText(inputParam.get("I_GUBUN")) ;
        String pernr = StringUtil.getText(inputParam.get("I_PERNR")) ;
        String flag = StringUtil.getText(inputParam.get("I_FLAG")) ;
//        String ZdocId = null ;

        Map<String, Object> inputMap = new HashMap();
        List<Map<String, Object>> resultListC = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListU = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListD = new ArrayList<Map<String, Object>>();

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        executor.initClient("bqs");
        executor.initFunction(RfcNm);
        for(int j=0; j<size; j++) {
            int sizeSub = gridData.get(j).size();

            for(int i=0; i<sizeSub; i++) {
//                ZdocId = "";
//                ZdocId = StringUtil.getText(gridData.get(j).get(i).get("ZDOCID"));
                if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                    resultListC.add(gridData.get(j).get(i));
                } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                    resultListU.add(gridData.get(j).get(i));
                }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                    resultListD.add(gridData.get(j).get(i));
                }
            }
            if (resultListC.size() > 0) {
                if(actio.equals("")) {
                    inputMap.put("I_ACTIO" , "C");
                }else{
                    inputMap.put("I_ACTIO" , actio);
                }
                inputMap.put("I_GUBUN" , gubun);
                inputMap.put("I_ESSID" , essId);
                inputMap.put("I_ESSOBJ" , essObj);
                inputMap.put("I_PERNR" , pernr);
                inputMap.put("I_FLAG" , flag);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListC);
            }
            if (resultListU.size() > 0) {
                if(actio.equals("")) {
                    inputMap.put("I_ACTIO" , "U");
                }else{
                    inputMap.put("I_ACTIO" , actio);
                }
                inputMap.put("I_GUBUN" , gubun);
                inputMap.put("I_ESSID" , essId);
                inputMap.put("I_ESSOBJ" , essObj);
                inputMap.put("I_PERNR" , pernr);
                inputMap.put("I_FLAG" , flag);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListU);
            }
            if (resultListD.size() > 0) {
                if(actio.equals("")) {
                    inputMap.put("I_ACTIO" , "D");
                }else{
                    inputMap.put("I_ACTIO" , actio);
                }
                inputMap.put("I_GUBUN" , gubun);
                inputMap.put("I_ESSID" , essId);
                inputMap.put("I_ESSOBJ" , essObj);
                inputMap.put("I_PERNR" , pernr);
                inputMap.put("I_FLAG" , flag);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListD);
            }
            resultListC.clear() ;
            resultListU.clear() ;
            resultListD.clear() ;
        }

        executor.invokeFunction();

        JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
        try{
            if(returnStructure.getString("TYPE").equals("E") ) {
//                if(!ZdocId.equals("")) {
//                    inputParam.put("SAP_ID" , ZdocId);
//                    inputParam.put("DCS_STS" , "D");
//                    service.retrieveSetApprStatus(inputParam);
//                }
                throw new Exception(returnStructure.getString("MESSAGE"));
            }

        }catch(Exception se){
            throw new BizException(se.getMessage());    //error처리
        }

        executor.releaseClient();
    }
    /**
     * 멀티Table 단일건처리 Confirm 별도 처리
     */
    public void sapSaveCHOIC(String RfcNm, String TableNmS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) throws Exception {
        String[] TableNm = TableNmS.split(",");
        int size = gridData.size();
        String Choic = StringUtil.getText(inputParam.get("I_CHOIC")) ;
        String essObj = StringUtil.getText(inputParam.get("I_ESSOBJ")) ;
        String pernr = StringUtil.getText(inputParam.get("I_PERNR")) ;
//        String ZdocId = null ;

        Map<String, Object> inputMap = new HashMap();
        List<Map<String, Object>> resultListC = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListU = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListD = new ArrayList<Map<String, Object>>();

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        executor.initClient("bqs");
        executor.initFunction(RfcNm);
        for(int j=0; j<size; j++) {
            int sizeSub = gridData.get(j).size();

            for(int i=0; i<sizeSub; i++) {
//                ZdocId = "";
//                ZdocId = StringUtil.getText(gridData.get(j).get(i).get("ZDOCID"));
                if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                    resultListC.add(gridData.get(j).get(i));
                } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                    resultListU.add(gridData.get(j).get(i));
                }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                    resultListD.add(gridData.get(j).get(i));
                }
            }
            if (resultListC.size() > 0) {
                inputMap.put("I_ACTIO" , "C");
                inputMap.put("I_CHOIC" , Choic);
                inputMap.put("I_ESSOBJ" , essObj);
                inputMap.put("I_PERNR" , pernr);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListC);
            }
            if (resultListU.size() > 0) {
                inputMap.put("I_ACTIO" , "U");
                inputMap.put("I_CHOIC" , Choic);
                inputMap.put("I_ESSOBJ" , essObj);
                inputMap.put("I_PERNR" , pernr);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListU);
            }
            if (resultListD.size() > 0) {
                inputMap.put("I_ACTIO" , "D");
                inputMap.put("I_CHOIC" , Choic);
                inputMap.put("I_ESSOBJ" , essObj);
                inputMap.put("I_PERNR" , pernr);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListD);
            }
            resultListC.clear() ;
            resultListU.clear() ;
            resultListD.clear() ;
        }

        executor.invokeFunction();

        JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
        try{

            if(returnStructure.getString("TYPE").equals("E") ) {
//                if(!ZdocId.equals("")) {
//                    inputParam.put("SAP_ID" , ZdocId);
//                    inputParam.put("DCS_STS" , "D");
//                    service.retrieveSetApprStatus(inputParam);
//                }
                throw new Exception(returnStructure.getString("MESSAGE"));
            }

        }catch(Exception se){
            throw new BizException(se.getMessage());    //error처리
        }

        executor.releaseClient();
    }
    /**
     * 멀티Table 단일건처리 Confirm 별도 처리
     */
    public void sapSaveCfr1(String RfcNm, String TableNmS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) throws Exception {
        String[] TableNm = TableNmS.split(",");
        int size = gridData.size();
        String Pernr = StringUtil.getText(inputParam.get("I_PERNR")) ;
        String Appraiser = StringUtil.getText(inputParam.get("I_APPRAISER")) ;
        String Confm = StringUtil.getText(inputParam.get("I_CONFM")) ;
        String Seqnr = StringUtil.getText(inputParam.get("I_SEQNR")) ;
//        String ZdocId = null ;

        Map<String, Object> inputMap = new HashMap();
        List<Map<String, Object>> resultListC = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListU = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListD = new ArrayList<Map<String, Object>>();

        JcoNewExecutor executor = new JcoNewExecutor(connector);

        executor.initClient("bqs");
        executor.initFunction(RfcNm);
        for(int j=0; j<size; j++) {
            int sizeSub = gridData.get(j).size();

            for(int i=0; i<sizeSub; i++) {
//                ZdocId = "";
//                ZdocId = StringUtil.getText(gridData.get(j).get(i).get("ZDOCID"));
                if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                    resultListC.add(gridData.get(j).get(i));
                } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                    resultListU.add(gridData.get(j).get(i));
                }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                    resultListD.add(gridData.get(j).get(i));
                }
            }
            if (resultListC.size() > 0) {
                inputMap.put("I_ACTIO" , "C");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_APPRAISER" , Appraiser);
                inputMap.put("I_CONFM" , Confm);
                inputMap.put("I_SEQNR" , Seqnr);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListC);
            }
            if (resultListU.size() > 0) {
                inputMap.put("I_ACTIO" , "U");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_APPRAISER" , Appraiser);
                inputMap.put("I_CONFM" , Confm);
                inputMap.put("I_SEQNR" , Seqnr);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListU);
            }
            if (resultListD.size() > 0) {
                inputMap.put("I_ACTIO" , "D");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_APPRAISER" , Appraiser);
                inputMap.put("I_CONFM" , Confm);
                inputMap.put("I_SEQNR" , Seqnr);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListD);
            }
            resultListC.clear() ;
            resultListU.clear() ;
            resultListD.clear() ;
        }

        executor.invokeFunction();

        JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
        try{

            if(returnStructure.getString("TYPE").equals("E") ) {
//                if(!ZdocId.equals("")) {
//                    Map<String, Object> inputParamDoc = new HashMap<String, Object>();
//                    inputParamDoc.put("SAP_ID" , ZdocId);
//                    inputParamDoc.put("DCS_STS" , "D");
//                    service.retrieveSetApprStatus(inputParamDoc);
//                }
                throw new Exception(returnStructure.getString("MESSAGE"));
            }

        }catch(Exception se){
            throw new BizException(se.getMessage());    //error처리
        }

        executor.releaseClient();
    }
    /**
     * 멀티Table 단일건처리 Confirm 별도 처리
     */
    public void sapSaveCfr2(String RfcNm, String TableNmS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) throws Exception {
        String[] TableNm = TableNmS.split(",");
        int size = gridData.size();
        String Pernr = StringUtil.getText(inputParam.get("I_PERNR")) ;
        String Appraiser = StringUtil.getText(inputParam.get("I_APPRAISER")) ;
        String Confm = StringUtil.getText(inputParam.get("I_CONFM")) ;
        String Gubun = StringUtil.getText(inputParam.get("I_GUBUN")) ;
//        String ZdocId = null ;

        Map<String, Object> inputMap = new HashMap();
        List<Map<String, Object>> resultListC = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListU = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListD = new ArrayList<Map<String, Object>>();

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        executor.initClient("bqs");
        executor.initFunction(RfcNm);
        for(int j=0; j<size; j++) {
            int sizeSub = gridData.get(j).size();

            for(int i=0; i<sizeSub; i++) {
//                ZdocId = "";
//                ZdocId = StringUtil.getText(gridData.get(j).get(i).get("ZDOCID"));
                if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                    resultListC.add(gridData.get(j).get(i));
                } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                    resultListU.add(gridData.get(j).get(i));
                }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                    resultListD.add(gridData.get(j).get(i));
                }
            }
            if (resultListC.size() > 0) {
                inputMap.put("I_ACTIO" , "C");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_APPRAISER" , Appraiser);
                inputMap.put("I_CONFM" , Confm);
                inputMap.put("I_GUBUN" , Gubun);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListC);
            }
            if (resultListU.size() > 0) {
                inputMap.put("I_ACTIO" , "U");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_APPRAISER" , Appraiser);
                inputMap.put("I_CONFM" , Confm);
                inputMap.put("I_GUBUN" , Gubun);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListU);
            }
            if (resultListD.size() > 0) {
                inputMap.put("I_ACTIO" , "D");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_APPRAISER" , Appraiser);
                inputMap.put("I_CONFM" , Confm);
                inputMap.put("I_GUBUN" , Gubun);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListD);
            }
            resultListC.clear() ;
            resultListU.clear() ;
            resultListD.clear() ;
        }

        executor.invokeFunction();

        JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
        try{

            if(returnStructure.getString("TYPE").equals("E") ) {
//                if(!ZdocId.equals("")) {
//                    Map<String, Object> inputParamDoc = new HashMap<String, Object>();
//                    inputParamDoc.put("SAP_ID" , ZdocId);
//                    inputParamDoc.put("DCS_STS" , "D");
//                    service.retrieveSetApprStatus(inputParamDoc);
//                }
                throw new Exception(returnStructure.getString("MESSAGE"));
            }

        }catch(Exception se){
            throw new BizException(se.getMessage());    //error처리
        }

        executor.releaseClient();
    }
    /**
     * 멀티Table 단일건처리 Confirm 별도 처리
     */
    public void sapSaveCfr3(String RfcNm, String TableNmS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) throws Exception {
        String[] TableNm = TableNmS.split(",");
        int size = gridData.size();
        String Pernr = StringUtil.getText(inputParam.get("I_PERNR")) ;
        String Jikgb = StringUtil.getText(inputParam.get("I_JIKGB")) ;
        String Zrank = StringUtil.getText(inputParam.get("I_ZRANK")) ;
        String Confm = StringUtil.getText(inputParam.get("I_CONFM")) ;
//        String ZdocId = null ;

        Map<String, Object> inputMap = new HashMap();
        List<Map<String, Object>> resultListC = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListU = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListD = new ArrayList<Map<String, Object>>();

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        executor.initClient("bqs");
        executor.initFunction(RfcNm);
        for(int j=0; j<size; j++) {
            int sizeSub = gridData.get(j).size();

            for(int i=0; i<sizeSub; i++) {
//                ZdocId = "";
//                ZdocId = StringUtil.getText(gridData.get(j).get(i).get("ZDOCID"));
                if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                    resultListC.add(gridData.get(j).get(i));
                } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                    resultListU.add(gridData.get(j).get(i));
                }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                    resultListD.add(gridData.get(j).get(i));
                }
            }
            if (resultListC.size() > 0) {
                inputMap.put("I_ACTIO" , "C");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_JIKGB" , Jikgb);
                inputMap.put("I_ZRANK" , Zrank);
                inputMap.put("I_CONFM" , Confm);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListC);
            }
            if (resultListU.size() > 0) {
                inputMap.put("I_ACTIO" , "U");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_JIKGB" , Jikgb);
                inputMap.put("I_ZRANK" , Zrank);
                inputMap.put("I_CONFM" , Confm);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListU);
            }
            if (resultListD.size() > 0) {
                inputMap.put("I_ACTIO" , "D");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_JIKGB" , Jikgb);
                inputMap.put("I_ZRANK" , Zrank);
                inputMap.put("I_CONFM" , Confm);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListD);
            }
            resultListC.clear() ;
            resultListU.clear() ;
            resultListD.clear() ;
        }

        executor.invokeFunction();

        JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
        try{

            if(returnStructure.getString("TYPE").equals("E") ) {
//                if(!ZdocId.equals("")) {
//                    Map<String, Object> inputParamDoc = new HashMap<String, Object>();
//                    inputParamDoc.put("SAP_ID" , ZdocId);
//                    inputParamDoc.put("DCS_STS" , "D");
//                    service.retrieveSetApprStatus(inputParamDoc);
//                }
                throw new Exception(returnStructure.getString("MESSAGE"));
            }

        }catch(Exception se){
            throw new BizException(se.getMessage());    //error처리
        }

        executor.releaseClient();
    }
    /**
     * 멀티Table 단일건처리 Confirm 별도 처리
     */
    public void sapSaveCfr4(String RfcNm, String TableNmS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) throws Exception {
        String[] TableNm = TableNmS.split(",");
        int size = gridData.size();
        String Pernr = StringUtil.getText(inputParam.get("I_PERNR")) ;
        String Gubun = StringUtil.getText(inputParam.get("I_GUBUN")) ;
        String Confm = StringUtil.getText(inputParam.get("I_CONFM")) ;
//        String ZdocId = null ;

        Map<String, Object> inputMap = new HashMap();
        List<Map<String, Object>> resultListC = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListU = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListD = new ArrayList<Map<String, Object>>();

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        executor.initClient("bqs");
        executor.initFunction(RfcNm);
        for(int j=0; j<size; j++) {
            int sizeSub = gridData.get(j).size();

            for(int i=0; i<sizeSub; i++) {
//                ZdocId = "";
//                ZdocId = StringUtil.getText(gridData.get(j).get(i).get("ZDOCID"));
                if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                    resultListC.add(gridData.get(j).get(i));
                } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                    resultListU.add(gridData.get(j).get(i));
                }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                    resultListD.add(gridData.get(j).get(i));
                }
            }
            if (resultListC.size() > 0) {
                inputMap.put("I_ACTIO" , "C");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_GUBUN" , Gubun);
                inputMap.put("I_CONFM" , Confm);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListC);
            }
            if (resultListU.size() > 0) {
                inputMap.put("I_ACTIO" , "U");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_GUBUN" , Gubun);
                inputMap.put("I_CONFM" , Confm);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListU);
            }
            if (resultListD.size() > 0) {
                inputMap.put("I_ACTIO" , "D");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_GUBUN" , Gubun);
                inputMap.put("I_CONFM" , Confm);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListD);
            }
            resultListC.clear() ;
            resultListU.clear() ;
            resultListD.clear() ;
        }

        executor.invokeFunction();

        JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
        try{

            if(returnStructure.getString("TYPE").equals("E") ) {
//                if(!ZdocId.equals("")) {
//                    Map<String, Object> inputParamDoc = new HashMap<String, Object>();
//                    inputParamDoc.put("SAP_ID" , ZdocId);
//                    inputParamDoc.put("DCS_STS" , "D");
//                    service.retrieveSetApprStatus(inputParamDoc);
//                }
                throw new Exception(returnStructure.getString("MESSAGE"));
            }

        }catch(Exception se){
            throw new BizException(se.getMessage());    //error처리
        }

        executor.releaseClient();
    }
    /**
     * 멀티Table 단일건처리 Confirm 별도 처리
     */
    public void sapSaveCfr5(String RfcNm, String TableNmS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) throws Exception {
        String[] TableNm = TableNmS.split(",");
        int size = gridData.size();
        String Pernr = StringUtil.getText(inputParam.get("I_PERNR")) ;
        String Div = StringUtil.getText(inputParam.get("I_DIV")) ;
        String Confm = StringUtil.getText(inputParam.get("I_CONFM")) ;
        String Appraiser = StringUtil.getText(inputParam.get("I_APPRAISER")) ;
//        String ZdocId = null ;

        Map<String, Object> inputMap = new HashMap();
        List<Map<String, Object>> resultListC = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListU = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultListD = new ArrayList<Map<String, Object>>();

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        executor.initClient("bqs");
        executor.initFunction(RfcNm);
        for(int j=0; j<size; j++) {
            int sizeSub = gridData.get(j).size();

            for(int i=0; i<sizeSub; i++) {
//                ZdocId = "";
//                ZdocId = StringUtil.getText(gridData.get(j).get(i).get("ZDOCID"));
                if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                    resultListC.add(gridData.get(j).get(i));
                } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                    resultListU.add(gridData.get(j).get(i));
                }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                    resultListD.add(gridData.get(j).get(i));
                }
            }
            if (resultListC.size() > 0) {
                inputMap.put("I_ACTIO" , "C");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_DIV" , Div);
                inputMap.put("I_CONFM" , Confm);
                inputMap.put("I_APPRAISER" , Appraiser);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListC);
            }
            if (resultListU.size() > 0) {
                inputMap.put("I_ACTIO" , "U");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_DIV" , Div);
                inputMap.put("I_CONFM" , Confm);
                inputMap.put("I_APPRAISER" , Appraiser);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListU);
            }
            if (resultListD.size() > 0) {
                inputMap.put("I_ACTIO" , "D");
                inputMap.put("I_PERNR" , Pernr);
                inputMap.put("I_DIV" , Div);
                inputMap.put("I_CONFM" , Confm);
                inputMap.put("I_APPRAISER" , Appraiser);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultListD);
            }
            resultListC.clear() ;
            resultListU.clear() ;
            resultListD.clear() ;
        }

        executor.invokeFunction();

        JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
        try{

            if(returnStructure.getString("TYPE").equals("E") ) {
//                if(!ZdocId.equals("")) {
//                    Map<String, Object> inputParamDoc = new HashMap<String, Object>();
//                    inputParamDoc.put("SAP_ID" , ZdocId);
//                    inputParamDoc.put("DCS_STS" , "D");
//                    service.retrieveSetApprStatus(inputParamDoc);
//                }
                throw new Exception(returnStructure.getString("MESSAGE"));
            }

        }catch(Exception se){
            throw new BizException(se.getMessage());    //error처리
        }

        executor.releaseClient();
    }

    /**
     * 단일Table 멀티건처리
     */
    public void sapSaveGrid(String RfcNm, String TableNm, GridData<HashMap> gridData) throws Exception {
        List<Map<String, Object>> resultList = new ArrayList<Map<String, Object>>();
        Map<String, Object> inputMap = new HashMap();
//        String ZdocId = null ;

        int size = gridData.size();
        Map<String, Object> Actio = new HashMap<String, Object>();

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        for(int i=0; i<size; i++) {
//            ZdocId = "";
//            ZdocId = StringUtil.getText(gridData.get(i).get("ZDOCID"));
            if(gridData.getStatusOf(i) == RowStatus.INSERT) {
                resultList.add(gridData.get(i));
                Actio.put("I_ACTIO", "C");
                resultList.add(i, Actio);
                //resultList.add(e)
            } else if (gridData.getStatusOf(i) == RowStatus.UPDATE) {
                resultList.add(gridData.get(i));
                Actio.put("I_ACTIO", "U");
                resultList.add(i, Actio);
            }else if (gridData.getStatusOf(i) == RowStatus.DELETE) {
                resultList.add(gridData.get(i));
                Actio.put("I_ACTIO", "D");
                resultList.add(i, Actio);
            }
        }
        if (resultList.size() > 0) {
            executor.initClient("bqs");     //SID
            executor.initFunction(RfcNm);   //RFC명

            inputMap.put("I_ACTIO" , "U");     //R : 조회, C : 신규, U : 수정, D : 삭제
            executor.setInputParam(inputMap);
            executor.setTableParam(TableNm, resultList);
            executor.invokeFunction();

            JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
            try{

                if(returnStructure.getString("TYPE").equals("E") ) {
//                    if(!ZdocId.equals("")) {
//                        Map<String, Object> inputParamDoc = new HashMap<String, Object>();
//                        inputParamDoc.put("SAP_ID" , ZdocId);
//                        inputParamDoc.put("DCS_STS" , "D");
//                        service.retrieveSetApprStatus(inputParamDoc);
//                    }
                    throw new Exception(returnStructure.getString("MESSAGE"));
                }

            }catch(Exception se){
                throw new BizException(se.getMessage());    //error시 Xplatform 화면으로 Return
            }

            executor.releaseClient();
        }
    }
    /**
     * 멀티Table 멀티건처리
     */
    public void sapSaveGrid(String RfcNm, String TableNmS, List<GridData<HashMap>> gridData) throws Exception {
        String[] TableNm = TableNmS.split(",");
        int size = gridData.size();

        Map<String, Object> inputMap = new HashMap();
        List<Map<String, Object>> resultList = new ArrayList<Map<String, Object>>();
//        String ZdocId = null ;

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        executor.initClient("bqs");
        executor.initFunction(RfcNm);
        for(int j=0; j<size; j++) {
            int sizeSub = gridData.get(j).size();

            for(int i=0; i<sizeSub; i++) {
//                ZdocId = "";
//                ZdocId = StringUtil.getText(gridData.get(j).get(i).get("ZDOCID"));
                if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                    resultList.add(gridData.get(j).get(i));
                    resultList.get(i).put("ACTIO", "C");
                } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                    resultList.add(gridData.get(j).get(i));
                    resultList.get(i).put("ACTIO", "U");
                }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                    resultList.add(gridData.get(j).get(i));
                    resultList.get(i).put("ACTIO", "D");
                }
            }
            if (resultList.size() > 0) {
                inputMap.put("I_ACTIO" , "U");
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultList);
            }
            resultList.clear() ;
        }

        executor.invokeFunction();

        JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
        try{

            if(returnStructure.getString("TYPE").equals("E") ) {
//                if(!ZdocId.equals("")) {
//                    Map<String, Object> inputParamDoc = new HashMap<String, Object>();
//                    inputParamDoc.put("SAP_ID" , ZdocId);
//                    inputParamDoc.put("DCS_STS" , "D");
//                    service.retrieveSetApprStatus(inputParamDoc);
//                }
                throw new Exception(returnStructure.getString("MESSAGE"));
            }

        }catch(Exception se){
            throw new BizException(se.getMessage());    //error처리
        }

        executor.releaseClient();
    }
    /**+
     * 멀티Table 멀티건처리
     */
    public void sapSaveGridListParm(String RfcNm, String TableNmS, String ReTableS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) {
        String[] TableNm = TableNmS.split(",");
        String[] ReTableNm = ReTableS.split(",");
        int size = gridData.size();
        String I_ACTIO = StringUtil.getText(inputParam.get("I_ACTIO")) ;
        String I_MONTH = StringUtil.getText(inputParam.get("I_MONTH")) ;
        String I_PERNR = StringUtil.getText(inputParam.get("I_PERNR")) ;
        String I_BEGDA = StringUtil.getText(inputParam.get("I_BEGDA")) ;
        String I_ENDDA = StringUtil.getText(inputParam.get("I_ENDDA")) ;
        String I_ZAREA = StringUtil.getText(inputParam.get("I_ZAREA")) ;
        String I_ORGEH = StringUtil.getText(inputParam.get("I_ORGEH")) ;
        String I_ADMIN = StringUtil.getText(inputParam.get("I_ADMIN")) ;

        Map<String, Object> inputMap = new HashMap();
        List<Map<String, Object>> resultList = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> returnList = new ArrayList<Map<String, Object>>();
        List< List<Map<String, Object>>> returnListAll =  new ArrayList<List<Map<String, Object>>>();

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        try{
        executor.initClient("bqs");
        executor.initFunction(RfcNm);
        for(int j=0; j<size; j++) {
            int sizeSub = gridData.get(j).size();

            for(int i=0; i<sizeSub; i++) {
                if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                    resultList.add(gridData.get(j).get(i));
                    String BEGUZ = StringUtil.getText(resultList.get(i).get("BEGUZ"));
                    if (BEGUZ.length() == 4) {
                        BEGUZ = BEGUZ + "00" ;
                    }
                    resultList.get(i).put("BEGUZ", BEGUZ);
                    String ENDUZ = StringUtil.getText(resultList.get(i).get("ENDUZ"));
                    if (ENDUZ.length() == 4) {
                        ENDUZ = ENDUZ + "00" ;
                    }
                    resultList.get(i).put("ENDUZ", ENDUZ);
                    resultList.get(i).put("ACTIO", "C");
                } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                    resultList.add(gridData.get(j).get(i));
                    String BEGUZ = StringUtil.getText(resultList.get(i).get("BEGUZ"));
                    if (BEGUZ.length() == 4) {
                        BEGUZ = BEGUZ + "00" ;
                    }
                    resultList.get(i).put("BEGUZ", BEGUZ);
                    String ENDUZ = StringUtil.getText(resultList.get(i).get("ENDUZ"));
                    if (ENDUZ.length() == 4) {
                        ENDUZ = ENDUZ + "00" ;
                    }
                    resultList.get(i).put("ENDUZ", ENDUZ);
                    resultList.get(i).put("ACTIO", "U");
                }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                    resultList.add(gridData.get(j).get(i));
                    String BEGUZ = StringUtil.getText(resultList.get(i).get("BEGUZ"));
                    if (BEGUZ.length() == 4) {
                        BEGUZ = BEGUZ + "00" ;
                    }
                    resultList.get(i).put("BEGUZ", BEGUZ);
                    String ENDUZ = StringUtil.getText(resultList.get(i).get("ENDUZ"));
                    if (ENDUZ.length() == 4) {
                        ENDUZ = ENDUZ + "00" ;
                    }
                    resultList.get(i).put("ENDUZ", ENDUZ);
                    resultList.get(i).put("ACTIO", "D");
                }
            }
            if (resultList.size() > 0) {
                inputMap.put("I_ACTIO" , I_ACTIO);
                inputMap.put("I_MONTH" , I_MONTH);
                inputMap.put("I_PERNR" , I_PERNR);
                inputMap.put("I_BEGDA" , I_BEGDA);
                inputMap.put("I_ENDDA" , I_ENDDA);
                inputMap.put("I_ZAREA" , I_ZAREA);
                inputMap.put("I_ORGEH" , I_ORGEH);
                inputMap.put("I_ADMIN" , I_ADMIN);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultList);
            }
            resultList.clear() ;
        }

        executor.invokeFunction();

        for(int i=0; i<ReTableNm.length; i++) {
            returnList = executor.getResultMultiData(ReTableNm[i]);       //return table list
            returnListAll.add(returnList);
        }

        }catch(Exception se){
            throw new BizException(se.getMessage());    //error시 Xplatform 화면으로 Return
        }
        executor.releaseClient();
    }


    /**+
     * 멀티Table 멀티건처리
     */
    public List<List<Map<String, Object>>> sapSaveGridListOT(String RfcNm, String TableNmS, String ReTableS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) {
        String[] TableNm = TableNmS.split(",");
        String[] ReTableNm = ReTableS.split(",");
        int size = gridData.size();
        String I_ACTIO = StringUtil.getText(inputParam.get("I_ACTIO")) ;
        String I_MONTH = StringUtil.getText(inputParam.get("I_MONTH")) ;
        String I_PERNR = StringUtil.getText(inputParam.get("I_PERNR")) ;
        String I_BEGDA = StringUtil.getText(inputParam.get("I_BEGDA")) ;
        String I_ENDDA = StringUtil.getText(inputParam.get("I_ENDDA")) ;
        String I_ZAREA = StringUtil.getText(inputParam.get("I_ZAREA")) ;
        String I_ORGEH = StringUtil.getText(inputParam.get("I_ORGEH")) ;
        String I_ADMIN = StringUtil.getText(inputParam.get("I_ADMIN")) ;
        String I_ESSOBJ = StringUtil.getText(inputParam.get("I_ESSOBJ")) ;
        String I_ESSID = StringUtil.getText(inputParam.get("I_ESSID")) ;
        String ZdocId = null ;

        Map<String, Object> inputMap = new HashMap();
        List<Map<String, Object>> resultList = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> returnList = new ArrayList<Map<String, Object>>();
        List< List<Map<String, Object>>> returnListAll =  new ArrayList<List<Map<String, Object>>>();

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        try{
        executor.initClient("bqs");
        executor.initFunction(RfcNm);
        for(int j=0; j<size; j++) {
            int sizeSub = gridData.get(j).size();

            for(int i=0; i<sizeSub; i++) {
                if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                    resultList.add(gridData.get(j).get(i));
                    if(I_ACTIO.equals("Q") || I_ACTIO.equals("S")) {
                        resultList.get(i).put("ZACTIO", "");
                    }else{
                        resultList.get(i).put("ZACTIO", "C");
                    }
                } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                    resultList.add(gridData.get(j).get(i));
                    if(I_ACTIO.equals("Q") || I_ACTIO.equals("S")) {
                        resultList.get(i).put("ZACTIO", "");
                    }else{
                        resultList.get(i).put("ZACTIO", "U");
                    }
                }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                    resultList.add(gridData.get(j).get(i));
                    if(I_ACTIO.equals("Q") || I_ACTIO.equals("S")) {
                        resultList.get(i).put("ZACTIO", "");
                    }else{
                        resultList.get(i).put("ZACTIO", "D");
                    }
                }
            }
            if (resultList.size() > 0) {
                inputMap.put("I_ACTIO" , I_ACTIO);
                inputMap.put("I_MONTH" , I_MONTH);
                inputMap.put("I_PERNR" , I_PERNR);
                inputMap.put("I_BEGDA" , I_BEGDA);
                inputMap.put("I_ENDDA" , I_ENDDA);
                inputMap.put("I_ZAREA" , I_ZAREA);
                inputMap.put("I_ORGEH" , I_ORGEH);
                inputMap.put("I_ADMIN" , I_ADMIN);
                inputMap.put("I_ESSOBJ" , I_ESSOBJ);
                inputMap.put("I_ESSID" , I_ESSID);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultList);
            }
            resultList.clear() ;
        }

        executor.invokeFunction();

        for(int i=0; i<ReTableNm.length; i++) {
            returnList = executor.getResultMultiData(ReTableNm[i]);       //return table list
            returnListAll.add(returnList);
        }

        }catch(Exception se){
            throw new BizException(se.getMessage());    //error시 Xplatform 화면으로 Return
        }
        executor.releaseClient();
        return returnListAll ;
    }

    /**
     * 멀티Table 단일건처리 Flag 별도 처리
     */
     public List<List<Map<String, Object>>> sapSaveGridListFlag(String RfcNm, String TableNmS, String ReTableS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) {

        String[] TableNm = TableNmS.split(",");
        String[] ReTableNm = ReTableS.split(",");
        int size = gridData.size();
        String Flag = StringUtil.getText(inputParam.get("I_FLAG")) ;
        String EssObj = StringUtil.getText(inputParam.get("I_ESSOBJ")) ;
        String EssId = StringUtil.getText(inputParam.get("I_ESSID")) ;

        Map<String, Object> inputMap = new HashMap();
        List<Map<String, Object>> resultList = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> returnList = new ArrayList<Map<String, Object>>();
        List< List<Map<String, Object>>> returnListAll =  new ArrayList<List<Map<String, Object>>>();

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        try{
        executor.initClient("bqs");
        executor.initFunction(RfcNm);
        for(int j=0; j<size; j++) {
            int sizeSub = gridData.get(j).size();

            for(int i=0; i<sizeSub; i++) {
                if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                    resultList.add(gridData.get(j).get(i));
                    resultList.get(i).put("ZACTIO", "C");
                } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                    resultList.add(gridData.get(j).get(i));
                    resultList.get(i).put("ZACTIO", "U");
                }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                    resultList.add(gridData.get(j).get(i));
                    resultList.get(i).put("ZACTIO", "D");
                }
            }
            if (resultList.size() > 0) {
                inputMap.put("I_ACTIO" , "U");
                inputMap.put("I_FLAG" , Flag);
                inputMap.put("I_ESSOBJ" , EssObj);
                inputMap.put("I_ESSID" , EssId);
                executor.setInputParam(inputMap);
                executor.setTableParam(TableNm[j], resultList);
            }
            resultList.clear() ;
        }

        executor.invokeFunction();
        for(int i=0; i<ReTableNm.length; i++) {
            returnList = executor.getResultMultiData(ReTableNm[i]);       //return table list
            returnListAll.add(returnList);
        }


        }catch(Exception se){
            throw new BizException(se.getMessage());    //error처리
        }

        executor.releaseClient();
        return returnListAll ;
    }

     /**
      * 멀티Table 단일건처리 Flag 별도 처리
      */
      public void sapSaveGridFlag(String RfcNm, String TableNmS, String ReTable, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) {

         String[] TableNm = TableNmS.split(",");
         int size = gridData.size();
         String Flag = StringUtil.getText(inputParam.get("I_FLAG")) ;

         Map<String, Object> inputMap = new HashMap();
         List<Map<String, Object>> resultList = new ArrayList<Map<String, Object>>();
         List<Map<String, Object>> returnList = new ArrayList<Map<String, Object>>();

         JcoNewExecutor executor = new JcoNewExecutor(connector);
         try{
         executor.initClient("bqs");
         executor.initFunction(RfcNm);
         for(int j=0; j<size; j++) {
             int sizeSub = gridData.get(j).size();

             for(int i=0; i<sizeSub; i++) {
                 if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                     resultList.add(gridData.get(j).get(i));
                     resultList.get(i).put("ZACTIO", "C");
                 } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                     resultList.add(gridData.get(j).get(i));
                     resultList.get(i).put("ZACTIO", "U");
                 }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                     resultList.add(gridData.get(j).get(i));
                     resultList.get(i).put("ZACTIO", "D");
                 }
             }
             if (resultList.size() > 0) {
                 inputMap.put("I_ACTIO" , "U");
                 inputMap.put("I_FLAG" , Flag);
                 executor.setInputParam(inputMap);
                 executor.setTableParam(TableNm[j], resultList);
             }
             resultList.clear() ;
         }

         executor.invokeFunction();
         //returnList = executor.getResultMultiData(ReTable);       //return table list

         }catch(Exception se){
             throw new BizException(se.getMessage());    //error처리
         }

         executor.releaseClient();
         //return returnList ;
     }
      /**
       * 멀티Table 단일건처리 Flag 별도 처리
     * @throws Exception
       */
       public void sapSaveAtch(String RfcNm, String TableNmS, String ReTable, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) throws Exception {

          String[] TableNm = TableNmS.split(",");
          int size = gridData.size();

          String ZdocId = null ;

          Map<String, Object> inputMap = new HashMap();
          List<Map<String, Object>> resultList = new ArrayList<Map<String, Object>>();
          List<Map<String, Object>> returnList = new ArrayList<Map<String, Object>>();

          JcoNewExecutor executor = new JcoNewExecutor(connector);
          executor.initClient("bqs");
          executor.initFunction(RfcNm);
          for(int j=0; j<size; j++) {
              int sizeSub = gridData.get(j).size();

              for(int i=0; i<sizeSub; i++) {
                ZdocId = "";
                ZdocId = StringUtil.getText(gridData.get(j).get(i).get("ZDOCID"));
                  if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                      resultList.add(gridData.get(j).get(i));

                  } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                      resultList.add(gridData.get(j).get(i));
                  }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                      resultList.add(gridData.get(j).get(i));
                  }
              }
              if (resultList.size() > 0) {
                  inputMap.put("I_ACTIO" , "U");
                  executor.setInputParam(inputMap);
                  executor.setTableParam(TableNm[j], resultList);
              }
              resultList.clear() ;
          }

          executor.invokeFunction();

          JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
          try{
              if(returnStructure.getString("TYPE").equals("E") ) {
                  if(!ZdocId.equals("")) {
                      Map<String, Object> inputParamDoc = new HashMap<String, Object>();
                      inputParamDoc.put("SAP_ID" , ZdocId);
                      inputParamDoc.put("DCS_STS" , "D");
                      //service.retrieveSetApprStatus(inputParamDoc);
                  }
                  throw new Exception(returnStructure.getString("MESSAGE"));
              }
          }catch(Exception se){
              throw new BizException(se.getMessage());    //error처리
          }

          executor.releaseClient();
          //return returnList ;
      }
      /**
       * 멀티Table 단일건처리 Confirm 별도 처리
       */
      public void sapSaveReq(String RfcNm, String TableNmS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) throws Exception {
          String[] TableNm = TableNmS.split(",");
          int size = gridData.size();
          String Pernr = StringUtil.getText(inputParam.get("I_PERNR")) ;
          String Appraiser = StringUtil.getText(inputParam.get("I_APPRAISER")) ;
          String Zbtwnprof = StringUtil.getText(inputParam.get("I_ZBTWNPROF")) ;
          String Zbtwnpyoji = StringUtil.getText(inputParam.get("I_ZBTWNPYOJI")) ;

          Map<String, Object> inputMap = new HashMap();
          List<Map<String, Object>> resultListC = new ArrayList<Map<String, Object>>();
          List<Map<String, Object>> resultListU = new ArrayList<Map<String, Object>>();
          List<Map<String, Object>> resultListD = new ArrayList<Map<String, Object>>();

          JcoNewExecutor executor = new JcoNewExecutor(connector);
          executor.initClient("bqs");
          executor.initFunction(RfcNm);
          for(int j=0; j<size; j++) {
              int sizeSub = gridData.get(j).size();

              for(int i=0; i<sizeSub; i++) {
                  if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                      resultListC.add(gridData.get(j).get(i));
                  } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                      resultListU.add(gridData.get(j).get(i));
                  }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                      resultListD.add(gridData.get(j).get(i));
                  }
              }
              if (resultListC.size() > 0) {
                  inputMap.put("I_ACTIO" , "C");
                  inputMap.put("I_PERNR" , Pernr);
                  inputMap.put("I_APPRAISER" , Appraiser);
                  inputMap.put("I_ZBTWNPROF" , Zbtwnprof);
                  inputMap.put("I_ZBTWNPYOJI" , Zbtwnpyoji);
                  executor.setInputParam(inputMap);
                  executor.setTableParam(TableNm[j], resultListC);
              }
              if (resultListU.size() > 0) {
                  inputMap.put("I_ACTIO" , "U");
                  inputMap.put("I_PERNR" , Pernr);
                  inputMap.put("I_APPRAISER" , Appraiser);
                  inputMap.put("I_ZBTWNPROF" , Zbtwnprof);
                  inputMap.put("I_ZBTWNPYOJI" , Zbtwnpyoji);
                  executor.setInputParam(inputMap);
                  executor.setTableParam(TableNm[j], resultListU);
              }
              if (resultListD.size() > 0) {
                  inputMap.put("I_ACTIO" , "D");
                  inputMap.put("I_PERNR" , Pernr);
                  inputMap.put("I_APPRAISER" , Appraiser);
                  inputMap.put("I_ZBTWNPROF" , Zbtwnprof);
                  inputMap.put("I_ZBTWNPYOJI" , Zbtwnpyoji);
                  executor.setInputParam(inputMap);
                  executor.setTableParam(TableNm[j], resultListD);
              }
              resultListC.clear() ;
              resultListU.clear() ;
              resultListD.clear() ;
          }

          executor.invokeFunction();

          JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
          try{

              if(returnStructure.getString("TYPE").equals("E") ) {
                  throw new Exception(returnStructure.getString("MESSAGE"));
              }

          }catch(Exception se){
              throw new BizException(se.getMessage());    //error처리
          }

          executor.releaseClient();
      }
      /**
       * 멀티Table 단일건처리 Confirm 별도 처리
       */
      public void sapSaveAll(String RfcNm, String TableNmS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) throws Exception {
          String[] TableNm = TableNmS.split(",");
          int size = gridData.size();
          String Actio = StringUtil.getText(inputParam.get("I_ACTIO")) ;
          String Pernr = StringUtil.getText(inputParam.get("I_PERNR")) ;
          String EssObj = StringUtil.getText(inputParam.get("I_ESSOBJ")) ;
          String Flag = StringUtil.getText(inputParam.get("I_FLAG")) ;
          String Year = StringUtil.getText(inputParam.get("I_YEAR")) ;
          String Appraiser = StringUtil.getText(inputParam.get("I_APPRAISER")) ;
          String Gubun = StringUtil.getText(inputParam.get("I_GUBUN")) ;
          String Begda = StringUtil.getText(inputParam.get("I_BEGDA")) ;
          String Endda = StringUtil.getText(inputParam.get("I_ENDDA")) ;
          String Zarea = StringUtil.getText(inputParam.get("I_ZAREA")) ;
          String Orgeh = StringUtil.getText(inputParam.get("I_ORGEH")) ;
          String EssId = StringUtil.getText(inputParam.get("I_ESSID")) ;

          Map<String, Object> inputMap = new HashMap();
          List<Map<String, Object>> resultListC = new ArrayList<Map<String, Object>>();
          List<Map<String, Object>> resultListU = new ArrayList<Map<String, Object>>();
          List<Map<String, Object>> resultListD = new ArrayList<Map<String, Object>>();

          JcoNewExecutor executor = new JcoNewExecutor(connector);
          executor.initClient("bqs");
          executor.initFunction(RfcNm);
          for(int j=0; j<size; j++) {
              int sizeSub = gridData.get(j).size();

              for(int i=0; i<sizeSub; i++) {
                  if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT) {
                      resultListC.add(gridData.get(j).get(i));
                      resultListC.get(i).put("ACTIO", "C");
                  } else if (gridData.get(j).getStatusOf(i) == RowStatus.UPDATE) {
                      resultListU.add(gridData.get(j).get(i));
                      resultListU.get(i).put("ACTIO", "U");
                  }else if (gridData.get(j).getStatusOf(i) == RowStatus.DELETE) {
                      resultListD.add(gridData.get(j).get(i));
                      resultListD.get(i).put("ACTIO", "D");
                  }
              }
              if (resultListC.size() > 0) {
                  if (Actio.equals("")) {
                      inputMap.put("I_ACTIO" , "C");
                  }else{
                      inputMap.put("I_ACTIO" , Actio);
                  }
                  inputMap.put("I_PERNR" , Pernr);
                  inputMap.put("I_ESSOBJ" , EssObj);
                  inputMap.put("I_FLAG" , Flag);
                  inputMap.put("I_YEAR" , Year);
                  inputMap.put("I_APPRAISER" , Appraiser);
                  inputMap.put("I_GUBUN" , Gubun);
                  inputMap.put("I_BEGDA" , Begda);
                  inputMap.put("I_ENDDA" , Endda);
                  inputMap.put("I_ZAREA" , Zarea);
                  inputMap.put("I_ORGEH" , Orgeh);
                  inputMap.put("I_ESSID" , EssId);

                  executor.setInputParam(inputMap);
                  executor.setTableParam(TableNm[j], resultListC);
              }
              if (resultListU.size() > 0) {
                  if (Actio.equals("")) {
                      inputMap.put("I_ACTIO" , "U");
                  }else{
                      inputMap.put("I_ACTIO" , Actio);
                  }
                  inputMap.put("I_PERNR" , Pernr);
                  inputMap.put("I_ESSOBJ" , EssObj);
                  inputMap.put("I_FLAG" , Flag);
                  inputMap.put("I_YEAR" , Year);
                  inputMap.put("I_APPRAISER" , Appraiser);
                  inputMap.put("I_GUBUN" , Gubun);
                  inputMap.put("I_BEGDA" , Begda);
                  inputMap.put("I_ENDDA" , Endda);
                  inputMap.put("I_ZAREA" , Zarea);
                  inputMap.put("I_ORGEH" , Orgeh);
                  inputMap.put("I_ESSID" , EssId);
                  executor.setInputParam(inputMap);
                  executor.setTableParam(TableNm[j], resultListU);
              }
              if (resultListD.size() > 0) {
                  if (Actio.equals("")) {
                      inputMap.put("I_ACTIO" , "D");
                  }else{
                      inputMap.put("I_ACTIO" , Actio);
                  }
                  inputMap.put("I_PERNR" , Pernr);
                  inputMap.put("I_ESSOBJ" , EssObj);
                  inputMap.put("I_FLAG" , Flag);
                  inputMap.put("I_YEAR" , Year);
                  inputMap.put("I_APPRAISER" , Appraiser);
                  inputMap.put("I_GUBUN" , Gubun);
                  inputMap.put("I_BEGDA" , Begda);
                  inputMap.put("I_ENDDA" , Endda);
                  inputMap.put("I_ZAREA" , Zarea);
                  inputMap.put("I_ORGEH" , Orgeh);
                  inputMap.put("I_ESSID" , EssId);
                  executor.setInputParam(inputMap);
                  executor.setTableParam(TableNm[j], resultListD);
              }
              resultListC.clear() ;
              resultListU.clear() ;
              resultListD.clear() ;
          }

          executor.invokeFunction();

          JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
          try{

              if(returnStructure.getString("TYPE").equals("E") ) {
                  throw new Exception(returnStructure.getString("MESSAGE"));
              }

          }catch(Exception se){
              throw new BizException(se.getMessage());    //error처리
          }

          executor.releaseClient();
      }
      /**
       * 멀티Table 멀티건처리 연말정산용 처리
       */
      public void sapSaveTax(String RfcNm, String TableNmS, List<GridData<HashMap>> gridData, Map<String, Object> inputParam) throws Exception {
          String[] TableNm = TableNmS.split(",");
          int size = gridData.size();

          List<Map<String, Object>> resultList = new ArrayList<Map<String, Object>>();

          JcoNewExecutor executor = new JcoNewExecutor(connector);
          executor.initClient("bqs");
          executor.initFunction(RfcNm);
          for(int j=0; j<size; j++) {
              int sizeSub = gridData.get(j).size();

              for(int i=0; i<sizeSub; i++) {
                  if(gridData.get(j).getStatusOf(i) == RowStatus.INSERT || gridData.get(j).getStatusOf(i) == RowStatus.UPDATE ||gridData.get(j).getStatusOf(i) == RowStatus.NORMAL) {
                      resultList.add(gridData.get(j).get(i));
                  }
              }
              if (resultList.size() > 0) {
                  if(TableNm[j].equals("ZHR_ESS_0541_YEA")) {
                      inputParam.put("I_ACTIO" , "U");
                  }
                  executor.setInputParam(inputParam);
                  executor.setTableParam(TableNm[j], resultList);
              }
              resultList.clear() ;
          }

          executor.invokeFunction();

          JCO.Structure returnStructure = executor.getStructure("ES_RETURN"); //return structure
          try{

              if(returnStructure.getString("TYPE").equals("E") ) {
                  throw new Exception(returnStructure.getString("MESSAGE"));
              }

          }catch(Exception se){
              throw new BizException(se.getMessage());    //error처리
          }

          executor.releaseClient();
      }
}