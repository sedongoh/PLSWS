package idr.common.seed.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.basis.integration.sap.JcoConnector;
import idr.common.utils.MailUtil;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 :
 * 프로그램 : Seed
 * 설 명 : SAP 전자고지 Seed 로 만들기 위한 service 클래스
 * 작 성 자 :
 * 작성일자 :
 * 수정이력
 * --------------------------------------------------------------
 * 수정일                          이 름          사유
 * --------------------------------------------------------------
 *
 * --------------------------------------------------------------
 * </pre>
 * @version 1.0
 *
 */
@Service
public class SeedService {
    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

    //@Autowired
    private JcoConnector connector;

    @Autowired
    private MailUtil mailUtil;

    private static String sgm = "|";
    private static String nm = "\n";
    /**
     * 조회
     * @param parameter
     * @return
     * @throws Exception
     */
    public List<Map<String, Object>> rfcToseed(Map<String, Object> requestMap) throws Exception {
        List<Map<String, Object>> resultSeedList = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultReturnList = new ArrayList<Map<String, Object>>();
//
//        String filePathSeed = "C:/seed/";
//        String emailAddr = "chocopka@gmail.com" ;
//        String Contents = "Contents" ;
//        new File("C:/seed/").mkdirs();
//
//        FileOutputStream fosSeed = null;
//        BufferedOutputStream bosSeed = null;
//        PrintStream outSeed = null;
//
//        Map<String, Object> inputMap = new HashMap<String, Object>();
//
//        JcoNewexecutor executor = new JcoNewexecutor(connector);
//
//        try{
//            executor.initClient("bqs");
//            executor.initFunction("Z_SD_INTERFACE_0009");
//            executor.setInputParam(requestMap);
//            executor.invokeFunction();
//
//            if(executor.getOutputValue("E_RETURN").equals("F") ) {
//                throw new Exception(executor.getOutputValue("E_MSG"));
//             }
//
//            if(executor.getOutputValue("EMAIL").equals("") ) {
//                throw new Exception("Is not Email Address");
//             }
//
//            if(executor.getOutputValue("FILENM").equals("") ) {
//                throw new Exception("Is not Attach File Name");
//             }
//            resultSeedList = executor.getResultMultiData("T_CONTENTS");
//
////            JCO.Structure returnStructure = executor.getStructure("T_CONTENTS"); //return structure
//
////            Map<String, Object> conts = new HashMap<String, Object>();
////
////            conts.put("CONTENTS", returnStructure.getString("CONTENTS"));
////            resultSeedList.add(0, conts);
//
//            filePathSeed = filePathSeed+executor.getOutputValue("FILENM"); //return structure
//            emailAddr = executor.getOutputValue("EMAIL"); //return structure
//
//            Map<String, Object> attachs = new HashMap<String, Object>();
//            attachs.put("fileList", filePathSeed);
//
//            inputMap.put("fromMailId", "chocopka@gmail.com") ;
//            inputMap.put("mailId", emailAddr) ;
//            inputMap.put("mailSubject", "전자고지") ;
//            inputMap.put("htmlBody", "전자고지") ;
//            inputMap.put("attachs", attachs);   // 첨부파일
//
//            String sourceData = "" ;
//            String encyptData = "" ;
//            String decryptData = "" ;
//            String strSeed = "" ;
//            byte[] key = new byte[32];
//            for( int k = 0; k < key.length; k++ ) {
//                key[k] = (byte)k;
//            }
//            //암호화
//            for(int i=0; i<resultSeedList.size(); i++){
//                //내용
//                sourceData = StringUtil.getText(resultSeedList.get(i).get("CONTENTS"));
//                encyptData = Seed128Cipher.encrypt(sourceData, key, null);
//                decryptData = Seed128Cipher.decrypt(encyptData, key, null);
//
//              //Seed 파일 만들기
//                strSeed += StringUtil.getText(encyptData); // 전자고지내용
//
//                //자료확인을 위해 List Map으로 자료 전송한다.
//                Map<String, Object> retrieveMap = new HashMap<String, Object>();
//                retrieveMap.put("sourceData", sourceData);
//                retrieveMap.put("encyptData", encyptData);
//                retrieveMap.put("decryptData", decryptData);
//                retrieveMap.put("strSeed", strSeed);
//                resultReturnList.add(0, retrieveMap);
//            }
//            //Seed File Write
//            fosSeed = new FileOutputStream(filePathSeed, false);
//            bosSeed = new BufferedOutputStream(fosSeed);
//            outSeed = new PrintStream(bosSeed, true);
//            outSeed.write(strSeed.getBytes());
//            outSeed.flush();
//        }catch(Exception se){
//            throw new BizException(se.getMessage());
//
//        }finally{
//            try{
//                if(fosSeed != null) fosSeed.close();
//                if(bosSeed != null) bosSeed.close();
//                if(outSeed != null) outSeed.close();
//            }catch(Exception se){
//                throw new BizException(se.getMessage());
//            }
//        }
////        executor.releaseClient();
//        mailUtil.sendMail(inputMap);
        return resultReturnList ;
    }
}
