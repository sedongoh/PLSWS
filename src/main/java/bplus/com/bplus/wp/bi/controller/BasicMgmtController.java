package com.bplus.wp.bi.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bplus.wp.bi.service.BasicMgmtService;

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
 * Program Name : BasicMgmtController
 * Description : 기준정보  Management registration / modification / deletion of controller Class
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
@RequestMapping("/wp/bi/*")
public class BasicMgmtController {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(BasicMgmtController.class);

	@Autowired
	private BasicMgmtService service;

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
	@RequestMapping("retrieveWpBasic.*")
	public void retrieveWpBasic(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_Revision = service.retrieveRevision(map);
		response.setList("ds_Revision", ds_Revision);

		List<Map<String, Object>> ds_Process = service.retrieveProcess(map);
		response.setList("ds_Process", ds_Process);

		List<Map<String, Object>> ds_Material = service.retrieveMaterial(map);
		response.setList("ds_Material", ds_Material);

		List<Map<String, Object>> ds_Manpower = service.retrieveManpower(map);
		response.setList("ds_Manpower", ds_Manpower);
	}

	/**
	 * <pre>
	 *  리비전 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveRevision.*")
	public void retrieveRevision(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_Revision = service.retrieveRevision(map);
		response.setList("ds_Revision", ds_Revision);

	}

	/**
	 * <pre>
	 *  공정 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveProcess.*")
	public void retrieveProcess(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_Process = service.retrieveProcess(map);
		response.setList("ds_Process", ds_Process);

	}

	/**
	 * <pre>
	 *  자재 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveMaterial.*")
	public void retrieveMaterial(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_Material = service.retrieveMaterial(map);
		response.setList("ds_Material", ds_Material);

	}

	/**
	 * <pre>
	 *  인력 List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveManpower.*")
	public void retrieveManpower(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_Manpower = service.retrieveManpower(map);
		response.setList("ds_Manpower", ds_Manpower);

	}

	/**
	 * <pre>
	 * 기준정보 Management Save 공정, 자재, 인력
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveBasicWpMgmtAll.*")
	public void saveBasicMgmtAll(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		GridData<HashMap> revisionList = request.getGridData("ds_Revision", HashMap.class);
		GridData<HashMap> processList = request.getGridData("ds_Process", HashMap.class);
		GridData<HashMap> materialList = request.getGridData("ds_Material", HashMap.class);
		GridData<HashMap> manpowerList = request.getGridData("ds_Manpower", HashMap.class);

		service.saveBasicMgmtAll(revisionList, processList, materialList, manpowerList);
	}
}
