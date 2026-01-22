<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library  -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="권한 VS 사용자" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>

	<!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <!-- Common : Session Info -->
	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic  -->
	<ut:script src="${contextPath}/sys/jsp/authMgmt/authByUser.js"></ut:script>

	<!-- HTTP Request Parameter  -->
	<script type="text/javascript">
	</script>


</head>
<body class="  ">
<!--
	Class Name 	: menuForm.jsp
	Description : Menu Management - Add / Delete / Cancel
 -->
	<div class="bg-dark dk" id="wrap">
		<div id="contents">
			<div class="inner bg-light lter">
				<div class="row">
					<div class="col-lg-12">
						<div class="box">
							<header>
								<div class="icons" id="menuFavorites">
									<img id=menuFavoritesImg src="${contextPath}/images/common/favorOff.png"">
								</div>
								<div class="icons" id="menuHelp">
									<img id=menuHelpImg src="${contextPath}/images/common/help.png">
								</div>
								<h5 id="menuPath">시스템관리 > 권한관리 > 권한 Vs 사용자</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="authUserSave">save</button>
										<button type="button" class="btn btn-primary" id="authUserRetrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
							            <div class="col-lg-6">
										    <label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">시스템</label>
										    <div class="col-lg-4">
										      <select class="form-control" name="sysCdS" id="sysCdS"></select>
										    </div>
										</div>
							            <div class="col-lg-6">
										    <label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">사용자</label>
										    <div class="col-lg-4">
										      <input class="form-control" name="userIdS" id="userIdS" />
										    </div>
										</div>
									</div>
								</form>
							</div>
						</div>

						<div class="row">
							<div class="col-lg-4">
								<div class="box">
									<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
										<p class="title"><span id="orgTreeTitle">사용자목록</span></p>
									</div>
								</div>
								<div class="panel-body" style="position:grid; height:635px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="userList" data-ax5grid="userList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_UserList', grdNm:'사용자리스트'  }" style="height: 100%;"></div>
								</div>
							</div>
							<div class="col-lg-8">
								<div class="box">
									<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
										<p class="title"><span id="orgTreeTitle">권한목록</span>
											<span class="pull-right">
												<button type="button" class="btn btn-light btn-sm" id="addRowSave">add</button>
												<button type="button" class="btn btn-light btn-sm" id="delRowSave">delete</button>
												<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
											</span>
										</p>
									</div>
								</div>
								<div class="panel-body" style="position:grid; height:635px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="authList" data-ax5grid="authList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_AuthByUserList', grdNm:'권한 리스트'  }" style="height: 100%;"></div>
								</div>
							</div>
						</div>

					</div><!-- // contents -->
				</div><!-- // contents -->
			</div><!-- // contents -->
		</div><!-- // contents -->
	</div><!-- // body -->
</body>
</html>