<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="Code Popup" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <ut:script src="${contextPath}/pw/jsp/common/popup/scCommPop.js"/>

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
			<h5>코드검색</h5>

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
					<button type="button" class="btn btn-primary btn-sm" id="btnRetrieve">Retrieve</button>
					<button type="button" class="btn btn-primary btn-sm" id="btnConfirm">Confirm</button>
				</div>
			</div>
			<div class="box" style="padding:5px 0px;">
				<div class="row">
					<form id="searchForm" action="">
						<div class="col-md-12">
							<label class="col-md-2 col-form-label" style="text-align:right;line-height: 250%;">코드</label>
							<div class="col-md-4">
								<input class="form-control form-control-sm" name="commCd" id="commCd" type="text"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">코드명</label>
							<div class="col-md-4">
								<input class="form-control form-control-sm" name="commCdNm" id="commCdNm" type="text"/>
							</div>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>

	<div class="row">
		<div class="col-md-12">
			<div style="position: grid;height:300px; margin-bottom:5px;">
			    <div id="scCommGrid" data-ax5grid="scCommGrid" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
			</div>
		</div>
	</div>

</div>




</body>
</html>