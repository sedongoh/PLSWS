<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="Item List" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <ut:script src="${contextPath}/pw/jsp/common/popup/itemPop.js"/>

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
			<h5>제품</h5>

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
					<button type="button" class="btn btn-primary btn-sm" id="btnConfirm">확인</button>
					<button type="button" class="btn btn-primary btn-sm" id="btnRetrieve">retrieve</button>
				</div>
			</div>
			<div class="box" style="padding:5px 0px;">
				<div class="row">
					<form id="searchForm" action="">
						<div class="col-md-12">
							<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">plantCode</label>
							<div class="col-md-4">
								<select class="sel_st1" name="plantCodeS" id="plantCodeS" multiple="multiple"></select>
							</div>
							<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">factoryCode</label>
							<div class="col-md-4">
								<select class="sel_st1" name="factoryCodeS" id="factoryCodeS" multiple="multiple"></select>
							</div>
						</div>
						<div class="col-md-12">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">제품코드</label>
							<div class="col-md-4">
								<input class="form-control form-control-sm" name="itemIdS" id="itemIdS" type="text"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">제품명</label>
								<div class="col-md-4">
								<input class="form-control form-control-sm" name="itemNmS" id="itemNmS" type="text" />
							</div>
						</div>
						<div class="col-md-12">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">공구번호</label>
								<div class="col-md-4">
								<input class="form-control form-control-sm" name="partCdS" id="partCdS" type="text" />
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">공구명</label>
								<div class="col-md-4">
								<input class="form-control form-control-sm" name="partNmS" id="partNmS" type="text" />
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
			    <div id="itemPopupGrid" data-ax5grid="itemPopupGrid" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
			</div>
		</div>
	</div>

</div>




</body>
</html>