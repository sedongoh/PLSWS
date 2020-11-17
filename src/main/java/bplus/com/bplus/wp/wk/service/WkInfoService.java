package com.bplus.wp.wk.service;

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
 * System Class : 작업기본관리
 * Program Name : WorkInfoService
 * Description : 작업기본관리 등록/수정/삭제를 위한 @Service 클래스
 * Author : Jason
 * Created Date : 2017-03-17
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
public class WkInfoService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(WkInfoService.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 작업기본관리 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWorkInfo(Map<String, Object> data) {
		return dao.queryForMapList("wkInfo.retrieveWorkInfo", data);
	}


	/**
	 * 작업관리 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveWorkInfo(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wkInfo.insertWorkInfo", record);
				dao.update("wkInfo.insertworkProcessNew", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wkInfo.updateWorkInfo", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("wkInfo.deleteWorkInfo", record);

				dao.update("wkPrcssDtl.deleteWkPrcss", record);		//공정 자료 삭제
				dao.update("wkPrcssDtl.deleteWorkMat", record);		//자재 자료 삭제
				dao.update("wkInfo.deleteWorkMan", record);			//인력 자료 삭제
				dao.update("wkInfo.deleteReference", record);		//사고사례 자료 삭제
				dao.update("wkInfo.deleteWorksheet", record);		//워크시트 자료 삭제
				dao.update("wkInfo.deleteSafe", record);			//안전 자료 삭제
				dao.update("wkInfo.deleteNotice", record);			//주의사항 자료 삭제
				dao.update("wkInfo.deletePerformer", record);		//수행자확인 자료 삭제
				dao.update("wkInfo.deleteParallel", record);		//병행수행 자료 삭제
			}
		});
	}

	/**
	 * 작업기본관리 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWorkInfoMaxVer(Map<String, Object> data) {
		return dao.queryForMapList("wkInfo.retrieveWorkInfoMaxVer", data);
	}

	/**
	 * 1. 상세정보 Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveWorkInfoVer(
			GridData<HashMap> workInfoVerList, Map<String, Object> data) {
		//Max 버전 가져옮
		Integer orderVerNew = dao.queryForObject("wkInfo.retrieveWorkInfoMaxVer", data, Integer.class);

        for(int i=0;i<workInfoVerList.size();i++) {
        	workInfoVerList.get(i).put("orderVerNew", orderVerNew);
        }
        saveWorkInfoVerIns(workInfoVerList);
	}

	/**
	 * 작업관리 목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveWorkInfoVerIns(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("wkInfo.insertWorkInfoVer", record);
				dao.update("wkInfo.insertworkProcessVer", record);	//공정 자료 Insert
				dao.update("wkInfo.insertWorkMatVer", record);		//자재 자료 Insert
				dao.update("wkInfo.insertWorkManVer", record);		//인력 자료 Insert
				dao.update("wkInfo.insertReferenceVer", record);	//사고사례 자료 Insert
				dao.update("wkInfo.insertWorksheetVer", record);	//워크시트 자료 Insert
				dao.update("wkInfo.insertSafeVer", record);			//안전 자료 Insert
				dao.update("wkInfo.insertNoticeVer", record);		//주의사항 자료 Insert
				dao.update("wkInfo.insertPerformerVer", record);	//수행자확인 자료 Insert
				dao.update("wkInfo.insertParallelVer", record);		//병행수행 자료 Insert
			}
		});
	}
}
