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
		<jsp:param value="설비마스터작성" name="title"/>
    </jsp:include>

	<!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
<%-- 	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link> --%>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <!-- Common : Session Info -->
	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
	<ut:script src="${contextPath}/pw/jsp/common/tree/commonTree.js"/>
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic 처리 -->
	<!-- <ut:script src="${contextPath}/pw/jsp/in/IN0201.js"></ut:script> -->
	<ut:script src="${contextPath}/pw/jsp/eq/EQ0101.js"></ut:script>

	<style>
		.col-form-label { padding: 0px; }
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: eq0101.jsp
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
								<h5 id="menuPath">설비정보관리 > 설비마스터작성</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="eq0101Print">인쇄</button>
										<button type="button" class="btn btn-primary" id="eq0101Save">저장</button>
										<button type="button" class="btn btn-primary" id="eq0101Retrieve">조회</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="eqNoS" id="eqNoS" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">설비명</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="eqNmS" id="eqNmS" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">설비상태</label>
											<div class="col-lg-9">
												<select class="sel_st1" name="filterEqStsS" id="filterEqStsS" multiple="multiple"></select>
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
											<h5>설비마스터</h5>
										</div>
										<div class="" style="text-align:right;">
<!-- 											<button type="button" class="btn btn-light btn-sm" id="closeEqDiv">접기</button> -->
<!-- 											<button type="button" class="btn btn-light btn-sm" id="openEqDiv">펼치기</button> -->
<!-- 											<button type="button" class="btn btn-light btn-sm" id="addRowFilter">필터</button> -->
											<button type="button" class="btn btn-light btn-sm" id="addRowSave">Add</button>

											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">Cancel</button>
										</div>
									</header>
								</div>
								<div id="eq0101Div" style="position: grid;height:300px; margin-bottom:5px;">
								    <div id="eq0101List" data-ax5grid="eq0101List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_EQ0101List', grdNm:'설비리스트'}" style="height: 100%;"></div>
								</div>
								<ul class="nav nav-tabs" id="tabs">
									<li class="nav-item">
										<a class="nav-link active in" data-toggle="tab" href="#tabs-1">설비상세</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-2">스펙</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-3">정비이력</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-4">점검이력</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-5">작업표준</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-6">THING</a>
									</li>
								</ul>

									<div class="tab-content">
										<div class="tab-pane fade active" id="tabs-1">
											<form id="eq0101Form" action="" >
												<div class="col-lg-12" style="margin-top:10px;">
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">상위설비</label>
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="prntEqNo" id="prntEqNo" type="text" style="width:100%" disabled="disabled"/>
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="eqNo" id="eqNo" type="text" style="width:100%"/>
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비명</label>
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="eqNm" id="eqNm" type="text" style="width:100%"/>
													</div>
												</div>


												<div class="col-lg-12">
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비공정</label>
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="eqPrcs" id="eqPrcs" type="text" readonly="readonly" style="text-align:center; display:inline-block;width:45%;"/>
														<a id="eqPrcsBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
														<input class="form-control form-control-sm" name="eqPrcsNm" id="eqPrcsNm" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비경로</label>
													<div class="col-lg-7">
														<input class="form-control form-control-sm" name="funcLoc" id="funcLoc" type="text" style="width:100%" />
													</div>
												</div>

												<div class="col-lg-12">
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비종류</label>
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="eqTp" id="eqTp" type="text" style="text-align:center; display:inline-block;width:45%;"/>
														<a id="eqTpBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
														<input class="form-control form-control-sm" name="eqTpNm" id="eqTpNm" type="text" style="display:inline-block;width:45%;"/>
													</div>

													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비위치</label>
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="eqLoc" id="eqLoc" type="text" style="text-align:center; display:inline-block;width:45%;"/>
														<a id="eqLocBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
														<input class="form-control form-control-sm" name="eqLocNm" id="eqLocNm" type="text" style="display:inline-block;width:45%;"/>
													</div>

													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비등급</label>
													<div class="col-lg-3">
														<select class="form-control form-control-sm" name="eqGrd" id="eqGrd"></select>
													</div>
												</div>

												<div class="col-lg-12">
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비상태</label>
													<div class="col-lg-3">
														<select class="form-control form-control-sm" name="eqSts" id="eqSts"></select>
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">제작사</label>
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="mnfctrVndr" id="mnfctrVndr" type="text"/>
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">관리부서</label>
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="mngOrgNm" id="mngOrgNm" type="text" style="display:inline-block;width:91%;"/>
														<a id="btnOrgPop" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													</div>
												</div>

												<div class="col-lg-12">
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">Tag No</label>
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="tagNo" id="tagNo" type="text"/>
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">Model No</label>
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="modelNo" id="modelNo" type="text"/>
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">Serial No</label>
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="serialNo" id="serialNo" type="text"/>
													</div>
												</div>

												<div class="col-lg-12">
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">제작일자</label>
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="mnfctrYmd" id="mnfctrYmd" type="text"/>
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설치일자</label>
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="instYmd" id="instYmd" type="text"/>
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">첨부파일</label>
													<div class="col-lg-3">
														<input class="form-control" name="fileAtchId" id="fileAtchId" type="hidden"/>
														<a id="btnfileAtchPop" href="javascript:" style="cursor:pointer;"><i id="atchIcon" class="fab fa-sistrix" style="font-size:25px;"></i></a>
													</div>
												</div>

												<div class="col-lg-12">
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">비고</label>
													<div class="col-lg-11">
														<input class="form-control form-control-sm" name="cmmnt" id="cmmnt" type="text"/>
													</div>
												</div>
											</form>
										</div>
										<div class="tab-pane show" id="tabs-2">
											<div class="box ui-sortable-handle">
												<header>
													<h5>SPEC 리스트</h5>
													<div class="" style="text-align:right;">
															<button type="button" class="btn btn-light btn-sm" id="specAddRowSave">Add</button>
															<button type="button" class="btn btn-light btn-sm" id="specDelRowSave">Delete</button>
															<button type="button" class="btn btn-light btn-sm" id="specCancelBtnSave">Cancel</button>
													</div>
												</header>
											</div>
											<div id="grid-parent1" style="position: grid;height:230px;">
											    <div id="specList" data-ax5grid="specList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_SpecList', grdNm:'스펙'}" style="height: 100%;"></div>
											</div>
										</div>
										<div class="tab-pane show" id="tabs-3">
											<div class="box ui-sortable-handle">
												<header>
													<h5>작업오더</h5>
												</header>
											</div>
											<div id="grid-parent1" style="position: grid;height:200px;">
											   <div id="woHist" data-ax5grid="woHist" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_WoHist', grdNm:'작업오더' }" style="height: 100%;"></div>
											</div>
											<div class="box ui-sortable-handle">
												<header>
													<h5>이동이력검색</h5>
												</header>
											</div>
											<div id="grid-parent1" style="position: grid;height:200px;">
											   	<div id="loHist" data-ax5grid="loHist" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_LoHist', grdNm:'이동이력' }" style="height: 100%;"></div>
											</div>
											<div class="box ui-sortable-handle">
												<header>
													<h5>수기이력</h5>
													<div class="toolbar">
													</div>
												</header>
											</div>
											<div id="grid-parent1" style="position: grid;height:200px;">
											   <div id="eqHist" data-ax5grid="eqHist" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_EqHist', grdNm:'수기이력' }" style="height: 100%;"></div>
											</div>
										</div>
										<div class="tab-pane show" id="tabs-4">
											<div class="col-lg-6">
												<div class="box ui-sortable-handle">
													<header>
														<h5>예방점검마스터</h5>
													</header>
												</div>
												<div style="position: grid;height:230px;">
									    			<div id="inspList" data-ax5grid="inspList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_InspList', grdNm:'예방점검마스터'}" style="height: 100%;"></div>
												</div>
											</div>
											<div class="col-lg-6">
												<div class="box ui-sortable-handle">
													<header>
														<h5>점검이력</h5>
														<div class="toolbar">
															<div class="btn-group" style="display: inline-flex;margin:0px;">
																<div class="input-group" data-ax5picker="basic">
													            	<input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fStartDate" name="fStartDate" style="width:130px;">
													            	<span class="input-group-addon">~</span>
													            	<input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fEndDate" name="fEndDate" style="width:130px;">
													            	<span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
													        	</div>
																<button type="button" class="btn btn-light btn-sm" style="margin-left: 1%;" id="retrievevInspBtn">조회</button>
															</div>
														</div>
													</header>
												</div>
												<div style="position: grid;height:230px;">
											    	<div id="inspHistList" data-ax5grid="inspHistList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_InspHistList', grdNm:'점검이력' }" style="height: 100%;"></div>
												</div>
											</div>
										</div>
										<div class="tab-pane show" id="tabs-5">
											<div class="box ui-sortable-handle">
												<header>
													<h5>표준 리스트</h5>
													<div class="toolbar">
														<div class="" style="text-align:right;">
															<button type="button" class="btn btn-light btn-sm" id="stdAddRowSave">Add</button>
															<button type="button" class="btn btn-light btn-sm" id="stdDelRowSave">Delete</button>
															<button type="button" class="btn btn-light btn-sm" id="stdCancelBtnSave">Cancel</button>
														</div>

													</div>
												</header>
											</div>
											<div id="grid-parent1" style="position: grid;height:230px;">
											    <div id="eqStd" data-ax5grid="eqStd" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_EqStd', grdNm:'작업표준' }" style="height: 100%;"></div>
											</div>
										</div>
										<div class="tab-pane show" id="tabs-6">
											<div class="box ui-sortable-handle">
												<header>
													<h5>THING 리스트</h5>
													<div class="toolbar">
													</div>
												</header>
											</div>
											<div class="col-lg-4">
												<div id="grid-parent1" style="position: grid;height:230px;">
											    	<div id="thingList" data-ax5grid="thingList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_ThingList', grdNm:'THING'}" style="height: 100%;"></div>
												</div>
											</div>
											<div class ="col-lg-8">
												<form id="eq0101Sub01Form" action="" >
													<div class="col-lg-12" style="margin-top:10px;">
														<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">THING구분</label>
														<div class="col-lg-4">
															<select class="form-control form-control-sm" name="thingUseDiv" id="thingUseDiv" disabled="disabled"></select>
														</div>

														<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">THING상태</label>
														<div class="col-lg-4">
															<select class="form-control form-control-sm" name="thingSts" id="thingSts" disabled="disabled"></select>
														</div>
													</div>

													<!--
													<div class="col-lg-12">
														<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">BAR코드</label>
														<div class="col-lg-4">
															<input class="form-control form-control-sm" name="barCd" id="barCd" type="text" />
														</div>
														<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">QR코드</label>
														<div class="col-lg-4">
															<input class="form-control form-control-sm" name="qrCd" id="qrCd" type="text" />
														</div>
													</div>
													 -->

													<div class="col-lg-12">
														<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">자료전송주기</label>
														<div class="col-lg-4">
															<input class="form-control form-control-sm" name="dataCycle" id="dataCycle" type="text" readonly="readonly" />
														</div>
														<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">자료단위</label>
														<div class="col-lg-4">
															<select class="form-control form-control-sm" name="dataUnit" id="dataUnit" disabled="disabled"></select>
														</div>
													</div>

													<div class="col-lg-12">
														<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">점검기준값</label>
														<div class="col-lg-4">
															<input class="form-control form-control-sm" name="chkStdVal" id="chkStdVal" type="text" readonly="readonly"/>
														</div>
														<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">사용유무</label>
														<div class="col-lg-4">
															<select class="form-control form-control-sm" name="useYn" id="useYn" disabled="disabled"></select>
														</div>
													</div>

													<div class="col-lg-12">
														<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">허용하한값</label>
														<div class="col-lg-4">
															<input class="form-control form-control-sm" name="chkMinVal" id="chkMinVal" type="text" readonly="readonly"/>
														</div>
														<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">허용상한값</label>
														<div class="col-lg-4">
															<input class="form-control form-control-sm" name="chkMaxVal" id="chkMaxVal" type="text" readonly="readonly"/>
														</div>
													</div>

													<div class="col-lg-12">
														<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">경고하한값</label>
														<div class="col-lg-4">
															<input class="form-control form-control-sm" name="warnMinVal" id="warnMinVal" type="text" readonly="readonly"/>
														</div>
														<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">경고상한값</label>
														<div class="col-lg-4">
															<input class="form-control form-control-sm" name="warnMaxVal" id="warnMaxVal" type="text" readonly="readonly"/>
														</div>
													</div>

													<div class="col-lg-12">
														<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">비고</label>
														<div class="col-lg-10">
															<input class="form-control form-control-sm" name="cmmnt" id="thingCmmnt" type="text" readonly="readonly"/>
														</div>
													</div>
												</form>
											</div>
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