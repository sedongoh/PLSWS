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
	<ut:script src="${contextPath}/sys/jsp/authMgmt/userByBiz.js"></ut:script>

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
								<h5 id="menuPath">시스템관리 > 권한관리 > 사용자별사업장관리</h5>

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
							<div class="col-lg-4" style="padding-right: 0px; padding-left: 0px;">
								<div class="box ui-sortable-handle">
									<header>
										<h5>사용자목록</h5>
									</header>
								</div>
								<div style="position: grid;height:635px;padding-right: 0px; padding-left: 0px;">
<!-- 								<div class="panel-body" style="position:grid; height:635px; padding-top: 5px; padding-right: 0px; padding-left: 0px;"> -->
								    <div id="userList" data-ax5grid="userList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center' }, dsNm:'ds_UserList', grdNm:'사용자리스트'  }" style="height: 100%;"></div>
								</div>
							</div>
							<div class="col-lg-8">
								<div class="col-lg-4" style="padding-right: 0px; padding-left: 0px;">
									<div class="box ui-sortable-handle">
										<header>
											<h5>사업부</h5>
										</header>
									</div>
									<div style="position: grid;height:200px;padding-right: 0px; padding-left: 0px;">
									    <div id="plantList" data-ax5grid="plantList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_PlantList', grdNm:'사업부리스트'}" style="height: 100%;"></div>
									</div>
								</div>
								<div class="col-lg-8" style="padding-right: 0px;">
									<div class="box ui-sortable-handle">
										<header>
											<h5>사업장</h5>
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="allConfirmBtn">전체</button>
												<button type="button" class="btn btn-light btn-sm" id="selectConfirmBtn">권한추가</button>
											</div>

										</header>
									</div>
									<div style="position: grid;height:200px;padding-right: 0px; padding-left: 0px;">
									    <div id="factoryList" data-ax5grid="factoryList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_FactoryList', grdNm:'사업장리스트'}" style="height: 100%;"></div>
									</div>
								</div>
								<div class="col-lg-12" style="padding-right: 0px; padding-left: 0px;">
									<div class="box ui-sortable-handle">
										<header>
											<h5>권한목록</h5>
										</header>
									</div>
									<div style="position: grid;height:380px;padding-right: 0px; padding-left: 0px;">
								    	<div id="authList" data-ax5grid="authList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_UserByBizList', grdNm:'권한 리스트'  }" style="height: 100%;"></div>
									</div>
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