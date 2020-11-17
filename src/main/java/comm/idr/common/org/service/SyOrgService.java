package idr.common.org.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.common.org.domain.OrgInfo;
import idr.extend.query.CommonDao;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : 공통
 * 프로그램 : SyOrgService
 * 설    명 : 조직정보 조회를 위한 service 클래스
 * 작 성 자 : BEQUS
 * 작성일자 : 2013-12-08
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일       이 름 사유
 * ---------------------------------------------------------------
 * 2013-12-08 BEQUS 최초 작성
 * ---------------------------------------------------------------
 * </pre>
 *
 * @version 1.0
 */
@Service
public class SyOrgService {
	/**
	 * DB 처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao commonDao;

	/**
	 * <pre>
	 * 조직 정보를 조건에 의한 자료 조회한다.
	 * </pre>
	 *
	 * @param param 조회조건 조직코드,조직명
	 * @return 조직정보리스트
	 */
	public List<OrgInfo> retrieveOrgList(Map<String, Object> param) {
		return commonDao.queryForList("SyOrg.retrieveOrgList", param, OrgInfo.class);
	}

    /**
     * <pre>
     * 조직 정보를 조건에 의한 자료 조회한다.
     * </pre>
     *
     * @param param 조회조건 조직코드,조직명
     * @return 조직정보리스트
     */
    public List<Map<String, Object>> retrieveOrgTreeList(Map<String, Object> requestMap) {
        return commonDao.queryForMapList("SyOrg.retrieveOrgTreeList", requestMap);
    }

    /**
     * <pre>
     * 조직 정보를 조건에 의한 자료 조회한다.
     * </pre>
     *
     * @param param 조회조건 조직코드,조직명
     * @return 조직정보리스트
     */
    public List<Map<String, Object>> retrieveOrgEmpList(Map<String, Object> requestMap) {
        return commonDao.queryForMapList("SyOrg.retrieveOrgEmpList", requestMap);
    }

    /**
     * 조직 Drop List 조회
     * @param parameter
     * @return
     */
    public List<Map<String, Object>> retrieveOrgDropList(Map<String, Object> requestMap) {
        return commonDao.queryForMapList("SyOrg.retrieveOrgDropList", requestMap);
    }

    /**
     * <pre>
     * 조직 정보를 조건에 의한 자료 조회한다.
     * </pre>
     *
     * @param param 조회조건 조직코드,조직명
     * @return 조직정보리스트
     */
    public List<Map<String, Object>> retrieveOrgEmpListForChart(Map<String, Object> requestMap) {
        return commonDao.queryForMapList("SyOrg.retrieveOrgEmpListForChart", requestMap);
    }

    /**
     * <pre>
     * 조직 정보를 조건에 의한 자료 조회한다.
     * </pre>
     *
     * @param param 조회조건 조직코드,조직명
     * @return 조직정보리스트
     */
    public List<Map<String, Object>> retrieveOrgListForChart(Map<String, Object> requestMap) {
        return commonDao.queryForMapList("SyOrg.retrieveOrgListForChart", requestMap);
    }
}
