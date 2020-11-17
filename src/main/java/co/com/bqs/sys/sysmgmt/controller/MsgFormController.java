package com.bqs.sys.sysmgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.sysmgmt.service.MsgFormService;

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
@RequestMapping("/sys/sysMgmt/msgForm/*")
public class MsgFormController {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(MsgFormController.class);

	@Autowired
	private MsgFormService service;

	/**
	 * <pre>
	 *  메시지 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveMsgFormList.*")
	public void retrieveMsgFormList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> msgFormList = service.retrieveMsgFormList(map);
		response.setList("ds_MsgFormList", msgFormList);
		
	}

	/**
	 * <pre>
	 *  메시지 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveMsgForm.*")
	public void saveMsgForm(BqsRequest request, BqsResponse response) {
		GridData<HashMap> msgFormList= request.getGridData("ds_MsgFormList", HashMap.class); //양식 정보;
		service.saveMsgForm(msgFormList);
	}

	/**
	 * <pre>
	 *  메시지 목록 캐쉬 갱신
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("refreshMsgForm.*")
	public void refreshMsgForm(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		service.refreshMsgForm();
	}
}
