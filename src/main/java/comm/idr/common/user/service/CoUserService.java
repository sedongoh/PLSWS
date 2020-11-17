package idr.common.user.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.extend.query.CommonDao;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : CoUserService
 * Description : Co사용자 관리를 위한 service 클래스
 * Author : 홍두희
 * Created Date : 2012-12-05
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 * 2011-12-07             최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
@Service
public class CoUserService {

	/**
	 * DB처리를 위한  공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao commonDao;

	/**
	 * <pre>
	 * 사용자 정보(List) 조회
	 * </pre>
	 * @param param
	 * @return
	 */
	public List<Map<String, Object>> retrieveUserList(Map<String, Object> param) {
		return commonDao.queryForMapList("CoUser.selectCoUserList", param);
	}
}
