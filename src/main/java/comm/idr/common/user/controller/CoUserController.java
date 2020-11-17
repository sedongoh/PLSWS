package idr.common.user.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.user.service.CoUserService;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : CoUserController
 * Description : CO사용자 처리를 위한 controller 클래스
 * Author :
 * Created Date :
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
@Controller
@RequestMapping("/user/*")
public class CoUserController {

	@Autowired
	private CoUserService service;

	/**
	 * <pre>
	 *
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveUserList.*")
	public void retrieveUserList(BqsRequest request, BqsResponse response) {
		Map<String,Object> param = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> userList = service.retrieveUserList(param);
		response.setList("output1", userList);

//		List<CoUserInfo> userList = service.retrieveUserList(param);
//		response.setList("output1", userList,CoUserInfo.class);
	}
}
