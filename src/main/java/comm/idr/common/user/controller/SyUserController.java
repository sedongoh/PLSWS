package idr.common.user.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.user.domain.SyUserInfo;
import idr.common.user.service.SyUserService;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 :
 * 프로그램 : SyUserController
 * 설    명 : CO사용자 처리를 위한 controller 클래스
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
@Controller
@RequestMapping("/sy/common/user/*")
public class SyUserController {

	@Autowired
	private SyUserService service;

	/**
	 * <pre>
	 * 사용자 정보(List) 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveUserList.*")
	public void retrieveUserList(BqsRequest request, BqsResponse response) {
		Map<String,Object> param = request.getParam();
		List<SyUserInfo> userList = service.retrieveUserList(param);
		response.setList("output1", userList,SyUserInfo.class);
	}
    /**
     * <pre>
     *  URL 리턴
     * </pre>
     * @param request
     * @param
     */
    @RequestMapping("GetURI.*")
    public void GetURI(BqsRequest request, BqsResponse response){
        Map<String, Object> requestMap = request.getParam();
        String curURI = service.GetURI(requestMap);
        curURI = StringUtil.getText(curURI) ;
        response.addParam("fv_URI", curURI.toString());

    }
}
