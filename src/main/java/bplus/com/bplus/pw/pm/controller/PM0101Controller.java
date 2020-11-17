package com.bplus.pw.pm.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bplus.pw.pm.service.PM0101Service;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : PM0101Controller
 * Description : THING관리작성를 위한 controller 클래스
 * Author : jit13.
 * Created Date : 2020-10-19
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
@RequestMapping("/pw/pm/*")
public class PM0101Controller {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(PM0101Controller.class);

	@Autowired
	private PM0101Service service;

	/**
	 * <pre>
	 *  THING관리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrievePM0101.*")
	public void retrievePM0101(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_PM0101List = service.retrievePM0101(map);
		response.setList("ds_PM0101List", ds_PM0101List);
	}

	/**
	 * <pre>
	 *  미등록 THING관리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrievePM0101Not.*")
	public void retrievePM0101Not(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_PM0101List = service.retrievePM0101Not(map);
		response.setList("ds_PM0101List", ds_PM0101List);
	}

	/**
	 * <pre>
	 *  관리이력 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrievePM0101Sub.*")
	public void retrievePM0101Sub(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_PM0101Sub01List = service.retrievePM0101Sub(map);
		response.setList("ds_PM0101Sub01List", ds_PM0101Sub01List);
	}

	@RequestMapping("retrievePM0101Sub02.*")
	public void retrievePM0101Sub02(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_PM0101Sub02List = service.retrievePM0101Sub02(map);
		response.setList("ds_PM0101Sub02List", ds_PM0101Sub02List);
	}

	@RequestMapping("retrievePM0101Sub03.*")
	public void retrievePM0101Sub03(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_PM0101Sub03List = service.retrievePM0101Sub03(map);
		response.setList("ds_PM0101Sub03List", ds_PM0101Sub03List);
	}


	/**
	 * <pre>
	 *  점검목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("savePM0101List.*")
	public void savePM0101List(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> ds_PM0101List = request.getGridData("ds_PM0101List", HashMap.class);
		service.savePM0101List(ds_PM0101List);

	}

}
