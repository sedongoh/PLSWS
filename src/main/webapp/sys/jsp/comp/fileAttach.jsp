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

    <ut:script src="${contextPath}/sys/jsp/comp/fileAttach.js"></ut:script>

	<script type="text/javascript">
		var v_ImageUrl = "${constants.centerUrl}/file/downloadFileStream.xpl";
		var gContextPath = "${contextPath}";
		var datas = ${param.datas};
	</script>

</head>
<body>
	<div class="row">
		<div class="col-lg-12">
			<div class="box">
				<header>
					<div class="icons">
						<i class="fa fa-th-large"></i>
					</div>
					<h5>파일첨부</h5>

					<div class="toolbar">
						<nav style="padding: 6px;">
							<a href="#" onclick="return false;" class="close" id="btnClose" >
								<i class="fa fa-window-close" style="font-size:25px;"></i>
							</a>
						</nav>
					</div>
				</header>
			</div>
		</div>
	</div>
	<div id="content">
		<div class="row">
			<div class="col-md-12">
				<div class="box">
					<div class="" style="text-align:right; ">
<!-- 						<button type="button" class="btn btn-primary btn-sm" id="btnSave">save</button> -->
					</div>
				</div>
			</div>
		</div>

		<div class="row">
			<div class="col-md-12">
				<div name="fileComponent" class="upload"></div>
			</div>
		</div>
		<label style="color:blue;">※ 파일 첨부 > 파일저장 > 저장 </label></br>
		<label style="color:blue;">※첨부파일 확인시 파일명을 클릭하세요 </label>

	</div>

</body>
</html>