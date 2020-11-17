package com.bplus.wp.bi.service;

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
 * System Class : Basic Management
 * Program Name : BasicMgmtService
 * Description : 기준정보   Management registration / modification / deletion of @Service Class
 * Author : Jason PARK
 * Created Date : 2017-02-27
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
public class BasicMgmtService {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory
			.getLogger(BasicMgmtService.class);

	/**
	 * (dao) Personal for DB treatment
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 리비전 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveRevision(Map<String, Object> data) {
		return dao.queryForMapList("basicWpMgmt.retrieveRevision", data);
	}
	/**
	 * 공정 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveProcess(Map<String, Object> data) {
		return dao.queryForMapList("basicWpMgmt.retrieveProcess", data);
	}
	/**
	 * 자재 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveMaterial(Map<String, Object> data) {
		return dao.queryForMapList("basicWpMgmt.retrieveMaterial", data);
	}
	/**
	 * 인력 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveManpower(Map<String, Object> data) {
		return dao.queryForMapList("basicWpMgmt.retrieveManpower", data);
	}

	/**
	 * 1. 기준정보 Save 1.1 리비전, 1.2 공정, 1.3 자재, 1.4 인력
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveBasicMgmtAll(
			GridData<HashMap> gridDataRevision,
			GridData<HashMap> gridDataProcess,
			GridData<HashMap> gridDataMaterial,
			GridData<HashMap> gridDataManpower) {

		saveRevision(gridDataRevision); //리비전save
		saveProcess(gridDataProcess); // 공정 Save
		saveMaterial(gridDataMaterial); // 자재 Save
		saveManpower(gridDataManpower); // 인력 Save
	}

	/**
	 * 리비전 Information Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveRevision(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("basicWpMgmt.insertRevision", record);
     			dao.update("basicWpMgmt.insertRevisionProcess", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("basicWpMgmt.updateRevision", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("basicWpMgmt.deleteRevision", record);	//리비전
			}
		});
	}


	/**
	 * 공정 Information Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveProcess(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("basicWpMgmt.insertProcess", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("basicWpMgmt.updateProcess", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("basicWpMgmt.deleteProcess", record);	//공정
			}
		});
	}

	/**
	 * 자재 Information Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveMaterial(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("basicWpMgmt.insertMaterial", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("basicWpMgmt.updateMaterial", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("basicWpMgmt.deleteMaterial", record);	//자재
			}
		});
	}


	/**
	 * 인력 Information Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveManpower(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("basicWpMgmt.insertManpower", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("basicWpMgmt.updateManpower", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("basicWpMgmt.deleteManpower", record);	//인력
			}
		});
	}
}
