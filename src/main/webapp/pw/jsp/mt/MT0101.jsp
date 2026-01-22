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
		<jsp:param value="예방정비마스터작성" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/mt/MT0101.js"></ut:script>

	<style>
		.col-form-label { padding: 0px; font-size: 13px;}
		.form-control { font-weight: bold; font-size: 12px;}
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: MT0101.jsp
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
								<h5 id="menuPath">예방정비관리 > 예방정비마스터작성</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
<!-- 										<button type="button" class="btn btn-primary" id="formPrint">print</button> -->
										<button type="button" class="btn btn-primary" id="mt0101Copy">copy</button>
										<button type="button" class="btn btn-primary editBtn" id="formSave">save</button>
										<button type="button" class="btn btn-primary" id="formRetrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right; line-height: 250%;">pmNo</label>
											<div class="col-lg-9">
												<input class="form-control" name="fpmNo" id="fpmNo" type="text" style="display:inline-block; width:40%;" placeholder="PM No"/>
												<input class="form-control" name="fpmNm" id="fpmNm" type="text" style="display:inline-block; width:58%;" placeholder="정비명"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right; line-height: 250%;" >planOrgCd</label>
											<div class="col-lg-9">
												<input class="form-control" name="fplanOrgCd" id="fplanOrgCd" type="text" style="display:inline-block; width:40%;" ondblclick="inputDbclick('fplanOrgNm');"/>
												<a id="fplanOrgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control" name="fplanOrgNm" id="fplanOrgNm" type="text" readonly="readonly" style="display:inline-block; width:52%;"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right; line-height: 250%;">woGrd</label>
											<div class="col-lg-9">
												<select class="sel_st1" name="fwoGrd" id="fwoGrd" multiple="multiple"></select>
											</div>
										</div>
									</div>

									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right; line-height: 250%;">eqNo</label>
											<div class="col-lg-9">
												<input class="form-control" name="feqNo" id="feqNo" type="text" style="display:inline-block; width:40%;" ondblclick="inputDbclick('feqNm');"/>
												<a id="feqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control" name="feqNm" id="feqNm" type="text" readonly="readonly" style="display:inline-block; width:52%;"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right; line-height: 250%;">pmTp</label>
											<div class="col-lg-9" style="display: flex; line-height: 250%;">
												<div class="custom-control custom-checkbox custom-control-inline" style="width:20%;">
												  <input type="radio" class="custom-control-input" name="fpmTp" id="fpmTp1" value="A" checked="checked">
												  <label class="custom-control-label" for="fpmTp1">all</label>
												</div>

												<!-- Default inline 2-->
												<div class="custom-control custom-checkbox custom-control-inline" style="width:20%;">
												  <input type="radio" class="custom-control-input" name="fpmTp" id="fpmTp2" value="T">
												  <label class="custom-control-label" for="fpmTp2">TBM</label>
												</div>

												<!-- Default inline 3-->
												<div class="custom-control custom-checkbox custom-control-inline" style="width:20%;">
												  <input type="radio" class="custom-control-input" name="fpmTp" id="fpmTp3" value="U">
												  <label class="custom-control-label" for="fpmTp3">UBM</label>
												</div>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right; line-height: 250%;">cycle</label>
											<div class="col-lg-9">
												<input class="form-control" name="fcycleCd" id="fcycleCd" type="text" style="display:inline-block; width:25%;"/>
												<!-- <select class="form-control" name="fcycleTp" id="fcycleTp" style="display:inline-block; width:58%;"></select>-->
												<select class="sel_st1" name="fcycleTp" id="fcycleTp" multiple="multiple"></select>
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
											<h5>pm</h5>
										</div>
										<div class="toolbar">
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="addRowSave">add</button>
												<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:300px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="mt0101List" data-ax5grid="mt0101List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_MT0101List', grdNm:'예방정비마스터작성'}" style="height: 100%;"></div>
								</div>
								<ul class="nav nav-tabs" id="tabs">
									<li class="nav-item">
										<a class="nav-link active in" data-toggle="tab" href="#tabs-1">details</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-2">workPlan</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-3">pmSchedule</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-4">Revision</a>
									</li>
								</ul>
								<div class="tab-content">
									<div class="tab-pane fade active" id="tabs-1">
										<form id="mt0101Form" action="" >
											<div class="col-lg-12" style="margin-top:10px;">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqLine</label><!-- 설비라인 -->
												<div class="col-lg-3">
													<input class="form-control" name="eqLineNm" id="eqLineNm" type="text" disabled="disabled" />
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">pmNo</label>
												<div class="col-lg-3">
													<input class="form-control" name="pmNo" id="pmNo" type="text" disabled="disabled" readonly="readonly"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">pmNm</label>
												<div class="col-lg-3">
													<input class="form-control editInput" name="pmNm" id="pmNm" type="text"/>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">eqNo</label>
												<div class="col-lg-3">
													<input class="form-control" name="eqNo" id="eqNo" type="text" readonly="readonly" style="text-align:center; display:inline-block; width:40%;"/>
													<a id="eqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control" name="eqNm" id="eqNm" type="text" readonly="readonly" style="display:inline-block; width:49%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">woGrd</label>
												<div class="col-lg-3">
													<select class="form-control editInput" name="woGrd" id="woGrd"></select>
												</div>
											</div>

											<div class="col-lg-12">

												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%; font-size: 13px;">휴일지정달력</label>
												<div class="col-lg-3">
													<select class="form-control editInput" name="calCd" id="calCd"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">priorCd</label>
												<div class="col-lg-3">
													<select class="form-control editInput" name="priorCd" id="priorCd"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">planOrgCd</label>
												<div class="col-lg-3">
													<input class="form-control" name="planOrgCd" id="planOrgCd" type="text" readonly="readonly" style="text-align:center; display:inline-block; width:40%;"/>
													<a id="planOrgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control" name="planOrgCdDesc" id="planOrgCdDesc" type="text" readonly="readonly" style="display:inline-block; width:49%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">pmHour</label>
												<div class="col-lg-3">
													<input class="form-control editInput" name="pmHour" id="pmHour" type="text" onkeypress="return isNumberKey(event)" onkeyup="return delHangle(event)" maxlength="4" style="display: inline-block; width: 85%; text-align: right;"/> (Hr)
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">lastPmYmd</label>
												<div class="col-lg-3">
													<input type="text" class="form-control editInput" name="lastPmYmd" id="lastPmYmd"  placeholder="yyyy-mm-dd" readonly="readonly" style="width:91%; display: inline-block;">
													<label for="lastPmYmd"><i class="far fa-calendar-alt" style="cursor:pointer;"></i></label>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">workCndtCd</label>
												<div class="col-lg-3">
													<select class="form-control editInput" name="workCndtCd" id="workCndtCd"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">prevPmYmd</label>
												<div class="col-lg-3">
													<input class="form-control" name="prevPmYmd" id="prevPmYmd" type="text" readonly="readonly" disabled="disabled"/>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">pmTp</label>
												<div class="col-lg-3" style="display: flex; line-height: 250%;">
													<div class="custom-control custom-checkbox custom-control-inline" style="width:40%;">
													  <input type="radio" class="custom-control-input editInput" name="pmTp" id="pmTp1" value="T" checked="checked">
													  <label class="custom-control-label" for="pmTp1">TBM</label>
													</div>

													<!-- Default inline 2-->
													<div class="custom-control custom-checkbox custom-control-inline" style="width:40%;">
													  <input type="radio" class="custom-control-input editInput" name="pmTp" id="pmTp2" value="U">
													  <label class="custom-control-label" for="pmTp2">UBM</label>
													</div>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">cycle</label>
												<div class="col-lg-3">
													<input class="form-control editInput" name="cycleCd" id="cycleCd" type="text" onkeypress="return isNumberKey(event)" onkeyup="return delHangle(event)" maxlength="4" style="display:inline-block; width:40%;" />
													<select class="form-control editInput" name="cycleTp" id="cycleTp" style="display:inline-block; width:57%;"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">dayWeek</label>
												<div class="col-lg-3">
													<select class="form-control editInput" name="dayWeek" id="dayWeek"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">actYn</label>
												<div class="col-lg-3">
													<input type="checkbox" class="custom-control-input editInput" name="actYn" id="actYn" value="Y">
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">unitCd</label>
												<div class="col-lg-3">
													<input class="form-control editInput" name="useAmt" id="useAmt" type="text" style="display:inline-block; width:40%;"/>
													<a id="unitCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control" name="unitCd" id="unitCd" type="hidden"/>
													<input class="form-control" name="unitNm" id="unitNm" type="text" readonly="readonly" style="display:inline-block; width:49%;"/>
												</div>
