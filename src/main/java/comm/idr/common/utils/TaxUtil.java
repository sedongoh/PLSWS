package idr.common.utils;

import java.io.FileInputStream;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import javax.annotation.PostConstruct;

import org.apache.xpath.XPathAPI;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;
import org.w3c.dom.Document;
import org.w3c.dom.NamedNodeMap;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;
import org.w3c.dom.traversal.NodeIterator;

/*
 * ------------------------------------------------------------------------------
 * ----------------------------------------------------------------------------
 */
import PDFExport.ezPDFExportFile;
import idr.extend.util.LogUtil;
import idr.extend.util.StringUtil;
import idr.extend.util.XmlUtil;
import etiming.astdts.apl3161.CertVerifyConst;
import etiming.astdts.apl3161.TSSPdfTSTValidator;

@Service
public class TaxUtil {

    private static Logger logger = LoggerFactory.getLogger(TaxUtil.class);

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

    @PostConstruct
    public void init(){
        /*try {
            String cacertPath = StringUtil.getText(appProperties.get("bqs.tax.auth.path"));
            TSSPdfTSTValidator.init(cacertPath, CertVerifyConst.NONE, null);
        } catch(Exception e) {
            logger.error(LogUtil.logFormat(this, e.getMessage()));
        }*/
    }

    /**
     * 파일 경로의 연말정산 PDF 파일 XML로 문자열로 반환한다.
     *
     * @param filePath : PDF 파일 경로
     * @param password : PDF 파일 비밀번호
     *
     * @return Map : XML을 파싱한 Map
     */
    public Map<String, Object> getDataToMap(String filePath, String password) throws Exception{

        Map<String, Object> result = new HashMap<String, Object>();

        String strXml = getDataToXml(filePath, password);

        Document doc = XmlUtil.parsing(strXml, "UTF-8", false);
        result.put("doc", getDocInfo(doc));
        result.put("form", getFormInfo(doc));

        return result;
    }

    /**
     * form_cd 하위의 데이터를 가져온다.
     *
     * @param map : 데이터 Map
     * @param formCd : 서식코드
     *
     * @return Map : XML을 파싱한 Map
     */
    public Map<String, Object> getDataToMapByFormCd(Map<String, Object> map, String code) throws Exception{

        Map<String, Object> result = new HashMap<String, Object>();

        List<Map<String, Object>> formList = (List<Map<String, Object>>)map.get("form");

        for(Map<String, Object> formMap : formList) {

            // 해당 form_code의 하위 데이터를 가져온다.
            if(((String)formMap.get("form_cd")).equals(code)) {
                result = formMap;
            }
        }

        return result;
    }

    /**
     * 특정 form_cd내의 man의 attribute를 가져온다.
     *
     * @param map : 데이터 Map
     * @param formCd : 서식코드
     *
     * @return Map : XML을 파싱한 Map
     */
    public List<Map<String, Object>> getManToMap(Map<String, Object> map, String code) throws Exception{

        List<Map<String, Object>> result = new ArrayList<Map<String, Object>>();
        Map<String, Object> formMap = getDataToMapByFormCd(map, code);

        if(formMap != null) {
            result = (List<Map<String, Object>>)formMap.get("man");
        }

        return result;
    }

    /**
     * 해당 form_cd의 인별 합산 급액을 가져온다.
     *
     * @param map : 데이터 Map
     * @param formCd : 서식코드
     *
     * @return Map : XML을 파싱한 Map
     */
    public List<Map<String, Object>> getDataToMapToSumByResid(Map<String, Object> map, String code) throws Exception{

        List<Map<String, Object>> result = new ArrayList<Map<String, Object>>();

        Map<String, Object> formMap = getDataToMapByFormCd(map, code);

        if(formMap != null) {
            List<Map<String, Object>> manList = (List<Map<String, Object>>)formMap.get("man");

            if(manList != null) {
                for(Map<String, Object> manMap : manList) {

                    Map<String, Object> newManMap = new HashMap<String, Object>();
                    String resid = StringUtil.getText(manMap.get("resid"));
                    String name =  StringUtil.getText(manMap.get("name"));
                    BigDecimal totalSum = new BigDecimal("0");

                    List<Map<String, Object>> dataList = (List<Map<String, Object>>)manMap.get("data");

                    for(Map<String, Object> dataMap : dataList) {
                        BigDecimal sum = new BigDecimal(StringUtil.getText(dataMap.get("sum")));
                        totalSum = totalSum.add(sum);
                    }

                    newManMap.put("resid", resid);
                    newManMap.put("name", name);
                    newManMap.put("totalSum", totalSum.toString());

                    result.add(newManMap);
                }
            }
        }

        return result;
    }

