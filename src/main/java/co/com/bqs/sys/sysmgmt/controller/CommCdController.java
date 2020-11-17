package com.bqs.sys.sysmgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.sysmgmt.service.CommCdService;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : CommCdController
 * Description : 공통코드 등록/수정/삭제를 위한 controller 클래스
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
@RequestMapping("/sys/sysMgmt/commCd/*")
public class CommCdController {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(CommCdController.class);

	@Autowired
	private CommCdService service;

	/**
	 * <pre>
	 *  공통코드 그룹 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveCommGrpCdList.*")
	public void retrieveCommGrpCdList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> commGrpCdList = service.retrieveCommGrpCdList(map);
		response.setList("ds_CommGrpCdList", commGrpCdList);
		
	}

	/**
	 * <pre>
	 *  공통코드 그룹/Code 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveCommGrpCd.*")
	public void saveCommGrpCd(BqsRequest request, BqsResponse response) {
		GridData<HashMap> commGrpCdList= request.getGridData("ds_CommGrpCdList", HashMap.class); //양식 정보;
		GridData<HashMap> commCdList= request.getGridData("ds_CommCdList", HashMap.class); //양식 정보;
		service.saveCommGrpCd(commGrpCdList, commCdList);
	}

	/**
	 * <pre>
	 *  공통코드 Code 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveCommCdList.*")
	public void retrieveCommCdList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> commCdList = service.retrieveCommCdList(map);
		response.setList("ds_CommCdList", commCdList);
		
	}

	/**
	 * <pre>
	 *  공통코드 Code 목록 새로고침
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("refreshCommCd.*")
	public void refreshCommCd(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		service.refreshCommCd();
	}
	
	

}
