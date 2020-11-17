package idr.common.file.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.basis.iam.core.common.util.UserInfoHolder;
import idr.common.file.domain.CoFileDownLog;
import idr.extend.iam.UserInfo;
import idr.extend.iam.authentication.UserDefinition;
import idr.extend.query.CommonDao;
import idr.extend.util.ObjUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class : 공통
 * Program Name :
 * 설 명    : Attachment 다운로드 로그 처리 서비스 클래스
 * Author : Jun.
 * Created Date : 2012-11-26
 * History : 최초작성
 * --------------------------------------------------------------------
 * Updated Date 이 름 Reason
 * --------------------------------------------------------------------
 * --------------------------------------------------------------------
 * </pre>
 * @version 1.0
 */

@Service
public class FileDownLogService {

	 /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(FileDownLogService.class);

    /**
     * DB 처리를 위한 공통 dao
     */
    @Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

    /**
	 * 로그 한건 생성
	 *
	 * @param coFile 파일 마스터 정보
     **/
	public void insertCoFileDownLog(CoFileDownLog coFileDownLog) {

		if (ObjUtil.isNull(coFileDownLog))
			return;

		if ( ObjUtil.isNull(coFileDownLog.getUserId())) {
	        if (UserInfoHolder.getUserInfo(UserDefinition.class) == null) {
	        	coFileDownLog.setUserId("REXPERT");
			} else {
				if ( ObjUtil.isNull(UserInfo.getUserId()) ) {
					coFileDownLog.setUserId("REXPERT");
				}
				else {
					coFileDownLog.setUserId(UserInfo.getUserId());
				}
			}
		}

		dao.update("commonFileDownLog.insertFileDownLog", coFileDownLog);
	}

}
