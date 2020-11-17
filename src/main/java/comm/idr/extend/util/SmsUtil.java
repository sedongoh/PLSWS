package idr.extend.util;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

//import idr.common.sms.service.SmsService;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : 공통
 * 프로그램 : SmsUtil
 * 설      명 : SMS발송을 위한 Utility Class
 * 작 성 자 : IDR
 * 작성일자 : 2013-12-05
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 * 2013-12-07             최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
public class SmsUtil {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(SmsUtil.class);

    //private SmsService sms;

    private Map<String, Object> smsRslt;

    public SmsUtil() {
        //this.sms = new SmsService();
        this.smsRslt = new HashMap<String, Object>();
    }

    /**
     * <pre>
     * smsSendByThread
     * </pre>
     * @param smsInfo
     * @throws Exception
     */
    public void smsSendByThread(final Map<String, Object> smsInfo) throws Exception{
        new Thread() {

            public void run(){
                try{
                    List<Map<String, Object>> mData = new ArrayList<Map<String, Object>>();
                    mData.add(smsInfo);
                    //sms.sendSms(mData);
                    smsRslt.put("result", "SUCCESS");
                }catch(Exception e){
                    smsRslt.put("result", "FAILURE");
                    logger.debug(this.getClass().getName() + "." + "smsSendByThread()" + "=>" + e.getMessage());
                }
            }
        }.start();
    }

    /**
     * <pre>
     * getSmsRslt
     * </pre>
     * @return Returns the smsRslt.
     */
    public Map<String, Object> getSmsRslt(){
        return smsRslt;
    }

    /**
     * <pre>
     * sendSms
     * </pre>
     * @param Map<String, Object> mData (Map<String, Object> mData)
     * @return Returns the smsRslt.
     */
    public static Map<String, Object> sendSms(Map<String, Object> input){
        List<Map<String, Object>> mData = new ArrayList<Map<String, Object>>();
        mData.add(input);
        return sendSms(mData);
    }

    /**
     * <pre>
     * sendSms
     * </pre>
     * @param List<Map<String, Object>> mData (trPhone, trCallback, trMsg)
     * @return Returns the smsRslt.
     */
    public static Map<String, Object> sendSms(List<Map<String, Object>> mData){
        Map<String, Object> mResult = new HashMap<String, Object>();

        if(mData == null){
            mResult.put("result", "no phone number");
            return mResult;
        }

        SmsUtil smsUtil = new SmsUtil();

        for(int i = 0; i < mData.size(); i++){
            Map<String, Object> inputData = new HashMap<String, Object>();

            String jobType = mData.get(i).get(DaoUtil.IDR_CUD_FILTER_KEY).toString();
            if(jobType.equals("")){
                jobType = DaoUtil.IDR_CREATE_KEY; // INSERT
            }
            inputData.put(DaoUtil.IDR_CUD_FILTER_KEY, jobType);
            inputData.put("trSenddate", mData.get(i).get("trSenddate").toString()); // "" 즉시 발송 -> SYSDATE로 변환 (yyyymmddhh24miss)
            inputData.put("trSendstat", "0"); // message inserted to DB table
            inputData.put("trRsltstat", "00"); // 결과 수신 대기
            inputData.put("trPhone", mData.get(i).get("trPhone").toString());
            inputData.put("trCallback", mData.get(i).get("trCallback").toString());
            inputData.put("trMsg", mData.get(i).get("trMsg").toString());
            try{
                smsUtil.smsSendByThread(inputData);
                mResult.put(mData.get(i).get("trPhone").toString(), smsUtil.getSmsRslt());
                logger.debug(mData.get(i).get("trPhone").toString() + smsUtil.getSmsRslt());
            }catch(Exception e){
                mResult.put(mData.get(i).get("trPhone").toString(), smsUtil.getSmsRslt());
                logger.debug("sendSMS()" + "=>" + e.getMessage());
            }
        }
        return mResult;
    }
}
