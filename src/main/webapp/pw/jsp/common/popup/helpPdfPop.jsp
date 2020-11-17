<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="HELP PDF" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <ut:script type="text/javascript" src="${contextPath}/js/helpPdf/build/pdf.js"></ut:script>

    <ut:script src="${contextPath}/pw/jsp/common/popup/helpPdfPop.js"/>

</head>
<body id="body">
</body>
</html>