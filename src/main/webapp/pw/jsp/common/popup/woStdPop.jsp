<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="작업표준팝업" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <ut:script src="${contextPath}/pw/jsp/common/popup/woStdPop.js"/>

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
			<h5>작업표준</h5>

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
					<button type="button" class="btn btn-primary btn-sm" id="btnConfirm">Confirm</button>
				</div>
			</div>
			<div class="box" style="padding:5px 0px;">
				<div class="row">
					<form id="searchForm" action="">
						<div class="col-md-12">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">작업표준번호</label>
							<div class="col-md-3">
								<input class="form-control form-control-sm" name="stdNo" id="stdNo" type="text"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">작업표준명</label>
							<div class="col-md-3">
								<input class="form-control form-control-sm" name="stdNm" id="stdNm" type="text"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">설비종류</label>
							<div class="col-lg-3">
								<input class="form-control form-control-sm" name="fEqTp" id="fEqTp" type="text" style="text-align:center; display:inline-block;width:40%;"/>  
								<a id="eqTpBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
								<input class="form-control form-control-sm" name="fEqTpNm" id="fEqTpNm" type="text" readonly="readonly" style="display:inline-block;width:51%;"/>
							</div>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>

	<div class="row">
		<div class="col-lg-12">
			<div class="box">
				<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
					<p class="title"><span>작업표준 리스트</span><strong id="listCnt"></strong></p>
				</div>
			</div>
			<div class="panel-body" style="position:grid; height:250px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
			    <div id="eqStdList" data-ax5grid="eqStdList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
			</div>
		</div>
	</div>

	<div class="row">
		<div class="col-lg-12">
			<ul class="nav nav-tabs" id="tabs">
				<li class="nav-item">
					<a class="nav-link active in" data-toggle="tab" href="#tabs-1">작업</a>
				</li>
				<li class="nav-item">
					<a class="nav-link" data-toggle="tab" href="#tabs-2">직종</a>
				</li>
				<li class="nav-item">
					<a class="nav-link" data-toggle="tab" href="#tabs-3">자재</a>
				</li>
			</ul>
			<div class="tab-content">
				<div class="tab-pane fade active" id="tabs-1">
					<div class="box">
						<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
							<p class="title"><span>작업</span><strong id="listCnt2"></strong></p>
						</div>
					</div>
					<div class="panel-body" style="position:grid; height:250px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
					    <div id="eqStdJob" data-ax5grid="eqStdJob" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
					</div>
				</div>
				<div class="tab-pane show" id="tabs-2">
					<div class="box">
						<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
							<p class="title"><span>직종</span><strong id="listCnt2"></strong></p>
						</div>
					</div>
					<div class="panel-body" style="position:grid; height:250px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
					    <div id="eqStdCraft" data-ax5grid="eqStdCraft" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
					</div>
				</div>
				<div class="tab-pane show" id="tabs-3">
					<div class="box">
						<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
							<p class="title"><span>자재</span><strong id="listCnt2"></strong></p>
						</div>
					</div>
					<div class="panel-body" style="position:grid; height:250px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
					    <div id="eqStdPart" data-ax5grid="eqStdPart" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>



<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap.js"></ut:script>
</body>
</html>