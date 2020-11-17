package com.bplus.wp.wk.service;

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
 * System Class : 작업절차상세관리
 * Program Name : WkPrcssDtlService
 * Description : 작업절차서상세등록   Management registration / modification / deletion of @Service Class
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
public class WkPrcssDtlService {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory
			.getLogger(WkPrcssDtlService.class);

	/**
	 * (dao) Personal for DB treatment
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 작업세부 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWkPrcss(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrieveWkPrcss", data);
	}

	/**
	 * 공종 Rate Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWkLPrcssRate(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrieveWkLPrcssRate", data);
	}

	/**
	 * 작업세부 중공정 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWkMPrcss(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrieveWkMPrcss", data);
	}

	/**
	 * 작업세부 소공정 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWkSPrcss(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrieveWkSPrcss", data);
	}

	/**
	 * 작업코드 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWkPrcssOrderCd(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrieveWkPrcssOrderCd", data);
	}

	/**
	 * 작업버전 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWkPrcssOrderVer(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrieveWkPrcssOrderVer", data);
	}

	/**
	 * 작업대공정 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWkPrcssPrcssCd(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrieveWkPrcssPrcssCd", data);
	}

	/**
	 * 자재 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWorkMat(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrieveWorkMat", data);
	}

	/**
	 * 인력 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWorkMan(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrieveWorkMan", data);
	}

	/**
	 * 사고사례 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveReference(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrieveReference", data);
	}

	/**
	 * Work Sheet Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWorksheet(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrieveWorksheet", data);
	}
	/**
	 * 안전요소 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveSafe(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrieveSafe", data);
	}
	/**
	 * 주의사항 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveNotice(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrieveNotice", data);
	}
	/**
	 * 수행자확인 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePerformer(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrievePerformer", data);
	}
	/**
	 * 병행확인 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveParallel(Map<String, Object> data) {
		return dao.queryForMapList("wkPrcssDtl.retrieveParallel", data);
	}

	/**
	 * 1. 상세정보 Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveWorkProcessAll(
			GridData<HashMap> mProcessCdList,
			GridData<HashMap> sProcessCdList,
			GridData<HashMap> smatList,
			GridData<HashMap> mmatList,
			GridData<HashMap> ematList,
			GridData<HashMap> manList,
			GridData<HashMap> referenceList,
			GridData<HashMap> worksheetList,
			GridData<HashMap> safeList,
			GridData<HashMap> noiticeList,
			GridData<HashMap> performerList,
			GridData<HashMap> parallelList) {

		saveWorkProcess(mProcessCdList); //중공정save
		saveWorkProcess(sProcessCdList); //소공정Save
		saveWorkMat(smatList); //예비품 Save
		saveWorkMat(mmatList); //소비자재 Save
		saveWorkMat(ematList); //소요공기구 Save
		saveWorkMan(manList); //인력 Save
		saveReference(referenceList); //사고사례 Save
		saveWorksheet(worksheetList); //Work Sheet Save
		saveSafe(safeList); //안전 Save
		saveNotice(noiticeList); //주의사항 Save
		savePerformer(performerList); //수행자확인 Save
		saveParallel(parallelList); //병렬수행 Save
	}

	/**
	 * 작업절차 Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveWorkProcess(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wkPrcssDtl.insertWkPrcss", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("wkPrcssDtl.updateWkPrcss", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wkPrcssDtl.deleteWkPrcss", record);
				/* 하위내역 모두 삭제 */
				dao.update("wkPrcssDtl.deleteWkPrcssLow", record);
				dao.update("wkPrcssDtl.deleteWorkMatLow", record);
				dao.update("wkPrcssDtl.deleteWorkManLow", record);
				dao.update("wkPrcssDtl.deleteReferenceLow", record);
				dao.update("wkPrcssDtl.deleteWorksheetLow", record);
				dao.update("wkPrcssDtl.deleteSafeLow", record);
				dao.update("wkPrcssDtl.deleteNoticeLow", record);
				dao.update("wkPrcssDtl.deletePerformerLow", record);
				dao.update("wkPrcssDtl.deleteParallelLow", record);
			}
		});
	}

	/**
	 * 자재 Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveWorkMat(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wkPrcssDtl.insertWorkMat", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("wkPrcssDtl.updateWorkMat", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wkPrcssDtl.deleteWorkMat", record);
			}
		});
	}

	/**
	 * 인력 Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveWorkMan(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wkPrcssDtl.insertWorkMan", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("wkPrcssDtl.updateWorkMan", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wkPrcssDtl.deleteWorkMan", record);
			}
		});
	}

	/**
	 * 사고사례 Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveReference(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wkPrcssDtl.insertReference", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("wkPrcssDtl.updateReference", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wkPrcssDtl.deleteReference", record);
			}
		});
	}

	/**
	 * Work Sheet Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveWorksheet(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wkPrcssDtl.insertWorksheet", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("wkPrcssDtl.updateWorksheet", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wkPrcssDtl.deleteWorksheet", record);
			}
		});
	}

	/**
	 * 안전 Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveSafe(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wkPrcssDtl.insertSafe", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("wkPrcssDtl.updateSafe", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wkPrcssDtl.deleteSafe", record);
			}
		});
	}

	/**
	 * 주의사항 Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveNotice(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wkPrcssDtl.insertNotice", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("wkPrcssDtl.updateNotice", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wkPrcssDtl.deleteNotice", record);
			}
		});
	}

	/**
	 * 수행자확인 Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void savePerformer(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wkPrcssDtl.insertPerformer", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("wkPrcssDtl.updatePerformer", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wkPrcssDtl.deletePerformer", record);
			}
		});
	}

	/**
	 * 병행수행 Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveParallel(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wkPrcssDtl.insertParallel", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("wkPrcssDtl.updateParallel", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wkPrcssDtl.deleteParallel", record);
			}
		});
	}
}