    /**
     * 해당 form_cd의 인별, 추가 조건 별로 합산된다.
     *
     * @param map : 데이터 Map
     * @param formCd : 서식코드
     * @param otherConditions : 특정 조건들(resid + 추가 조건 기준으로 합계가 출력된다.).
     *
     * @return Map : XML을 파싱한 Map
     */
    public List<Map<String, Object>> getDataToMapToSumByResidNOthers(Map<String, Object> map, String code, String [] otherConditions) throws Exception{

        List<Map<String, Object>> result = new ArrayList<Map<String, Object>>();

        Map<String, Object> formMap = getDataToMapByFormCd(map, code);

        if(formMap != null) {
            List<Map<String, Object>> manList = (List<Map<String, Object>>)formMap.get("man");

            if(manList != null) {
                for(Map<String, Object> manMap : manList) {

                    Map<String, Object> newManMap = new HashMap<String, Object>();
                    String resid = StringUtil.getText(manMap.get("resid"));
                    String name =  StringUtil.getText(manMap.get("name"));

                    List<Map<String, Object>> dataList = (List<Map<String, Object>>)manMap.get("data");
                    Map<String, BigDecimal> tempMap = new HashMap<String, BigDecimal>();
                    Map<String, Integer> cntMap = new HashMap<String, Integer>();

                    for(Map<String, Object> dataMap : dataList) {

                        BigDecimal sum = null;

                        // 데이터 하위에 sum이 있고..
                        if(dataMap.containsKey("sum")) {

                            // sum이 attribute와 value가 같이 들어 있는 경우가 있다.(장기주택저당차입금)
                            // 이경우에는 ddct(소득공제대상액)의 값을 sum해야 한다.
                            if(dataMap.get("sum") instanceof Map) {
                                Map<String, Object> sumMap = (Map)dataMap.get("sum");
                                sum = new BigDecimal(StringUtil.getText(sumMap.get("ddct")));
                            } else {
                                sum = new BigDecimal(StringUtil.getText(dataMap.get("sum")));
                            }
                        // 연금저축, 퇴직연금
                        } else if(dataMap.containsKey("ddct_bs_ass_amt")) {
                            sum = new BigDecimal(StringUtil.getText(dataMap.get("ddct_bs_ass_amt")));
                        // sume도 없고, ddct_bs_ass_amt도 없으면, 합계 금액을 0으로 처리한다.
                        } else if(dataMap.containsKey("sum") == false && dataMap.containsKey("ddct_bs_ass_amt") == false) {
                            sum = new BigDecimal("0");
                        }

                        // 임시 HashMap에 "busnid:tradeNm + otherConditions[]"로 key를 만들고,
                        // 기존 key가 있으면 해당 key의 sum에 Append 시킨다.
                        String key = "";
                        if(otherConditions != null) {
                            for(int i=0; i<otherConditions.length; i++) {

                                String condition = StringUtil.getText(dataMap.get(otherConditions[i]));

                                if(!key.equals(""))
                                    key += (":" + condition);
                                else
                                    key = condition;
                            }
                        }

                        if(tempMap.containsKey(key) == false) {
                            tempMap.put(key, sum);
                            cntMap.put(key, 1);
                        } else {
                            sum = sum.add(tempMap.get(key));
                            tempMap.put(key, sum);
                            int cnt = cntMap.get(key);
                            cnt++;
                            cntMap.put(key, cnt);
                        }
                    }

                    // Map의 데이터를 가져와서 List로 변환한다.
                    Iterator mapIter = tempMap.keySet().iterator();
                    while(mapIter.hasNext()){
                        Map<String, Object> covertMap = new HashMap<String, Object>();
                        String key = (String)mapIter.next();
                        String [] keys = key.split(":");

                        covertMap.put("resid", resid);
                        covertMap.put("name", name);
                        covertMap.put("totalSum", tempMap.get(key).toString());

                        if(otherConditions != null) {
                            for(int i=0; i<otherConditions.length; i++) {
                                covertMap.put(otherConditions[i], keys[i]);
                            }
                        }
                        covertMap.put("cnt", cntMap.get(key));
                        result.add(covertMap);
                    }

                }
            }
        }

        return result;
    }

