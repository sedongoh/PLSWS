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
* Program Name : AuthorityService
* Description : Authority Code registration / modification / deletion of @Service Class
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
public class AuthorityService {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(AuthorityService.class);

	/**
	 * (dao) Common for DB treatment
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * Privilege List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveAuthorityList(Map<String, Object> data) {
		return dao.queryForMapList("authority.retrieveAuthorityList", data);
	}

	/**
	 * Privilege List Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void savePrivCd(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("authority.insertAuthority", record);
				dao.update("authority.insertMenuTop", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("authority.updateAuthority", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("authByUser.deleteAuthByUser", record);
				dao.update("authByMenu.deleteAuthByMenu", record);
				dao.update("authority.deleteAuthority", record);
			}
		});
	}
}
