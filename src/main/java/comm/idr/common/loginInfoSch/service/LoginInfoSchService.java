package idr.common.loginInfoSch.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.sap.mw.jco.JCO;

import idr.basis.integration.sap.JcoConnector;
import idr.basis.integration.sap.JcoNewExecutor;
import idr.common.refresh.service.RefreshService;
import idr.common.refresh.service.support.CacheReloadService;
import idr.extend.core.exception.BizException;
import idr.extend.query.CommonDao;
import idr.extend.security.SecurityUtil;
import idr.extend.util.DateUtil;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 :
 * 프로그램 : LoginInfoSch
 * 설 명 : SAP 사용자, 조직, 겸직, 권한 연동를 위한 service 클래스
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
public class LoginInfoSchService {

    @Autowired
    @Qualifier("mainDB")
    private CommonDao dao;

    //@Autowired
    private JcoConnector connector;

    @Autowired
    private RefreshService service;

    @Autowired
    private CacheReloadService cacheReloadService;


    /**
     * 조회
     * @param parameter
     * @return
     * @throws Exception
     */
    public List<Map<String, Object>> retrieveLoginInfo(Map<String, Object> requestMap) {
        //System.out.println("############  retrieveLoginInfo Controller !!  ############");

        List<Map<String, Object>> resultUserList = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultApptList = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultOrgList = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultAuthList = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultSqlList = new ArrayList<Map<String, Object>>();

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        try{

            Map<String, Object> inputMap = new HashMap();
            String toDate = DateUtil.getCurrentDateString();
            inputMap.put("I_ACTIO" , "R");           //R : 조회, C : 신규, U : 수정, D : 삭제
            inputMap.put("I_BEGDA" , toDate);           //조회일자

            executor.initClient("bqs");
            executor.initFunction("ZHR_ESS_MENU");
            executor.setInputParam(inputMap);
            resultSqlList = dao.queryForMapList("LoginInfoSch.retrieveEssMenuObj", requestMap);

            for(int i=0; i<resultSqlList.size(); i++){
                resultSqlList.get(i).put("NUM06", resultSqlList.get(i).get("menuCd"));
                resultSqlList.get(i).put("ZESSOBJ_T", resultSqlList.get(i).get("menuNm"));
                resultSqlList.get(i).put("USR_YN", resultSqlList.get(i).get("useYn"));
            }
            executor.setTableParam("T_ZTHR2041", resultSqlList);

            executor.invokeFunction();

            resultUserList = executor.getResultMultiData("T_USER");
            resultApptList = executor.getResultMultiData("T_ADJOB");
            resultOrgList = executor.getResultMultiData("T_ORGEH");
            resultAuthList = executor.getResultMultiData("T_AUTH");

            Map<String, Object> insertMap = new HashMap();
            Map<String, Object> insertApptMap = new HashMap();
            Map<String, Object> insertOrgMap = new HashMap();
            Map<String, Object> insertAuthMap = new HashMap();
            String pwd ;

            JCO.Structure returnStructure = executor.getStructure("ES_RETURN");

            if(returnStructure.getString("TYPE").equals("E") ) {
                throw new Exception(returnStructure.getString("MESSAGE"));
             }

            //일반 ESS권한 Close
//            dao.update("LoginInfoSch.updatePrivClose", insertMap);
            //사용자 권한 자동 입력
            for(int i=0; i<resultUserList.size(); i++){
                insertMap = resultUserList.get(i) ;
                pwd = StringUtil.getText(resultUserList.get(i).get("REGNO"));
                if(StringUtil.getText(resultUserList.get(i).get("PERNR")).equals("00013364")) {
                    pwd = pwd ;
                }
                if (pwd != null && pwd.length() > 0) {
                    insertMap.put("pwd", SecurityUtil.makeUniqueKey(pwd, "TripleDES")) ;
                }
                //사용자 Merge
                dao.update("LoginInfoSch.createUser", insertMap);
                //일반 ESS권한 Merge
                dao.update("LoginInfoSch.createPrivEss", insertMap);
                String mssYn = StringUtil.getText(resultUserList.get(i).get("MSS_YN")) ;

                //MSS권한 추후 진행
                if (StringUtil.getText(resultUserList.get(i).get("MSS_YN")).length() > 1) {
                    //첫자리 권한부여
                    if (StringUtil.getText(resultUserList.get(i).get("MSS_YN")).substring(0, 1).equals("A")) {
                        dao.update("LoginInfoSch.createPrivMss", insertMap);
                    }else if(StringUtil.getText(resultUserList.get(i).get("MSS_YN")).substring(0, 1).equals("B")) {
                        dao.update("LoginInfoSch.createPrivEss04", insertMap);
                    }
                    //둘째자리 권한부여
                    if (StringUtil.getText(resultUserList.get(i).get("MSS_YN")).substring(1, 2).equals("A")) {
                        dao.update("LoginInfoSch.createPrivEss02", insertMap);  //A-ESG0101 MBO입력화면조회 /ESH05 MSS정현원 현황 / ESH04 적임자검색
                    }else if (StringUtil.getText(resultUserList.get(i).get("MSS_YN")).substring(1, 2).equals("B")) {
                        dao.update("LoginInfoSch.createPrivEss01", insertMap);  //B : 사회공헌 활동 권한자인 경우 B를 둘째자리로 처리 (ESS 추가 권한)
                    }else if (StringUtil.getText(resultUserList.get(i).get("MSS_YN")).substring(1, 2).equals("C")) {
                        dao.update("LoginInfoSch.createPrivEss01", insertMap);
                        dao.update("LoginInfoSch.createPrivEss02", insertMap);
                    }

                    //세째자리 권한부여
                    if (StringUtil.getText(resultUserList.get(i).get("MSS_YN")).substring(2, 3).equals("A")) {
                        dao.update("LoginInfoSch.createPrivEss03", insertMap);
                    }
                }
            }
            //겸직 클리어 (Delete)
            dao.update("LoginInfoSch.deleteAppt", insertOrgMap);
            //겸직 자동 입력
            for(int i=0; i<resultApptList.size(); i++){
                insertApptMap = resultApptList.get(i) ;

                //겸직 Merge
                dao.update("LoginInfoSch.createAppt", insertApptMap);
            }
            //조직 클리어 (Delete)
            dao.update("LoginInfoSch.deleteOrg", insertOrgMap);
            //조직 자동 입력
            String a = "A" ;
            for(int i=0; i<resultOrgList.size(); i++){
                insertOrgMap = resultOrgList.get(i) ;
                //조직 Merge
                dao.update("LoginInfoSch.createOrg", insertOrgMap);
            }

            //ESS 메뉴별 사용유무
            for(int i=0; i<resultAuthList.size(); i++){
                insertAuthMap = resultAuthList.get(i) ;

                //ESS 메뉴별 사용유무
                dao.update("LoginInfoSch.updateEssMenu", insertAuthMap);
            }


        }catch(Exception se){
            throw new BizException(se.getMessage());
        }
        executor.releaseClient();
        return resultUserList ;
    }

