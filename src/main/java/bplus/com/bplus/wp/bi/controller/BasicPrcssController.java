package com.bplus.wp.bi.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bplus.wp.bi.service.BasicPrcssService;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : ProcessFormController
 * Description : 공정관리 등록/수정/삭제를 위한 controller 클래스
 * Author : jit13
 * Created Date : 2017-03-14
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
@RequestMapping("/wp/bi/*")
public class BasicPrcssController {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(BasicPrcssController.class);

	@Autowired
	private BasicPrcssService service;

	/**
	 * <pre>
	 *  공정관리 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveProcessFormTree.*")
	public void retrieveProcessFormTree(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> processFormList = service.retrieveProcessFormTree(map);
		response.setList("ds_ProcessFormTree", processFormList);

	}

	/**
	 * <pre>
	 *  공정관리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveProcessFormList.*")
	public void retrieveProcessFormList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> processFormList = service.retrieveProcessFormList(map);
		response.setList("ds_ProcessFormList", processFormList);

	}

	/**
	 * <pre>
	 *  공정관리 리비전 리스트박스 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveRevisionList.*")
	public void retrieveRevisionList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> revisionList = service.retrieveRevisionList(map);
		response.setList("ds_RevisionList", revisionList);

	}

	/**
	 * <pre>
	 *  공정관리 기존리비전 리스트박스 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveRevisionListTemp.*")
	public void retrieveRevisionListTemp(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> revisionCdTemp = service.retrieveRevisionListTemp(map);
		response.setList("ds_RevisionCdTemp", revisionCdTemp);

	}

	/**
	 * <pre>
	 *  공정관리 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveProcessForm.*")
	public void saveProcessForm(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> processFormList= request.getGridData("ds_ProcessFormList", HashMap.class); //양식 정보;
		service.saveProcessForm(processFormList);
		List<Map<String, Object>> rslProcessFormList = service.retrieveProcessFormTree(map);
		response.setList("ds_ProcessFormTree", rslProcessFormList);
	}

	/**
	 * <pre>
	 *  리비전관리 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveRevisionList.*")
	public void saveRevisionList(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> revisionList= request.getGridData("ds_RevisionList", HashMap.class); //양식 정보;
		service.saveRevisionList(revisionList);
	}
}
