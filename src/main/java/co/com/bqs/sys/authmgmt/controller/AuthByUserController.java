package com.bqs.sys.authmgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.authmgmt.service.AuthByUserService;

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
@RequestMapping("/sys/authMgmt/authByUser/*")
public class AuthByUserController {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(AuthByUserController.class);

	@Autowired
	private AuthByUserService service;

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
	 *  User List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrievePrivList.*")
	public void retrievePrivList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> privList = service.retrievePrivList(map);
		response.setList("ds_PrivList", privList );

	}

	/**
	 * <pre>
	 *  Authorized By The User List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAuthByPrivList.*")
	public void retrieveAuthByPrivList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		map.put("sysCd", Constants.sysCd);
		List<Map<String, Object>> authByPrivList = service.retrieveAuthByPrivList(map);
		response.setList("ds_AuthByPrivList", authByPrivList);

	}

	/**
	 * <pre>
	 *  Authorized By The User List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAuthByUserList.*")
	public void retrieveAuthByUserList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		map.put("sysCd", Constants.sysCd);
		List<Map<String, Object>> authByUserList = service.retrieveAuthByUserList(map);
		response.setList("ds_AuthByUserList", authByUserList);

	}

	/**
	 * <pre>
	 *  Authorized By The User List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAuthComboList.*")
	public void retrieveAuthComboList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		map.put("sysCd", Constants.sysCd);
		List<Map<String, Object>> ds_PrivCd = service.retrieveAuthComboList(map);
		response.setList("ds_PrivCd", ds_PrivCd);

	}

	/**
	 * <pre>
	 * Authorized By The User Save
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveAuthByUser.*")
	public void saveAuthByUser(BqsRequest request, BqsResponse response) {
		GridData<HashMap> authByUserList= request.getGridData("ds_AuthByUserList", HashMap.class);
		service.saveAuthByUser(authByUserList);
	}
}
