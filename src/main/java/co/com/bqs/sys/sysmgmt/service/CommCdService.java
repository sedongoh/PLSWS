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
import idr.common.code.CodeCache;
import idr.extend.core.exception.BizException;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.query.callback.AbstractRowStatusCallback;
import idr.extend.util.SpringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class : 공통모듈
 * Program Name : CommCdService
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
public class CommCdService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(CommCdService.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 공통코드 그룹 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveCommGrpCdList(Map<String, Object> data) {
		return dao.queryForMapList("commCd.retrieveCommGrpCdList", data);
	}

	/**
	 * 공통코드 그룹 목록 추가/수정
	 *
	 * @return void
	 */
	public void saveCommGrpCd(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			
			
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());
				
				dao.update("commCd.insertCommGrpCd", record);
			}
			
			
			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				
				dao.update("commCd.updateCommGrpCd", newRecord);
			}
			
			
			public void delete(HashMap record, int index) {
				dao.update("commCd.deleteCommGrpCd", record);
				dao.update("commCd.deleteCommGrpByCommCd", record);
			}
		});
	}

	/**
	 * 공통코드 Code 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveCommCdList(Map<String, Object> data) {
		return dao.queryForMapList("commCd.retrieveCommCdList", data);
	}

	/**
	 * 공통코드 Code 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void saveCommCd(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			
			
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());
				
				dao.update("commCd.insertCommCd", record);
			}
			
			
			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());
				
				dao.update("commCd.updateCommCd", newRecord);
			}
			
			
			public void delete(HashMap record, int index) {
				dao.update("commCd.deleteCommCd", record);
			}
		});
	}

	/**
	 * 공통코드 그룹/Code 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void saveCommGrpCd(GridData<HashMap>  commGrpCdList, GridData<HashMap>  commCdList) {
		saveCommGrpCd(commGrpCdList);
		saveCommCd(commCdList);
	}

	/**
	 * 공통코드 그룹/Code 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void refreshCommCd() {
        try{
            /* 코드성 데이터 메모리에 로딩(캐시) */
            CodeCache codeCache = (CodeCache)SpringUtil.getBean(WebContext.getRequest(), "codeCache");
            codeCache.loadCodeCache();
            codeCache.loadCodeForJQuery();
        }catch(Exception e){
        	throw new BizException("bqs.err.failRefreshCode");
        }
	}
	
	
}
