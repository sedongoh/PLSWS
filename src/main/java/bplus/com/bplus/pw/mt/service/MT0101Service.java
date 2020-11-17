package com.bplus.pw.mt.service;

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
import ch.qos.logback.core.net.SyslogOutputStream;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class : 점검데이터 작성
 * Program Name : MT0101Service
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
public class MT0101Service {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(MT0101Service.class);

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
	public List<Map<String, Object>> retrieveMT0101(Map<String, Object> data) {
		return dao.queryForMapList("mt0101.retrieveMT0101", data);
	}

	/**
	 * 점검항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveMT0101Sub(Map<String, Object> data) {
		return dao.queryForMapList("mt0101.retrieveMT0101Sub", data);
	}

	public List<Map<String, Object>> retrieveMT0101SubJob(Map<String, Object> data) {
		return dao.queryForMapList("mt0101.retrieveMT0101SubJob", data);
	}

	public List<Map<String, Object>> retrieveMT0101SubCraft(Map<String, Object> data) {
		return dao.queryForMapList("mt0101.retrieveMT0101SubCraft", data);
	}

	public List<Map<String, Object>> retrieveMT0101SubParts(Map<String, Object> data) {
		return dao.queryForMapList("mt0101.retrieveMT0101SubParts", data);
	}

	/**
	 * 점검일정 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveMT0101Sub2(Map<String, Object> data) {
		return dao.queryForMapList("mt0101.retrieveMT0101Sub2", data);
	}

	public void saveMainMT0101List(GridData<HashMap> ds_MT0101List, GridData<HashMap> ds_MT0101SubJobList,  GridData<HashMap> ds_MT0101SubCraftList, GridData<HashMap> ds_MT0101SubPartsList){
		saveMT0101List(ds_MT0101List);
		saveMT0101ListSubJob(ds_MT0101SubJobList);
		saveMT0101ListSubCraft(ds_MT0101SubCraftList);
		saveMT0101ListSubPart(ds_MT0101SubPartsList);
	}

	/**
	 * 점검목록 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveMT0101List(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				//TBM인지 UBM인지 구분해서 처리
				if ("T".equals(record.get("pmTp"))){
					dao.update("mt0101.saveMT0101ListTpm", record);
				} else {
					dao.update("mt0101.saveMT0101ListUpm", record);
				}

			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				if ("T".equals(newRecord.get("pmTp"))){
					dao.update("mt0101.updateMT0101ListTpm", newRecord);
				} else {
					dao.update("mt0101.updateMT0101ListUpm", newRecord);
				}
			}

		});
	}

	/**
	 * 점검항목 추가/수정/삭제
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveMT0101ListSubJob(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("mt0101.saveMT0101ListSubJob", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("mt0101.updateMT0101ListSubJob", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("mt0101.deleteMT0101ListSubJob", record);
			}
		});
	}

	public void saveMT0101ListSubCraft(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("mt0101.saveMT0101ListSubCraft", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("mt0101.updateMT0101ListSubCraft", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("mt0101.deleteMT0101ListSubCraft", record);
			}
		});
	}
	
	public void saveMT0101ListSubPart(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("mt0101.saveMT0101ListSubPart", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("mt0101.updateMT0101ListSubPart", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("mt0101.deleteMT0101ListSubPart", record);
			}
		});
	}

	public List<Map<String, Object>> retrieveStNo1(Map<String, Object> data) {
		return dao.queryForMapList("mt0101.retrieveStNo1", data);
	}

	public List<Map<String, Object>> retrieveStNo2(Map<String, Object> data) {
		return dao.queryForMapList("mt0101.retrieveStNo2", data);
	}

	public List<Map<String, Object>> retrieveStNo3(Map<String, Object> data) {
		return dao.queryForMapList("mt0101.retrieveStNo3", data);
	}

	public List<Map<String, Object>> retrieveStNo4(Map<String, Object> data) {
		return dao.queryForMapList("mt0101.retrieveStNo4", data);
	}

	public List<Map<String, Object>> retrieveCalender(Map<String, Object> data) {
		return dao.queryForMapList("mt0101.retrieveCalender", data);
	}
}
