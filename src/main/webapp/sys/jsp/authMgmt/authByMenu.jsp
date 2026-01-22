<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library  -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="권한 VS 메뉴" name="title"/>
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
	<ut:script src="${contextPath}/sys/jsp/authMgmt/authByMenu.js"></ut:script>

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
								<h5 id="menuPath">시스템관리 > 권한관리 > 권한 VS 메뉴</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="authByMenuSave">save</button>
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
										    <label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">권한</label>
										    <div class="col-lg-6">
										      <select class="form-control" name="privCdS" id="privCdS" style="width:50%;display: inline;"></select>
										      <input type="checkbox" name="chkAll" id="chkAll" value="Y"> 전체권한보기
										    </div>
										</div>
									</div>
								</form>
							</div>
						</div>

						<div class="row">
							<div class="col-lg-3">
								<div class="box">
									<div class="table"><!-- table wrapper -->
										<p class="title"><span id="orgTreeTitle">메뉴트리</span> <span></span> <strong id="listCnt1"></strong>
											<span class="pull-right">
												<button type="button" class="btn btn-primary btn-sm" id="treeExpand">펼치기</button>
											</span>
										</p>
									</div>
									<div class="menu-tree-list"><!-- menu-tree-list -->
										<ul id="authByMenuTree" class="ztree" style="overflow: auto; height: 450px; padding:10px;"></ul>
									</div><!-- // menu-tree-list -->
								</div>
							</div>
							<div class="col-lg-1" style="margin: 10% 0;">
								<p class="left" style="text-align:center;">
									<a href="javascript:;" class="button-light button-arrow" id="addRowSave"><img src="${contextPath}/images/common/arrow_right.png" alt="Right" /></a>
								</p>
								<p class="right" style="text-align:center;">
									<a href="javascript:;" class="button-light button-arrow" id="delRowSave"><img src="${contextPath}/images/common/arrow_left.png" alt="Left" /></a>
								</p>
							</div>
							<div class="col-lg-8">
								<div class="box">
									<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
										<p class="title"><span id="orgTreeTitle">메뉴목록</span> <span></span> <strong id="listCnt2"></strong>
											<span class="pull-right">
												<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
											</span>
										</p>
									</div>
								</div>
<!-- 								<div class="box"> -->
<!-- 									<div class="" style="text-align:right;"> -->

<!-- 									</div> -->
<!-- 								</div> -->
								<div class="panel-body" style="position:grid; height:645px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="authByMenuList" data-ax5grid="authByMenuList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_AuthByMenuList', grdNm:'권한별메뉴리스트'  }" style="height: 100%;"></div>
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