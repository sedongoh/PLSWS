package com.bqs.sys.sysmgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.sysmgmt.service.RptMngService;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : MenuFormController
 * Description : 메뉴 등록/수정/삭제를 위한 controller 클래스
 * Author : Jun.
 * Created Date : 2013-12-10
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 * @author jun
 * @version 1.0
 */
@Controller
@RequestMapping("/sys/sysMgmt/rptMng/*")
public class RptMngController {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(RptMngController.class);

	@Autowired
	private RptMngService service;

	/**
	 * <pre>
	 *  메뉴 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveRptMngD.*")
	public void retrieveRptMngD(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> rptMngD = service.retrieveRptMngD(map);
		response.setList("ds_RptMngD", rptMngD);

	}

	/**
	 * <pre>
	 *  메뉴 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveRptMngM.*")
	public void retrieveRptMngM(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> rptMngM = service.retrieveRptMngM(map);
		response.setList("ds_RptMngM", rptMngM);

	}

	@RequestMapping("retrieveRptMngData.*")
	public void retrieveRptMngData(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> rptMngData = service.retrieveRptMngData(map);
		response.setList("ds_RptMngData", rptMngData);

	}
}
