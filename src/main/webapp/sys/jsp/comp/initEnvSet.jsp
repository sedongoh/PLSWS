<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="개인환경설정팝업" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <%@include file="/jsp/comm/include/sessionInfo.jsp" %>
	<ut:script src="${contextPath}/sys/jsp/comp/initEnvSet.js"></ut:script>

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
			<h5>개인환경설정</h5>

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
		<div class="col-lg-12">
			<div class="box">
				<div class="" style="text-align:right;">
					<button type="button" class="btn btn-primary btn-sm" id="btnSave">save</button>
				</div>
			</div>
			<div class="box" style="padding: 10px 0px;">
				<div class="row">
					<form id="userForm" action="" >
						<div class="col-lg-12" style="margin: 10px 0px;"  >
							<div class="col-lg-6">
								<label class="col-lg-2 col-form-label" style="text-align:right;">Language  </label>
								<div class="col-lg-6">
									<select class="form-control" name="loclCd" id="loclCd"></select>
								</div>
							</div>
						</div>
<!-- 						<div class="col-lg-12" style="margin: 10px 0px;"> -->
<!-- 							<div class="col-lg-6"> -->
<!-- 								<label class="col-lg-2 col-form-label" style="text-align:right;">Refresh Rate</label> -->
<!-- 								<div class="col-lg-6"> -->
<!-- 									<select class="form-control" name="interval" id="interval"></select> -->
<!-- 								</div> -->
<!-- 							</div> -->
<!-- 						</div> -->
						<div class="col-lg-12" style="margin: 10px 0px;">
							<div class="col-lg-6">
								<label class="col-lg-2 col-form-label" style="text-align:right;">New Password</label>
								<div class="col-lg-6">
									<input type="password" class="form-control" name="pwd" id="pwd" />
								</div>
							</div>
						</div>
						<div class="col-lg-12" style="margin: 10px 0px;">
							<div class="col-lg-6">
								<label class="col-lg-2 col-form-label" style="text-align:right;">주사업장선택</label>
								<div class="col-lg-6">
									<select class="form-control" name="factoryCode" id="factoryCode"></select>
								</div>
							</div>
						</div>
					</form>
				</div>
			</div>


		</div>
	</div>
</div>




</body>
</html>