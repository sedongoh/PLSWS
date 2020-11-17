package idr.common.accessLog.controller;

import java.util.Map;
import java.util.Properties;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.accessLog.service.MaxCallCntLog;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : AccessLogController
 * Description :  AccessLog 처리를 위한 controller 클래스
 * Author :
 * Created Date :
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
public class MaxCallCntLogController {

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

    /**
     * <pre>
     *  화면에서 최대 transaction 수를 넘는 처리가 있을 경우 로깅한다.
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("writeMaxCallCnt.*")
    public void writeExcessAccessLog(BqsRequest request, BqsResponse response){
        Map<String,Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());

        if(StringUtil.getText(appProperties.get("bqs.accessLog.maxCallCntLog.useYn")).equals("true")){
            String log = StringUtil.getText(inputData.get("menuCd")); // menuCd, menuName, rowcount
            log += "^t" + StringUtil.getText(inputData.get("menuName"));
            log += "^t" + StringUtil.getText(inputData.get("rowcount"));
            log += "^t" + StringUtil.getText(inputData.get("svcAct"));
            MaxCallCntLog.getInstance().write( log );
        }
    }
}