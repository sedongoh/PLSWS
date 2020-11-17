package idr.common.accessLog.controller;

import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.accessLog.service.AccessLog;
import idr.common.accessLog.service.AccessLogService;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.iam.UserInfo;
import idr.extend.util.MapUtil;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class : Controller에 접근하는 Request를 로깅하기 위한 Controller Class
 *
 * Program Name : AccessLogController
 * Description :  AccessLog 처리를 위한 controller 클래스
 * Author : 홍두희
 * Created Date : 2012-12-05
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */

@Controller
@RequestMapping("/accessLog/*")
public class AccessLogController {

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

    @Autowired
    private AccessLogService service;


    //@Autowired
    //private ExtSrc extSrc;

    /**
     * <pre>
     *  Xplatform의 메뉴에서 발생된 Request에 대한 Access Log를 AccessLog Class를 이용해서
     *  파일에 저장한다.
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("writeAccessLog.*")
    public void writeAccessLog(BqsRequest request, BqsResponse response){
    	Map<String,Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
    	String fv_AccessLogData = "";
        if(StringUtil.getText(appProperties.get("bqs.accessLog.useYn")).equals("true")){ //Access Log 사용유무
            if(StringUtil.getText(inputData.get("gap")).equals("")) {
                String menuCd = StringUtil.getText(inputData.get("menuCd"));
                WebContext.getRequest().getSession().setAttribute("menuCd", menuCd);
                UserInfo.getUserInfo().setMenuCd(menuCd);

                fv_AccessLogData = AccessLog.getInstance().writeLog( "menu_Open" );
            } else {
                float frslt = ( Integer.parseInt(StringUtil.getText(inputData.get("gap"))) )/1000.0f;
                String strStartTime = StringUtil.getText(inputData.get("startTime"));
                String svcAct = StringUtil.getText(inputData.get("svcAct"));
                svcAct = svcAct.substring(0, svcAct.indexOf("$") + 1) + StringUtil.getText(inputData.get("rowcount"));
                fv_AccessLogData = AccessLog.getInstance().write( svcAct, strStartTime, Float.toString(frslt), "ui" );
            }
        }
        response.addParam("fv_AccessLogData", fv_AccessLogData);
    }

    /**
     * <pre>
     *  Xplatform의 메뉴에서 발생된 Request에 대한 Access Log를 AccessLog Class를 이용해서
     *  파일에 저장한다.
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("writeAccessLogForMenu.*")
    public void writeAccessLogForMenu(BqsRequest request, BqsResponse response){
        writeAccessLog(request, response);
    }

    /**
     * <pre>
     *  AccessLog Class를 이용해서 사용자 Session에 logStart를 true로 설정한다.
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("setLogStart.*")
    public void SetRecord(BqsRequest request, BqsResponse response){
        AccessLog.setLogStart();
    }

    /**
     * <pre>
     *  AccessLog Class를 이용해서 사용자 Session에 logStart를 false로 설정하고
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("setLogEnd.*")
    public void PrintScript(BqsRequest request, BqsResponse response){
        List list = AccessLog.getLogList();
        for(int i=0;i<list.size();i++) {
            AccessLog.getInstance().write(list.get(i).toString());
        }
        AccessLog.setLogEnd();

        /**
         * 로깅 대상에 대한 로깅정보가 저장되는 List를 생성한다.
         */
       /* ExtInfo extInfo = ExtInfoLog.getInstance().get();
        log(extInfo.getUiXplList());
        log(extInfo.getCtrlSrcList());
        log(extInfo.getTabList());*/

        /**
         * 로깅된 정보를 초기화(Null) 한다.
         */
        //ExtInfoLog.getInstance().refresh();
   }

    /**
     * 로그정보를 CO_SRC_ANALY Table에 저장하고
     * System.out 으로 출력한다.
     *
     * @param mData
     */
    public void log(List<Map<String, Object>> mData){
        MapUtil.fillColValue(mData, "inputCls", "L");
        //CO_SRC_ANALY Table에 로그정보를 저장한다.
        //extSrc.insertExtSrc(mData);

        //로그정보를 System.out 으로 출력한다.
        Iterator dataIterator = mData.iterator();
        while(dataIterator.hasNext()){
           String log = "";
            Map<String, Object> data = (Map<String, Object>)dataIterator.next();
            Set dataKeySet = data.keySet();
            Iterator dataIterator2 = dataKeySet.iterator();
            while(dataIterator2.hasNext()){
                String dataKey = dataIterator2.next().toString();
                log += StringUtil.getText(data.get(dataKey)) + ",";
            }
            log = log.substring(0, log.length() - 1);
            System.out.println(log);
        }
    }

    /***
     * 해당 일자의 로그 파일을 반환한다.
     * @param request
     * @param response
     */
    @RequestMapping("downloadAccessLog.*")
    public void downloadAccessLog(BqsRequest request, BqsResponse response){

    	Map<String,Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
    	String result = AccessLog.downloadAccessLog(inputData, appProperties);
    	response.setViewName(result);
    }
}