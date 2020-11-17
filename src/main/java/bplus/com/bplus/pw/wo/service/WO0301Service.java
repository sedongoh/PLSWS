package com.bplus.pw.wo.service;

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
 * <pre>
 * ---------------------------------------------------------------
 * System Class : 기술문서관리
 * Program Name : WO0301Service
 * Description : 기술문서 등록/수정/삭제를 위한 @Service 클래스
 * Author : Jun.
 * Created Date : 2013-12-10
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
public class WO0301Service {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(WO0301Service.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 기술문서 트리 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWO0301Tree(Map<String, Object> data) {
		return dao.queryForMapList("wo0301.retrieveWO0301Tree", data);
	}

	/**
	 * 기술문서 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWO0301List(Map<String, Object> data) {
		return dao.queryForMapList("wo0301.retrieveWO0301List", data);
	}

	/**
	 * 작업 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWoRJobList(Map<String, Object> data) {
		return dao.queryForMapList("wo0301.retrieveWoRJobList", data);
	}

	/**
	 * Craft 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWoRCraftList(Map<String, Object> data) {
		return dao.queryForMapList("wo0301.retrieveWoRCraftList", data);
	}

	/**
	 * 자재 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWoRMaterialList(Map<String, Object> data) {
		return dao.queryForMapList("wo0301.retrieveWoRMaterialList", data);
	}

	/**
	 * 현상 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWoSymList(Map<String, Object> data) {
		return dao.queryForMapList("wo0301.retrieveWoSymList", data);
	}

	/**
	 * 조치 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWoResultList(Map<String, Object> data) {
		return dao.queryForMapList("wo0301.retrieveWoResultList", data);
	}

	/**
	 * 1. 상세정보 Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveWoProcessAll(
			GridData<HashMap> wo0301List,
			GridData<HashMap> jobList,GridData<HashMap> craftList,GridData<HashMap> materialList,
			GridData<HashMap> symList,GridData<HashMap> resultList) {


		saveWO0301(wo0301List); //설계상세save
		saveJob(jobList); //작업Save
		saveCraft(craftList); //작업Save
		saveMaterial(materialList); //작업Save

		saveSym(symList); //현상Save
		saveResult(resultList); //조치Save

	}
	/**
	 * 기술문서 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveWO0301(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wo0301.insertWO0301", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wo0301.updateWO0301", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wo0301.deleteWO0301", record);
			}
		});
	}





	/**
	 * 작업 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveJob(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());
				record.put("orgCd", UserInfo.getOrgCd());
				dao.update("wo0301.insertJob", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wo0301.updateJob", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wo0301.deleteJob", record);
			}
		});
	}

	/**
	 * 인건비 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveCraft(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());
				record.put("orgCd", UserInfo.getOrgCd());
				dao.update("wo0301.insertCraft", record);

				dao.update("wo0301.updateWO0301Craft", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wo0301.updateCraft", newRecord);
				dao.update("wo0301.updateWO0301Craft", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wo0301.deleteCraft", record);
				dao.update("wo0301.updateWO0301Craft", record);

			}
		});
	}

	/**
	 * 기타경비 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveMaterial(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());
				
				dao.update("wo0301.insertMaterial", record);

				dao.update("wo0301.updateWO0301Pt", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wo0301.updateMaterial", newRecord);
				dao.update("wo0301.updateWO0301Pt", newRecord);
			}

			public void delete(HashMap record, int index) {
				record.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("wo0301.deleteMaterial", record);
				dao.update("wo0301.updateWO0301Pt", record);
			}
		});

	}


	/**
	 * 현상 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveSym(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());
				record.put("orgCd", UserInfo.getOrgCd());
				record.put("woDiv", "WO0301");
				dao.update("wo0301.insertSym", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				newRecord.put("woDiv", "WO0301");

				dao.update("wo0301.updateSym", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wo0301.deleteSym", record);
			}
		});

	}

	/**
	 * 조치 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveResult(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());
				record.put("orgCd", UserInfo.getOrgCd());
				dao.update("wo0301.insertResult", record);

			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wo0301.updateResult", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wo0301.deleteResult", record);
			}
		});

	}


	/**
	 * 작업취소/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveWoCancelWO0301(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("wo0301.updateWoCancelWO0301", record);
			}
		});

	}
	
	/**
	 * 작업결과서 상세 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWO0301Detail(Map<String, Object> data) {
		return dao.queryForMapList("wo0301.retrieveWO0301Detail", data);
	}
}