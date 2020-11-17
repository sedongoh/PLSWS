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
import idr.common.message.service.MessageService;
import idr.extend.core.exception.BizException;
import idr.extend.core.message.DatabaseMessageSource;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.query.callback.AbstractRowStatusCallback;
import idr.extend.util.SpringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class : 메시지관리
 * Program Name : MsgFormService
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
public class MsgFormService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(MsgFormService.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 메시지 목록 조회
	 * 
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveMsgFormList(Map<String, Object> data) {
		return dao.queryForMapList("msgForm.retrieveMsgFormList", data);
	}

	/**
	 * 메시지 목록 추가/수정/삭제
	 * 
	 * @return List<Map<String, Object>>
	 */
	public void saveMsgForm(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			
			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("msgForm.insertMsgForm", record);
			}

			
			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("msgForm.updateMsgForm", newRecord);
			}

			
			public void delete(HashMap record, int index) {
				dao.update("msgForm.deleteMsgForm", record);
			}
		});
	}

	/**
	 * 메시지 목록 캐쉬 갱신
	 * 
	 * @return List<Map<String, Object>>
	 */
	public void refreshMsgForm() {
        try{
            DatabaseMessageSource messageSource = (DatabaseMessageSource) SpringUtil.getBean(WebContext.getRequest(), "messageSource");
            messageSource.reloadMessage();

            MessageService msForXP = (MessageService) SpringUtil.getBean(WebContext.getRequest(), "messageService");
            msForXP.writeMessageForJQuery();
        }catch(Exception e){
        	throw new BizException("bqs.err.failRefreshMsg");
        }
	}
}
