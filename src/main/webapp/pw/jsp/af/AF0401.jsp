<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<meta charset="UTF-8">
	<!--IE Compatibility modes-->
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <!--Mobile first-->
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <!-- The above 3 meta tags *must* come first in the head; any other head content must come *after* these tags -->
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="결재선지정" name="title"/>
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

	<!-- JavaScript Logic 처리 -->
	<ut:script src="${contextPath}/pw/jsp/af/AF0401.js"></ut:script>


	<style>
		.col-form-label { padding: 0px; }
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: AF0401.jsp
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
								<h5 id="menuPath">결재관리 > 결재선지정</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary btn-sm" id="af0401Save">저장</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">사용자 ID</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fUserId" id="fUserId" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">사용자명</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fUserNm" id="fUserNm" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">결재라인구분</label>
											<div class="col-lg-9" style="display: flex; line-height: 250%;">
												<div class="custom-control custom-checkbox custom-control-inline" style="width:25%;">    
												  <input type="radio" class="custom-control-input" name="flowTp" id="flowTp1" value="U" checked="checked">
												  <label class="custom-control-label" for="flowTp1">사용자</label>
												</div>

												<!-- Default inline 2-->
												<div class="custom-control custom-checkbox custom-control-inline" style="width:20%;">
												  <input type="radio" class="custom-control-input" name="flowTp" id="flowTp2" value="D">
												  <label class="custom-control-label" for="flowTp2">부서</label>
												</div>
											</div>
										</div>

									</div>
								</form>
							</div>
						</div>

						<div class="row">
							<div class="col-lg-2">
								<div class="box">
									<div class="" style="text-align:right;">
										<button type="button" class="btn btn-light btn-sm" id="treeInit">초기화</button>
										<button type="button" class="btn btn-light btn-sm" id="treeExpand">펼치기</button>
									</div>
								</div>
								<div class="menu-tree-list"><!-- menu-tree-list -->
									<ul id="eq0401Tree" class="ztree" style="overflow: auto; height: 674px; padding: 10px;"></ul>
								</div><!-- // menu-tree-list -->
							</div>
							<div class="col-lg-6">
								<div class="box ui-sortable-handle">
									<header>
										<h5>결재라인리스트</h5>
										<div class="toolbar">
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="addRowSave" style="margin-right: 10px;">Add</button>
												<button type="button" class="btn btn-light btn-sm" id="delRowSave" style="margin-right: 10px;">Delete</button>
												<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">Cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div style="position: grid;height:360px;">
								    <div id="af0401Flow" data-ax5grid="af0401Flow" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'} , dsNm:'ds_AF0401Flow', grdNm:'라인리스트'}" style="height: 100%;"></div>
								</div>
								<div class="box ui-sortable-handle">
									<header>
										<h5>결재선리스트</h5>
										<div class="toolbar">
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="apprMoveUp" style="margin-right: 10px;">△</button>
												<button type="button" class="btn btn-light btn-sm" id="apprMoveDown" style="margin-right: 10px;">▽</button>
												<button type="button" class="btn btn-light btn-sm" id="apprDel" style="margin-right: 10px;">결재자 삭제</button>
												<button type="button" class="btn btn-light btn-sm" id="apprCancel">Cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div style="position: grid;height:250px;">
								    <div id="af0401Line" data-ax5grid="af0401Line" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
								</div>
							</div>							
							<div class="col-lg-4">
								<div class="box ui-sortable-handle">
									<header>
										<h5>사용자리스트</h5>
									</header>
								</div>
								<div style="position: grid;height:660px;">
								    <div id="af0401List" data-ax5grid="af0401List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_AF0401List', grdNm:'리스트' }" style="height: 100%;"></div>
								</div>
							</div>
						</div>
					</div><!-- // row -->
				</div><!-- // row -->
			</div><!-- // row -->
		</div><!-- // contents -->
	</div><!-- // body -->
	<!--Bootstrap -->
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap.js"></ut:script>
</body>
</html>