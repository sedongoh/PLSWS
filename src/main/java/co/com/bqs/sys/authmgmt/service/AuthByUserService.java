package com.bqs.sys.authmgmt.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.basis.data.GridData;
import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.query.callback.AbstractRowStatusCallback;

/**
*
* </pre>
*
* @version 1.0
*
* <pre>
* ---------------------------------------------------------------
* System Class : Authority Management
* Program Name : AuthByUserService
* Description : Authorized By The User registration / modification / deletion of @Service Class
* Author : Jason PARK
* Created Date : 2013-12-18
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
public class AuthByUserService {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(AuthByUserService.class);

	/**
	 * (dao) Common for DB treatment
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * Authority Combo List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveAuthComboList(Map<String, Object> data) {
		return dao.queryForMapList("authByUser.retrieveAuthComboList", data);
	}

	/**
	 * Authorized By The User List Retrieve
	 *retrieveAuthComboList
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveAuthByUserList(Map<String, Object> data) {
		return dao.queryForMapList("authByUser.retrieveAuthByUserList", data);
	}

	/**
	 * Authorized By The Priv List Retrieve
	 *retrieveAuthComboList
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveAuthByPrivList(Map<String, Object> data) {
		return dao.queryForMapList("authByUser.retrieveAuthByPrivList", data);
	}

	/**
	 * The User List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveUserList(Map<String, Object> data) {
		return dao.queryForMapList("authByUser.retrieveUserList", data);
	}

	/**
	 * The User List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePrivList(Map<String, Object> data) {
		return dao.queryForMapList("authByUser.retrievePrivList", data);
	}

	/**
	 * Authorized By The User List Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveAuthByUser(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("authByUser.insertAuthByUser", record);
			}

			
			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("authByUser.updateAuthByUser", newRecord);
			}

			
			public void delete(HashMap record, int index) {
				dao.update("authByUser.deleteAuthByUser", record);
			}
		});
	}
}
