<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="작업표준서" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>
    
	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
    <ut:script src="${contextPath}/pw/jsp/common/popup/stdNoPop.js"/>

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
			<h5>작업표준서</h5>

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
							<label class="col-md-2 col-form-label" style="text-align:right;line-height: 250%;">작업표준번호</label>
							<div class="col-md-4">
								<input class="form-control form-control-sm" name="fstdNo" id="fstdNo" type="text"/>
							</div>
							<label class="col-md-2 col-form-label" style="text-align:right;line-height: 250%;">작업표준명</label>
							<div class="col-md-4">
								<input class="form-control form-control-sm" name="fstdNm" id="fstdNm" type="text"/>
							</div>
						</div>
						<div class="col-md-12">
							<label class="col-md-2 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
							<div class="col-md-4">
								<input class="form-control" name="feqNo" id="feqNo" type="text" style="display:inline-block;width:40%;"/>
								<a id="feqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
								<input class="form-control" name="feqNoDesc" id="feqNoDesc" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
							</div>
							<label class="col-md-2 col-form-label" style="text-align:right;line-height: 250%;">설비종류</label>
							<div class="col-md-4">
								<input class="form-control" name="fEqTp" id="fEqTp" type="text" style="display:inline-block;width:40%;"/>
								<a id="feqTpBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
								<input class="form-control" name="fEqTpNm" id="fEqTpNm" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
								
							</div>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>

	<div class="row">
		<div class="col-md-12">
			<div style="position: grid;height:150px; margin-bottom:5px;">
			    <div id="stNoListGrid1" data-ax5grid="stNoListGrid1" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
			</div>
		</div>
		<div class="col-md-12">
			<div style="position: grid;height:150px; margin-bottom:5px;">
			    <div id="stNoListGrid2" data-ax5grid="stNoListGrid2" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
			</div>
		</div>
		<div class="col-md-12" style="display: inline-flex;">
			<div style="position: grid;height:150px; width:60%; margin-bottom:5px;">
			    <div id="stNoListGrid3" data-ax5grid="stNoListGrid3" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
			</div>
			<div style="position: grid;height:150px; width:60%; margin-bottom:5px;">
			    <div id="stNoListGrid4" data-ax5grid="stNoListGrid4" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
			</div>
		</div>
	</div>

</div>




</body>
</html>