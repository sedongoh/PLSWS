package com.bqs.sys.authmgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.authmgmt.service.EnvMngService;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.iam.UserInfo;
import idr.extend.iam.authentication.UserDefinition;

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
@RequestMapping("/sys/authmgmt/envMng/*")
public class EnvMngController {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(EnvMngController.class);

	@Autowired
	private EnvMngService service;
	/**
	 * <pre>
	 *  레포트항목 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEnvMngMList.*")
	public void retrieveEnvMngMCdList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> EnvMngMList = service.retrieveEnvMngMList(map);
		response.setList("ds_EnvMngMList", EnvMngMList);

	}

	/**
	 * <pre>
	 *  레포트항목/Code 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveEnvMng.*")
	public void saveRptMng(BqsRequest request, BqsResponse response) {
		GridData<HashMap> EnvMngMList= request.getGridData("ds_EnvMngMList", HashMap.class);
		GridData<HashMap> EnvMngDList= request.getGridData("ds_EnvMngDList", HashMap.class);
		GridData<HashMap> EnvMngRList= request.getGridData("ds_EnvMngRList", HashMap.class);
		GridData<HashMap> EnvMngIList= request.getGridData("ds_EnvMngIList", HashMap.class);
		service.saveEnvMng(EnvMngMList, EnvMngDList, EnvMngRList, EnvMngIList);

//		GridData<HashMap> ds_EnvMlang= request.getGridData("ds_EnvMlang", HashMap.class);
//		service.saveEnvMlang(ds_EnvMlang);
	}

	/**
	 * <pre>
	 *  레포트항목/Code 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveEnvMngP.*")
	public void saveEnvMngP(BqsRequest request, BqsResponse response) {
		GridData<HashMap> EnvMngPList= request.getGridData("ds_EnvMngP", HashMap.class); //양식 정보;
		service.saveEnvMngP(EnvMngPList, UserInfo.getUserInfo());
	}

	/**
	 * <pre>
	 *  레포트항목/Code 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveEnvMngV.*")
	public void saveEnvMngV(BqsRequest request, BqsResponse response) {
		GridData<HashMap> EnvMngPList= request.getGridData("ds_EnvMngV", HashMap.class); //양식 정보;
		service.saveEnvMngV(EnvMngPList);
	}
	/**
	 * <pre>
	 *  레포트항목/Code 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveInit.*")
	public void saveInit(BqsRequest request, BqsResponse response) {
		GridData<HashMap> Init= request.getGridData("ds_Init", HashMap.class); //양식 정보;
		service.saveInit(Init, UserInfo.getUserInfo());
	}

	/**
	 * <pre>
	 *  레포트세부항목 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEnvMngDList.*")
	public void retrieveEnvMngDList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> EnvMngDList = service.retrieveEnvMngDList(map);
		response.setList("ds_EnvMngDList", EnvMngDList);

	}

	/**
	 * <pre>
	 *  레포트세부항목 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEnvMngM.*")
	public void retrieveEnvMngM(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> EnvMngD = service.retrieveEnvMngM(map);
		response.setList("ds_EnvMngD", EnvMngD);

	}

	/**
	 * <pre>
	 *  레포트세부항목 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEnvMngP.*")
	public void retrieveEnvMngP(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> EnvMngP = service.retrieveEnvMngP(map);
		response.setList("ds_EnvMngP", EnvMngP);

	}

	/**
	 * <pre>
	 *  레포트세부항목 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveInitEnvMng.*")
	public void retrieveInitEnvMng(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> UserEnvSet = service.retrieveInitEnvMng(map);
		response.setList("ds_UserEnvSet", UserEnvSet);

	}

	/**
	 * <pre>
	 *  주사업장 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveMainFactory.*")
	public void retrieveMainFactory(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> MainFactory = service.retrieveMainFactory(map);
		response.setList("ds_MainFactory", MainFactory);

	}
	/**
	 * <pre>
	 *  레포트항목/Code 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveInitEnvMng.*")
	public void saveInitEnvMng(BqsRequest request, BqsResponse response) {
		GridData<HashMap> UserEnvSet= request.getGridData("ds_UserEnvSet", HashMap.class); //양식 정보;
		GridData<HashMap> MainFactory= request.getGridData("ds_MainFactory", HashMap.class); //양식 정보;
		service.saveInitEnvMngAll(UserEnvSet, MainFactory);
	}

	/**
	 * <pre>
	 *  레포트세부항목 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEnvMngV.*")
	public void retrieveEnvMngV(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> EnvMngV = service.retrieveEnvMngV(map);
		response.setList("ds_EnvMngV", EnvMngV);

	}
	/**
	 * <pre>
	 *  레포트세부항목 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveGridIdList.*")
	public void retrieveGridIdList(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> GridId = service.retrieveGridIdList(map);
		response.setList("ds_GridId", GridId);
	}
	/**
	 * <pre>
	 *  레포트항목 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveRptGridList.*")
	public void retrieveRptGridList(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> RptGridList = service.retrieveRptGridList(map);
		response.setList("ds_RptGridList", RptGridList);
	}
	/**
	 * <pre>
	 *  레포트항목 조건 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveRptConditionList.*")
	public void retrieveRptConditionList(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> RptConditionList = service.retrieveRptConditionList(map);
		response.setList("gds_ConditoinList", RptConditionList);
	}
	/**
	 * <pre>
	 *  레포트항목 조건 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveRptInputList.*")
	public void retrieveRptInputList(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> RptInputList = service.retrieveRptInputList(map);
		response.setList("gds_InputList", RptInputList);
	}
	/**
	 * <pre>
	 *  레포트 조건 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEnvMngRList.*")
	public void retrieveEnvMngRList(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> EnvMngRList = service.retrieveEnvMngRList(map);
		response.setList("ds_EnvMngRList", EnvMngRList);
	}
	/**
	 * <pre>
	 *  입력항목 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEnvMngIList.*")
	public void retrieveEnvMngIList(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> EnvMngIList = service.retrieveEnvMngIList(map);
		response.setList("ds_EnvMngIList", EnvMngIList);
	}
	/**
	 * <pre>
	 *  개인별 검색조건 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEnvMngS.*")
	public void retrieveEnvMngS(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> EnvMngS = service.retrieveEnvMngS(map);
		response.setList("ds_EnvMngS", EnvMngS);
	}
	@RequestMapping("saveEnvMngS.*")
	public void saveEnvMngS(BqsRequest request, BqsResponse response) {
		GridData<HashMap> EnvMngSList= request.getGridData("ds_EnvMngS", HashMap.class); //양식 정보;
		service.saveEnvMngS(EnvMngSList, UserInfo.getUserInfo());
	}
	/**
	 * <pre>
	 *  레포트항목/Code 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveSubInit.*")
	public void saveSubInit(BqsRequest request, BqsResponse response) {
		GridData<HashMap> SubInit= request.getGridData("ds_SubInit", HashMap.class); //양식 정보;
		service.saveSubInit(SubInit, UserInfo.getUserInfo());
	}
}