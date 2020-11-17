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
 * System Class : 레포트관리
 * Program Name : Service
 * Description : 레포트등록/수정/삭제를 위한 @Service 클래스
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
public class RptMngCdService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(RptMngCdService.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 레포트항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveRptMngHList(Map<String, Object> data) {
		return dao.queryForMapList("rptMngCd.retrieveRptMngHList", data);
	}

	/**
	 * 레포트항목 목록 추가/수정
	 *
	 * @return void
	 */
	public void saveRptMngH(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("rptMngCd.insertRptMngH", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("rptMngCd.updateRptMngH", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("rptMngCd.deleteRptMngH", record);
				dao.update("rptMngCd.deleteRptMngHByRptMngD", record);
			}
		});
	}

	/**
	 * 레포트세부항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveRptMngDList(Map<String, Object> data) {
		return dao.queryForMapList("rptMngCd.retrieveRptMngDList", data);
	}

	/**
	 * 레포트세부항목 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void saveRptMngD(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("rptMngCd.insertRptMngD", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("rptMngCd.updateRptMngD", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("rptMngCd.deleteRptMngD", record);
			}
		});
	}

	/**
	 * 레포트 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void saveRptMng(GridData<HashMap>  RptMngHList, GridData<HashMap>  RptMngDList) {
		saveRptMngH(RptMngHList);
		saveRptMngD(RptMngDList);
	}

}
