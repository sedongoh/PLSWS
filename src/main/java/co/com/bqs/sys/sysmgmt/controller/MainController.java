package com.bqs.sys.sysmgmt.controller;

import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.sysmgmt.service.MainService;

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
@RequestMapping("/sys/sysMgmt/main/*")
public class MainController {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(MainController.class);

	@Autowired
	private MainService service;

	/**
	 * <pre>
	 *  User Information Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveUserInfo.*")
	public void retrieveUserInfo(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> UserInfo = service.retrieveUserInfo(map);
		response.setList("ds_UserInfo", UserInfo);

	}


	/**
	 * <pre>
	 *  Birthday List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveBirthdayList.*")
	public void retrieveBirthdayList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> BirthdayList = service.retrieveBirthdayList(map);
		response.setList("ds_BirthdayList", BirthdayList);

	}

	@RequestMapping("retrieveMainMTList.*")
	public void retrieveMainMTList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_MainMTList = service.retrieveMainMTList(map);
		response.setList("ds_MainMTList", ds_MainMTList);

	}

	@RequestMapping("retrieveMain0101Chart.*")
	public void retrieveMain0101Chart(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_Main0101ListChart = service.retrieveMain0101Chart(map);
		response.setList("ds_Main0101ListChart", ds_Main0101ListChart);
	}

	@RequestMapping("retrieveMain0101List.*")
	public void retrieveMain0101List(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_MAIN0101List = service.retrieveMain0101List(map);
		response.setList("ds_MAIN0101List", ds_MAIN0101List);

	}

	@RequestMapping("retrieveNotiList.*")
	public void retrieveNotiList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_NoticeList = service.retrieveNotiList(map);
		response.setList("ds_NoticeList", ds_NoticeList);

	}
	
	@RequestMapping("retrieveSafetyList.*")
	public void retrieveSafetyList(BqsRequest request, BqsResponse response) {
		
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_SafetyList = service.retrieveSafetyList(map);
		response.setList("ds_SafetyList", ds_SafetyList);
		
	}
	
	@RequestMapping("retrieveWorkInfoCntList.*")
	public void retrieveWorkInfoCntList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_WorkInfoCntList = service.retrieveWorkInfoCntList(map);
		response.setList("ds_WorkInfoCntList", ds_WorkInfoCntList);

	}
	
	@RequestMapping("retrieveApprInfoCntList.*")
	public void retrieveApprInfoCntList(BqsRequest request, BqsResponse response) {
		
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_ApprInfoCntList = service.retrieveApprInfoCntList(map);
		response.setList("ds_ApprInfoCntList", ds_ApprInfoCntList);
		
	}
	
	@RequestMapping("retrieveWeekInspectionChart.*")
	public void retrieveWeekInspectionChart(BqsRequest request, BqsResponse response) {
		
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_chart1 = service.retrieveWeekInspectionChart(map);
		response.setList("ds_chart1", ds_chart1);
		
	}
	
	@RequestMapping("retrieveWorkOrderAnalysisChart.*")
	public void retrieveWorkOrderAnalysisChart(BqsRequest request, BqsResponse response) {
		
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_chart2 = service.retrieveWorkOrderAnalysisChart(map);
		response.setList("ds_chart2", ds_chart2);
		
	}
	
	@RequestMapping("retrieveWeatherPrcsMT.*")
	public void retrieveWeatherPrcsMT(BqsRequest request, BqsResponse response) {
		
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_weather = service.retrieveWeatherPrcsMT(map);
		response.setList("ds_weather", ds_weather);
		
	}

	
	@RequestMapping("retrieveWeatherTpMT.*")
	public void retrieveWeatherTpMT(BqsRequest request, BqsResponse response) {
		
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_weather = service.retrieveWeatherTpMT(map);
		response.setList("ds_weather", ds_weather);
		
	}
	
	@RequestMapping("retrieveWeatherLocMT.*")
	public void retrieveWeatherLocMT(BqsRequest request, BqsResponse response) {
		
		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> ds_weather = service.retrieveWeatherLocMT(map);
		response.setList("ds_weather", ds_weather);
		
	}
}
