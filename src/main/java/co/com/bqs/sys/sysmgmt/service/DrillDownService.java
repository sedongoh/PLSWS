package com.bqs.sys.sysmgmt.service;

import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.extend.query.CommonDao;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class : 드릴다운
 * Program Name : DrillDownService
 * Description : 
 * Author : Jun.
 * Created Date : 2020-10-26
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 *
 * @version 1.0
 */
@Service
public class DrillDownService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(DrillDownService.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;
	
	/**
	 * 드릴다운 설비 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveDrillDownEQList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveDrillDownEQList", data);
	}

	/**
	 * 스펙 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveSpecList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveSpecList", data);
	}

	/**
	 * 작업이력 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWoHist(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveWoHist", data);
	}

	/**
	 * 이동이력 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveLoHist(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveLoHist", data);
	}


	/**
	 * 수기이력 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEqHist(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveEqHist", data);
	}


	/**
	 * 점검이력 Tab 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveInspectionHistory(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveInspectionHistory", data);
	}

	/**
	 * 점검이력 Tab 마스터조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveInspection(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveInspection", data);
	}
	
	/**
	 * 드릴다운 기술문서 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEQTechDocList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveEQTechDocList", data);
	}
	
	/**
	 * 드릴다운 작업요청서 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWOReqList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveWOReqList", data);
	}
	
	/**
	 * 드릴다운 작업요청서-현상 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveSymptmList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveSymptmList", data);
	}
	
	/**
	 * 드릴다운 작업계획서 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWOPlanList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveWOPlanList", data);
	}
	
	/**
	 * 드릴다운 작업계획서-작업 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWoJobList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveWoJobList", data);
	}
	
	/**
	 * 드릴다운 작업계획서-인건비 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWoCraftList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveWoCraftList", data);
	}
	
	/**
	 * 드릴다운 작업계획서-자재 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWoMaterialList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveWoMaterialList", data);
	}
	
	/**
	 * 드릴다운 작업결과서 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWOResultList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveWOResultList", data);
	}
	
	/**
	 * 드릴다운 작업결과서-작업 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveResultJobList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveResultJobList", data);
	}
	
	/**
	 * 드릴다운 작업결과서-인건비 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveResultCraftList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveResultCraftList", data);
	}
	
	/**
	 * 드릴다운 작업결과서-자재 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveResultMaterialList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveResultMaterialList", data);
	}
	
	/**
	 * 드릴다운 작업결과서-현상 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveResultSymList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveResultSymList", data);
	}
	
	/**
	 * 드릴다운 작업결과서-조치내역 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveResultList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveResultList", data);
	}
	
	/**
	 * 드릴다운 예방정비-예방정비마스터 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePrevMaintList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrievePrevMaintList", data);
	}
	
	/**
	 * 드릴다운 예방정비-작업 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePrevMaintSubJob(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrievePrevMaintSubJob", data);
	}
	
	/**
	 * 드릴다운 예방정비-인건비 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePrevMaintSubCraft(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrievePrevMaintSubCraft", data);
	}
	
	/**
	 * 드릴다운 예방정비-자재 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePrevMaintSubMaterial(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrievePrevMaintSubMaterial", data);
	}
	
	/**
	 * 드릴다운 예방정비-예방정비일정 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePrevMaintSubList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrievePrevMaintSubList", data);
	}
	
	/**
	 * 드릴다운 예방점검-예방점검 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePrevChkList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrievePrevChkList", data);
	}
	
	/**
	 * 드릴다운 예방점검-예방점검항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePrevChkSubList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrievePrevChkSubList", data);
	}
	
	/**
	 * 드릴다운 예방점검-예방점검일정 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePrevChkScheduleList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrievePrevChkScheduleList", data);
	}
	
	/**
	 * 드릴다운 Thing관리-Thing관리 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveThingList(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveThingList", data);
	}
	
	/**
	 * 드릴다운 Thing관리-자료전송내역
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveThingSub01List(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveThingSub01List", data);
	}
	
	/**
	 * 드릴다운 Thing관리-자료전송이력
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveThingSub02List(Map<String, Object> data) {
		return dao.queryForMapList("drillDown.retrieveThingSub02List", data);
	}
	
}