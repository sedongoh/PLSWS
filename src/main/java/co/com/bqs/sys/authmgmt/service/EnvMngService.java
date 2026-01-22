package com.bqs.sys.authmgmt.service;

import java.net.URLDecoder;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.basis.data.GridData;
import idr.common.login.service.LoginService;
import idr.extend.iam.UserInfo;
import idr.extend.iam.authentication.UserDefinition;
import idr.extend.query.CommonDao;
import idr.extend.query.callback.AbstractRowStatusCallback;
import idr.extend.security.SecurityUtil;
import idr.extend.util.StringUtil;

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
public class EnvMngService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(EnvMngService.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

    @Autowired
    private LoginService loginService;
	/**
	 * 레포트항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEnvMngMList(Map<String, Object> data) {
		return dao.queryForMapList("envMng.retrieveEnvMngMList", data);
	}

	/**
	 * 주사업장항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveMainFactory(Map<String, Object> data) {
		return dao.queryForMapList("envMng.retrieveMainFactory", data);
	}

	/**
	 * 레포트항목 목록 추가/수정
	 *
	 * @return void
	 */
	public void saveEnvMngM(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("envMng.insertEnvMngM", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("envMng.updateEnvMngM", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("envMng.deleteEnvMngM", record);
				dao.update("envMng.deleteEnvMngMByEnvMngD", record);
			}
		});
	}

	/**
	 * 다국어 등록
	 *
	 * @return void
	 */
	public void saveEnvMlang(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("envMng.insertEnvKorMlang", record);
				dao.update("envMng.insertEnvEngMlang", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("envMng.insertEnvKorMlang", newRecord);
				dao.update("envMng.insertEnvEngMlang", newRecord);
			}
		});
	}

	/**
	 * 레포트세부항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEnvMngDList(Map<String, Object> data) {
		return dao.queryForMapList("envMng.retrieveEnvMngDList", data);
	}

	/**
	 * 레포트세부항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEnvMngM(Map<String, Object> data) {
		List<Map<String, Object>> EnvMngD = dao.queryForMapList("envMng.retrieveEnvMngM", data);
		return EnvMngD ;
	}

	/**
	 * 레포트세부항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEnvMngP(Map<String, Object> data) {
		List<Map<String, Object>> EnvMngP = dao.queryForMapList("envMng.retrieveEnvMngP", data);
		return EnvMngP ;
	}

	/**
	 * 레포트세부항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveInitEnvMng(Map<String, Object> data) {
		List<Map<String, Object>> EnvMngP = dao.queryForMapList("envMng.retrieveInitEnvMng", data);
		return EnvMngP ;
	}

	/**
	 * 레포트항목 목록 추가/수정
	 *
	 * @return void
	 */

	public void saveInitEnvMngAll(GridData<HashMap>  gridData, GridData<HashMap>  gridData1) {
		saveInitEnvMng(gridData) ;
		saveMainFactory(gridData1) ;
	}

	public void saveInitEnvMng(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				String pwd = StringUtil.getText(newRecord.get("pwd"));
				if (pwd != null && pwd.length() > 0) {
//					newRecord.put("pwd", SecurityUtil.makeUniqueKey(pwd, "SHA1")) ;
					newRecord.put("pwd", SecurityUtil.makeUniqueKey(pwd, "SHA-512")) ;
				}
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("envMng.updateInitEnvMng", newRecord);
			}
		});
	}

	public void saveMainFactory(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				dao.update("envMng.updateMainFacotry", newRecord);
			}
		});
	}

	/**
	 * 레포트세부항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEnvMngV(Map<String, Object> data) {
		List<Map<String, Object>> EnvMngV = dao.queryForMapList("envMng.retrieveEnvMngV", data);
		return EnvMngV ;
	}

	/**
	 * 레포트세부항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveGridIdList(Map<String, Object> data) {
		List<Map<String, Object>> GridId = dao.queryForMapList("envMng.retrieveGridIdList", data);
		return GridId ;
	}

	/**
	 * 레포트세부항목 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void saveEnvMngD(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("envMng.insertEnvMngD", record);
				dao.update("envMng.updateEnvMngP", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("envMng.updateEnvMngD", newRecord);
				dao.update("envMng.updateEnvMngP", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("envMng.deleteEnvMngD", record);
			}
		});
	}
	/**
	 * 레포트 조건 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void saveEnvMngR(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {

				record.put("userId", UserInfo.getUserId());

				dao.update("envMng.insertEnvMngR", record);
				dao.update("envMng.updateEnvMngS", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {

				newRecord.put("userId", UserInfo.getUserId());

				dao.update("envMng.updateEnvMngR", newRecord);
				dao.update("envMng.insertEnvMngS", newRecord);
			}


			public void delete(HashMap record, int index) {
				record.put("userId", UserInfo.getUserId());
				dao.update("envMng.deleteEnvMngR", record);
				dao.update("envMng.deleteEnvMngSObj", record);
			}
		});
	}
	/**
	 * 입력항목 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void saveEnvMngI(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				dao.update("envMng.insertEnvMngI", record);
			}
			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				dao.update("envMng.updateEnvMngI", newRecord);
			}
			public void delete(HashMap record, int index) {
				dao.update("envMng.deleteEnvMngI", record);
			}
		});
	}

	public void saveEnvMngP(GridData<HashMap>  gridData, UserDefinition userInfo) {
		saveEnvMngPS(gridData) ;
		loginService.retrieveEnvGridInfo(new HashMap<String, Object>(), userInfo);
	}

	/**
	 * 레포트세부항목 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void saveEnvMngPS(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("envMng.createEnvMngP", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("envMng.createEnvMngP", newRecord);
			}
		});
	}

	/**
	 * 레포트세부항목 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void saveEnvMngV(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("envMng.createEnvMngV", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("envMng.createEnvMngV", newRecord);
			}
		});
	}

	/**
	 * 레포트 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void saveInit(GridData<HashMap>  gridData, UserDefinition userInfo) {
		saveInitS(gridData);
		loginService.retrieveEnvGridInfo(new HashMap<String, Object>(), userInfo);
	}
	/**
	 * 레포트세부항목 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void saveInitS(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {

			public void insert(HashMap record, int index) {
				dao.update("envMng.deleteInit", record);
			}
		});
	}
	/**
	 * 레포트 목록 추가/수정/삭제
	 *
	 * @return void
	 */
	public void saveEnvMng(GridData<HashMap>  EnvMngMList, GridData<HashMap>  EnvMngDList, GridData<HashMap>  EnvMngRList, GridData<HashMap>  EnvMngIList) {
		saveEnvMngM(EnvMngMList);
		saveEnvMngD(EnvMngDList);
		saveEnvMngR(EnvMngRList);
		saveEnvMngI(EnvMngIList);
	}

	/**
	 * 레포트항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveRptGridList(Map<String, Object> data) {
		return dao.queryForMapList("envMng.retrieveRptGridList", data);
	}
	/**
	 * 레포트항목 조건 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveRptConditionList(Map<String, Object> data) {
		return dao.queryForMapList("envMng.retrieveRptConditionList", data);
	}
	/**
	 * 레포트항목 조건 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveRptInputList(Map<String, Object> data) {
		return dao.queryForMapList("envMng.retrieveRptInputList", data);
	}
	/**
	 * 레포트 조건 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEnvMngRList(Map<String, Object> data) {
		return dao.queryForMapList("envMng.retrieveEnvMngRList", data);
	}
	/**
	 * 입력항목 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEnvMngIList(Map<String, Object> data) {
		return dao.queryForMapList("envMng.retrieveEnvMngIList", data);
	}
	/**
	 * 개인별 검색조건 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveEnvMngS(Map<String, Object> data) {
		List<Map<String, Object>> EnvMngS = dao.queryForMapList("envMng.retrieveEnvMngS", data);
		return EnvMngS ;
	}

	public void saveEnvMngS(GridData<HashMap>  gridData, UserDefinition userInfo) {
		saveSubEnvMngS(gridData) ;
		loginService.retrieveEnvSearchInfo(new HashMap<String, Object>(), userInfo);
		loginService.retrieveEnvInputInfo(new HashMap<String, Object>(), userInfo);
	}

	public void saveSubEnvMngS(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				dao.update("envMng.insertEnvMngS", record);
			}
			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				dao.update("envMng.updateEnvMngS", newRecord);
			}
		});
	}


	public void saveSubInit(GridData<HashMap>  gridData, UserDefinition userInfo) {
		saveSubInitS(gridData) ;
		loginService.retrieveEnvSearchInfo(new HashMap<String, Object>(), userInfo);
	}

	public void saveSubInitS(GridData<HashMap>  gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {
			public void insert(HashMap record, int index) {
				dao.update("envMng.deleteEnvMngS", record);
			}
		});
	}
}