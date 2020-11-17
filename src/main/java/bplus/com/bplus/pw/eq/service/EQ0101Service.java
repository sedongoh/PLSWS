package com.bplus.pw.eq.service;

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
 * System Class : 설비관리
 * Program Name : EQ0101Service
 * Description : 설비 등록/수정/삭제를 위한 @Service 클래스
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
public class EQ0101Service {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(EQ0101Service.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 설비 트리 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEQ0101Tree(Map<String, Object> data) {
		return dao.queryForMapList("eq0101.retrieveEQ0101Tree", data);
	}

	/**
	 * 설비 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEQ0101List(Map<String, Object> data) {
		return dao.queryForMapList("eq0101.retrieveEQ0101List", data);
	}

	/**
	 * 스펙 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveSpecList(Map<String, Object> data) {
		return dao.queryForMapList("eq0101.retrieveSpecList", data);
	}

	/**
	 * 작업이력 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWoHist(Map<String, Object> data) {
		return dao.queryForMapList("eq0101.retrieveWoHist", data);
	}

	/**
	 * 이동이력 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveLoHist(Map<String, Object> data) {
		return dao.queryForMapList("eq0101.retrieveLoHist", data);
	}


	/**
	 * 수기이력 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEqHist(Map<String, Object> data) {
		return dao.queryForMapList("eq0101.retrieveEqHist", data);
	}

	/**
	 * 작업표준 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEqStd(Map<String, Object> data) {
		return dao.queryForMapList("eq0101.retrieveEqStd", data);
	}
	/**
	 * 1. 상세정보 Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveEqProcessAll(
			GridData<HashMap> eq0101List,
			GridData<HashMap> specList,
			GridData<HashMap> eqHist,
			GridData<HashMap> eqStd) {

		saveEQ0101(eq0101List); //설비save
		saveSpec(specList); //스펙Save
//		saveLocHist(eq0101List); //위치이력Save
		saveEqHist(eqHist); //수기설비이력Save
		saveEqStd(eqStd); //설비이력Save
	}
	/**
	 * 설비 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveEQ0101(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("eq0101.insertEQ0101", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				newRecord.put("prevEqPrcs", oldRecord.get("eqPrcs"));

				dao.update("eq0101.updateEQ0101", newRecord);
				if(!oldRecord.get("eqPrcs").equals(newRecord.get("eqPrcs"))) {
					dao.update("eq0101.insertLocHist", newRecord);
				}
			}

			public void delete(HashMap record, int index) {
				dao.update("eq0101.deleteEQ0101", record);
			}
		});
	}

	/**
	 * 설비이동이력/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveLocHist(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fstRegUserId", UserInfo.getUserId());
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				newRecord.put("fstRegUserId", UserInfo.getUserId());
				newRecord.put("prevEqPrcs", oldRecord.get("eqPrcs"));

				dao.update("eq0101.insertLocHist", newRecord);
			}
		});
	}

	/**
	 * 설비 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveEqHist(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("orgCd", UserInfo.getOrgCd());

				dao.update("eq0101.insertEqHist", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("eq0101.updateEqHist", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("eq0101.deleteEqHist", record);
			}
		});
	}

	/**
	 * 스펙 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveSpec(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());
				record.put("orgCd", UserInfo.getOrgCd());
				dao.update("eq0101.insertSpec", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("eq0101.updateSpec", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("eq0101.deleteSpec", record);
			}
		});
	}

	/**
	 * 작업표준 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveEqStd(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("eq0101.insertEqStd", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("eq0101.updateEqStd", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("eq0101.deleteEqStd", record);
			}
		});
	}

	/**
	 * 점검이력 Tab 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveInspectionHistory(Map<String, Object> data) {
		return dao.queryForMapList("eq0101.retrieveInspectionHistory", data);
	}

	/**
	 * 점검이력 Tab 마스터조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveInspection(Map<String, Object> data) {
		return dao.queryForMapList("eq0101.retrieveInspection", data);
	}

	/**
	 * THING Tab 마스터조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveThing(Map<String, Object> data) {
		return dao.queryForMapList("eq0101.retrieveThing", data);
	}
	
}