    /**
     * 조회
     * @param parameter
     * @return
     */

//
//
//    @Scheduled(cron = "0 30 05 * * *") // seconds(0~59), minutes(0~59), hours(0~23), day of month(1~31), month(1~12), day of week(1~7 : 1-Sunday, 7-Saturday), years(optional)
//    public void retrieveLoginInfoSch() {
//        //System.out.println("############  retrieveLoginInfoSch Schedule !!  ############");
//
//        List<Map<String, Object>> resultUserList = new ArrayList<Map<String, Object>>();
//        List<Map<String, Object>> resultApptList = new ArrayList<Map<String, Object>>();
//        List<Map<String, Object>> resultOrgList = new ArrayList<Map<String, Object>>();
//        List<Map<String, Object>> resultAuthList = new ArrayList<Map<String, Object>>();
//        List<Map<String, Object>> resultSqlList = new ArrayList<Map<String, Object>>();
//
//        JcoNewExecutor executor = new JcoNewExecutor(connector);
//        try{
//
//            Map<String, Object> inputMap = new HashMap();
//            String toDate = DateUtil.getCurrentDateString();
//            inputMap.put("I_ACTIO" , "R");           //R : 조회, C : 신규, U : 수정, D : 삭제
//            inputMap.put("I_BEGDA" , toDate);           //조회일자
//
//            executor.initClient("bqs");
//            executor.initFunction("ZHR_ESS_MENU");
//            executor.setInputParam(inputMap);
//            resultSqlList = dao.queryForMapList("LoginInfoSch.retrieveEssMenuObj", inputMap);
//
//            for(int i=0; i<resultSqlList.size(); i++){
//                resultSqlList.get(i).put("NUM06", resultSqlList.get(i).get("menuCd"));
//                resultSqlList.get(i).put("ZESSOBJ_T", resultSqlList.get(i).get("menuNm"));
//                resultSqlList.get(i).put("USR_YN", resultSqlList.get(i).get("useYn"));
//            }
//            executor.setTableParam("T_ZTHR2041", resultSqlList);
//
//            executor.invokeFunction();
//
//            resultUserList = executor.getResultMultiData("T_USER");
//            resultApptList = executor.getResultMultiData("T_ADJOB");
//            resultOrgList = executor.getResultMultiData("T_ORGEH");
//            resultAuthList = executor.getResultMultiData("T_AUTH");
//
//            Map<String, Object> insertMap = new HashMap();
//            Map<String, Object> insertApptMap = new HashMap();
//            Map<String, Object> insertOrgMap = new HashMap();
//            Map<String, Object> insertAuthMap = new HashMap();
//            String pwd ;
//
//            JCO.Structure returnStructure = executor.getStructure("ES_RETURN");
//
//            if(returnStructure.getString("TYPE").equals("E") ) {
//                throw new Exception(returnStructure.getString("MESSAGE"));
//             }
//
//            //일반 ESS권한 Close
//            dao.update("LoginInfoSch.updatePrivClose", insertMap);
//            //사용자 권한 자동 입력
//            for(int i=0; i<resultUserList.size(); i++){
//                insertMap = resultUserList.get(i) ;
//                pwd = StringUtil.getText(resultUserList.get(i).get("REGNO"));
//                if (pwd != null && pwd.length() > 0) {
//                    insertMap.put("pwd", SecurityUtil.makeUniqueKey(pwd, "TripleDES")) ;
//                }
//
//                //사용자 Merge
//                dao.update("LoginInfoSch.createUser", insertMap);
//                //일반 ESS권한 Merge
//                dao.update("LoginInfoSch.createPrivEss", insertMap);
//                String mssYn = StringUtil.getText(resultUserList.get(i).get("MSS_YN")) ;
//
//                //MSS권한 추후 진행
//                //첫자리 권한부여
//                if (StringUtil.getText(resultUserList.get(i).get("MSS_YN")).substring(0, 1).equals("A")) {  //첫자리가 'A'이면 MSS 권한부여
//                    dao.update("LoginInfoSch.createPrivMss", insertMap);
//                }else if(StringUtil.getText(resultUserList.get(i).get("MSS_YN")).substring(0, 1).equals("B")) {  //첫자리가 'B'이면 ESS 정현훤 현황
//                    dao.update("LoginInfoSch.createPrivEss04", insertMap);
//                }
//                //둘째자리 권한부여
//                if (StringUtil.getText(resultUserList.get(i).get("MSS_YN")).substring(1, 2).equals("A")) {
//                    dao.update("LoginInfoSch.createPrivEss02", insertMap);  //A-ESG0101 MBO입력화면조회 /ESH05 MSS정현원 현황 / ESH04 적임자검색
//                }else if (StringUtil.getText(resultUserList.get(i).get("MSS_YN")).substring(1, 2).equals("B")) {
//                    dao.update("LoginInfoSch.createPrivEss01", insertMap);  //B : 사회공헌 활동 권한자인 경우 B를 둘째자리로 처리 (ESS 추가 권한)
//                }else if (StringUtil.getText(resultUserList.get(i).get("MSS_YN")).substring(1, 2).equals("C")) {
//                    dao.update("LoginInfoSch.createPrivEss01", insertMap);
//                    dao.update("LoginInfoSch.createPrivEss02", insertMap);
//                }
//
//                //세째자리 권한부여
//                if (StringUtil.getText(resultUserList.get(i).get("MSS_YN")).substring(2, 3).equals("A")) {
//                    dao.update("LoginInfoSch.createPrivEss03", insertMap);
//                }
//            }
//            //겸직 클리어 (Delete)
//            dao.update("LoginInfoSch.deleteAppt", insertOrgMap);
//            //겸직 자동 입력
//            for(int i=0; i<resultApptList.size(); i++){
//                insertApptMap = resultApptList.get(i) ;
//
//                //겸직 Merge
//                dao.update("LoginInfoSch.createAppt", insertApptMap);
//            }
//            //조직 클리어 (Delete)
////            dao.update("LoginInfoSch.deleteOrg", insertOrgMap);
//            //조직 자동 입력
//            String a = "A" ;
//            for(int i=0; i<resultOrgList.size(); i++){
//                insertOrgMap = resultOrgList.get(i) ;
//                //조직 Merge
//                dao.update("LoginInfoSch.createOrg", insertOrgMap);
//            }
//
//            //ESS 메뉴별 사용유무
//            for(int i=0; i<resultAuthList.size(); i++){
//                insertAuthMap = resultAuthList.get(i) ;
//
//                //ESS 메뉴별 사용유무
//                dao.update("LoginInfoSch.updateEssMenu", insertAuthMap);
//            }
//
//
//        }catch(Exception se){
//            throw new BizException(se.getMessage());
//        }
//        executor.releaseClient();
//    }
//    /**
//     * 조회
//     * @param parameter
//     * @return
//     * @throws Exception
//     */
//    public List<Map<String, Object>> retrieveCommSch(Map<String, Object> requestMap) {
//
//        //System.out.println("############  retrieveCommSch Schedule !!  ############");
//        List<Map<String, Object>> resultCommList = new ArrayList<Map<String, Object>>();
//        List<Map<String, Object>> resultCommList1 = new ArrayList<Map<String, Object>>();
//        List<Map<String, Object>> resultChargeList = new ArrayList<Map<String, Object>>();
//
//        JcoNewExecutor executor = new JcoNewExecutor(connector);
//        try{
//
//            Map<String, Object> inputMap = new HashMap();
//            String toDate = DateUtil.getCurrentDateString();
//            inputMap.put("I_ACTIO" , "R");           //R : 조회, C : 신규, U : 수정, D : 삭제
//            inputMap.put("I_BEGDA" , toDate);           //조회일자
//
//            executor.initClient("bqs");
//            executor.initFunction("ZHR_ESS_MENU");
//            executor.setInputParam(inputMap);
//            executor.invokeFunction();
//
//            resultCommList = executor.getResultMultiData("T_COMMON");
//            resultChargeList = executor.getResultMultiData("T_ADMIN");
//
//            Map<String, Object> insertMap = new HashMap();
//
//            JCO.Structure returnStructure = executor.getStructure("ES_RETURN");
//
//            if(returnStructure.getString("TYPE").equals("E") ) {
//                throw new Exception(returnStructure.getString("MESSAGE"));
//             }
//
//            dao.update("LoginInfoSch.deleteComCd", insertMap);       //공통코드
//            dao.update("LoginInfoSch.deleteComGrpCd", insertMap);    //공통코드 Group
//            //공통코드
//            for(int i=0; i<resultCommList.size(); i++){
//                if(!resultCommList.get(i).get("COMCODE").equals("")) {
//                    resultCommList.get(i).put("ARRAYORD", i) ;
//                    if(resultCommList.get(i).get("COMFIELD").equals("ZSEQ")||resultCommList.get(i).get("COMFIELD").equals("ZDTYP")){
//                        insertMap = resultCommList.get(i) ;
//                    }else{
//                        insertMap = resultCommList.get(i) ;
//                    }
//                    //공통코드 Merge
//                    dao.update("LoginInfoSch.createComGrpCd", insertMap);       //공통코드 Group
//                    dao.update("LoginInfoSch.createComCd", insertMap);          //공통코드 Code
//                }
//            }
//
//
//            Map<String, Object> insertMap1 = new HashMap();
//            dao.update("LoginInfoSch.deleteCharge", insertMap1);       //담당자삭제
//            //공통코드
//            for(int i=0; i<resultChargeList.size(); i++){
//                    insertMap1 = resultChargeList.get(i) ;
//                    //공통코드 Merge
//                    dao.update("LoginInfoSch.createCharge", insertMap1);       //공통코드 Group
//            }
//
//            //Server Cache Refresh
//            //service.refreshCache(WebContext.getRequest(), WebContext.getResponse());
//            Map<String, Object> input = new HashMap<String, Object>();
//            input.put("type", "code");
//            cacheReloadService.refreshInfos(new StringBuffer(), input);
//
//        }catch(Exception se){
//            throw new BizException(se.getMessage());
//        } finally {
//            executor.releaseClient();
//        }
//
//        //Server Cache Refresh
//        //service.refreshCache(WebContext.getRequest(), WebContext.getResponse());
//
//        return resultCommList1 ;
//    }
//    /**
//     * 조회
//     * @param parameter
//     * @return
//     * @throws Exception
//     */
//    public List<Map<String, Object>> retrieveMBOSch(Map<String, Object> requestMap) {
//
//        //System.out.println("############  retrieveMBOSch Schedule !!  ############");
//        List<Map<String, Object>> resultMBOList = new ArrayList<Map<String, Object>>();
//
//        JcoNewExecutor executor = new JcoNewExecutor(connector);
//        try{
//
//            Map<String, Object> inputMap = new HashMap();
//            String toDate = DateUtil.getCurrentDateString().substring(0,4);
//            inputMap.put("I_ZYEAR" , toDate);           //조회일자
//
//            executor.initClient("bqs");
//            executor.initFunction("ZHR_APP_PERIOD_CHECK");
//            executor.setInputParam(inputMap);
//            executor.invokeFunction();
//
//            resultMBOList = executor.getResultMultiData("T_PERIOD");
//
//            Map<String, Object> insertMap = new HashMap();
//
//            JCO.Structure returnStructure = executor.getStructure("ES_RETURN");
//
//            if(returnStructure.getString("TYPE").equals("E") ) {
//                throw new Exception(returnStructure.getString("MESSAGE"));
//             }
//
////            //MBO SCH
////            for(int i=0; i<resultCommList.size(); i++){
////                if(!resultCommList.get(i).get("COMCODE").equals("")) {
////                    if(resultCommList.get(i).get("COMFIELD").equals("ZSEQ")||resultCommList.get(i).get("COMFIELD").equals("ZDTYP")){
////                        insertMap = resultCommList.get(i) ;
////                    }else{
////                        insertMap = resultCommList.get(i) ;
////                    }
////                    //공통코드 Merge
////                    dao.update("LoginInfoSch.createComGrpCd", insertMap);       //공통코드 Group
////                    dao.update("LoginInfoSch.createComCd", insertMap);          //공통코드 Code
////                }
////            }
//
//        }catch(Exception se){
//            throw new BizException(se.getMessage());
//        }
//        executor.releaseClient();
//
//        return resultMBOList ;
//    }
}
