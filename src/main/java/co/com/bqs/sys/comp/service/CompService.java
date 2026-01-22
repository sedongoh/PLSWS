package com.bqs.sys.comp.service;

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
* Program Name : CompService
* Description : Common Component registration / modification / deletion of @Service Class
* Author : Jason PARK
* Created Date : 2013-12-12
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
public class CompService {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(CompService.class);

	/**
	 * (dao) Common for DB treatment
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * Common Organization Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveCommOrg(Map<String, Object> data) {

		return dao.queryForMapList("comp.retrieveCommOrg", data);
	}
	/**
	 * Common Organization Tree Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveCommOrgTree(Map<String, Object> data) {

		return dao.queryForMapList("comp.retrieveCommOrgTree", data);
	}
	/**
	 * Common User Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveCommUser(Map<String, Object> data) {
		return dao.queryForMapList("comp.retrieveCommUser", data);
	}
	/**
	 * Common Employee Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveCommEmp(Map<String, Object> data) {
		return dao.queryForMapList("comp.retrieveCommEmp", data);
	}
	/**
	 * Common Employee Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveCommEmpAppt(Map<String, Object> data) {
		return dao.queryForMapList("comp.retrieveCommEmpAppt", data);
	}
	/**
	 * Common Employee Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveCommUserAppt(Map<String, Object> data) {
		return dao.queryForMapList("comp.retrieveCommUserAppt", data);
	}
	/**
	 * Common Employee Condition Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveCommEmpCon(Map<String, Object> data) {
		return dao.queryForMapList("comp.retrieveCommEmpCon", data);
	}

	/**
	 * Common Employee Condition Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveUserDs(Map<String, Object> data) {
		return dao.queryForMapList("comp.retrieveUserDs", data);
	}
}
