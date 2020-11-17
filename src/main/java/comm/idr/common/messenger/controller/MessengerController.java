package idr.common.messenger.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.messenger.service.MessengerService;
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
@RequestMapping("/messenger/*")
public class MessengerController {

    @Autowired
    private MessengerService service;

    /**
     * <PRE>
     * 메시지 조회
     * </PRE>
     * @author
     */
    @RequestMapping("getMessenger.*")
    public void getMessage(BqsRequest request, BqsResponse response){
        
        service.sendTestMessage();
        
        response.setViewName("/jsp/dummy.jsp");
    }
}
