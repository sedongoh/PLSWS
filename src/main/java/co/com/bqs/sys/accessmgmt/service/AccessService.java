package com.bqs.sys.accessmgmt.service;

import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import com.bqs.sys.accessmgmt.controller.AccessController;

import idr.extend.query.CommonDao;

/**
*
* </pre>
*
* @version 1.0
*
* <pre>
* ---------------------------------------------------------------
* System Class : Access List
* Program Name : AccessService
* Description : System Access List / Menu Access List / User Access List
* Service Class
* Author : jh Kwon
* Created Date : 2014-04-09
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
public class AccessService {
	/**
	 * Access declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(AccessController.class);

	/**
	 * (dao) Common for DB treatment
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * System Access List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveAccessList(Map<String, Object> data) {
		return dao.queryForMapList("access.retrieveAccessList", data);
	}

	/**
	 * System Access List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveAccessSystemList(Map<String, Object> data) {
		return dao.queryForMapList("access.retrieveAccessSystemList", data);
	}

	/**
	 * Menu Access List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveAccessMenuList(Map<String, Object> data) {
		return dao.queryForMapList("access.retrieveAccessMenuList", data);
	}

	/**
	 * User Access List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveAccessUserList(Map<String, Object> data) {
		return dao.queryForMapList("access.retrieveAccessUserList", data);
	}
}
