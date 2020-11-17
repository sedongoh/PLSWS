package com.bqs.sys.sysmgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.sysmgmt.service.SysCdService;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : SubSysCdController
 * Description : System code registration / modification / deletion of controller Class
 * Author : Jason PARK
 * Created Date : 2013-12-10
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
@RequestMapping("/sys/sysMgmt/sysCd/*")
public class SysCdController {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(SysCdController.class);

	@Autowired
	private SysCdService service;

	/**
	 * <pre>
	 *  System Code List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveSysCdList.*")
	public void retrieveSysCdList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> SysCdList = service.retrieveSysCdList(map);
		response.setList("ds_SysCdList", SysCdList);

	}

	/**
	 * <pre>
	 *  System Code & Sub System Code Save
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveSysCdAll.*")
	public void saveSysCdAll(BqsRequest request, BqsResponse response) {
		GridData<HashMap> mapList= request.getGridData("ds_SysCdList", HashMap.class); ;
		GridData<HashMap> mapList1= request.getGridData("ds_SubSysCdList", HashMap.class); ;
		service.saveSysCdAll(mapList, mapList1);
	}

	/**
	 * <pre>
	 *  Sub System Code List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveSubSysCdList.*")
	public void retrieveSubSysCdList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> SubSysCdList = service.retrieveSubSysCdList(map);
		response.setList("ds_SubSysCdList", SubSysCdList);

	}

	/**
	 * <pre>
	 *  Sub System Code List Save
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveSubSysCd.*")
	public void saveSubSysCd(BqsRequest request, BqsResponse response) {
		GridData<HashMap> mapList= request.getGridData("ds_SubSysCdList", HashMap.class);
		service.saveSubSysCd(mapList);
	}
}
