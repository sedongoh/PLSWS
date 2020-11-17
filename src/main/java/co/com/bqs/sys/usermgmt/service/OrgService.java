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
* Program Name : OrgService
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
public class OrgService {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(OrgService.class);

	/**
	 * (dao) Common for DB treatment
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * Additional Position List Retrieve
	 * retrieveOrgList
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveOrgList(Map<String, Object> data) {
		return dao.queryForMapList("org.retrieveOrgList", data);
	}

	/**
	 * The User List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveOrgTree(Map<String, Object> data) {
		return dao.queryForMapList("org.retrieveOrgTree", data);
	}

	/**
	 * Additional Position List Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveOrgM(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("org.insertOrg", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("org.updateOrg", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("org.deleteOrg", record);
			}
		});
	}

	/**
	 * Additional Position List Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveOrgD(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("org.insertOrgD", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("org.updateOrgD", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("org.deleteOrgD", record);
			}
		});
	}

	/**
	 * 레포트 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void saveOrg(GridData<HashMap>  orgList) {
		saveOrgM(orgList);
		saveOrgD(orgList);
	}
}
