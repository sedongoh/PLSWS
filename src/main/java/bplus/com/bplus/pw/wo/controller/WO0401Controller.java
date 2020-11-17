package com.bplus.pw.wo.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bplus.pw.wo.service.WO0401Service;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : WO0401Controller
 * Description : 수기작업결과 등록/수정/삭제를 위한 controller 클래스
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
@RequestMapping("/pw/wo/*")
public class WO0401Controller {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(WO0401Controller.class);

	@Autowired
	private WO0401Service service;

	/**
	 * <pre>
	 *  기술문서 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWO0401Tree.*")
	public void retrieveWO0401Tree(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> wo0401List = service.retrieveWO0401Tree(map);
		response.setList("ds_WO0401Tree", wo0401List);

	}

	@RequestMapping("retrieveWO0401List.*")
	public void retrieveWO0401List(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> wo0401List = service.retrieveWO0401List(map);
		response.setList("ds_WO0401List", wo0401List);
	}


	@RequestMapping("saveWO0401.*")
	public void saveWO0401(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> wo0401List= request.getGridData("ds_WO0401List", HashMap.class); //설계상세 정보;

		service.saveWO0401(wo0401List);
		//List<Map<String, Object>> rslWO0401List = service.retrieveWO0401Tree(map);
		//response.setList("ds_WO0401Tree", rslWO0401List);
	}
}
