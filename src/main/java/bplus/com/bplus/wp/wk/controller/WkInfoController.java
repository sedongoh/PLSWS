package com.bplus.wp.wk.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bplus.wp.wk.service.WkInfoService;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : WkPrcssBscController
 * Description : 작업기본정보 등록/수정/삭제를 위한 controller 클래스
 * Author : Jason.
 * Created Date : 2017-03-17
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
@RequestMapping("/wp/wk/*")
public class WkInfoController {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(WkInfoController.class);

	@Autowired
	private WkInfoService service;

	/**
	 * <pre>
	 *  작업기본관리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWorkInfo.*")
	public void retrieveWorkInfo(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_WorkInfoList = service.retrieveWorkInfo(map);
		response.setList("ds_WorkInfoList", ds_WorkInfoList);

	}

	/**
	 * <pre>
	 *  작업기본관리 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveWorkInfo.*")
	public void saveWorkInfo(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> ds_WorkInfoList= request.getGridData("ds_WorkInfoList", HashMap.class);
		service.saveWorkInfo(ds_WorkInfoList);

	}

	/**
	 * <pre>
	 *  작업기본관리 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveWorkInfoVer.*")
	public void saveWorkInfoVer(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> ds_WorkInfoListVer= request.getGridData("ds_WorkInfoListVer", HashMap.class);
		service.saveWorkInfoVer(ds_WorkInfoListVer, map);

	}
}
