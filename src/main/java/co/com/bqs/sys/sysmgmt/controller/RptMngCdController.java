package com.bqs.sys.sysmgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.sysmgmt.service.RptMngCdService;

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
@RequestMapping("/sys/sysMgmt/rptMngCd/*")
public class RptMngCdController {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(RptMngCdController.class);

	@Autowired
	private RptMngCdService service;
	/**
	 * <pre>
	 *  레포트항목 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveRptMngHList.*")
	public void retrieveRptMngHCdList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> RptMngHList = service.retrieveRptMngHList(map);
		response.setList("ds_RptMngHList", RptMngHList);

	}

	/**
	 * <pre>
	 *  레포트항목/Code 목록 추가/수정/삭제
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveRptMng.*")
	public void saveRptMng(BqsRequest request, BqsResponse response) {
		GridData<HashMap> RptMngHList= request.getGridData("ds_RptMngHList", HashMap.class); //양식 정보;
		GridData<HashMap> RptMngDList= request.getGridData("ds_RptMngDList", HashMap.class); //양식 정보;
		service.saveRptMng(RptMngHList, RptMngDList);
	}

	/**
	 * <pre>
	 *  레포트세부항목 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveRptMngDList.*")
	public void retrieveRptMngDList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> RptMngDList = service.retrieveRptMngDList(map);
		response.setList("ds_RptMngDList", RptMngDList);

	}
}
