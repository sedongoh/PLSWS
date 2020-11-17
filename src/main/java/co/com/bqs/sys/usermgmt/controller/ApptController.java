package com.bqs.sys.usermgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.usermgmt.service.ApptService;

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
@RequestMapping("/sys/userMgmt/appt/*")
public class ApptController {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(ApptController.class);

	@Autowired
	private ApptService service;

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
		map.put("sysCd", Constants.sysCd);
		List<Map<String, Object>> userList = service.retrieveUserList(map);
		response.setList("ds_UserList", userList );

	}

	/**
	 * <pre>
	 *  Additional Position List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveApptList.*")
	public void retrieveApptList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		map.put("sysCd", Constants.sysCd);
		List<Map<String, Object>> apptList = service.retrieveApptList(map);
		response.setList("ds_ApptList", apptList);

	}

	/**
	 * <pre>
	 * Additional Position Save
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveAppt.*")
	public void saveAppt(BqsRequest request, BqsResponse response) {
		GridData<HashMap> apptList= request.getGridData("ds_ApptList", HashMap.class);
		service.saveAppt(apptList);
	}
}
