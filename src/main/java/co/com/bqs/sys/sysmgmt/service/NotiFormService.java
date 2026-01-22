package com.bqs.sys.sysmgmt.service;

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
 * Program Name : ST0101Service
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
public class NotiFormService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(NotiFormService.class);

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
	public List<Map<String, Object>> retrieveNotiForm(Map<String, Object> data) {
		return dao.queryForMapList("notiForm.retrieveNotiForm", data);
	}

	public List<Map<String, Object>> retrieveNotiFirst(Map<String, Object> data) {
		return dao.queryForMapList("notiForm.retrieveNotiFirst", data);
	}

	public void saveNotiForm(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			public void insert(HashMap record, int index) {
				Map<String, Object> findSequenceNo = new HashMap<String, Object>();

         	    findSequenceNo.put("seqNm", "SQNOTI_NO_01");
     		    findSequenceNo.put("instcCd", "");

//     		    record.put("notiNo", dao.queryForObject("util.retrieveSequence",findSequenceNo, String.class));
			    record.put("fstRegUserId", UserInfo.getUserId());
			    record.put("fnlEditUserId", UserInfo.getUserId());

			    dao.update("notiForm.saveNotiForm", record);
			}

			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("notiForm.updateNotiForm", newRecord);
			}

			public void delete(HashMap record, int index) {
				dao.update("notiForm.deleteNotiForm", record);
			}

		});
	}

}
