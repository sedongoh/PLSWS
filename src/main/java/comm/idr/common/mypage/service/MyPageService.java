package idr.common.mypage.service;

import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.basis.data.GridData;
import idr.common.mypage.domain.MyUser;
import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.query.callback.AbstractRowStatusCallback;
import idr.extend.security.SecurityUtil;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : 공통 - 사용자관리
 * 프로그램 : MyPage
 * 설    명 : My Page 처리를 위한 service 클래스
 * 작 성 자 : BEQUS
 * 작성일자 : 2013-02-21
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 * 2013-02-21    BEQUS    최초 작성
 * ---------------------------------------------------------------
 * </pre>
 *
 * @version 1.0
 */
@Service
public class MyPageService {

	/**
	 * log 처리를 위한 변수 선언
	 */
	private static Logger logger = LoggerFactory.getLogger(MyPageService.class);

	/**
	 * DB 처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao commonDao;

	/**
	 * <pre>
	 * 사용자 정보를 조건에 의한 자료 조회한다.
	 * 비밀번호는 복호화 처리한다
	 * </pre>
	 *
	 * @param requestMap 조회조건 사용자명,소속조직
	 * @return 사용자정보리스트
	 */
	public List<MyUser> retrieveSyUser(Map<String, Object> requestMap) {
		List<MyUser> userList = commonDao.queryForList("MyPage.selectSyUser", requestMap, MyUser.class);
		for (MyUser user : userList) {
			String pwd = user.getPwd();
			if (pwd != null) {
				try {
					user.setPwd(SecurityUtil.makeUniqueKey(pwd));// 복호화 처리
				} catch (Exception e) {
					logger.info("The pwd of " + user.getUserId() + " decoding error!!!"+e.getMessage());
				}
			}
		}
		return userList;
	}

    /**
     * <pre>
     * 비밀번호를 저장처리한다.
     * 비밀번호는 암호화 처리한다
     * </pre>
     *
     * @param userList 변경된 사용자 정보
     */
    public void saveSyUser(GridData<MyUser> userList) {
        userList.forEachRow(new AbstractRowStatusCallback<MyUser>() {

            public void update(MyUser updatedRecord, MyUser oldRecord, int rowNum) {
                String pwd = updatedRecord.getPwd();
                if (pwd != null && pwd.length() > 0) {

                    updatedRecord.setPwd(SecurityUtil.makeUniqueKey(pwd));// 암호하 처리
                }
                updatedRecord.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
                commonDao.update("MyPage.updateSyUser", updatedRecord);
            }
        });
    }

    /**
     * <pre>
     * DATEFORMAT을 저장처리한다.
     * </pre>
     *
     * @param userList 변경된 사용자 정보
     */
    public void saveSyUser1(GridData<MyUser> userList) {
        userList.forEachRow(new AbstractRowStatusCallback<MyUser>() {

            public void update(MyUser updatedRecord, MyUser oldRecord, int rowNum) {
                updatedRecord.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
                commonDao.update("MyPage.updateSyUser1", updatedRecord);
            }
        });
    }

	/**
	 * <pre>
	 * 사용자의 부재정보와 대결자 정보를 조회한다
	 * </pre>
	 * @param map
	 *        - userId : 사용자 ID
	 * @return map
	 *        - proxySignUserId : 대결자 ID
	 *        - stDt : 부재 시작일
	 *        - edDt : 부재 종료일
	 */
	public Map<String, Object> retrieveProxySign(Map<String, Object> map) {
		map.put("userId", UserInfo.getUserId());
		return commonDao.queryForMap("MyPage.retrieveProxySign", map);
	}

	/**
	 * <pre>
	 * 사용자의 부재정보와 대결자 정보를 Insert 한다
	 * </pre>
	 * @param map
	 *        - userId : 사용자 ID
	 *        - proxySignUserId : 대결자 ID
	 *        - stDt : 부재 시작일
	 *        - edDt : 부재 종료일
	 */
	public void insertProxySign(Map<String, Object> map) {
		Map<String, Object> pMap = retrieveProxySign(map);
		map.put("fstRegUserId", UserInfo.getUserId());
		map.put("fnlEditUserId", UserInfo.getUserId());
		if(pMap == null){
			commonDao.update("MyPage.insertProxySign", map);
		}else{
			String userId = StringUtil.getText(pMap.get("userId"));
			if(userId.equals("")){
				commonDao.update("MyPage.insertProxySign", map);
			}else{
				commonDao.update("MyPage.updateProxySign", map);
			}
		}
	}

	/**
	 * <pre>
	 * 사용자의 부재정보와 대결자 정보를 Insert 한다
	 * </pre>
	 * @param map
	 *        - userId : 사용자 ID
	 *        - proxySignUserId : 대결자 ID
	 */
	public void insertProxySignForSignEmail(Map<String, Object> map) {
		Map<String, Object> pMap = retrieveProxySign(map);
		map.put("fstRegUserId", UserInfo.getUserId());
		map.put("fnlEditUserId", UserInfo.getUserId());

		if(pMap == null){
			commonDao.update("MyPage.insertProxySignForSignEmail", map);
		}else{
			String userId = StringUtil.getText(pMap.get("userId"));

			if(userId.equals("")){
				commonDao.update("MyPage.insertProxySignForSignEmail", map);
			}else{
				commonDao.update("MyPage.updateProxySignForSignEmail", map);
			}
		}
	}

}
