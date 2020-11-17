package com.bqs.sys.sysmgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.sysmgmt.service.NotiFormService;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : SNOTIFORMController
 * Description : 공지사항작성를 위한 controller 클래스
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
@RequestMapping("/sys/sysMgmt/notiForm/*")
public class NotiFormController {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(NotiFormController.class);

	@Autowired
	private NotiFormService service;

	/**
	 * <pre>
	 *  점검마스터 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveNotiFirst.*")
	public void retrieveNotiFirst(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_NotiFormList = service.retrieveNotiFirst(map);
		response.setList("ds_NotiFormList", ds_NotiFormList);
	}


	@RequestMapping("retrieveNotiForm.*")
	public void retrieveNotiForm(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_NotiFormList = service.retrieveNotiForm(map);
		response.setList("ds_NotiFormList", ds_NotiFormList);
	}


	@RequestMapping("saveNotiForm.*")
	public void saveNotiForm(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> ds_NotiFormList= request.getGridData("ds_NotiFormList", HashMap.class);
		service.saveNotiForm(ds_NotiFormList);

	}

}
