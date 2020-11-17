package com.bqs.sys.usermgmt.service;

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
* System Class : Additional Position Management
* Program Name : ApptService
* Description : Additional Position registration / modification / deletion of @Service Class
* Author : Jason PARK
* Created Date : 2013-12-19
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
public class ApptService {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(ApptService.class);

	/**
	 * (dao) Common for DB treatment
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * Additional Position List Retrieve
	 * retrieveApptList
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveApptList(Map<String, Object> data) {
		return dao.queryForMapList("appt.retrieveApptList", data);
	}

	/**
	 * The User List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveUserList(Map<String, Object> data) {
		return dao.queryForMapList("appt.retrieveUserList", data);
	}

	/**
	 * Additional Position List Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveAppt(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("appt.insertAppt", record);
			}

			
			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("appt.updateAppt", newRecord);
			}

			
			public void delete(HashMap record, int index) {
				dao.update("appt.deleteAppt", record);
			}
		});
	}
}
