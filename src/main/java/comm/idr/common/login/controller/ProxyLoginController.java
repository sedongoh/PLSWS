package idr.common.login.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.login.service.ProxyLoginService;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : LocaleController
 * Description : Locale 관련 컨트롤러
 * Author : Jun.
 * Created Date : 2012.04.17
 * History :
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 * 2012.04.12    Jun.    최초  작성1
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */

@Controller
@RequestMapping("/login/*")
public class ProxyLoginController {

    @Autowired
    private ProxyLoginService proxyLoginService;

	/**
	 * <pre>
	 *  changeLocale
	 * </pre>
	 * @param request
	 * @param response
	 */

	@RequestMapping("proxyLoginCheck.*")
    public void proxyLoginCheck(BqsRequest request, BqsResponse response) throws Exception {

		Map<String,Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
		String flag = proxyLoginService.checkUser(inputData);
		
        StringBuilder sb = new StringBuilder();
        sb.append("<?xml version=\"1.0\" encoding=\"utf-8\"?>");
        sb.append("  <result>" + flag + "</result>");
        
		response.addParam("xml", sb.toString());

		response.setViewName("/jsp/xmlReturn.jsp");
    }
	@RequestMapping("proxyOn.*")
    public void proxyOn(BqsRequest request, BqsResponse response) throws Exception {

		Map<String,Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
		String flag = proxyLoginService.checkUser(inputData);
		response.addParam("flag", flag);
		response.addParam("userId", (String) inputData.get("P0"));
		
		if(inputData.get("type").equals("P")){
			response.addParam("openMenuCds", "GW0102");
		}else if(inputData.get("type").equals("R")){
			response.addParam("openMenuCds", "GW0105");
		}else if(inputData.get("type").equals("M")){
			response.addParam("openMenuCds", "GW0404");
		}
		
		response.setViewName("/jsp/comm/login/proxyLoginXpl.jsp");
		
    }
}
