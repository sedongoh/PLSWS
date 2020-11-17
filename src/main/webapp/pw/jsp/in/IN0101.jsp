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
		<jsp:param value="예방점검마스터작성" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/in/IN0101.js"></ut:script>

	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">
// 		var orderCd = ${param.orderCd};
// 		var orderVer = ${param.orderVer};
	</script>

	<style>
		.col-form-label { padding: 0px; }
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: IN0101.jsp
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
								<h5 id="menuPath">예방점검관리 > 예방점검마스터작성</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="formSave">저장</button>
										<button type="button" class="btn btn-primary" id="formRetrieve">조회</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">점검번호</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fchkNo" id="fchkNo" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">점검명</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fchkNm" id="fchkNm" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">점검구분</label>
											<div class="col-lg-9">
												<select class="sel_st1" name="fchkTp" id="fchkTp" multiple="multiple"></select>
											</div>
										</div>
									</div>

									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">점검부서</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="forgCd" id="forgCd" type="text" style="display:inline-block;width:40%;"/>
												<a id="forgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="forgCdDesc" id="forgCdDesc" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="feqNo" id="feqNo" type="text" style="display:inline-block;width:40%;"/>
												<a id="feqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="feqNoDesc" id="feqNoDesc" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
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
										<a class="nav-link active in" data-toggle="tab" href="#treeTabs-Prcs">공정</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#treeTabs-Tp">종류</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#treeTabs-Loc">위치</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#treeTabs-My">My설비</a>
									</li>
								</ul>

								<div class="tab-content">
									<div class="dropdown open" id="treeContextMenu" style="display: none;position: absolute">
										<button type="button" class="btn btn-primary" id="myPrcsSave" onclick="myPrcsSave();">My설비</button>
									</div>
									<div class="tab-pane fade active" id="treeTabs-Prcs">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="prcsTree" class="ztree" style="overflow: auto; padding:10px;"></ul>
										</div><!-- // menu-tree-list -->
									</div>
									<div class="tab-pane show" id="treeTabs-Tp">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="tpTree" class="ztree" style="overflow: auto; padding:10px;"></ul>
										</div><!-- // menu-tree-list -->
									</div>
									<div class="tab-pane show" id="treeTabs-Loc">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="locTree" class="ztree" style="overflow: auto; padding:10px;"></ul>
										</div><!-- // menu-tree-list -->
									</div>
									<div class="tab-pane show" id="treeTabs-My">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="myTree" class="ztree" style="overflow: auto; padding:10px;"></ul>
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
											<h5>예방점검마스터</h5>
										</div>
										<div class="toolbar">
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="addRowSave">Add</button>
										<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">Cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:300px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="in0101List" data-ax5grid="in0101List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_IN0101List', grdNm:'점검마스터작성'}" style="height: 100%;"></div>
								</div>
								<ul class="nav nav-tabs" id="tabs">
									<li class="nav-item">
										<a class="nav-link active in" data-toggle="tab" href="#tabs-1">상세내역</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-2">점검항목</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-3">점검일정</a>
									</li>
								</ul>
								<div class="tab-content">
									<div class="tab-pane fade active" id="tabs-1" style="height:280px;">
										<form id="in0101Form" action="" >
											<div class="col-lg-12" style="margin-top:10px;">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">점검번호</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="chkNo" id="chkNo" type="text" disabled="disabled" readonly="readonly" />
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">점검명</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="chkNm" id="chkNm" type="text" />
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">점검시행</label>
												<div class="col-lg-3">
													<div class="custom-control custom-checkbox custom-control-inline">
														<input type="checkbox" class="custom-control-input" name="actYn" id="actYn" value="Y">
													</div>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="eqNo" id="eqNo" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
													<a id="eqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control form-control-sm" name="eqNm" id="eqNm" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">휴일지정달력</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="calCd" id="calCd"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">일상점검</label>
												<div class="col-lg-3">
													<div class="custom-control custom-checkbox custom-control-inline">
														<input type="checkbox" class="custom-control-input" name="dayYn" id="dayYn" value="Y">
													</div>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">점검구분</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="chkTp" id="chkTp"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">점검종류</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="chkDiv" id="chkDiv" type="hidden"/>
													<input class="form-control form-control-sm" name="chkDivDesc" id="chkDivDesc" type="text" readonly="readonly" style="display:inline-block;width:90%;"/>
													<a id="chkDivBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">최종점검일</label>
												<div class="col-lg-3">
													<input type="text" class="form-control" name="lastChkYmd" id="lastChkYmd"  placeholder="yyyy-mm-dd" style="width:90%; display: inline-block;">
													<label for="lastChkYmd"><i class="far fa-calendar-alt" style="cursor:pointer;"></i></label>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">점검부서</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="orgCd" id="orgCd" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
													<a id="orgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control form-control-sm" name="orgCdDesc" id="orgCdDesc" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">주기</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="cycleCd" id="cycleCd" type="text" style="display:inline-block;width:40%;"/>
													<select class="form-control" name="cycleTp" id="cycleTp" style="display:inline-block;width:50%;"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요일</label>
												<div class="col-lg-3">
													<select class="form-control" name="dayWeek" id="dayWeek"></select>
												</div>
											</div>
										</form>
									</div>
									<div class="tab-pane show" id="tabs-2">
										<div class="col-lg-12">
											<div class="box ui-sortable-handle">
												<header>
													<h5>예방점검항목작성</h5>
													<div class="toolbar">
														<div class="" style="text-align:right;">
															<button type="button" class="btn btn-light btn-sm" id="addRowSaveSub">Add</button>
															<button type="button" class="btn btn-light btn-sm" id="delRowSaveSub">Delete</button>
															<button type="button" class="btn btn-light btn-sm" id="cancelBtnSaveSub">Cancel</button>
														</div>
													</div>
												</header>
											</div>
											<div id="grid-parent1" style="position: grid;height:200px;">
											    <div id="in0101Sub01List" data-ax5grid="in0101Sub01List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_IN0101Sub01List', grdNm:'점검항목'}" style="height: 100%;"></div>
											</div>
										</div>

									</div>
									<div class="tab-pane show" id="tabs-3">
										<form id="in0101FormTab" action="" >
											<div class="col-lg-12">
												<div class="box ui-sortable-handle">
													<header>
														<h5>예방점검일정</strong></h5>
													</header>
												</div>
												<div id="grid-parent1" style="position: grid;height:200px;">
												    <div id="in0101Sub02List" data-ax5grid="in0101Sub02List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: true, header: {align:'center'}, dsNm:'ds_IN0101Sub02List', grdNm:'점검일정'}" style="height: 100%;"></div>
												</div>
											</div>
										</form>
									</div>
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