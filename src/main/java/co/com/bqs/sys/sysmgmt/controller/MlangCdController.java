package com.bqs.sys.sysmgmt.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.sysmgmt.service.MlangCdService;

import idr.basis.data.GridData;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : MlangCdController
 * Description : Multi Language registration / modification / deletion of controller Class
 * Author : Jason PARK
 * Created Date : 2013-12-12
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
@RequestMapping("/sys/sysMgmt/mlangCd/*")
public class MlangCdController {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(MlangCdController.class);

	@Autowired
	private MlangCdService service;

	/**
	 * <pre>
	 *  Multi Language List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveMlangCdList.*")
	public void retrieveMlangCdList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> mlangCdList = service.retrieveMlangCdList(map);
		response.setList("ds_MlangCdList", mlangCdList);

	}

	/**
	 * <pre>
	 * Multi Language Save
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveMlangCd.*")
	public void saveMlangCd(BqsRequest request, BqsResponse response) {
		GridData<HashMap> mlangCdList= request.getGridData("ds_MlangCdList", HashMap.class);
		service.saveMlangCd(mlangCdList);
	}

	/**
	 * <pre>
	 * Multi Language Program Save
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveMlangCdConv.*")
	public void saveMlangCdConv(BqsRequest request, BqsResponse response) {
		GridData<HashMap> ds_LabelDatas= request.getGridData("ds_LabelDatas", HashMap.class);
		service.saveMlangCdConv(ds_LabelDatas);
	}

	/**
	 * <pre>
	 * Multi Language Refresh
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("refreshMlangCd.*")
	public void refreshMlangCd(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		service.refreshMlangCd();
	}
}
