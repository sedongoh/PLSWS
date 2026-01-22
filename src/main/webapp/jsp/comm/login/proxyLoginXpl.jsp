<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<c:choose>
	<c:when test="${flag == 'false' }">
		<c:redirect url="/"></c:redirect>
	</c:when>
	<c:otherwise>
<html>
<head>
	<!-- Common Library 처리 -->
	<meta name="viewport" content="width=1110px">
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="Group Ware" name="title"/>
		<jsp:param value="proxy" name="popupType"/>
	</jsp:include>

</head>
<body>
<script type="text/javascript">

$.ajax({
    type:"POST",
    beforeSend: function (request)
    {
        request.setRequestHeader("BARONET_AUTHKEY", "${userId}");
    },
    url: "/kr01/mom/ems/jsp/dummy.jsp",
    success: function(msg) {
        window.location.href = "/kr01/mom/ems-qa/jsp/frame/frame.jsp?openMenuCds=${openMenuCds}";
    }
});
</script>
</body>

</html>
	</c:otherwise>
</c:choose>
