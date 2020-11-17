package com.bqs.sys.sysmgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.sysmgmt.service.MenuFormService;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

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
@RequestMapping("/sys/sysMgmt/menuForm/*")
public class MenuFormController {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(MenuFormController.class);

	@Autowired
	private MenuFormService service;

	/**
	 * <pre>
	 *  메뉴 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveMenuFormTree.*")
	public void retrieveMenuFormTree(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> menuFormList = service.retrieveMenuFormTree(map);
		response.setList("ds_MenuFormTree", menuFormList);

	}

	/**
	 * <pre>
	 *  메뉴 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEQ0101TreeTemp.*")
	public void retrieveEQ0101TreeTemp(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> eq0101Tree = service.retrieveEQ0101TreeTemp(map);
		response.setList("ds_EQ0101Tree", eq0101Tree);

	}
	/**
	 * <pre>
	 *  메뉴 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveMenuFormList.*")
	public void retrieveMenuFormList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> menuFormList = service.retrieveMenuFormList(map);
		response.setList("ds_MenuFormList", menuFormList);

	}

	/**
	 * <pre>
	 *  메뉴 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveMenuForm.*")
	public void saveMenuForm(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> menuFormList= request.getGridData("ds_MenuFormList", HashMap.class); //양식 정보;
		service.saveMenuForm(menuFormList);
		List<Map<String, Object>> rslMenuFormList = service.retrieveMenuFormTree(map);
		response.setList("ds_MenuFormTree", rslMenuFormList);
	}
}
