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
 *
 * </pre>
 *
 * @version 1.0
 *
 * <pre>
 * ---------------------------------------------------------------
 * System Class : Common Management
 * Program Name : SysCdService
 * Description : System code registration / modification / deletion of @Service Class
 * Author : Jason PARK
 * Created Date : 2013-12-10
 * History :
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
public class MainService {
	/**
	 *  Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(MainService.class);

	/**
	 * (dao) Common for DB treatment
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * System Code List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveUserInfo(Map<String, Object> data) {
		return dao.queryForMapList("main.retrieveUserInfo", data);
	}


	/**
	 * Sub System Code List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveBirthdayList(Map<String, Object> data) {
		return dao.queryForMapList("main.retrieveBirthdayList", data);
	}

	public List<Map<String, Object>> retrieveMainMTList(Map<String, Object> data) {
		return dao.queryForMapList("main.retrieveMainMTList", data);
	}

	public List<Map<String, Object>> retrieveMain0101Chart(Map<String, Object> data) {
		return dao.queryForMapList("main.retrieveMain0101Chart", data);
	}

	public List<Map<String, Object>> retrieveMain0101List(Map<String, Object> data) {
		return dao.queryForMapList("main.retrieveMain0101List", data);
	}
	public List<Map<String, Object>> retrieveNotiList(Map<String, Object> data) {
		return dao.queryForMapList("main.retrieveNotiList", data);
	}
	public List<Map<String, Object>> retrieveSafetyList(Map<String, Object> data) {
		return dao.queryForMapList("main.retrieveSafetyList", data);
	}
	
	public List<Map<String, Object>> retrieveWorkInfoCntList(Map<String, Object> data) {
		return dao.queryForMapList("main.retrieveWorkInfoCntList", data);
	}
	
	public List<Map<String, Object>> retrieveApprInfoCntList(Map<String, Object> data) {
		return dao.queryForMapList("main.retrieveApprInfoCntList", data);
	}
	
	public List<Map<String, Object>> retrieveWeekInspectionChart(Map<String, Object> data) {
		return dao.queryForMapList("main.retrieveWeekInspectionChart", data);
	}
	
	public List<Map<String, Object>> retrieveWorkOrderAnalysisChart(Map<String, Object> data) {
		return dao.queryForMapList("main.retrieveWorkOrderAnalysisChart", data);
	}
	
	public List<Map<String, Object>> retrieveWeatherPrcsMT(Map<String, Object> data) {
		return dao.queryForMapList("main.retrieveWeatherPrcsMT", data);
	}

	public List<Map<String, Object>> retrieveWeatherTpMT(Map<String, Object> data) {
		return dao.queryForMapList("main.retrieveWeatherTpMT", data);
	}

	public List<Map<String, Object>> retrieveWeatherLocMT(Map<String, Object> data) {
		return dao.queryForMapList("main.retrieveWeatherLocMT", data);
	}
}
