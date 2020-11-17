<%@page import="idr.extend.security.SecurityUtil"%>
<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<%@page import="java.util.HashMap"%>
<%@page import="java.util.Map"%>
<%@page import="java.util.ArrayList"%>
<%@page import="idr.extend.iam.UserInfo"%>
<%@page import="idr.extend.iam.authentication.UserDefinition"%>
<%@page import="idr.basis.iam.core.common.util.UserInfoHolder"%>
<%@page import="idr.extend.core.mvc.context.WebContext"%>
<%@page import="idr.common.utils.ConfigUtil"%>
<%@page import="idr.extend.util.ServletUtil" %>
<%@page import="java.util.Properties" %>
<%@page import="idr.extend.util.ObjUtil" %>
<%@page import="idr.extend.util.StringUtil" %>
<%@page import="java.net.URLDecoder" %>
<%@page import="idr.common.utils.RefererUtil" %>
<%@page import="com.nets.sso.agent.*" %>
<%@page import="java.util.ResourceBundle"%>

<%--
/**
 */
--%>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<ut:script type="text/javascript" src="${contextPath}/js/framework/json2.js"></ut:script>
		<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery-1.12.4.js"></ut:script>
		<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery-ext.js"></ut:script>
		<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.base64.js"></ut:script>
		<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery-lang.js"></ut:script>
		<ut:script type="text/javascript" src="${contextPath}/js/comm/comutil.js"></ut:script>
		<ut:script type="text/javascript" src="${contextPath}/js/comm/comjsbn.js"></ut:script>
		<ut:script type="text/javascript" src="${contextPath}/js/comm/comrsa.js"></ut:script>
		<ut:script type="text/javascript" src="${contextPath}/js/comm/comprng4.js"></ut:script>
		<ut:script type="text/javascript" src="${contextPath}/js/comm/comrng.js"></ut:script>
		<ut:script type="text/javascript" src="${contextPath}/js/comm/comcrypto.js"></ut:script>
<%
	// http://localhost:7001/jsp/common/login/openJsp.jsp
	String userId = ServletUtil.getData( request, "userId" );
	//String signId = ServletUtil.getData( request, "signId" );
	//String proxyType = ServletUtil.getData( request, "proxyDialogType" );
	String redirectUrl = ServletUtil.getData( request, "redirectUrl" );
	String svrAddr = request.getServerName();
	int svrPort = request.getServerPort();
	String context = request.getContextPath();
	String centerUrl = "http://" + svrAddr + ":" + Integer.toString(svrPort) + context + "/";

	userId = SecurityUtil.base64Decode(userId);

	/*try
    {
        SSOConfig.request = request;

        AuthCheck auth = new AuthCheck(request, response);
        //String siteDNS = SSOConfig.siteDomain();
        //String ssositeValue = "&" + SSOConfig.REQUESTSSOSITEPARAM + "=" + siteDNS;
        //navigateUrl = SSOConfig.logoffPage() + "?" + SSOConfig.returnURLTagName() + "=" + Util.uRLEncode(auth.thisURL(), "UTF8") + ssositeValue;
        AuthStatus status = auth.checkLogon();

        if(status == AuthStatus.SSOSuccess)
        {
            // ì¿ í¤ê° ë³´ê¸°
            Cookie c = Util.getCookie(request.getCookies(), SSOConfig.sSODomainTokenName());
            if(c != null && c.getValue() != null && !c.getValue().equals(""))
            {
	            String domainAuthCookie = Util.decryptDomainCookie(c.getValue());
            }

            empno = auth.getSSODomainCookieValue("loginid");
            c = Util.getCookie(request.getCookies(), "ctrsInfo");
            String encPwd = c.getValue();
            String pwd = auth.decrypt(SSOConfig.sSODomainCookieEncKey(), SSOConfig.sSODomainEncType(), encPwd);

            String referer = request.getHeader("referer");
    		referer = referer == null ? "" : referer;
    		RefererUtil refererUtil = new RefererUtil();*/

%>



<script type="text/javascript">
$(document).ready(function(){
	$.ajax("<%=centerUrl%>jsp/dummy.jsp",
	 	{
		 headers : {"BARONET_AUTHKEY" : '<%=userId%>'},
		  success: function(data) {
			  location.href = "<%=redirectUrl%>";
		  },
		  error: function(e){
		  	//alert(e.status);
		  }
	});
});
</script>
<%
 /*       }
        else {

        }
    }
    catch(Exception ex)
    {
        response.getWriter().print(ex.getMessage());
    }*/
%>
</head>
<body>
</body>
</html>



