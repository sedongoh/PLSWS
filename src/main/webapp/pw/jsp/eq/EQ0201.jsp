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
		<jsp:param value="설비분류마스터" name="title"/>
    </jsp:include>

	<!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <!-- Common : Session Info -->
	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
<%-- 	<ut:script src="${contextPath}/pw/jsp/common/tree/commonTree.js"/> --%>
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic 처리 -->
	<!-- <ut:script src="${contextPath}/pw/jsp/in/IN0201.js"></ut:script> -->
	<ut:script src="${contextPath}/pw/jsp/eq/EQ0201.js"></ut:script>

	<style>
		.col-form-label { padding: 0px; font-size: 13px;}
		.form-control { font-weight: bold; font-size: 12px;}
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: eq0201.jsp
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
								<h5 id="menuPath">equipInfoMng > eqCls</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="eq0201Appr">appr</button><!-- 결재 -->
										<button type="button" class="btn btn-primary" id="eq0201Rev">createRev</button><!-- 리비전생성 -->
										<button type="button" class="btn btn-primary" id="eq0201Save">save</button><!-- 저장 -->
										<button type="button" class="btn btn-primary" id="eq0201Retrieve">retrieve</button><!-- 조회 -->
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">clsCd</label><!-- 분류코드 -->
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fclsCd" id="fclsCd" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">clsNm</label><!-- 분류명 -->
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fclsNm" id="fclsNm" type="text"/>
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
										<a class="nav-link active in" data-toggle="tab" href="#treeTabs-Prcs">eqPrcs</a><!-- 설비공정 -->
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#treeTabs-Tp">eqTp</a><!-- 설비종류 -->
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#treeTabs-Loc">eqLoc</a><!-- 설비위치 -->
									</li>
								</ul>
								<div class="tab-content">
									<div class="tab-pane fade active" id="treeTabs-Prcs">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="prcsTree" class="ztree" style="overflow: auto; height: 350px; padding:10px;"></ul>
										</div><!-- // menu-tree-list -->
									</div>
									<div class="tab-pane show" id="treeTabs-Tp">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="tpTree" class="ztree" style="overflow: auto; height: 350px; padding:10px;"></ul>
										</div><!-- // menu-tree-list -->
									</div>
									<div class="tab-pane show" id="treeTabs-Loc">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="locTree" class="ztree" style="overflow: auto; height: 350px; padding:10px;"></ul>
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
											<h5>설비분류</h5>
										</div>
										<div class="" style="text-align:right;">
											<button type="button" class="btn btn-light btn-sm" id="addRowSave">add</button>
											<button type="button" class="btn btn-light btn-sm" id="delRowSave">delete</button>
											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
										</div>
									</header>
								</div>
								<div id="eq0201Div" style="position: grid;height:300px; margin-bottom:5px;">
								    <div id="eq0201List" data-ax5grid="eq0201List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_EQ0201List', grdNm:'분류마스터'}" style="height: 100%;"></div>
								</div>
								<div class="box">
									<div class="row">
										<form id="eq0201Form" action="" >
											<div class="col-lg-12" style="margin-top:10px;">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">prntClsCd</label><!-- 상위코드 -->
												<div class="col-lg-3">
													<input class="form-control" name="prntClsCd" id="prntClsCd" type="text" disabled="disabled"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">prntClsNm</label><!-- 상위코드명 -->
												<div class="col-lg-3">
													<input class="form-control" name="prntClsNm" id="prntClsNm" type="text" disabled="disabled"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">clsCd</label><!-- 분류코드 -->
												<div class="col-lg-3">
													<input class="form-control" name="clsCd" id="clsCd" type="text" disabled="disabled"/>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">코드명</label><!-- 분류코드명 -->
												<div class="col-lg-3">
													<input class="form-control inputEdit" name="clsNm" id="clsNm" type="text"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">mngOrgCd</label><!-- 관리조직코드 -->
												<div class="col-lg-3">
													<input class="form-control" name="mngOrgCd" id="mngOrgCd" type="hidden"/>
													<input class="form-control" name="mngOrgNm" id="mngOrgNm" type="text" readonly="readonly" style="display:inline-block; width:90%; "/>
													<a id="btnOrgPop" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">전력효율(%)</label><!-- 전력효율 -->
												<div class="col-lg-3">
													<input class="form-control" name="powerEfficient" id="powerEfficient" type="text" onkeypress="return isNumberKey(event)" onkeyup="return delHangle(event)" disabled="disabled" maxlength="10" />
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqClsDiv</label><!-- 설비분류구분 -->
												<div class="col-lg-3">
													<select class="form-control form-control-sm inputEdit" name="eqClsDiv" id="eqClsDiv"></select>
												</div>
											</div>
										</form>
									</div>
								</div>

							</div>
						</div>
					</div><!-- // row -->
					<div class="col-lg-12">
						<div class="row">
							<div id="toggleId" class="col-lg-12">
								<div class="box ui-sortable-handle">
									<header>
										<div>
											<h5>rev</h5>
										</div>
										<div class="" style="text-align:right;">
<!-- 											<button type="button" class="btn btn-danger btn-sm" id="revDelRowSave">delete</button> -->
										</div>
									</header>
								</div>
								<div style="position: grid;height:250px; margin-bottom:5px;">
								    <div id="eq0202MList" data-ax5grid="eq0202MList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_EQ0202MList', grdNm:'리비전 리스트'}" style="height: 100%;"></div>
								</div>
							</div>
						</div>
					</div>

				</div><!-- // row -->
			</div><!-- // row -->
		</div><!-- // contents -->
	</div><!-- // body -->
	<!--Bootstrap -->
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap.js"></ut:script>
</body>
</html>