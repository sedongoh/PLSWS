package idr.common.openapi.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import idr.basis.integration.sap.JcoConnector;
import idr.basis.integration.sap.JcoNewExecutor;
import idr.extend.query.CommonDao;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 :
 * 프로그램 : CONTRACTNO
 * 설 명 : SAP OPENAPI 연동를 위한 service 클래스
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
public class CONTRACTNOSchService {

    /**
     * DB처리를 위한  공통 dao
     */
    @Autowired
    @Qualifier("mainDB")
    private CommonDao commonDao;

    //@Autowired
    private JcoConnector connector;

    /**
     * 조회
     * @param parameter
     * @return
     */

    @Scheduled(cron = "0 0 01 * * *") // seconds(0~59), minutes(0~59), hours(0~23), day of month(1~31), month(1~12), day of week(1~7 : 1-Sunday, 7-Saturday), years(optional)
    public void retrieveContractSch() {
        Map<String, Object> requestMap = new HashMap();
        System.out.println("############  retrieveContractSch !!  ############");
        List<Map<String, Object>> resultList = new ArrayList<Map<String, Object>>();
        List<Map<String, Object>> resultSqlList = new ArrayList<Map<String, Object>>();

        JcoNewExecutor executor = new JcoNewExecutor(connector);
        try{
            executor.initClient("bqs");
            executor.initFunction("Z_RT_CONTRACTNO_INFO");
            executor.setInputParam(requestMap);
            executor.invokeFunction();
            resultList = executor.getResultMultiData("T_OUTTAB");

            Map<String, Object> inputMap = new HashMap();
            commonDao.update("CONTRACTNO.deleteContract", inputMap);
            for(int i=0; i<resultList.size(); i++){
                inputMap = resultList.get(i) ;
                commonDao.update("CONTRACTNO.insertContract", inputMap);
            }
        }catch(Exception e){
            e.getMessage();
        }finally{
            executor.releaseClient();
        }
     }
}
