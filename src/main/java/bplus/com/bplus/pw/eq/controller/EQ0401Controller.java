package com.bplus.pw.eq.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bplus.pw.eq.service.EQ0401Service;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : EQ0401Controller
 * Description : 종류 등록/수정/삭제를 위한 controller 클래스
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
@RequestMapping("/pw/eq/*")
public class EQ0401Controller {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(EQ0401Controller.class);

	@Autowired
	private EQ0401Service service;

	/**
	 * <pre>
	 *  종류 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEQ0401Tree.*")
	public void retrieveEQ0401Tree(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> eq0401TpList = service.retrieveEQ0401TpTree(map);
		List<Map<String, Object>> eq0401LocList = service.retrieveEQ0401LocTree(map);
		response.setList("ds_EQ0401TpTree", eq0401TpList);
		response.setList("ds_EQ0401LocTree", eq0401LocList);

	}

	/**
	 * <pre>
	 *  종류 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEQ0401List.*")
	public void retrieveEQ0401List(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> eq0401List = service.retrieveEQ0401List(map);
		response.setList("ds_EQ0401List", eq0401List);
	}

	@RequestMapping("retrieveRevisionList.*")
	public void retrieveRevisionList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> revisionList = service.retrieveRevisionList(map);
		response.setList("ds_RevisionList", revisionList);
	}


	/**
	 * <pre>
	 *  종류 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveEQ0401.*")
	public void saveEQ0401(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> eq0401List= request.getGridData("ds_EQ0401List", HashMap.class); //종류 정보;

		service.saveEqProcessAll(eq0401List);
		List<Map<String, Object>> rslEQ0401TpList = service.retrieveEQ0401TpTree(map);
		List<Map<String, Object>> rslEQ0401LocList = service.retrieveEQ0401LocTree(map);
		response.setList("ds_EQ0401TpTree", rslEQ0401TpList);
		response.setList("ds_EQ0401LocTree", rslEQ0401LocList);
	}

	/**
	 * <pre>
	 *  종류 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveEQ0401Move.*")
	public void saveEQ0401Move(BqsRequest request, BqsResponse response) {

		GridData<HashMap> eq0401Move= request.getGridData("ds_EQ0401Move", HashMap.class);
		service.saveEQ0401Move(eq0401Move);
	}



	@RequestMapping("saveRevision.*")
	public void saveRevision(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		service.saveRevision(map);
	}
}
