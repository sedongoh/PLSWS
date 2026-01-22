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
	String userId = request.getParameter("userId");
	String openMenuCds = request.getParameter("openMenuCds");

	String redirectUrl = "/jsp/frame/frame.jsp?openMenuCds=" + openMenuCds ;
	String svrAddr = request.getServerName();
	int svrPort = request.getServerPort();
	String centerUrl = "http://" + svrAddr + ":" + Integer.toString(svrPort) + "/" ;
%>

<script type="text/javascript">
$(document).ready(function(){
	$.ajax("<%=centerUrl%>jsp/dummy.jsp",
	 	{
		 headers : {"PLUSWORKS_AUTHKEY" : "<%=userId%>"},
		  success: function(data) {
				window.location.href = "<%=redirectUrl%>";
		  },
		  error: function(e){
		  	alert(e.status);
		  }
	});
});
</script>

</head>
<body>
</body>
</html>



