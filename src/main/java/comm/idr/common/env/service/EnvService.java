package idr.common.env.service;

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
public class EnvService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(EnvService.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 그리드  목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
    @SuppressWarnings({ "rawtypes", "unused" })
	public List<Map<String, Object>> retrieveEnvGridInfo(Map<String, Object> data) {
		List<Map<String, Object>> gridInfo = dao.queryForMapList("env.retrieveEnvGridInfo", data);
		return gridInfo ;
	}

	/**
	 * 조회조건 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
    @SuppressWarnings({ "rawtypes", "unused" })
	public List<Map<String, Object>> retrieveEnvSearchInfo(Map<String, Object> data) {
		List<Map<String, Object>> searchInfo = dao.queryForMapList("env.retrieveEnvSearchInfo", data);
		return searchInfo ;
	}

	/**
	 * 조회조건 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
    @SuppressWarnings({ "rawtypes", "unused" })
	public List<Map<String, Object>> retrieveEnvInputInfo(Map<String, Object> data) {
		List<Map<String, Object>> inputInfor = dao.queryForMapList("env.retrieveEnvInputInfo", data);
		return inputInfor ;
	}

	/**
	 * 조회조건 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
    @SuppressWarnings({ "rawtypes", "unused" })
	public List<Map<String, Object>> retrieveMyPrcs(Map<String, Object> data) {
		List<Map<String, Object>> myPrcs = dao.queryForMapList("env.retrieveMyPrcs", data);
		return myPrcs ;
	}

	public List<Map<String, Object>> retrieveEqClsTree(Map<String, Object> data) {
		data.put("factoryCd",UserInfo.getTitleInfo().get("factoryCd"));
		return dao.queryForMapList("env.retrieveEqClsTree", data);
	}

	/**
	 * 사업부 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
    @SuppressWarnings({ "rawtypes", "unused" })
	public List<Map<String, Object>> retrieveEnvUserBizPlant(Map<String, Object> data) {
		List<Map<String, Object>> userPlant = dao.queryForMapList("env.retrieveEnvUserBizPlant", data);
		return userPlant ;
	}
	/**
	 * 사업장 목록 조회
	 *
	 * @return List<Map<String, Object>>
	 */
    @SuppressWarnings({ "rawtypes", "unused" })
	public List<Map<String, Object>> retrieveEnvUserBizFactory(Map<String, Object> data) {
		List<Map<String, Object>> userFactory = dao.queryForMapList("env.retrieveEnvUserBizFactory", data);
		return userFactory ;
	}

}