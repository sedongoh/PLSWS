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
 * <pre>
 * ---------------------------------------------------------------
 * System Class : 메뉴관리
 * Program Name : MenuFormService
 * Description : 공통코드 등록/수정/삭제를 위한 @Service 클래스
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
public class MenuFormService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(MenuFormService.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 메뉴 트리 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEQ0101TreeTemp(Map<String, Object> data) {
		return dao.queryForMapList("menuForm.retrieveEQ0101TreeTemp", data);
	}

	/**
	 * 메뉴 트리 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveMenuFormTree(Map<String, Object> data) {
		return dao.queryForMapList("menuForm.retrieveMenuFormTree", data);
	}

	/**
	 * 메뉴 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveMenuFormList(Map<String, Object> data) {
		return dao.queryForMapList("menuForm.retrieveMenuFormList", data);
	}

	/**
	 * 메뉴 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveMenuForm(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("menuForm.insertMenuForm", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("menuForm.updateMenuForm", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("authByMenu.deleteAuthByMenu", record);
				dao.update("menuForm.deleteMenuForm", record);
			}
		});
	}
}
