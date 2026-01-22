package idr.common.login.controller;

import idr.common.login.service.LoginService;
import idr.common.util.service.UtilService;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.security.SecurityUtil;
import idr.extend.util.StringUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.support.MessageSourceAccessor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.HashMap;
import java.util.Map;

/**
 * @author
 * 로그인 처리를 위한 콘트롤러
 *
 */
@Controller
@RequestMapping("/login/*")
public class LoginController {

	@Autowired
	private UtilService service;

    @Autowired
    private LoginService loginService;

    @Autowired
	private MessageSourceAccessor messageSourceAccessor;

    /**
     * <PRE>
     * DB 조회를 통해 특정 값을 조회
     * </PRE>
     * @author
     */
    @RequestMapping("existUserId.*")
    public void retrieveSingleData(BqsRequest request, BqsResponse response) {
    	Map<String,Object> paramMap = request.get("params", HashMap.class);
        String msg = service.retrieveSingleData(paramMap);
        if(msg == null) {
            Object[] arguments = null;
            msg = messageSourceAccessor.getMessage("co.err.noUserId", arguments);
        } else {
            msg = "";
        }
        response.addSuccessMessage(msg);
    }

    /**
     * <pre>
     *  logout
     * </pre>
     * @param
     * @param
     */
    @RequestMapping("logout.*")
    public void logout(BqsRequest request, BqsResponse response)  {
        Map<String, Object> input = RequestUtil.getParam(request, WebContext.getRequest());
        loginService.logOut(input);
    }

    /**
     * <PRE>
     * 본사 / 현장 포탈용
     * 특정 현장에서 접근하는 로그인 페이지에 전달해야 하는 변수 처리용
     * http://idr.com/bqs/login/loginPage.xpl?instcId=102
     * </PRE>
     * @author
     * @return
     * @return
     */
    @RequestMapping("loginPageSvc.*")
    public void loginPageSvc(BqsRequest request, BqsResponse response) {
        Map<String,Object> paramMap = RequestUtil.getParam(request, WebContext.getRequest());
        Map<String,Object> page = new HashMap<String, Object>();
        page.put("loginPage", "/jsp/comm/login/LoginXpl.jsp");///SsoLoginXpl.jsp");//
        page = loginService.createRSAKey(page);
        response.addParam("publicKeyModulus", StringUtil.getText(page.get("publicKeyModulus")));
        response.addParam("publicKeyExponent", StringUtil.getText(page.get("publicKeyExponent")));
        response.setViewName(StringUtil.getText(page.get("loginPage")));
    }

    /**
     * <PRE>
     * </PRE>
     * @author
     * @return
     * @return
     */
    @RequestMapping("loginRSAKey.*")
    public void loginRSAKey(BqsRequest request, BqsResponse response) {
        Map<String,Object> input = RequestUtil.getParam(request, WebContext.getRequest());
        input = loginService.createRSAKey(input);
        String msg = StringUtil.getText(input.get("publicKeyModulus")) + "|" + StringUtil.getText(input.get("publicKeyExponent"));
        response.addSuccessMessage(msg);
    }

    /**
     * <PRE>
     * </PRE>
     * @author
     * @return
     * @return
     */
    @RequestMapping("checkPriv.*")
    public void checkPriv(BqsRequest request, BqsResponse response) {
        Map<String,Object> input = RequestUtil.getParam(request, WebContext.getRequest());
        boolean flag = loginService.checkPriv(input);

        response.addSuccessMessage("" + flag);
    }
    /**
     * <PRE>
     * DB 조회를 통해 특정 값을 조회
     * </PRE>
     * @author
     */
    @RequestMapping("checkPwd.*")
    public void checkPwd(BqsRequest request, BqsResponse response) {
        Map<String,Object> paramMap = request.get("params", HashMap.class);
        String msg = service.retrieveSingleData(paramMap);
        String userPwd = StringUtil.getText(paramMap.get("userPwd"));
        Object[] arguments = null;
        	if(msg == null) {
                msg = "";
            } else {
//            	String sha512 = SecurityUtil.makeUniqueKey(userPwd, "SHA-512") ;
//              if (msg.equals(SecurityUtil.makeUniqueKey(userPwd, "SHA1"))) {
                if (msg.equals(SecurityUtil.makeUniqueKey(userPwd, "SHA-512"))) {
//            	if (msg.equals(SecurityUtil.makeUniqueKey(userPwd, "TripleDES"))) {
                    msg = "";
                } else {
                    msg = messageSourceAccessor.getMessage("bqs.err.wrongPasswd", arguments);
                }
            }

            response.addSuccessMessage(""); // 임시 로긴 password check 안하고 싶을때 ... 암호, PASSWORD, password 체크
            //            response.addSuccessMessage(msg);
    }

    /**
     * <PRE>
     * Password Init Request  : Alert, Email
     * </PRE>
     * @author
     */
    @RequestMapping("pwdInitReq.*")
    public void pwdInitReq(BqsRequest request, BqsResponse response) {
        Map<String,Object> paramMap = request.get("params", HashMap.class);
        String msg = "";
        try{
        	loginService.pwdInitReq(paramMap);
		}catch(Exception e){
			msg = e.getMessage();
		}

        response.addSuccessMessage(msg);
    }

    /**
     * <PRE>
     * Password Init Request  : Alert, Email
     * </PRE>
     * @author
     */
    @RequestMapping("pwdChange.*")
    public void pwdChange(BqsRequest request, BqsResponse response) {
        Map<String,Object> paramMap = request.get("params", HashMap.class);
        String msg = "";
        try{
        	loginService.pwdChange(paramMap);
		}catch(Exception e){
			msg = e.getMessage();
		}

        response.addSuccessMessage(msg);
    }
}
