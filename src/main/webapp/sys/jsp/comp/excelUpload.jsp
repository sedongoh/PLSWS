<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="File Attach" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <jsp:include page="/jsp/comp/fileupload/uploadComp.jsp"/>
    <%@include file="/jsp/comm/include/sessionInfo.jsp" %>

    <ut:script src="${contextPath}/sys/jsp/comp/excelUpload.js"></ut:script>

</head>

<body>
	<div id="contAreaBox">
	    <form id="excelForm" method="post" enctype="multipart/form-data">
		    <input type="file" name="excelFile"/>
		</form>
		<div class="pull-right">
            <button type="button" id="uploadBtn"><span>엑셀파일 업로드</span></button>
        </div>
	</div>
</body>
</html>