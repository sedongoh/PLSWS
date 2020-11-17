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
import idr.common.mlang.service.support.MlangFactory;
import idr.extend.core.exception.BizException;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.query.callback.AbstractRowStatusCallback;
import idr.extend.util.SpringUtil;

/**
*
* </pre>
*
* @version 1.0
*
* <pre>
* ---------------------------------------------------------------
* System Class : Common Management
* Program Name : MlangCdService
* Description : Multi Languege Code registration / modification / deletion of @Service Class
* Author : Jason PARK
* Created Date : 2013-12-12
* History :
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
public class MlangCdService {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(MlangCdService.class);

	/**
	 * (dao) Common for DB treatment
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * Multi Language List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveMlangCdList(Map<String, Object> data) {
		return dao.queryForMapList("mlangCd.retrieveMlangCdList", data);
	}

	/**
	 * Multi Language List Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveMlangCd(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("mlangCd.insertMlangCd", record);
			}

			
			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("mlangCd.updateMlangCd", newRecord);
			}

			
			public void delete(HashMap record, int index) {
				dao.update("mlangCd.deleteMlangCd", record);
			}
		});
	}

	/**
	 * Multi Language List Program Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveMlangCdConv(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			
			public void insert(HashMap record, int rowNum) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("mlangCd.mergeMlangCdConv", record);
			}
		});
	}

	/**
	 * 공통코드 그룹/Code 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void refreshMlangCd() {
        try{
            MlangFactory mlangFactory = (MlangFactory)SpringUtil.getBean(WebContext.getRequest(),
                    "mlangFactory");
            mlangFactory.refresh();
        }catch(Exception e){
        	throw new BizException("bqs.err.failRefreshMlang");
        }
	}
}
