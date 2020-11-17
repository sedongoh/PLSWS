package idr.common.privmenu.controller;

import java.util.Map;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.login.domain.LoginInfo;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.iam.UserInfo;

/**

 * <pre>
 * ---------------------------------------------------------------
 * System Class : 사용자별 권한
 * Program Name : PrivMenu
 * Description : 사용자별 권한관리를 위한 controller 클래스
 * Author : 박광섭
 * Created Date :
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 * 2012-02-22             최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
@Controller
@RequestMapping("sys/common/privmenu/*")
public class PrivMenuController {
    /**
    *
    * @param request
    * @param response
    */
    @RequestMapping(value = { "retrieveMenuPriv.*" })
    public void retrieveMenuPriv(BqsRequest request, BqsResponse response) {
        Map<String, Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
        String menuId = inputData.get("menuId").toString();
        UserInfo.getUserInfo().setMenuId(menuId);
        String menuCd = UserInfo.getMenuCd();
        String authString = ((LoginInfo)UserInfo.getLoginInfo()).getUserPrivByMenuCd(menuCd);
        response.addParam("fv_ButtonPriv", authString);
    }
}
