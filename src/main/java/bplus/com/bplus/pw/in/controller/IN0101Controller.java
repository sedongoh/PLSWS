package com.bplus.pw.in.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bplus.pw.in.service.IN0101Service;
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
 * Program Name : IN0101Controller
 * Description : 점검데이터작성를 위한 controller 클래스
 * Author : jit13.
 * Created Date : 2019-07-12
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
@RequestMapping("/pw/in/*")
public class IN0101Controller {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(IN0101Controller.class);

	@Autowired
	private IN0101Service service;

	/**
	 * <pre>
	 *  점검데이터 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveIN0101.*")
	public void retrieveIN0101(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_IN0101List = service.retrieveIN0101(map);
		response.setList("ds_IN0101List", ds_IN0101List);
	}

	/**
	 * <pre>
	 *  점검항목 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveIN0101Sub.*")
	public void retrieveIN0101Sub(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_IN0101Sub01List = service.retrieveIN0101Sub(map);
		response.setList("ds_IN0101Sub01List", ds_IN0101Sub01List);
	}

	/**
	 * <pre>
	 *  점검일정 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveIN0101Sub2.*")
	public void retrieveIN0101Sub2(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_IN0101Sub02List = service.retrieveIN0101Sub2(map);
		response.setList("ds_IN0101Sub02List", ds_IN0101Sub02List);
	}

	/**
	 * <pre>
	 *  점검목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveIN0101List.*")
	public void saveIN0101List(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> ds_IN0101List= request.getGridData("ds_IN0101List", HashMap.class);
		GridData<HashMap> ds_IN0101Sub01List = request.getGridData("ds_IN0101Sub01List", HashMap.class);
		service.saveIN0101List(ds_IN0101List, ds_IN0101Sub01List);

	}

	/**
	 * <pre>
	 *  점검항목 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveIN0101ListSub.*")
	public void saveIN0101ListSub(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> ds_IN0101Sub01List = request.getGridData("ds_IN0101Sub01List", HashMap.class);
		service.saveIN0101ListSub(ds_IN0101Sub01List);

	}

}
