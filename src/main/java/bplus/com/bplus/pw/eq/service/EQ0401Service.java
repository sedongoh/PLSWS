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
 * System Class : 종류관리
 * Program Name : EQ0401Service
 * Description : 종류 등록/수정/삭제를 위한 @Service 클래스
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
public class EQ0401Service {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(EQ0401Service.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 종류 트리 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEQ0401TpTree(Map<String, Object> data) {
		return dao.queryForMapList("eq0401.retrieveEQ0401TpTree", data);
	}

	/**
	 * 위치 트리 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEQ0401LocTree(Map<String, Object> data) {
		return dao.queryForMapList("eq0401.retrieveEQ0401LocTree", data);
	}

	/**
	 * 종류 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEQ0401List(Map<String, Object> data) {
		return dao.queryForMapList("eq0401.retrieveEQ0401List", data);
	}

	public List<Map<String, Object>> retrieveRevisionList(Map<String, Object> data) {
		return dao.queryForMapList("eq0401.retrieveRevisionList", data);
	}

	/**
	 * 1. 상세정보 Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveEqProcessAll(
			GridData<HashMap> eq0401List) {

		saveEQ0401(eq0401List); //종류save
	}
	/**
	 * 종류 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveEQ0401(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("eq0401.insertEQ0401", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("eq0401.updateEQ0401", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("eq0401.deleteEQ0401", record);
			}
		});
	}

	/**
	 * 종류 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveEQ0401Move(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				if(record.get("eqDiv").equals("EQ")){
					//EQ0101B테이블에 기존 데이터 백업
					dao.update("eq0401.insertEQ0101B", record);
					//이력테이블에 저장
					dao.update("eq0401.insertEQ0103R", record);
 				    //설비는 EQ0101테이블 사용
					dao.update("eq0401.updateEQ0101", record);
				} else {
					//EQ0201B테이블에 기존 데이터 백업
					dao.update("eq0401.insertEQ0201B", record);
					//이력테이블에 저장
					dao.update("eq0401.insertEQ0103R", record);
				    //분류이면 EQ0201테이블 사용
					dao.update("eq0401.updateEQ0201", record);
				}

			}
		});
	}

	public void saveRevision(Map<String, Object> data){
		data.put("fstRegUserId", UserInfo.getUserId());
		data.put("fnlEditUserId", UserInfo.getUserId());

		//리비전 번호 가져오기
		String revNo = dao.queryForObject("eq0401.makeRevNo",data, String.class);

		if (!"".equals(revNo)) {
			data.put("revNo", revNo);

			dao.update("eq0401.saveRevisionEQ0201R", data);
			dao.update("eq0401.saveRevisionEQ0101M", data);
			dao.update("eq0401.saveRevisionEQ0201M", data);
		}
	}

}