<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="stdSpec" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
    <ut:script src="${contextPath}/pw/jsp/common/popup/specNoPop.js"/>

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
			<h5>stdSpec</h5>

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
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">eqTp</label>
							<div class="col-md-3">
								<input class="form-control form-control-sm" name="feqTp" id="feqTp" type="text"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">specNo</label>
							<div class="col-md-3">
								<input class="form-control form-control-sm" name="fspecNo" id="fspecNo" type="text"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">specNm</label>
							<div class="col-md-3">
								<input class="form-control form-control-sm" name="fspecNm" id="fspecNm" type="text"/>
							</div>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>

	<div class="row">
		<div class="col-lg-12">
			<div class="box ui-sortable-handle">
				<header>
					<h5>stdSpec</h5>
				</header>
			</div>
			<div style="position: grid;height:200px;">
			    <div id="stdSpecList" data-ax5grid="stdSpecList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: true, header: {align:'center'}, dsNm:'ds_StdSpecList', grdNm:'규격 리스트' }" style="height: 100%;"></div>
			</div>
		</div>
		<div class="col-lg-12">
			<div class="box ui-sortable-handle">
				<header>
					<h5>specItem</h5>
				</header>
			</div>
			<div style="position: grid;height:300px;">
			    <div id="specItemList" data-ax5grid="specItemList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: true, header: {align:'center'}, dsNm:'ds_SpecItemList', grdNm:'규격항목 리스트'  }" style="height: 100%;"></div>
			</div>
		</div>
	</div>

</div>




</body>
</html>