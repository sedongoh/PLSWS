package com.bplus.pw.in.service;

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
 * Program Name : IN0101Service
 * Description : 점검데이터 등록/수정/삭제를 위한 @Service 클래스
 * Author : jit13
 * Created Date : 2019-07-12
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
public class IN0101Service {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(IN0101Service.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 점검작성 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveIN0101(Map<String, Object> data) {
		return dao.queryForMapList("in0101.retrieveIN0101", data);
	}

	/**
	 * 점검항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveIN0101Sub(Map<String, Object> data) {
		return dao.queryForMapList("in0101.retrieveIN0101Sub", data);
	}

	/**
	 * 점검일정 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveIN0101Sub2(Map<String, Object> data) {
		return dao.queryForMapList("in0101.retrieveIN0101Sub2", data);
	}

	/**
	 * 점검목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveIN0101List(GridData<HashMap> IN0101List,
			GridData<HashMap> IN0101ListSub
			) {

		saveIN0101List(IN0101List);
		saveIN0101ListSub(IN0101ListSub);
	}

	public void saveIN0101List(GridData<HashMap> gridData){
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("in0101.saveIN0101List", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("in0101.updateIN0101List", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("in0101.deleteIN0101List", record);
			}
		});

	}

	/**
	 * 점검항목 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveIN0101ListSub(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("in0101.saveIN0101ListSub", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("in0101.updateIN0101ListSub", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("in0101.deleteIN0101ListSub", record);
			}
		});
	}
}
