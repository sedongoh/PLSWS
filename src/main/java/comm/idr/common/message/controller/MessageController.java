package idr.common.message.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.message.service.MessageService;
import idr.extend.config.Constants;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : MessageController
 * Description : 메시지 관리 Controller Class
 * Author : DWE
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
@RequestMapping("/message/*")
public class MessageController {

    @Autowired
    private MessageService service;

    /**
     * <PRE>
     * 메시지 조회
     * </PRE>
     * @author
     */
    @RequestMapping("getMessage.*")
    public void getMessage(BqsRequest request, BqsResponse response){
        Map<String, Object> paramMap = request.get("params", HashMap.class);
        paramMap.put("sysCd", Constants.sysCd);
        response.addSuccessMessage(service.getMessageByAjax(paramMap));
    }
}
