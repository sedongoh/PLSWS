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
 * System Class : 작업요청관리
 * Program Name : WO0101Service
 * Description : 작업요청 등록/수정/삭제를 위한 @Service 클래스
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
public class WO0101Service {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(WO0101Service.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;



	/**
	 * 작업요청 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWO0101List(Map<String, Object> data) {
		return dao.queryForMapList("wo0101.retrieveWO0101List", data);
	}

	/**
	 * 현상 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveSymptmList(Map<String, Object> data) {
		return dao.queryForMapList("wo0101.retrieveSymptmList", data);
	}

	/**
	 * 1. 상세정보 Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveWoProcessAll(
			GridData<HashMap> wo0101List,
			GridData<HashMap> symList) {

		saveWO0101(wo0101List); //작업요청save
		saveSym(symList); //스펙Save
	}
	/**
	 * 작업요청 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveWO0101(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				//작업구분이 돌발정비 일경우
				if ("WT05".equals(record.get("woTp"))) {
					record.put("woReqSts", "AZ");

					dao.update("wo0101.insertWO0101", record);
					dao.update("wo0101.insertWO0301", record);
					
					record.put("orgCd", UserInfo.getOrgCd());
					record.put("woDiv", "WO0101");
					dao.update("wo0101.insertSym", record);

				} else {
					record.put("woReqSts", "AA");
					dao.update("wo0101.insertWO0101", record);
				}
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wo0101.updateWO0101", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wo0101.deleteWO0101", record);
			}
		});
	}



	/**
	 * 작업요청 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveSym(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());
				record.put("orgCd", UserInfo.getOrgCd());
				dao.update("wo0101.insertSymList", record);

			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wo0101.updateSymList", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("wo0101.deleteSymList", record);
			}
		});
	}


	/**
	 * 작업요청 상세 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWO0101Detail(Map<String, Object> data) {
		return dao.queryForMapList("wo0101.retrieveWO0101Detail", data);
	}

	/**
	 * 작업요청 쉬초
	 *
	 * @return
	 */
	public void saveReqCancelWO0101(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("wo0101.updateReqCancelWO0101", record);
			}
		});

	}



}