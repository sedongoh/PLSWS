package com.bqs.sys.sysmgmt.controller;

import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.sysmgmt.service.DrillDownService;

import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : DrillDownController
 * Description : 드릴다운 controller 클래스
 * Author : Jun.
 * Created Date : 2020-10-26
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
@RequestMapping("/sys/sysMgmt/drillDown/*")
public class DrillDownController {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(DrillDownController.class);
	
	@Autowired
	private DrillDownService service;

	/**
	 * <pre>
	 *  드릴다운 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveDrillDownEQList.*")
	public void retrieveDrillDownEQList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> eqList = service.retrieveDrillDownEQList(map);
		response.setList("ds_EQList", eqList);
	}
	
	/**
	 * <pre>
	 *  스펙 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveSpecList.*")
	public void retrieveSpecList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> specList = service.retrieveSpecList(map);
		response.setList("ds_SpecList", specList);

	}

	/**
	 * <pre>
	 *  작업이력 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWoHist.*")
	public void retrieveWoHist(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> woHist = service.retrieveWoHist(map);
		response.setList("ds_WoHist", woHist);

	}

	/**
	 * <pre>
	 *  위치이력 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveLoHist.*")
	public void retrieveLoHist(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> loHist = service.retrieveLoHist(map);
		response.setList("ds_LoHist", loHist);

	}
	/**
	 * <pre>
	 *  설비히스토리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEqHist.*")
	public void retrieveEqHist(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> eqHist = service.retrieveEqHist(map);
		response.setList("ds_EqHist", eqHist);

	}

	/**
	 * <pre>
	 *  점검이력 Tab 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveInspectionHistory.*")
	public void retrieveInspectionHistory(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> ds_InspHistList = service.retrieveInspectionHistory(map);
		response.setList("ds_InspHistList", ds_InspHistList);

	}

	/**
	 * <pre>
	 *  점검이력 Tab 마스터 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveInspection.*")
	public void retrieveInspection(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> ds_InspList = service.retrieveInspection(map);
		response.setList("ds_InspList", ds_InspList);

	}

	/**
	 * <pre>
	 *  드릴다운 기술문서 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEQTechDocList.*")
	public void retrieveEQTechDocList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> eqTechDocList = service.retrieveEQTechDocList(map);
		response.setList("ds_EQTechDocList", eqTechDocList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 작업요청서 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWOReqList.*")
	public void retrieveWOReqList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> woReqList = service.retrieveWOReqList(map);
		response.setList("ds_WoReqList", woReqList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 작업요청서-현상 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveSymptmList.*")
	public void retrieveSymptmList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> symList = service.retrieveSymptmList(map);
		response.setList("ds_ModalSymList", symList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 작업계획서 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWOPlanList.*")
	public void retrieveWOPlanList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> woPlanList = service.retrieveWOPlanList(map);
		response.setList("ds_WoPlanList", woPlanList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 작업계획서-작업 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWoJobList.*")
	public void retrieveWoJobList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> woJobList = service.retrieveWoJobList(map);
		response.setList("ds_ModalJobList", woJobList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 작업계획서-인건비 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWoCraftList.*")
	public void retrieveWoCraftList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> woCraftList = service.retrieveWoCraftList(map);
		response.setList("ds_ModalCraftList", woCraftList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 작업계획서-자재 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWoMaterialList.*")
	public void retrieveWoMaterialList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> woMaterialList = service.retrieveWoMaterialList(map);
		response.setList("ds_ModalMaterialList", woMaterialList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 작업계획서 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveWOResultList.*")
	public void retrieveWOResultList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> woResultList = service.retrieveWOResultList(map);
		response.setList("ds_WoResultList", woResultList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 작업계획서-작업 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveResultJobList.*")
	public void retrieveResultJobList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> woJobList = service.retrieveResultJobList(map);
		response.setList("ds_ResultJobList", woJobList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 작업계획서-인건비 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveResultCraftList.*")
	public void retrieveResultCraftList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> woCraftList = service.retrieveResultCraftList(map);
		response.setList("ds_ResultCraftList", woCraftList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 작업계획서-자재 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveResultMaterialList.*")
	public void retrieveResultMaterialList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> woMaterialList = service.retrieveResultMaterialList(map);
		response.setList("ds_ResultMaterialList", woMaterialList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 작업계획서-현상 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveResultSymList.*")
	public void retrieveResultSymList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> symList = service.retrieveResultSymList(map);
		response.setList("ds_ResultSymList", symList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 작업계획서-조치내역 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveResultList.*")
	public void retrieveResultList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> resultList = service.retrieveResultList(map);
		response.setList("ds_ResultList", resultList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 예방정비-예방정비마스터 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrievePrevMaintList.*")
	public void retrievePrevMaintList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> prevMaintList = service.retrievePrevMaintList(map);
		response.setList("ds_PrevMaintList", prevMaintList);
	}
	
	
	/**
	 * <pre>
	 *  드릴다운 예방정비-작업 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrievePrevMaintSubJob.*")
	public void retrievePrevMaintSubJob(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> woJobList = service.retrievePrevMaintSubJob(map);
		response.setList("ds_PrevMaintJobList", woJobList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 예방정비-인건비 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrievePrevMaintSubCraft.*")
	public void retrievePrevMaintSubCraft(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> woCraftList = service.retrievePrevMaintSubCraft(map);
		response.setList("ds_PrevMaintCraftList", woCraftList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 예방정비-자재 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrievePrevMaintSubMaterial.*")
	public void retrievePrevMaintSubMaterial(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> woMaterialList = service.retrievePrevMaintSubMaterial(map);
		response.setList("ds_PrevMaintMaterialList", woMaterialList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 예방정비-예방정비일정 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrievePrevMaintSubList.*")
	public void retrievePrevMaintSubList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> prevMaintSubList = service.retrievePrevMaintSubList(map);
		response.setList("ds_PrevMaintSubList", prevMaintSubList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 예방점검-예방점검일정 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrievePrevChkList.*")
	public void retrievePrevChkList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> prevChkList = service.retrievePrevChkList(map);
		response.setList("ds_PrevChkList", prevChkList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 예방점검-예방점검항목 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrievePrevChkSubList.*")
	public void retrievePrevChkSubList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> prevChkSubList = service.retrievePrevChkSubList(map);
		response.setList("ds_PrevChkSubList", prevChkSubList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 예방점검-예방점검일정 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrievePrevChkScheduleList.*")
	public void retrievePrevChkScheduleList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> prevChkScheduleList = service.retrievePrevChkScheduleList(map);
		response.setList("ds_PrevChkScheduleList", prevChkScheduleList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 Thing관리-Thing 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveThingList.*")
	public void retrieveThingList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> thingList = service.retrieveThingList(map);
		response.setList("ds_ThingList", thingList);
	}
	
	/**
	 * <pre>
	 *  드릴다운 Thing관리-자료전송내역
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveThingSub01List.*")
	public void retrieveThingSub01List(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> thingSub01List = service.retrieveThingSub01List(map);
		response.setList("ds_ThingSub01List", thingSub01List);
	}
	
	/**
	 * <pre>
	 *  드릴다운 Thing관리-자료전송이력
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveThingSub02List.*")
	public void retrieveThingSub02List(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> thingSub02List = service.retrieveThingSub02List(map);
		response.setList("ds_ThingSub02List", thingSub02List);
	}
	
}