    // SAP Map에서

    /**
     * 파일 경로의 연말정산 PDF 파일 XML로 문자열로 반환한다.
     *
     * @param filePath : PDF 파일 경로
     * @param password : PDF 파일 비밀번호
     *
     * @return String : PDF를 파싱한 XML 문자열
     */
    private String getDataToXml(String filePath, String password) throws Exception{

        String strXml = "";
        FileInputStream fis = null;

        try {

            fis = new FileInputStream(filePath);
            int size = fis.available();
            byte[] pdfBytes = new byte[size];
            int readCount = fis.read(pdfBytes);

            if(readCount > 0) {

                // 유효성 체크
                if(validationCheck(filePath, password).equals("")){

                    ezPDFExportFile pdf = new ezPDFExportFile();

                    byte[] buf  = pdf.NTS_GetFileBufEx(pdfBytes, password, "XML", false );
                    int ret = pdf.NTS_GetLastError();

                    if (ret == 1) {
                        strXml = new String(buf, "UTF-8");
                    } else {

                        String errorMsg = "";
                        if(ret == 0){
                            errorMsg = "연말정산간소화 표준 전자문서가 아닙니다.";
                        } else if(ret == -1){
                            errorMsg = "비밀번호가 틀립니다.";
                        } else if(ret == -2){
                            errorMsg = "PDF문서가 아니거나 손상된 문서입니다.";
                        } else {
                            errorMsg = "데이터 추출에 실패하였습니다.";
                        }

                        throw new Exception(errorMsg);
                    }
                }
            }

        } catch(Exception e) {
            logger.error(LogUtil.logFormat(this, e.getMessage()));
            throw e;
        } finally {
            if(fis != null)
                fis.close();
        }

        return strXml;
    }

    /**
     * 연말정산 PDF 파일을 검증한다.
     *
     * @param filePath : 검증 파일 경로
     * @param password : PDF 파일 비밀번호
     *
     * @return String : 에러 메시지
     */
    private String validationCheck(String filePath, String password) throws Exception{

        String errorMsg = "";

        try {

            FileInputStream fis = new FileInputStream(filePath);
            int size = fis.available();
            byte[] pdfBytes = new byte[size];
            fis.read(pdfBytes);

            int result = TSSPdfTSTValidator.validatorByte(pdfBytes,password, "");

            if(result != 0) {
                switch(result){
                    case 101:
                        errorMsg = "진본성 검증 초기화에 문제가 있습니다.";
                        break;
                    case 201:
                        errorMsg = "PDF문서가 아닙니다.";
                        break;
                    case 202:
                        errorMsg = "타임스탬프가 발급되지 않은 문서 입니다.";
                        break;
                    case 203:
                        errorMsg = "변조된 문서 입니다.";
                        break;
                    case 204:
                        errorMsg = "비밀번호가 틀립니다.";
                        break;
                    case 205:
                        errorMsg = "손상된 문서입니다.";
                        break;
                    case 301:
                        errorMsg = "토큰정보 추출에 문제가 있습니다.";
                        break;
                    case 302:
                        errorMsg = "미지원 토큰정보 입니다.";
                        break;
                    case 401:
                        errorMsg = "CRL 목록의 시간이 지났거나 파기 되었습니다.";
                        break;
                    default:
                        errorMsg = "알수없는 에러입니다.";
                        break;
                }

                throw new Exception(errorMsg);
            }

        } catch(Exception e) {
            errorMsg = "알수없는 에러입니다.";
            throw e;
        }

        return errorMsg;
    }

