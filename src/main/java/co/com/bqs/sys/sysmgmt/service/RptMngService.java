package com.bqs.sys.sysmgmt.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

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
public class RptMngService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(RptMngService.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 *
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveRptMngM(Map<String, Object> data) {
		return dao.queryForMapList("rptMng.retrieveRptMngM", data);
	}

	/**
	 *
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveRptMngD(Map<String, Object> data) {
		return dao.queryForMapList("rptMng.retrieveRptMngD", data);
	}

	/**
	 *
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveRptMngData(Map<String, Object> data) {
		return dao.queryForMapList("rptMng.retrieveRptMngData", data);
	}
}
