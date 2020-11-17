package com.bplus.pw.eq.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bplus.pw.eq.service.EQ0101Service;
import com.bplus.pw.eq.service.EQ0201Service;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : EQ0101Controller
 * Description : 설비 등록/수정/삭제를 위한 controller 클래스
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
public class EQ0101Controller {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(EQ0101Controller.class);

	@Autowired
	private EQ0101Service service;
	@Autowired
	private EQ0201Service service2;

	/**
	 * <pre>
	 *  설비 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEQ0101Tree.*")
	public void retrieveEQ0101Tree(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> eq0101List = service.retrieveEQ0101Tree(map);
		List<Map<String, Object>> eq0101TpList = service2.retrieveEQ0201TpTree(map);
		List<Map<String, Object>> eq0101LocList = service2.retrieveEQ0201LocTree(map);
		response.setList("ds_EQ0101Tree", eq0101List);
		response.setList("ds_EQ0101TpTree", eq0101TpList);
		response.setList("ds_EQ0101LocTree", eq0101LocList);

	}

	/**
	 * <pre>
	 *  설비 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEQ0101List.*")
	public void retrieveEQ0101List(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> eq0101List = service.retrieveEQ0101List(map);
		response.setList("ds_EQ0101List", eq0101List);
	}

	/**
	 * <pre>
	 *  스펙 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveSpecList.*")
	public void retrieveSpecList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> specList = service.retrieveSpecList(map);
		response.setList("ds_SpecList", specList);

	}

	/**
	 * <pre>
	 *  작업이력 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWoHist.*")
	public void retrieveWoHist(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> woHist = service.retrieveWoHist(map);
		response.setList("ds_WoHist", woHist);

	}

	/**
	 * <pre>
	 *  위치이력 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveLoHist.*")
	public void retrieveLoHist(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> loHist = service.retrieveLoHist(map);
		response.setList("ds_LoHist", loHist);

	}
	/**
	 * <pre>
	 *  설비히스토리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEqHist.*")
	public void retrieveEqHist(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> eqHist = service.retrieveEqHist(map);
		response.setList("ds_EqHist", eqHist);

	}

	/**
	 * <pre>
	 *  작업표준 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEqStd.*")
	public void retrieveEqStd(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> eqStd = service.retrieveEqStd(map);
		response.setList("ds_EqStd", eqStd);

	}

	/**
	 * <pre>
	 *  설비 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveEQ0101.*")
	public void saveEQ0101(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> eq0101List= request.getGridData("ds_EQ0101List", HashMap.class); //설비 정보;
		GridData<HashMap> specList= request.getGridData("ds_SpecList", HashMap.class); //스펙 정보;
		GridData<HashMap> eqHist= request.getGridData("ds_EqHist", HashMap.class); //이력 정보;
		GridData<HashMap> eqStd= request.getGridData("ds_EqStd", HashMap.class); //작업표준 정보;

		service.saveEqProcessAll(eq0101List,specList,eqHist,eqStd);
		List<Map<String, Object>> rslEQ0101List = service.retrieveEQ0101Tree(map);
		response.setList("ds_EQ0101Tree", rslEQ0101List);
	}

	/**
	 * <pre>
	 *  점검이력 Tab 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveInspectionHistory.*")
	public void retrieveInspectionHistory(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> ds_InspHistList = service.retrieveInspectionHistory(map);
		response.setList("ds_InspHistList", ds_InspHistList);

	}

	/**
	 * <pre>
	 *  점검이력 Tab 마스터 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveInspection.*")
	public void retrieveInspection(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> ds_InspList = service.retrieveInspection(map);
		response.setList("ds_InspList", ds_InspList);

	}

	/**
	 * <pre>
	 *  THING Tab 마스터 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveThing.*")
	public void retrieveThing(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> ds_ThingList = service.retrieveThing(map);
		response.setList("ds_ThingList", ds_ThingList);

	}
	
}
