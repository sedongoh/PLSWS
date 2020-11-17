package idr.common.user.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.basis.integration.sap.JcoConnector;
import idr.basis.integration.sap.JcoNewExecutor;
import idr.common.user.domain.SyUserInfo;
import idr.extend.core.exception.BizException;
import idr.extend.query.CommonDao;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 :
 * 프로그램 : SyUserService
 * 설    명 : Co사용자 관리를 위한 service 클래스
 * 작 성 자 : BEQUS
 * 작성일자 : 2013-12-05
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 * 2013-12-07             최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
@Service
public class SyUserService {

	/**
	 * DB처리를 위한  공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao commonDao;

    //@Autowired
    private JcoConnector connector;
	/**
	 * <pre>
	 * 사용자 정보(List) 조회
	 * </pre>
	 * @param param
	 * @return
	 */
	public List<SyUserInfo> retrieveUserList(Map<String, Object> param) {
		return commonDao.queryForList("SyUser.selectSyUserList", param, SyUserInfo.class);
	}
    /**
     * <pre>
     * URL 리턴 관리
     * </pre>
     * @param requestMap
     * @return URL
     */
    public String GetURI(Map<String, Object> requestMap) {
        JcoNewExecutor executor = new JcoNewExecutor(connector);
        try{
            executor.initClient("bqs");
            executor.initFunction("HRWPC_RFC_EP_READ_PHOTO_URI");
            executor.setInputParam(requestMap);
            executor.invokeFunction();

            String URI = executor.getOutputValue("URI") ;         //return value
            executor.releaseClient();
            return URI ;
        }catch(Exception se){
            throw new BizException(se.getMessage());    //error시 Xplatform 화면으로 Return
        }
    }
}
