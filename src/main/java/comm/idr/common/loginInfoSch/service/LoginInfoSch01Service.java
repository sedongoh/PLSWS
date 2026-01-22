package idr.common.loginInfoSch.service;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;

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
import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.util.DateUtil;

import java.sql.Date;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 :
 * 프로그램 : LoginInfoSch
 * 설 명 : SAP 공통코드 연동를 위한 service 클래스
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
public class LoginInfoSch01Service {

    @Autowired
    @Qualifier("mainDB")
    private CommonDao dao;

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

    //@Autowired
    private JcoConnector connector;

    @Autowired
    private RefreshService service;

    @Autowired
    private CacheReloadService cacheReloadService;

//    @Scheduled(cron = "0 50 04 * * *") // seconds(0~59), minutes(0~59), hours(0~23), day of month(1~31), month(1~12), day of week(1~7 : 1-Sunday, 7-Saturday), years(optional)
//    public void retrieveCommSch01() {
//
//        //System.out.println("############  retrieveCommSch01 Schedule !!  ############");
//        List<Map<String, Object>> resultCommList = new ArrayList<Map<String, Object>>();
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
//                    insertMap = resultCommList.get(i) ;
//                    //공통코드 Merge
//                    dao.update("LoginInfoSch.createComGrpCd", insertMap);       //공통코드 Group
//                    dao.update("LoginInfoSch.createComCd", insertMap);          //공통코드 Code
//                }
//            }
//
//            //Server Cache Refresh
//            //service.refreshCache(WebContext.getRequest(), WebContext.getResponse());
//
//            Map<String, Object> input = new HashMap<String, Object>();
//            input.put("types", "code");
//            cacheReloadService.refreshInfos(new StringBuffer(), input);
//
//        }catch(Exception se){
//            throw new BizException(se.getMessage());
//        } finally {
//            executor.releaseClient();
//        }
//    }
//
//    @Scheduled(cron = "0 50 03 * * *") // seconds(0~59), minutes(0~59), hours(0~23), day of month(1~31), month(1~12), day of week(1~7 : 1-Sunday, 7-Saturday), years(optional)
//    public void retrieveCharge() {
//
//        //System.out.println("############  retrieveCharge Schedule !!  ############");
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
//            dao.update("LoginInfoSch.deleteCharge", insertMap);       //담당자삭제
//            //공통코드
//            for(int i=0; i<resultChargeList.size(); i++){
//                    insertMap = resultChargeList.get(i) ;
//                    //공통코드 Merge
//                    dao.update("LoginInfoSch.createCharge", insertMap);       //공통코드 Group
//            }
//        }catch(Exception se){
//            throw new BizException(se.getMessage());
//        }
//        executor.releaseClient();
//    }
	public String getLastDateOfMonth() throws Exception {
        Calendar cal = Calendar.getInstance();
        String yyyyMMdd = DateUtil.getCurrentDateString() ;
        yyyyMMdd = DateUtil.addDays( yyyyMMdd , -1 );
		String year = yyyyMMdd.substring(0,4);
		String month = yyyyMMdd.substring(4,6);

		cal.set(Integer.parseInt(year),Integer.parseInt(month)-1,1);
		String lastDay = year+month+Integer.toString(cal.getActualMaximum(Calendar.DAY_OF_MONTH));
		return lastDay;
	}
}
