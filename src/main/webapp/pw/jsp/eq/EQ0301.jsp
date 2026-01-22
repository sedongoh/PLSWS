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
		<jsp:param value="기술문서작성" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/eq/EQ0301.js"></ut:script>
	<style>
		.col-form-label { padding: 0px; font-size: 13px;}
		.padding-side-0 { padding-right: 0px; padding-left: 0px; margin-top: 5px; }
		.form-control { font-weight: bold; font-size: 12px;}
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: eq0301.jsp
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
								<h5 id="menuPath">설비정보관리 > 기술문서작성</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="eq0301Save">save</button><!-- 저장 -->
										<button type="button" class="btn btn-primary" id="eq0301Retrieve">retrieve</button><!-- 조회 -->
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">techNo</label> <!-- 기술문서번호 -->
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="ftechNo" id="ftechNo" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">techNm</label><!-- 기술문서명 -->
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="ftechNm" id="ftechNm" type="text"/>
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
										<a class="nav-link active in" data-toggle="tab" href="#treeTabs-Prcs">eqPrcs</a><!-- 공정 -->
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#treeTabs-Tp">eqTp</a><!-- 종류 -->
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#treeTabs-Loc">eqLoc</a><!-- 위치 -->
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#treeTabs-My">myEq</a><!-- My설비 -->
									</li>
								</ul>

								<div class="tab-content">

									<div class="dropdown open" id="treeContextMenu" style="display: none;position: absolute">
										<button type="button" class="btn btn-primary" id="myPrcsSave" onclick="myPrcsSave();">myEq</button>
									</div>

									<div class="tab-pane fade active" id="treeTabs-Prcs">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="prcsTree" class="ztree" style="overflow: auto; height: 100%; padding:10px;"></ul>
										</div><!-- // menu-tree-list -->
									</div>
									<div class="tab-pane show" id="treeTabs-Tp">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="tpTree" class="ztree" style="overflow: auto; height: 100%; padding:10px;"></ul>
										</div><!-- // menu-tree-list -->
									</div>
									<div class="tab-pane show" id="treeTabs-Loc">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="locTree" class="ztree" style="overflow: auto; height: 100%; padding:10px;"></ul>
										</div><!-- // menu-tree-list -->
									</div>
									<div class="tab-pane show" id="treeTabs-My">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="myTree" class="ztree" style="overflow: auto; height: 100%; padding:10px;"></ul>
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
											<h5>techDoc</h5>
										</div>
										<div class="" style="text-align:right;">
											<button type="button" class="btn btn-light btn-sm" id="addRowSave">add</button>
											<button type="button" class="btn btn-light btn-sm" id="delRowSave">delete</button>
											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
										</div>
									</header>
								</div>
								<div id="eq0301Div" style="position: grid;height:310px; margin-bottom:5px;">
								    <div id="eq0301List" data-ax5grid="eq0301List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_EQ0301List', grdNm:'기술문서' }" style="height: 100%;"></div>
								</div>
								<div class="box ui-sortable-handle">
									<header>
										<h5>techDocDetail</h5>
									</header>
								</div>
								<div class="row">
									<form id="eq0301Form" action="" >
										<div class="col-lg-12 padding-side-0">
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">techNo</label><!-- 기술문서번호 -->
											<div class="col-lg-3">
												<input class="form-control" readonly="readonly" name="techNo" id="techNo" type="text"/>
											</div>
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">techNm</label><!-- 기술문서명 -->
											<div class="col-lg-3">
												<input class="form-control" name="techNm" id="techNm" type="text"/>
											</div>
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">techTp</label><!-- 자료종류 -->
											<div class="col-lg-3">
												<select class="form-control" name="techTp" id="techTp"></select>
											</div>
										</div>

										<div class="col-lg-12 padding-side-0">
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">fstRegUserId</label><!-- 작성자 -->
											<div class="col-lg-3">
												<input class="form-control" name="userNm" id="userNm" type="text" readonly="readonly"/>
											</div>
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">orgCd</label><!-- 부서 -->
											<div class="col-lg-3">
												<input class="form-control" name="orgCd" id="orgCd" type="text" readonly="readonly" style="display: inline-block; width: 45%;"/>
												<input class="form-control" name="orgNm" id="orgNm" type="text" readonly="readonly" style="display: inline-block; width: 50%;"/>
											</div>
<!-- 											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">fileNm</label>첨부파일명 -->
<!-- 											<div class="col-lg-3"> -->
<!-- 												<input class="form-control" readonly="readonly" name="fileNm" id="fileNm" type="text"/> -->
<!-- 											</div> -->
<!-- 											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqNo</label>설비번호 -->
<!-- 											<div class="col-lg-3"> -->
<!-- 												<input class="form-control" name="eqNo" id="eqNo" type="text" readonly="readonly" placeholder="리스트의 설비번호 자동입력" /> -->
<!-- 											</div> -->
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">fileAtchId</label><!-- 첨부파일 -->
											<div class="col-lg-3">
												<input class="form-control" name="fileAtchId" id="fileAtchId" type="hidden"/>
												<a id="btnfileAtchPop" href="javascript:" style="cursor:pointer;"><i id="atchIcon" class="fab fa-sistrix" style="font-size:25px;"></i></a>
											</div>
										</div>

										<div class="col-lg-12 padding-side-0">
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">cmmnt</label><!-- 비고 -->
											<div class="col-lg-11">
												<textarea class="form-control form-control-sm" rows="3" name="cmmnt"></textarea>
											</div>
										</div>
									</form>
								</div>
								<div class="box ui-sortable-handle">
									<header>
										<h5>equip</h5>
										<div class="toolbar">
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="eqAddRowSave">add</button>
												<button type="button" class="btn btn-light btn-sm" id="eqDelRowSave">delete</button>
												<button type="button" class="btn btn-light btn-sm" id="eqCancelBtnSave">cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div id="grid-parent1" style="position: grid;height:230px;">
								    <div id="eqList" data-ax5grid="eqList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_EQList', grdNm:'설비리스트' }" style="height: 100%;"></div>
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