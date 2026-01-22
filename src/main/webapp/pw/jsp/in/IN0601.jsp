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
		<jsp:param value="이상점검결과 검색" name="title"/>
    </jsp:include>

	<!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <!-- Common : Session Info -->
	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
	<ut:script src="${contextPath}/pw/jsp/common/tree/commonTree.js"/>
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic 처리 -->
	<ut:script src="${contextPath}/pw/jsp/in/IN0601.js"></ut:script>

	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">
		var v_woNo = "${param.woNo}";
// 		var orderCd = ${param.orderCd};
// 		var orderVer = ${param.orderVer};
	</script>

	<style>
		.col-form-label { padding: 0px; }
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: IN0601.jsp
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
								<h5 id="menuPath">예방점검관리 > 이상점검결과검색</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="formSave">save</button>
										<button type="button" class="btn btn-primary" id="formRetrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12" style="padding-top:1%;">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">점검일자</label>
											<div class="col-lg-9">
												<div class="input-group" data-ax5picker="basic">
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fStartDate" name="fStartDate">
										            <span class="input-group-addon">~</span>
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fEndDate" name="fEndDate">
										            <span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
										        </div>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="feqNo" id="feqNo" type="text" style="display:inline-block;width:40%;" ondblclick="inputDbclick('feqNoDesc');"/>
												<a id="feqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="feqNoDesc" id="feqNoDesc" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">Req.No</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fwoNo" id="fwoNo" type="text" placeholder="Req.No or W/O.No"/>
											</div>
										</div>
									</div>
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">점검명</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fchkNm" id="fchkNm" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">점검부서</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="forgCd" id="forgCd" type="text" style="display:inline-block;width:40%;" ondblclick="inputDbclick('forgCdDesc');"/>
												<a id="forgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="forgCdDesc" id="forgCdDesc" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
											</div>
										</div>

										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">점검자</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fchkUserId" id="fchkUserId" type="text" style="display:inline-block;width:40%;" ondblclick="inputDbclick('fchkUserNm');"/>
												<a id="fchkUserIdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="fchkUserNm" id="fchkUserNm" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
											</div>
										</div>
									</div>
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">점검결과</label>
											<div class="col-lg-9" style="display: flex; line-height: 250%;">
												<div class="custom-control custom-checkbox custom-control-inline" style="width:20%;">
												  <input type="radio" class="custom-control-input" name="fchkSts" id="fchkSts1" value="X" checked="checked">
												  <label class="custom-control-label" for="fchkSts1">불량</label>
												</div>

												<!-- Default inline 2-->
												<div class="custom-control custom-checkbox custom-control-inline" style="width:20%;">
												  <input type="radio" class="custom-control-input" name="fchkSts" id="fchkSts2" value="Y">
												  <label class="custom-control-label" for="fchkSts2">전체</label>
												</div>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">조치여부</label>
											<div class="col-lg-9" style="display: flex; line-height: 250%;">
												<div class="custom-control custom-checkbox custom-control-inline" style="width:20%;">
												  <input type="radio" class="custom-control-input" name="fchkYn" id="fchkYn1" value="A">
												  <label class="custom-control-label" for="fchkYn1">전체</label>
												</div>

												<!-- Default inline 3-->
												<div class="custom-control custom-checkbox custom-control-inline" style="width:20%;">
												  <input type="radio" class="custom-control-input" name="fchkYn" id="fchkYn3" value="Y">
												  <label class="custom-control-label" for="fchkYn3">조치</label>
												</div>

												<!-- Default inline 2-->
												<div class="custom-control custom-checkbox custom-control-inline" style="width:30%;">
												  <input type="radio" class="custom-control-input" name="fchkYn" id="fchkYn2" value="N" checked="checked">
												  <label class="custom-control-label" for="fchkYn2">미조치</label>
												</div>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>

						<div class="row">
							<div id="treeListId" class="show.bs.collapse collapse in col-lg-3">
								<div class="box">
									<div class="" style="text-align:right;">
										<a class="btn btn-sm btn-default minimize-box" id="treePrev" title="이전찾기">
											<i class="fas fa-step-backward" style="cursor:pointer;"></i>
										</a>
										<input name="findTreeName" id="findTreeName" type="text" style="width:30%; border-radius: 4px; border: 1px solid #ccc; line-height: 25px;"/>
										<a class="btn btn-sm btn-default minimize-box" id="treeNext" title="다음찾기">
											<i class="fas fa-step-forward" style="cursor:pointer;"></i>
										</a>
										<a class="btn btn-sm btn-default minimize-box" id="treeExpand" title="펼치기">
											<i class="far fa-plus-square" style="cursor:pointer;"></i>
										</a>
										<a class="btn btn-sm btn-default minimize-box" id="treeInit" title="초기화">
											<i class="fas fa-undo" style="cursor:pointer;"></i>
										</a>
									</div>
								</div>

								<ul class="nav nav-tabs" id="treeTabs">
									<li class="nav-item">
										<a class="nav-link active in" data-toggle="tab" href="#treeTabs-Prcs">eqPrcs</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#treeTabs-Tp">eqTp</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#treeTabs-Loc">eqLoc</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#treeTabs-My">myEq</a>
									</li>
								</ul>

								<div class="tab-content">
									<div class="dropdown open" id="treeContextMenu" style="display: none;position: absolute">
										<button type="button" class="btn btn-primary" id="myPrcsSave" onclick="myPrcsSave();">myEq</button>
									</div>
									<div class="tab-pane fade active" id="treeTabs-Prcs">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="prcsTree" class="ztree" style="overflow: auto; max-height: 530px; padding:10px;"></ul>
										</div><!-- // menu-tree-list -->
									</div>
									<div class="tab-pane show" id="treeTabs-Tp">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="tpTree" class="ztree" style="overflow: auto; max-height: 530px; padding:10px;"></ul>
										</div><!-- // menu-tree-list -->
									</div>
									<div class="tab-pane show" id="treeTabs-Loc">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="locTree" class="ztree" style="overflow: auto; max-height: 530px; padding:10px;"></ul>
										</div><!-- // menu-tree-list -->
									</div>
									<div class="tab-pane show" id="treeTabs-My">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="myTree" class="ztree" style="overflow: auto; max-height: 530px; padding:10px;"></ul>
										</div><!-- // menu-tree-list -->
									</div>
								</div>
							</div>
							<div id="toggleId" class="col-lg-9">
								<div class="box ui-sortable-handle">
									<header>
										<div class="icons" href="#treeListId" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" role="button" aria-expanded="true" aria-controls="#treeListId">
											<i id="toggleBtn" class="fa fa-angle-left"></i>
										</div>
										<div>
											<h5>이상점검결과</h5>
										</div>
										<div class="toolbar">
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="createResultSave">작업결과전환</button>
												<button type="button" class="btn btn-light btn-sm" id="createWOSave">계획작업전환</button>
											</div>
										</div>
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:550px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="in0601List" data-ax5grid="in0601List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_IN0601List', grdNm:'점검일정 생성'}" style="height: 100%;"></div>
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