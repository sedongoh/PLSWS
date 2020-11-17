package com.bqs.sys.usermgmt.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.usermgmt.service.ApprReqService;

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
 * Program Name : UserController
 * Description : User registration / modification / deletion of controller Class
 * Author : Jason PARK
 * Created Date : 2013-12-20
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
@RequestMapping("/sys/userMgmt/apprReq/*")
public class ApprReqController {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(ApprReqController.class);

	@Autowired
	private ApprReqService service;

	/**
	 * <pre>
	 *  Organization List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveApprReq.*")
	public void saveApprReq(BqsRequest request, BqsResponse response) {
		GridData<HashMap> ds_ReqList = request.getGridData("ds_ReqList", HashMap.class);
		GridData<HashMap> ds_ApprGridList= request.getGridData("ds_ApprGridList", HashMap.class);

		if (!service.saveApprReq(ds_ReqList, ds_ApprGridList)) {
			response.addSuccessMessage("이미 결재 중입니다.");
		}
	}

	@RequestMapping("saveSelfApprReq.*")
	public void saveSelfApprReq(BqsRequest request, BqsResponse response) {
		GridData<HashMap> ds_ReqList = request.getGridData("ds_ReqList", HashMap.class);
		//GridData<HashMap> ds_ApprGridList= request.getGridData("ds_ApprGridList", HashMap.class);

		if (!service.saveSelfApprReq(ds_ReqList)) {
			response.addSuccessMessage("이미 결재 중입니다.");
		}
	}


	//결재취소
	@RequestMapping("cancelAppr.*")
	public void cancelAppr(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		service.cancelAppr(map);
	}

	//결재 승인 및 반려처리
	@RequestMapping("processAppr.*")
	public void processAppr(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		service.processAppr(map);
	}


//	@RequestMapping("retrieveChkApprReq.*")
//	public void retrieveOrgDrop(BqsRequest request, BqsResponse response) {
//
//		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
//		List<Map<String, Object>> orgDrop = service.retrieveOrgDrop(map);
//		response.setList("ds_OrgDrop", orgDrop );
//
//	}


}
