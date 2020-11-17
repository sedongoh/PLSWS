package com.bplus.wp.common.controller;

import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
import com.bplus.wp.common.service.CommonLinkService;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.List;
import java.util.Map;
import java.util.Properties;


@Controller
@RequestMapping("/wp/common/*")
public class CommonLinkController {

	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(CommonLinkService.class);

	@Autowired
	private CommonLinkService service;

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

    @RequestMapping("retrieveWorkMatPup.*")
    public void retrieveWorkMatPup(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_PopupResult = service.retrieveWorkMatPup(map);
		response.setList("ds_PopupResult", ds_PopupResult);
    }

    @RequestMapping("retrieveWorkManPup.*")
    public void retrieveWorkManPup(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_PopupResult = service.retrieveWorkManPup(map);
		response.setList("ds_PopupResult", ds_PopupResult);
    }
    @RequestMapping("retrieveProcessMstrPup.*")
    public void retrieveProcessMstrPup(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_PopupResult = service.retrieveProcessMstrPup(map);
		response.setList("ds_PopupResult", ds_PopupResult);
    }

    @RequestMapping("retrieveRevisionMstrPup.*")
    public void retrieveRevisionMstrPup(BqsRequest request, BqsResponse response) {
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_PopupResult = service.retrieveRevisionMstrPup(map);
		response.setList("ds_PopupResult", ds_PopupResult);
    }

}
