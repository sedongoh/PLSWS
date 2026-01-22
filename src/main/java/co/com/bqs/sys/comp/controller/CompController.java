package com.bqs.sys.comp.controller;

import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.comp.service.CompService;

import idr.common.utils.CookieUtils;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.iam.UserInfo;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : CompController
 * Description : Common Component registration / modification / deletion of controller Class
 * Author : Jason PARK
 * Created Date : 2013-12-12
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 * @author Jason
 * @version 1.0
 */
@Controller
@RequestMapping("/sys/comp/comp/*")
public class CompController {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(CompController.class);

	@Autowired
	private CompService service;

	/**
	 * <pre>
	 *  Organization PopUp Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveCommOrg.*")
	public void retrieveCommOrg(BqsRequest request, BqsResponse response){
	    Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

	    map.put("loclCd", CookieUtils.readCookieValue(WebContext.getRequest(), "loclCd"));
	    map.put("decYn", UserInfo.getTitleInfo().get("decYn"));
	    map.put("orgnOrg", UserInfo.getOrgCd());
	    System.out.println("======== retrieveOrgTreeList - decYn :"+UserInfo.getTitleInfo().get("decYn"));

	    List<Map<String, Object>> CommOrgList = service.retrieveCommOrg(map);

		response.setList("ds_CommOrg", CommOrgList);
	}
	/**
	 * <pre>
	 *  Organization Tree PopUp Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveCommOrgTree.*")
	public void retrieveCommOrgTree(BqsRequest request, BqsResponse response){
	    Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

	    map.put("loclCd", CookieUtils.readCookieValue(WebContext.getRequest(), "loclCd"));
	    map.put("decYn", UserInfo.getTitleInfo().get("decYn"));
	    map.put("orgnOrg", UserInfo.getOrgCd());
	    System.out.println("======== retrieveOrgTreeList - decYn :"+UserInfo.getTitleInfo().get("decYn"));
	    List<Map<String, Object>> CommOrgList = service.retrieveCommOrgTree(map);

		response.setList("ds_CommOrg", CommOrgList);
	}

	/**
	 * <pre>
	 *  User PopUp Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveCommUser.*")
	public void retrieveCommUser(BqsRequest request, BqsResponse response){
	    Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

	    map.put("loclCd", CookieUtils.readCookieValue(WebContext.getRequest(), "loclCd"));
	    map.put("decYn", UserInfo.getTitleInfo().get("decYn"));
	    map.put("orgnOrg", UserInfo.getOrgCd());

	    List<Map<String, Object>> CommUserList = service.retrieveCommUser(map);

		response.setList("ds_CommUser", CommUserList);
	}

	/**
	 * <pre>
	 *  Employee PopUp Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveCommEmp.*")
	public void retrieveCommEmp(BqsRequest request, BqsResponse response){
	    Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

	    map.put("loclCd", CookieUtils.readCookieValue(WebContext.getRequest(), "loclCd"));
	    map.put("decYn", UserInfo.getTitleInfo().get("decYn"));
	    map.put("orgnOrg", UserInfo.getOrgCd());

	    List<Map<String, Object>> CommEmpList = service.retrieveCommEmp(map);

		response.setList("ds_CommEmp", CommEmpList);
	}

	/**
	 * <pre>
	 *  Employee PopUp Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveCommEmpAppt.*")
	public void retrieveCommEmpAppt(BqsRequest request, BqsResponse response){
	    Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

	    map.put("loclCd", CookieUtils.readCookieValue(WebContext.getRequest(), "loclCd"));
	    map.put("decYn", UserInfo.getTitleInfo().get("decYn"));
	    map.put("orgnOrg", UserInfo.getOrgCd());

	    List<Map<String, Object>> CommEmpList = service.retrieveCommEmpAppt(map);

		response.setList("ds_CommEmp", CommEmpList);
	}

	/**
	 * <pre>
	 *  Employee PopUp Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveCommUserAppt.*")
	public void retrieveCommUserAppt(BqsRequest request, BqsResponse response){
	    Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

	    map.put("loclCd", CookieUtils.readCookieValue(WebContext.getRequest(), "loclCd"));
	    map.put("decYn", UserInfo.getTitleInfo().get("decYn"));
	    map.put("orgnOrg", UserInfo.getOrgCd());

	    List<Map<String, Object>> CommEmpList = service.retrieveCommUserAppt(map);

		response.setList("ds_CommEmp", CommEmpList);
	}

	/**
	 * <pre>
	 *  Many Condition : Employee PopUp Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveCommEmpCon.*")
	public void retrieveCommEmpCon(BqsRequest request, BqsResponse response){
	    Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

	    map.put("loclCd", CookieUtils.readCookieValue(WebContext.getRequest(), "loclCd"));
	    map.put("decYn", UserInfo.getTitleInfo().get("decYn"));
	    map.put("orgnOrg", UserInfo.getOrgCd());

	    List<Map<String, Object>> CommEmpList = service.retrieveCommEmpCon(map);

		response.setList("ds_CommEmp", CommEmpList);
	}

	/**
	 * <pre>
	 *  User PopUp Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveUserDs.*")
	public void retrieveUserDs(BqsRequest request, BqsResponse response){
	    Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

	    List<Map<String, Object>> UserDs = service.retrieveUserDs(map);

		response.setList("ds", UserDs);
	}

}
