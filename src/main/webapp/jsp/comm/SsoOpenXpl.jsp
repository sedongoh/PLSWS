<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<%@ page import="java.util.Enumeration" %>
<!DOCTYPE html>
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=Edge"/>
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


<title></title>
</head>

<body>
<form name='aform' id='aform' action='${pageContext.request.contextPath}/jsp/comm/login/SsoOpenXplSvc.jsp' method='post'>
<%
	Enumeration<String> names = request.getParameterNames();
	while (names.hasMoreElements()) {
		String code = (String) names.nextElement();
		String value = request.getParameter(code);
%>
  <input type="hidden" id="<%=code%>" name="<%=code%>" value="<%=value%>">
<%
	}
%>
</form>

<script type="text/javascript">
	document.getElementById("aform").submit();
</script>

</body>
</html>



