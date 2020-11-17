package idr.common.mypage.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.basis.data.GridData;
import idr.common.mypage.domain.MyUser;
import idr.common.mypage.service.MyPageService;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.iam.UserInfo;
import idr.extend.util.StringUtil;
/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : 공통
 * 프로그램 : MypageController
 * 설    명 : My Page 관련 콘트롤러
 * 작 성 자 :
 * 작성일자 : 2013-12-01
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 * 2013-12-01    BEQUS    최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
@Controller
@RequestMapping("/sy/common/mypage/*")
public class MypageController {
	/**
	 * Service 클래스 이용하기위한 변수
	 */
	@Autowired
	private MyPageService service;

	/**
	 * <pre>
	 * 사용자 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveSyUser.*")
	public void retrieveSyUser(BqsRequest request, BqsResponse response) {
		Map<String, Object> parameter = request.getParam();
		List<MyUser> returnData = service.retrieveSyUser(parameter);
		response.setList("ds_SyUser", returnData);
	}

    /**
     * <pre>
     * 사용자정보 정보저장
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("saveSyUser.*")
    public void saveSyUser(BqsRequest request, BqsResponse response) {
        GridData<MyUser> userList = request.getGridData("ds_SyUser", MyUser.class);
        service.saveSyUser(userList);

    }
    /**
     * <pre>
     * DATEFORMAT 정보저장
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("saveSyUser1.*")
    public void saveSyUser1(BqsRequest request, BqsResponse response) {

    	Map<String,Object> inputData = request.getParam();
        GridData<MyUser> userList = request.getGridData("ds_SyUser", MyUser.class);

        if (!StringUtil.nvls(inputData.get("dateformat")).equals("")) {
            UserInfo.getUserInfo().setDateFormat(inputData.get("dateformat").toString());
        }
        service.saveSyUser1(userList);

    }
	/**
	 * <pre>
	 * 사용자의 부재정보와 대결자 정보를 조회한다
	 * 결재 메일 수신 여부를 조회한다.
	 * </pre>
	 * @param map
	 *        - userId : 사용자 ID
	 * @return map
	 *        - proxySignUserId : 대결자 ID
	 *        - stDt : 부재 시작일
	 *        - edDt : 부재 종료일
	 */
	@RequestMapping("proxySignRequest.*")
	public void retrieveProxySign(BqsRequest request, BqsResponse response){
	    Map<String, Object> map = request.getParam();

		Map<String, Object> proxySignMap = service.retrieveProxySign(map);

		response.setMap("ds_ProxySign", proxySignMap);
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
	@RequestMapping("insertProxySignRequest.*")
	public void insertProxySign(BqsRequest request, BqsResponse response){
	    Map<String, Object> map = request.getParam();
		service.insertProxySign(map);
	}

	/**
	 * <pre>
	 * 사용자의 부재정보와 대결자 정보를 Insert 한다
	 * </pre>
	 * @param map
	 *        - userId : 사용자 ID
	 *        - proxySignUserId : 대결자 ID
	 *        - signEmailSendYn : 메일 발송 여부
	 */
	@RequestMapping("insertProxySignForSignEmailRequest.*")
	public void insertProxySignForSignEmail(BqsRequest request, BqsResponse response){
		Map<String, Object> map = request.getParam();
		service.insertProxySignForSignEmail(map);
	}
}

