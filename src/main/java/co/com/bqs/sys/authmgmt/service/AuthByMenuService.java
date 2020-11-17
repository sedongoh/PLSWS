package com.bqs.sys.authmgmt.service;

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
 * Program Name : AuthByMenuService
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
public class AuthByMenuService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(AuthByMenuService.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 메뉴 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveAuthByMenuTree(Map<String, Object> data) {
		return dao.queryForMapList("authByMenu.retrieveAuthByMenuTree", data);
	}

	/**
	 * 메뉴 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveAuthByMenuPriv(Map<String, Object> data) {
		return dao.queryForMapList("authByMenu.retrieveAuthByMenuPriv", data);
	}

	/**
	 * 메뉴 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveAuthByMenuList(Map<String, Object> data) {
		return dao.queryForMapList("authByMenu.retrieveAuthByMenuList", data);
	}

	/**
	 * 메뉴 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveAuthByMenuInsert(Map<String, Object> data) {
		return dao.queryForMapList("authByMenu.retrieveAuthByMenuInsert", data);
	}

	/**
	 * 메뉴 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveAuthByMenuDelete(Map<String, Object> data) {
		return dao.queryForMapList("authByMenu.retrieveAuthByMenuDelete", data);
	}

	/**
	 * 메뉴 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveAuthByMenu(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("authByMenu.insertAuthByMenu", record);
			}

			
			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("authByMenu.updateAuthByMenu", newRecord);
			}

			
			public void delete(HashMap record, int index) {
				dao.update("authByMenu.deleteAuthByMenu", record);
			}
		});
	}
}
