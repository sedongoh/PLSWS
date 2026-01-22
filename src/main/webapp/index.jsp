<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">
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

<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=Edge"/>
	<title></title>
	<ut:link href="${contextPath}/css/base.css" type="text/css" rel="stylesheet" />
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
	String svrAddr = request.getServerName();
	int svrPort = request.getServerPort();
	String context = request.getContextPath();
	String centerUrl = "http://" + svrAddr + ":" + Integer.toString(svrPort) + context + "/";
	String loginUrl = centerUrl + "/login/loginPageSvc.xpl?";



%>
</head>
<body>
<form name='aform' id='aform' action='${contextPath}/login/loginPageSvc.xpl' method='post'>
  <input type="hidden" id="referer" name="referer" value="/">
</form>

<script type="text/javascript">
	var frm = document.getElementById("aform");
	frm.referer.value = window.location.pathname;
	frm.submit();
</script>
</body>
</html>


