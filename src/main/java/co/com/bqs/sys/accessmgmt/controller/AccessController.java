package com.bqs.sys.accessmgmt.controller;

import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.accessmgmt.service.AccessService;

import idr.common.accessLog.service.AccessPageService;
import idr.common.utils.RequestUtil;
import idr.extend.config.Constants;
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
@RequestMapping("/sys/accessMgmt/accessLog/*")
public class AccessController {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(AccessController.class);

	@Autowired
	private AccessService service;

	@Autowired
	private AccessPageService accessPageService ;

	/**
	 * <pre>
	 *  메뉴 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAccessList.*")
	public void retrieveAccessList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		map.put("sysCd", Constants.sysCd);
		List<Map<String, Object>> accessList = service.retrieveAccessList(map);
		response.setList("ds_AccessList", accessList);

	}

	/**
	 * <pre>
	 *  메뉴 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAccessSystemList.*")
	public void retrieveAccessSystemList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		map.put("sysCd", Constants.sysCd);
		List<Map<String, Object>> accessSystem = service.retrieveAccessSystemList(map);
		response.setList("ds_AccessSystem", accessSystem);

	}

	/**
	 * <pre>
	 *  메뉴 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAccessMenuOrUserList.*")
	public void retrieveAccessMenuOrUserList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		map.put("sysCd", Constants.sysCd);
		List<Map<String, Object>> accessMenu = service.retrieveAccessMenuList(map);
		List<Map<String, Object>> accessUser = service.retrieveAccessUserList(map);
		response.setList("ds_AccessMenu", accessMenu);
		response.setList("ds_AccessUser", accessUser);

	}

	/**
	 * <pre>
	 *  메뉴 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAccessMenuList.*")
	public void retrieveAccessMenuList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> accessMenu = service.retrieveAccessMenuList(map);
		response.setList("ds_AccessMenu", accessMenu);

	}

	/**
	 * <pre>
	 *  메뉴 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAccessUserList.*")
	public void retrieveAccessUserList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> accessUser = service.retrieveAccessUserList(map);
		response.setList("ds_AccessUser", accessUser);

	}

	/**
	 * <pre>
	 *  메뉴 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveAccessSave.*")
	public void retrieveAccessSave(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		// 저장되지 않은 나머지 로그들을 DB로 저장함.
		accessPageService.runSaveAccessTable();

	}
}
