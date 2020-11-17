package com.bplus.pw.pm.service;

import java.util.ArrayList;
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
 * System Class : 점검데이터 작성
 * Program Name : PM0101Service
 * Description : THING관리데이터 등록/수정/삭제를 위한 @Service 클래스
 * Author : jit13
 * Created Date : 2020-10-19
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
public class PM0101Service {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(PM0101Service.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * THING 관리 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePM0101(Map<String, Object> data) {
		return dao.queryForMapList("pm0101.retrievePM0101", data);
	}

	/**
	 * 미등록THING 관리 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePM0101Not(Map<String, Object> data) {
		return dao.queryForMapList("pm0101.retrievePM0101Not", data);
	}

	/**
	 * 관리이력조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePM0101Sub(Map<String, Object> data) {
		return dao.queryForMapList("pm0101.retrievePM0101Sub", data);
	}

	/**
	 * 자료전송내역 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePM0101Sub02(Map<String, Object> data) {
		return dao.queryForMapList("pm0101.retrievePM0101Sub02", data);
	}

	/**
	 * 자료전송이력 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrievePM0101Sub03(Map<String, Object> data) {
		return dao.queryForMapList("pm0101.retrievePM0101Sub03", data);
	}

	/**
	 * 점검목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void savePM0101List(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());
				record.put("dataDiv", "INSERT");

				dao.update("pm0101.savePM0101List", record);
				//이력테이블에 저장
				dao.update("pm0101.savePM0101ListSub", record);

			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				newRecord.put("dataDiv", "UPDATE");

				dao.update("pm0101.updatePM0101List", newRecord);
				//이력테이블에 저장
				dao.update("pm0101.savePM0101ListSub", newRecord);

			}

			public void delete(HashMap record, int index) {
				record.put("dataDiv", "DELETE");

				dao.update("pm0101.deletePM0101List", record);
				//이력테이블에 저장
				dao.update("pm0101.savePM0101ListSub", record);

			}
		});

	}
}

