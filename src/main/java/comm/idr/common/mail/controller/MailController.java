package idr.common.mail.controller;

import java.util.HashMap;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.basis.data.GridData;
import idr.common.mail.service.MailService;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;

/**
 * Mail 처리를 위한 Controller
 */
@Controller
@RequestMapping("/mail/*")
public class MailController {

    @Autowired
    private MailService service;
	/**
	 * <pre>
	 * Xplaform을 통한 메일전송
	 * </pre>
	 * @param map
	 */
    @RequestMapping("sendMail.*")
    public void sendMail(BqsRequest request, BqsResponse response) throws Exception{
		GridData<HashMap> data = request.getGridData("input1", HashMap.class);
        service.sendMail(data);
    }
	/**
	 * <pre>
	 * Xplaform을 통한 메일전송
	 * </pre>
	 * @param map
	 */
    @RequestMapping("sendMail2.*")
    public void sendMail2(BqsRequest request, BqsResponse response) throws Exception{
        GridData<HashMap> data = request.getGridData("input1", HashMap.class);
        service.sendMail2(data);
    }
}