<!-- 												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">group</label> -->
<!-- 												<div class="col-lg-3"> -->
<!-- 													<input type="checkbox" class="custom-control-input editInput" name="grpYn" id="grpYn" value="Y" style=""> -->
<!-- 												</div> -->
											</div>

											<div class="col-lg-12" style="margin-bottom:1%;">
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">workDesc</label>
												<div class="col-lg-11">
													<textarea class="form-control editInput" rows="3" name="workDesc" id="workDesc" ></textarea>
												</div>
											</div>

											<div class="col-lg-12" >
												<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">cmmnt</label>
												<div class="col-lg-11">
													<textarea class="form-control editInput" rows="3" name="cmmnt" id="cmmnt" ></textarea>
												</div>
											</div>


										</form>
									</div>
									<div class="tab-pane show" id="tabs-2">
										<div class="box ui-sortable-handle">
											<header>
												<h5>work</h5>

												<div class="toolbar">
													<div class="btn-group">
														<button type="button" class="btn btn-light btn-sm editBtn" id="addRowSaveJob" style="margin-right: 5px;">add</button>
														<button type="button" class="btn btn-light btn-sm editBtn" id="delRowSaveJob" style="margin-right: 5px;">delete</button>
														<button type="button" class="btn btn-light btn-sm editBtn" id="cancelBtnSaveJob" style="margin-right: 5px;">cancel</button>
														<a id="toggleBtn0" href="#defaultTable0" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true" style="font-size: 17px; margin-left: 10px;">
															<i class="fa fa-angle-up"></i>
														</a>
													</div>
												</div>
											</header>
										</div>
										<div id="defaultTable0" class="body collapse in">
											<div id="grid-parent1" style="position: grid;height:200px;">
											    <div id="mt0101SubJobList" data-ax5grid="mt0101SubJobList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_MT0101SubJobList', grdNm:'작업'}" style="height: 100%;"></div>
											</div>
										</div>

										<div class="box ui-sortable-handle">
											<header>
												<h5>laborCost</h5>
												<div class="toolbar">
													<div class="" style="text-align:right;">
														<button type="button" class="btn btn-light btn-sm editBtn" id="addRowSaveCraft">add</button>
														<button type="button" class="btn btn-light btn-sm editBtn" id="delRowSaveCraft">delete</button>
														<button type="button" class="btn btn-light btn-sm editBtn" id="cancelBtnSaveCraft">cancel</button>
														<a id="toggleBtn1" href="#defaultTable1" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true" style="font-size: 17px; margin-left: 10px;">
															<i class="fa fa-angle-up"></i>
														</a>
													</div>
												</div>
											</header>
										</div>
										<div id="defaultTable1" class="body collapse in">
											<div id="grid-parent1" style="position: grid;height:200px;">
											    <div id="mt0101SubCraftList" data-ax5grid="mt0101SubCraftList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_MT0101SubCraftList', grdNm:'인력'}" style="height: 100%;"></div>
											</div>
										</div>

										<div class="box ui-sortable-handle">
											<header>
												<h5>material</h5>
												<div class="toolbar">
													<div class="" style="text-align:right;">
														<button type="button" class="btn btn-light btn-sm editBtn" id="addRowSavePart">add</button>
														<button type="button" class="btn btn-light btn-sm editBtn" id="delRowSavePart">delete</button>
														<button type="button" class="btn btn-light btn-sm editBtn" id="cancelBtnSavePart">cancel</button>
														<a id="toggleBtn2" href="#defaultTable2" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true" style="font-size: 17px; margin-left: 10px;">
															<i class="fa fa-angle-up"></i>
														</a>
													</div>
												</div>
											</header>
										</div>
										<div id="defaultTable2" class="body collapse in">
											<div id="grid-parent1" style="position: grid;height:200px;">
											    <div id="mt0101SubPartsList" data-ax5grid="mt0101SubPartsList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_MT0101SubPartsList', grdNm:'자재'}" style="height: 100%;"></div>
											</div>
										</div>
									</div>
									<div class="tab-pane show" id="tabs-3">
										<form id="mt0101FormTab" action="" >
											<div class="col-lg-12">
												<div class="box ui-sortable-handle">
													<header>
														<h5>pmSchedule</h5>
														<div class="toolbar">
															<div class="btn-group">
																<button type="button" class="btn btn-light btn-sm" id="createReSchedule" style="margin-right: 5px;">scheduleRegeneration</button>
															</div>
														</div>
													</header>
												</div>
												<div id="grid-parent1" style="position: grid;height:305px;">
												    <div id="mt0101Sub01List" data-ax5grid="mt0101Sub01List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_MT0101Sub01List', grdNm:'정비일정'}" style="height: 100%;"></div>
												</div>
											</div>
										</form>
									</div>
									<div class="tab-pane show" id="tabs-4">
										<div class="box ui-sortable-handle">
											<header>
												<h5>rev</h5>
												<div class="toolbar">
													<div class="" style="text-align:right;">
														<button type="button" class="btn btn-light btn-sm" id="mt0101RAppr">appr</button><!-- 결재 -->
													</div>
												</div>
											</header>
										</div>
										<div id="grid-parent1" style="position: grid;height:180px;">
										    <div id="mt0101RList" data-ax5grid="mt0101RList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: false, header: {align:'center'}, dsNm:'ds_MT0101RList', grdNm:'예방설비Revision 리스트' }" style="height: 100%;"></div>
										</div>
										<ul class="nav nav-tabs" id="revTabs">
											<li class="nav-item">
												<a class="nav-link active in" data-toggle="tab" href="#revTabs-1">details</a><!-- 상세 -->
											</li>
											<li class="nav-item">
												<a class="nav-link" data-toggle="tab" href="#revTabs-2">workPlan</a><!-- 작업계획 -->
											</li>
										</ul>

										<div class="tab-content">
											<div class="tab-pane fade active" id="revTabs-1">
												<form id="mt0101RForm" action="" >
													<div class="col-lg-12" style="margin-top:10px;">
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">pmNo</label>
														<div class="col-lg-3">
															<input class="form-control" name="pmNo" type="text" disabled="disabled"/>
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">pmNm</label>
														<div class="col-lg-3">
															<input class="form-control" name="pmNm" type="text" disabled="disabled"/>
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">woGrd</label>
														<div class="col-lg-3">
															<select class="form-control" name="woGrd" disabled="disabled"></select>
														</div>
													</div>

													<div class="col-lg-12">
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">eqNo</label>
														<div class="col-lg-3">
															<input class="form-control" name="eqNo" type="text" disabled="disabled" style="text-align:center; display:inline-block; width:40%;"/>
															<input class="form-control" name="eqNm" type="text" disabled="disabled" style="display:inline-block; width:57%;"/>
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%; font-size: 13px;">휴일지정달력</label>
														<div class="col-lg-3">
															<select class="form-control" name="calCd" disabled="disabled"></select>
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">priorCd</label>
														<div class="col-lg-3">
															<select class="form-control" name="priorCd" disabled="disabled"></select>
														</div>
													</div>

													<div class="col-lg-12">
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">planOrgCd</label>
														<div class="col-lg-3">
															<input class="form-control" name="planOrgCd" type="text" disabled="disabled" style="text-align:center; display:inline-block; width:40%;"/>
															<input class="form-control" name="planOrgCdDesc" type="text" disabled="disabled" style="display:inline-block; width:57%;"/>
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">pmHour</label>
														<div class="col-lg-3">
															<input class="form-control " name="pmHour" type="text" disabled="disabled" style="display: inline-block; width: 85%; text-align: right;"/> (Hr)
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">lastPmYmd</label>
														<div class="col-lg-3">
															<input type="text" class="form-control" name="lastPmYmd"  placeholder="yyyy-mm-dd" disabled="disabled">
														</div>
													</div>

													<div class="col-lg-12">
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">workCndtCd</label>
														<div class="col-lg-3">
															<select class="form-control" name="workCndtCd" disabled="disabled"></select>
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">prevPmYmd</label>
														<div class="col-lg-3">
															<input class="form-control" name="prevPmYmd" type="text" placeholder="yyyy-mm-dd" disabled="disabled"/>
														</div>
													</div>

													<div class="col-lg-12">
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">pmTp</label>
														<div class="col-lg-3" style="display: flex; line-height: 250%;">
															<div class="custom-control custom-checkbox custom-control-inline" style="width:40%;">
															  <input type="radio" class="custom-control-input" name="pmTp"value="T" checked="checked" disabled="disabled">
															  <label class="custom-control-label">TBM</label>
															</div>

															<!-- Default inline 2-->
															<div class="custom-control custom-checkbox custom-control-inline" style="width:40%;">
															  <input type="radio" class="custom-control-input" name="pmTp" value="U" disabled="disabled">
															  <label class="custom-control-label">UBM</label>
															</div>
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">cycle</label>
														<div class="col-lg-3">
															<input class="form-control" name="cycleCd" type="text" disabled="disabled" style="display:inline-block; width:40%;" />
															<select class="form-control" name="cycleTp" disabled="disabled" style="display:inline-block; width:57%;"></select>
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">dayWeek</label>
														<div class="col-lg-3">
															<select class="form-control" name="dayWeek" disabled="disabled"></select>
														</div>
													</div>

													<div class="col-lg-12">
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">actYn</label>
														<div class="col-lg-3">
															<input type="checkbox" class="custom-control-input" name="actYn" disabled="disabled" value="Y">
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">unitCd</label>
														<div class="col-lg-3">
															<input class="form-control" name="useAmt" type="text" disabled="disabled" style="display:inline-block; width:40%;"/>
															<input class="form-control" name="unitCd" type="hidden"/>
															<input class="form-control" name="unitNm" type="text" disabled="disabled" style="display:inline-block; width:57%;"/>
														</div>
