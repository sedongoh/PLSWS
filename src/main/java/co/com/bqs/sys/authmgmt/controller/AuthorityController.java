package com.bqs.sys.authmgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.authmgmt.service.AuthorityService;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : AuthorityController
 * Description : Authority registration / modification / deletion of controller Class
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
@RequestMapping("/sys/authMgmt/authority/*")
public class AuthorityController {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(AuthorityController.class);

	@Autowired
	private AuthorityService service;

	/**
	 * <pre>
	 *  Privilege List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAuthorityList.*")
	public void retrieveAuthorityList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> authorityList = service.retrieveAuthorityList(map);
		response.setList("ds_AuthorityList", authorityList);

	}

	/**
	 * <pre>
	 * Privilege Save
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveAuthority.*")
	public void savePrivCd(BqsRequest request, BqsResponse response) {
		GridData<HashMap> authorityList= request.getGridData("ds_AuthorityList", HashMap.class);
		service.savePrivCd(authorityList);
	}
}