    /***
     * 연말정산 XML의 doc 데이터 가져온다.
     * @param doc
     * @return
     * @throws Exception
     */
    private Map<String, Object> getDocInfo(Document doc) throws Exception{
        Map<String, Object> result = new HashMap<String, Object>();

        NodeIterator nl = XPathAPI.selectNodeIterator(doc, "yesone/doc");
        Node childNode;

        // form 리스트 Append
        while((childNode = nl.nextNode()) != null){

            if(childNode.getNodeName().equals("#text"))
                continue;

            result = getNodeAttrNValue(childNode);
        }

        return result;
    }

    /***
     * 연말정산 XML의 form 데이터를 가져온다.
     * @param doc
     * @return
     * @throws Exception
     */
    private List<Map<String, Object>> getFormInfo(Document doc) throws Exception {

        List<Map<String, Object>> result = new ArrayList<Map<String, Object>>();

        NodeIterator formItr = XPathAPI.selectNodeIterator(doc, "yesone/form");
        Node formNode;

        // form Element 개수 만큼..
        while((formNode = formItr.nextNode()) != null){
            result.add(getNodeAttrNValue(formNode));
        }

        return result;
    }

    private Map<String, Object> getNodeAttrNValue(Node node) throws Exception {

        Map<String, Object> result = new HashMap<String, Object>();
        List<Map<String, Object>> list = new ArrayList<Map<String, Object>>();

        // Child Node의 Attribute를 Map에 저장한다.
        NamedNodeMap attr = node.getAttributes();

        if(attr.getLength() > 0) {

            Map<String, Object> attrMap = new HashMap<String, Object>();

            for(int j=0; j<attr.getLength(); j++) {
                attrMap.put(attr.item(j).getNodeName(), attr.item(j).getNodeValue());
            }

            result.putAll(attrMap);
        }

        NodeList childList = node.getChildNodes();
        int childListSize = childList.getLength();

        List<Map<String, Object>> amtList = null;

        // 현재 노드명이 data일 경우, amt List를 생성한다.
        if(node.getNodeName().equals("data")) {
            amtList = new ArrayList<Map<String, Object>>();
        }

        String nodeName = "";

        for(int i=0; i<childListSize; i++) {

            Node childNode = childList.item(i);

            if(childNode.getNodeName().equals("#text"))
                continue;

            nodeName = childNode.getNodeName();

            // Child Node의 값(Value)를 저장한다.

            // 마지막 노드 -> Map에 저장
            if(childNode.getChildNodes().getLength() == 1) {

                if(childNode.getNodeName().equals("amt")) {
                    //list.add(getNodeAttrNValue(childNode));
                    Map<String, Object> amt = new HashMap<String, Object>();
                    amt.put("amt", childNode.getFirstChild().getNodeValue());
                    NamedNodeMap amtAttr = childNode.getAttributes();
                    for(int j=0; j<amtAttr.getLength(); j++) {
                        amt.put(amtAttr.item(j).getNodeName(), amtAttr.item(j).getNodeValue());
                    }

                    if(amtList != null)
                        amtList.add(amt);

                // Child Node의 이름이 sum이고, attribute가 있을 경우.
                } else if(childNode.getNodeName().equals("sum") && childNode.getAttributes().getLength() > 0) {
                    Map<String, Object> sum = new HashMap<String, Object>();
                    sum.put("sum", childNode.getFirstChild().getNodeValue());
                    NamedNodeMap amtAttr = childNode.getAttributes();
                    for(int j=0; j<amtAttr.getLength(); j++) {
                        sum.put(amtAttr.item(j).getNodeName(), amtAttr.item(j).getNodeValue());
                    }

                    result.put(childNode.getNodeName(), sum);

                } else {
                    result.put(childNode.getNodeName(), childNode.getFirstChild().getNodeValue());
                }
            // 마지막 노드가 아니면 탐색하여 List로 Append
            } else if(childNode.getFirstChild() != null){
                list.add(getNodeAttrNValue(childNode));
            }

        }

        if(list.size() > 0)
            result.put(nodeName, list);

        if(amtList != null && amtList.size() > 0) {
            result.put("amt", amtList);
        }

        return result;
    }

}
