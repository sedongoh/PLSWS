package com.bqs.sys.usermgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.usermgmt.service.OrgService;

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
 * Program Name : ApptController
 * Description : Additional Position registration / modification / deletion of controller Class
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
@RequestMapping("/sys/userMgmt/org/*")
public class OrgController {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(OrgController.class);

	@Autowired
	private OrgService service;

	/**
	 * <pre>
	 *  User List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveOrgTree.*")
	public void retrieveOrgTree(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> orgTree = service.retrieveOrgTree(map);
		response.setList("ds_OrgTree", orgTree);

	}

	/**
	 * <pre>
	 *  Additional Position List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveOrgList.*")
	public void retrieveOrgList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> orgList = service.retrieveOrgList(map);
		response.setList("ds_OrgList", orgList);

	}

	/**
	 * <pre>
	 * Additional Position Save
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveOrg.*")
	public void saveOrg(BqsRequest request, BqsResponse response) {
		GridData<HashMap> orgList= request.getGridData("ds_OrgList", HashMap.class);
		service.saveOrg(orgList);
	}
}
