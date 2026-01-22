<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="공구마스터 리스트 조회" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>
    <%@include file="/jsp/comm/include/sessionInfo.jsp" %>

    <ut:script src="${contextPath}/pw/jsp/common/popup/partSetPop.js"/>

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
			<h5>공구</h5>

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
					<button type="button" class="btn btn-primary btn-sm" id="btnRetrieve">retrieve</button>
				</div>
			</div>
			<div class="box" style="padding:5px 0px;">
				<div class="row">
					<form id="searchForm" action="">
						<div class="col-md-12">
							<div class="col-lg-4">
							    <label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">plantCode</label>
								<div class="col-lg-9">
									<select class="sel_st1" name="plantCodeS" id="plantCodeS" multiple="multiple"></select>
								</div>
							</div>
							<div class="col-lg-4">
								<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">factoryCode</label>
								<div class="col-lg-9">
									<select class="sel_st1" name="factoryCodeS" id="factoryCodeS" multiple="multiple"></select>
								</div>
							</div>
							<div class="col-lg-4">
								<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">공구정보</label>
								<div class="col-lg-9">
									<input class="form-control form-control-sm" name="partCdS" id="partCdS" type="text" placeholder="코드 또는 명"/>
								</div>
							</div>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>

	<div class="row">
		<div class="col-md-12">
			<div style="position: grid;height:495px; margin-bottom:5px;">
			    <div id="partSetPopupGrid" data-ax5grid="partSetPopupGrid" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
			</div>
		</div>
	</div>

</div>




</body>
</html>