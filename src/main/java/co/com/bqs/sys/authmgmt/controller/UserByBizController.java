package com.bqs.sys.authmgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.authmgmt.service.UserByBizService;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.config.Constants;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : AuthByUserController
 * Description : Authorized By The User registration / modification / deletion of controller Class
 * Author : Jason PARK
 * Created Date : 2013-12-18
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
@RequestMapping("/sys/authMgmt/userByBiz/*")
public class UserByBizController {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(UserByBizController.class);

	@Autowired
	private UserByBizService service;

	/**
	 * <pre>
	 *  User List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveUserList.*")
	public void retrieveUserList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> userList = service.retrieveUserList(map);
		response.setList("ds_UserList", userList );

	}

	/**
	 * <pre>
	 *  Authorized By The User List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveUserByBizList.*")
	public void retrieveAuthByUserList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> userByBizList = service.retrieveUserByBizList(map);
		response.setList("ds_UserByBizList", userByBizList);

	}

	@RequestMapping("retrievePlantList.*")
	public void retrievePlantList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> plantList = service.retrievePlantList(map);
		response.setList("ds_PlantList", plantList);

	}

	@RequestMapping("retrieveFactoryList.*")
	public void retrieveFactoryList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> factoryList = service.retrieveFactoryList(map);
		response.setList("ds_FactoryList", factoryList);

	}


	/**
	 * <pre>
	 * Authorized By The User Save
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveUserByBiz.*")
	public void saveUserByBiz(BqsRequest request, BqsResponse response) {
		GridData<HashMap> userByBizList= request.getGridData("ds_UserByBizList", HashMap.class);
		service.saveUserByBiz(userByBizList);
	}
}
