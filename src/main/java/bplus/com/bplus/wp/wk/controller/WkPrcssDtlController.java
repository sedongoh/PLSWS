package com.bplus.wp.wk.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bplus.wp.wk.service.WkPrcssDtlService;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : WkPrcssDtlController
 * Description : 작업절차서상세등록 registration / modification / deletion of controller Class
 * Author : Jason PARK
 * Created Date : 2017-02-28
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 * @author Jason
 * @version 1.0
 */

@Controller
@RequestMapping("/wp/wk/*")
public class WkPrcssDtlController {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(WkPrcssDtlController.class);

	@Autowired
	private WkPrcssDtlService service;

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

	/**
	 * <pre>
	 *  품목 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWkPrcss.*")
	public void retrieveWkPrcss(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_WkPrcss = service.retrieveWkPrcss(map);
		response.setList("ds_WkPrcss", ds_WkPrcss);
	}

	/**
	 * <pre>
	 *  공종 rate List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWkLPrcssRate.*")
	public void retrieveWkLPrcssRate(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_WkPrcss = service.retrieveWkLPrcssRate(map);
		response.setList("ds_WkPrcss", ds_WkPrcss);
	}

	/**
	 * <pre>
	 *  중공정 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWkMPrcss.*")
	public void retrieveWkMPrcss(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_WkPrcss = service.retrieveWkMPrcss(map);
		response.setList("ds_WkPrcss", ds_WkPrcss);
	}

	/**
	 * <pre>
	 *  소공정 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWkSPrcss.*")
	public void retrieveWkSPrcss(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_WkPrcss = service.retrieveWkSPrcss(map);
		response.setList("ds_WkPrcss", ds_WkPrcss);
	}

	/**
	 * <pre>
	 *  작업코드 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWkPrcssOrderCd.*")
	public void retrieveWkPrcssOrderCd(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_OrderCdList = service.retrieveWkPrcssOrderCd(map);
		response.setList("ds_OrderCdList", ds_OrderCdList);
	}

	/**
	 * <pre>
	 *  작업버전 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWkPrcssOrderVer.*")
	public void retrieveWkPrcssOrderVer(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_OrderVerList = service.retrieveWkPrcssOrderVer(map);
		response.setList("ds_OrderVerList", ds_OrderVerList);
	}

	/**
	 * <pre>
	 *  대공정 콤보 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWkPrcssPrcssCd.*")
	public void retrieveWkPrcssPrcssCd(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_LProcessCdList = service.retrieveWkPrcssPrcssCd(map);
		response.setList("ds_LProcessCdList", ds_LProcessCdList);
	}

	/**
	 * <pre>
	 *  자재 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWorkMat.*")
	public void retrieveWorkMat(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_MatList = service.retrieveWorkMat(map);
		response.setList("ds_MatList", ds_MatList);
	}

	/**
	 * <pre>
	 *  자재 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWorkMan.*")
	public void retrieveWorkMan(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_ManList = service.retrieveWorkMan(map);
		response.setList("ds_ManList", ds_ManList);
	}

	/**
	 * <pre>
	 *  사고사례 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveReference.*")
	public void retrieveReference(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_ReferenceList = service.retrieveReference(map);
		response.setList("ds_ReferenceList", ds_ReferenceList);
	}

	/**
	 * <pre>
	 *  Work Sheet List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWorksheet.*")
	public void retrieveWorksheet(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_WorksheetList = service.retrieveWorksheet(map);
		response.setList("ds_WorksheetList", ds_WorksheetList);
	}

	/**
	 * <pre>
	 *  안전 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveSafe.*")
	public void retrieveSafe(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_SafeList = service.retrieveSafe(map);
		response.setList("ds_SafeList", ds_SafeList);
	}

	/**
	 * <pre>
	 *  주의사항 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveNotice.*")
	public void retrieveNotice(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_NoiticeList = service.retrieveNotice(map);
		response.setList("ds_NoiticeList", ds_NoiticeList);
	}

	/**
	 * <pre>
	 *  수행자확인 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrievePerformer.*")
	public void retrievePerformer(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_PerformerList = service.retrievePerformer(map);
		response.setList("ds_PerformerList", ds_PerformerList);
	}

	/**
	 * <pre>
	 *  병행확인 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveParallel.*")
	public void retrieveParallel(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_ParallelList = service.retrieveParallel(map);
		response.setList("ds_ParallelList", ds_ParallelList);
	}

	/**
	 * <pre>
	 * 기준정보 Management Save 공정, 자재, 인력
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveWorkProcessAll.*")
	public void saveWorkProcessAll(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> mProcessCdList = request.getGridData("ds_MProcessCdList", HashMap.class);
		GridData<HashMap> sProcessCdList = request.getGridData("ds_SProcessCdList", HashMap.class);

		GridData<HashMap> smatList = request.getGridData("ds_SmatList", HashMap.class);
		GridData<HashMap> mmatList = request.getGridData("ds_MmatList", HashMap.class);
		GridData<HashMap> ematList = request.getGridData("ds_EmatList", HashMap.class);
		GridData<HashMap> manList = request.getGridData("ds_ManList", HashMap.class);

		GridData<HashMap> referenceList = request.getGridData("ds_ReferenceList", HashMap.class);
		GridData<HashMap> worksheetList = request.getGridData("ds_WorksheetList", HashMap.class);
		GridData<HashMap> safeList = request.getGridData("ds_SafeList", HashMap.class);
		GridData<HashMap> noiticeList = request.getGridData("ds_NoiticeList", HashMap.class);
		GridData<HashMap> performerList = request.getGridData("ds_PerformerList", HashMap.class);
		GridData<HashMap> parallelList = request.getGridData("ds_ParallelList", HashMap.class);

		service.saveWorkProcessAll(mProcessCdList, sProcessCdList, smatList, mmatList, ematList, manList
				                 , referenceList, worksheetList, safeList, noiticeList, performerList, parallelList);
	}
}
