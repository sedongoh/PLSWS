package com.bqs.sys.authmgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.authmgmt.service.AuthByMenuService;
import com.bqs.sys.sysmgmt.service.MenuFormService;

import idr.basis.data.GridData;
import idr.common.priv.service.PrivService;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : AuthByMenuController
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
@RequestMapping("/sys/authMgmt/authByMenu/*")
public class AuthByMenuController {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(AuthByMenuController.class);

	@Autowired
	private AuthByMenuService service;
	
	@Autowired
	private MenuFormService menuFormService;
	
	@Autowired
	private PrivService privService;

	/**
	 * <pre>
	 *  메뉴 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAuthByMenuPriv.*")
	public void retrieveAuthByMenuPriv(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> authByMenuPriv = service.retrieveAuthByMenuPriv(map);
		response.setList("ds_AuthByMenuPriv", authByMenuPriv);
		
	}

	/**
	 * <pre>
	 *  메뉴 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAuthByMenuTree.*")
	public void retrieveAuthByMenuTree(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> authByMenuList = service.retrieveAuthByMenuTree(map);
		response.setList("ds_AuthByMenuTree", authByMenuList);
		
	}

	/**
	 * <pre>
	 *  메뉴 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAuthByMenuList.*")
	public void retrieveAuthByMenuList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> authByMenuList = service.retrieveAuthByMenuList(map);
		response.setList("ds_AuthByMenuList", authByMenuList);
		
	}

	/**
	 * <pre>
	 *  메뉴 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAuthByMenuInsert.*")
	public void retrieveAuthByMenuTemp(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> authByMenuInserts = service.retrieveAuthByMenuInsert(map);
		response.setList("ds_AuthByMenuInserts", authByMenuInserts);
		
	}

	/**
	 * <pre>
	 *  메뉴 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAuthByMenuDelete.*")
	public void retrieveAuthByMenuDelete(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> authByMenuDeletes = service.retrieveAuthByMenuDelete(map);
		response.setList("ds_AuthByMenuDeletes", authByMenuDeletes);
		
	}

	/**
	 * <pre>
	 *  메뉴 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveAuthByMenu.*")
	public void saveAuthByMenu(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> authByMenuList= request.getGridData("ds_AuthByMenuList", HashMap.class); //양식 정보;
		service.saveAuthByMenu(authByMenuList);
		List<Map<String, Object>> rslAuthByMenuList = menuFormService.retrieveMenuFormTree(map);
		response.setList("ds_AuthByMenuTree", rslAuthByMenuList);
	}
}
