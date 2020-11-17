<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="현상코드" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <ut:script src="${contextPath}/pw/jsp/common/popup/prntActSPop.js"/>

	<script type="text/javascript">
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
					<h5>현상코드</h5>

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
				<div class="menu-tree-list"><!-- menu-tree-list -->
					<ul id="prntActSTree" class="ztree" style="overflow:auto; height: 500px; padding:10px;"></ul> <!-- 355 -->
				</div><!-- // menu-tree-list -->
			</div>
		</div>

	</div>

</body>
</html>