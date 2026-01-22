<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="Check Mon List" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <ut:script src="${contextPath}/pw/jsp/common/popup/cycleUpdatePop.js"/>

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
			<h5>점검일정주기변경</h5>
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
			<div class="box ui-sortable-handle">
				<header>
					<h5>예방주기정보</h5>
					<div class="toolbar">
						<div class="" style="text-align:right;">
							<button type="button" class="btn btn-light btn-sm" id="saveBtnSave" style="font-weight: bold;">save</button>
						</div>
					</div>
				</header>
			</div>
		</div>
		<form id="infoForm" action="" >
			<div class="col-lg-12">
				<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%; font-size: 13px;">점검기준일</label>
				<div class="col-lg-3">
					<input class="form-control form-control-sm" name="chkStdMd" id="chkStdMd" type="text" placeholder="Open Calendar" readonly="readonly"/>
				</div>
				<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">주기</label>
				<div class="col-lg-2">
					<select class="form-control" name="cycleTp" id="cycleTp"></select>
				</div>
			</div>
			<div class="col-lg-12">
				<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">점검일</label>
				<div class="col-lg-4">
					<select class="form-control" name="cycleCd" id="cycleCd"style="display:inline-block; width:30%;"></select>
					<select class="form-control" name="dayWeek" id="dayWeek"style="display:inline-block; width:30%;"></select>
				</div>
			</div>
		</form>

	</div>
	<div class="row">
		<div class="col-md-12">
			<div class="col-md-12">
				<div class="box ui-sortable-handle">
					<header>
						<h5>담당자 지정</h5>
						<div class="toolbar">
							<div class="" style="text-align:right;">
								<button type="button" class="btn btn-light btn-sm editBtn" id="userAddRowSave">add</button>
								<button type="button" class="btn btn-light btn-sm editBtn" id="userDelRowSave">delete</button>
								<button type="button" class="btn btn-light btn-sm editBtn" id="userCancelBtnSave">cancel</button>
							</div>
						</div>
					</header>
				</div>
				<div style="position: grid;height:250px; margin-bottom:5px;">
				    <div id="userList" data-ax5grid="userList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
				</div>
			</div>
		</div>
	</div>
</div>




</body>
</html>