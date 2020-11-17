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
 * <pre>
 * ---------------------------------------------------------------
 * System Class : 공정관리-트리메뉴
 * Program Name : ProcessFormService
 * Description : 공정관리 등록/수정/삭제를 위한 @Service 클래스
 * Author : jit13.
 * Created Date : 2017-03-14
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
public class BasicPrcssService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(BasicPrcssService.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 공정관리 트리 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveProcessFormTree(Map<String, Object> data) {
		return dao.queryForMapList("processForm.retrieveProcessFormTree", data);
	}

	/**
	 * 공정관리 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveProcessFormList(Map<String, Object> data) {
		return dao.queryForMapList("processForm.retrieveProcessFormList", data);
	}

	/**
	 * 공정관리 리비전 리스트박스 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveRevisionList(Map<String, Object> data) {
		return dao.queryForMapList("processForm.retrieveRevisionList", data);
	}

	/**
	 * 공정관리 기존리비전 리스트박스 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveRevisionListTemp(Map<String, Object> data) {
		return dao.queryForMapList("processForm.retrieveRevisionListTemp", data);
	}

	/**
	 * 공정관리 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveProcessForm(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("processForm.insertProcessForm", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("processForm.updateProcessForm", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("processForm.deleteProcessForm", record);
			}
		});
	}

	/**
	 * 리비전관리 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveRevisionList(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("processForm.insertRevisionList", record);
				dao.update("processForm.insertRevisionProcessCp", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("processForm.updateRevisionList", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("processForm.deleteRevisionList", record);
			}
		});
	}
}