<!-- 														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">group</label> -->
<!-- 														<div class="col-lg-3"> -->
<!-- 															<input type="checkbox" class="custom-control-input" name="grpYn" value="Y" disabled="disabled"> -->
<!-- 														</div> -->
													</div>

													<div class="col-lg-12" style="margin-bottom:1%;">
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">workDesc</label>
														<div class="col-lg-11">
															<textarea class="form-control" rows="3" name="workDesc" disabled="disabled" ></textarea>
														</div>
													</div>

													<div class="col-lg-12" >
														<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">cmmnt</label>
														<div class="col-lg-11">
															<textarea class="form-control" rows="3" name="cmmnt" disabled="disabled" ></textarea>
														</div>
													</div>
												</form>
											</div>
											<div class="tab-pane show" id="revTabs-2">
												<div class="box ui-sortable-handle">
													<header>
														<h5>work</h5>
														<div class="toolbar">
															<div class="btn-group">
																<a id="toggleBtn3" href="#defaultTable3" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true" style="font-size: 17px; margin-left: 10px;">
																	<i class="fa fa-angle-up"></i>
																</a>
															</div>
														</div>
													</header>
												</div>
												<div id="defaultTable3" class="body collapse in">
													<div id="grid-parent1" style="position: grid;height:200px;">
													    <div id="mt0101SubJobRList" data-ax5grid="mt0101SubJobRList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_MT0101SubJobRList', grdNm:'작업'}" style="height: 100%;"></div>
													</div>
												</div>

												<div class="box ui-sortable-handle">
													<header>
														<h5>laborCost</h5>
														<div class="toolbar">
															<div class="" style="text-align:right;">
																<a id="toggleBtn4" href="#defaultTable4" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true" style="font-size: 17px; margin-left: 10px;">
																	<i class="fa fa-angle-up"></i>
																</a>
															</div>
														</div>
													</header>
												</div>
												<div id="defaultTable4" class="body collapse in">
													<div id="grid-parent1" style="position: grid;height:200px;">
													    <div id="mt0101SubCraftRList" data-ax5grid="mt0101SubCraftRList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_MT0101SubCraftRList', grdNm:'인력'}" style="height: 100%;"></div>
													</div>
												</div>

												<div class="box ui-sortable-handle">
													<header>
														<h5>material</h5>
														<div class="toolbar">
															<div class="" style="text-align:right;">
																<a id="toggleBtn5" href="#defaultTable5" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true" style="font-size: 17px; margin-left: 10px;">
																	<i class="fa fa-angle-up"></i>
																</a>
															</div>
														</div>
													</header>
												</div>
												<div id="defaultTable5" class="body collapse in">
													<div id="grid-parent1" style="position: grid;height:200px;">
													    <div id="mt0101SubPartsRList" data-ax5grid="mt0101SubPartsRList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_MT0101SubPartsRList', grdNm:'자재'}" style="height: 100%;"></div>
													</div>
												</div>
											</div>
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