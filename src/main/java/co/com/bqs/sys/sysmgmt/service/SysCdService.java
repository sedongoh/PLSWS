package com.bqs.sys.sysmgmt.service;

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
public class SysCdService {
	/**
	 *  Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(SysCdService.class);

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
	public List<Map<String, Object>> retrieveSysCdList(Map<String, Object> data) {
		return dao.queryForMapList("sysCd.retrieveSysCdList", data);
	}

	/**
	 * System Code List Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveSysCdAll(GridData<HashMap>  gridData, GridData<HashMap>  gridData1) {
		saveSubSysCd(gridData1);
		saveSysCd(gridData);
	}
		/**
	 * System Code List Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveSysCd(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("sysCd.insertSysCd", record);
			}

			
			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("sysCd.updateSysCd", newRecord);
			}

			
			public void delete(HashMap record, int index) {
				dao.update("sysCd.deleteSubSysCd", record);
				dao.update("sysCd.deleteSysCd", record);
			}
		});
	}

	/**
	 * Sub System Code List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveSubSysCdList(Map<String, Object> data) {
		return dao.queryForMapList("sysCd.retrieveSubSysCdList", data);
	}

	/**
	 * Sub System Code List Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveSubSysCd(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("sysCd.insertSubSysCd", record);
			}

			
			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("sysCd.updateSubSysCd", newRecord);
			}

			
			public void delete(HashMap record, int index) {
				dao.update("sysCd.deleteSubSysCd", record);
			}
		});
	}
}
