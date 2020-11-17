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
		<jsp:param value="작업결과서" name="title"/>
    </jsp:include>

	<!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

	<!-- Bootstrap datetimepicker -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap-datetimepicker.css" rel="stylesheet"></ut:link>
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/moment/moment.js"></ut:script>

    <!-- Common : Session Info -->
	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
	<ut:script src="${contextPath}/pw/jsp/common/tree/commonTree.js"/>
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic 처리 -->
	<ut:script src="${contextPath}/pw/jsp/wo/WO0301.js"></ut:script>
	<script type="text/javascript">
		var v_woNo = "${param.woNo}";
		var v_orgCd = "${param.orgCd}";
		var v_orgCdDesc = "${param.orgCdDesc}";
		var v_woSts = "${param.woSts}";
	</script>

	<style>
		.col-form-label { padding: 0px; }
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: wo0301.jsp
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
								<h5 id="menuPath">정비작업관리 > 작업결과서작성</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary btn-sm" id="wo0301ApprovalStatus" style="display:none;">결재상태</button>
										<button type="button" class="btn btn-primary btn-sm" id="wo0301Approval">Approval</button>
										<button type="button" class="btn btn-primary btn-sm" id="wo0301WorkReq" style="display:none;">작업요청서</button>
									    <button type="button" class="btn btn-primary btn-sm" id="wo0301WorkPlan" style="display:none;">작업계획서</button>
									    <button type="button" class="btn btn-primary btn-sm" id="wo0301Print">인쇄</button>
									    <button type="button" class="btn btn-primary btn-sm" id="wo0301PlanCancel" style="display:none;">결과취소</button>
										<button type="button" class="btn btn-primary btn-sm" id="wo0301Save">저장</button>
										<button type="button" class="btn btn-primary btn-sm" id="wo0301Retrieve">조회</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">W/O No</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fWoNo" id="fWoNo" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">작업명</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fWoNm" id="fWoNm" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">작업구분</label>
											<div class="col-lg-9">
												<select class="sel_st1" name="fWoTp" id="fWoTp" multiple="multiple"></select>
											</div>
										</div>
									</div>
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">작업상태</label>
											<div class="col-lg-9">
												<select class="sel_st1" name="fWoSts" id="fWoSts" multiple="multiple"></select>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">작업부서</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fOrgCd" id="fOrgCd" type="text" style="display:inline-block;width:40%;"/>
												<a id="forgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="fOrgCdDesc" id="fOrgCdDesc" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">작업기간</label>
											<div class="col-lg-9">
												<div class="input-group" data-ax5picker="basic">
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fStartYmd" name="fStartYmd">
										            <span class="input-group-addon">~</span>
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fEndYmd" name="fEndYmd">
										            <span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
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
											<h5>작업결과서</h5>
										</div>
										<div class="" style="text-align:right;">
											<button type="button" class="btn btn-light btn-sm" id="addRowSave">Add</button>
											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">Cancel</button>
										</div>
									</header>
								</div>
								<div style="position: grid;height:250px; margin-bottom:5px;">
								    <div id="wo0301List" data-ax5grid="wo0301List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_WO0301List', grdNm:'리스트'}" style="height: 100%;"></div>
								</div>
								<form id="wo0301Form" action="">
									<ul class="nav nav-tabs" id="tabs">
										<li class="nav-item">
											<a class="nav-link active in" data-toggle="tab" href="#tabs-1">결과상세</a>
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#tabs-2">결과내역</a>
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#tabs-3">조치결과</a>
										</li>
									</ul>
									<div class="tab-content">
										<div class="tab-pane fade active" id="tabs-1">
											<div class="col-lg-12" style="margin-top:10px;">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">W/O No</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="woNo" id="woNo" type="text" readonly="readonly" disabled="disabled"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업명</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="woNm" id="woNm" type="text"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업상태</label>
												<div class="col-lg-3">
													<select class="form-control" name="woSts" id="woSts" disabled="disabled"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="eqNo" id="eqNo" type="text" readonly="readonly" style="display:inline-block;width:40%;"/>
													<a id="eqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control form-control-sm" name="eqNm" id="eqNm" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업구분</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="woTp" id="woTp"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업중요도</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="woGrd" id="woGrd"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업조건</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="workCndtCd" id="workCndtCd" style="display:inline-block;width:60%;"></select>
													<input class="form-control form-control-sm" name="workCndtHour" id="workCndtHour" type="text" style="display:inline-block;width:20%;"/> (HR)
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업종류</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="woKind" id="woKind"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">우선순위</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="priorCd" id="priorCd"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">계획자</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="planUserId" id="planUserId" type="text" readonly="readonly" style="display:inline-block;width:45%;" disabled="disabled"/>
													<!-- <a id="planUserCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a> -->
													<input class="form-control form-control-sm" name="planUserDesc" id="planUserDesc" type="text" readonly="readonly" style="display:inline-block;width:45%;" disabled="disabled" />
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">계획부서</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="planOrgCd" id="planOrgCd" type="text" readonly="readonly" style="display:inline-block;width:45%;" disabled="disabled"/>
													<!-- <a id="PlanOrgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a> -->
													<input class="form-control form-control-sm" name="planOrgCdDesc" id="planOrgCdDesc" type="text" readonly="readonly" style="display:inline-block;width:45%;" disabled="disabled"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%; font-size:13px;">W/O생성구분</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="woDivNm" id="woDivNm" type="text" style="width:100%" readonly="readonly" disabled="disabled"/>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%; font-size: 13px;">계획작업기간</label>
												<div class="col-lg-7" style="display: inline-flex;">
													<input type="text" class="form-control" name="planStartYmd" id="planStartYmd"  placeholder="yyyy-mm-dd" style="width:60%; display: inline-block;" disabled="disabled">
													<div class='input-group date' id='startTimeGrp'>
														<input type='text' class="form-control" id="planStartTime" name="planStartTime" value="00:00" disabled="disabled" />
														<span class="input-group-addon">
															<span class="glyphicon glyphicon-time"></span>
														</span>
													</div>
													<i class="fas fa-ellipsis-h" style="margin-top: 10px;"></i>
													<input type="text" class="form-control" name="planEndYmd" id="planEndYmd"  placeholder="yyyy-mm-dd" style="width:60%; display: inline-block;" disabled="disabled">
													<div class='input-group date' id='endTimeGrp'>
														<input type='text' class="form-control" id="planEndTime" name="planEndTime" value="00:00" disabled="disabled"/>
														<span class="input-group-addon">
															<span class="glyphicon glyphicon-time"></span>
														</span>
													</div>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업자</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="workUserId" id="workUserId" type="text" style="display:inline-block;width:40%;"/>
													<a id="workUserCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control form-control-sm" name="workUserNm" id="workUserNm" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업부서</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="orgCd" id="orgCd" type="text" style="display:inline-block;width:40%;"/>
													<a id="orgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control form-control-sm" name="orgDesc" id="orgDesc" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">첨부파일</label>
												<div class="col-lg-3">
													<input class="form-control" name="fileAtchId" id="fileAtchId" type="hidden"/>
													<a id="btnfileAtchPop" href="javascript:" style="cursor:pointer;"><i id="atchIcon" class="fab fa-sistrix" style="font-size:25px;"></i></a>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업기간</label>
												<div class="col-lg-7" style="display: inline-flex;">
													<input type="text" class="form-control" name="startYmd" id="startYmd"  placeholder="yyyy-mm-dd" style="width:60%; display: inline-block;">
													<div class='input-group date' id='startTimeGrp1'>
														<input type='text' class="form-control" id="startTime" name="startTime" value="00:00" />
														<span class="input-group-addon">
															<span class="glyphicon glyphicon-time"></span>
														</span>
													</div>
													<i class="fas fa-ellipsis-h" style="margin-top: 10px;"></i>
													<input type="text" class="form-control" name="endYmd" id="endYmd"  placeholder="yyyy-mm-dd" style="width:60%; display: inline-block;">
													<div class='input-group date' id='endTimeGrp1'>
														<input type='text' class="form-control" id="endTime" name="endTime" value="00:00"/>
														<span class="input-group-addon">
															<span class="glyphicon glyphicon-time"></span>
														</span>
													</div>
												</div>
											</div>

											<div class="col-lg-12" style="margin-bottom:1%;">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%; font-size: 13px;">작업지시내용</label>
												<div class="col-lg-7">
													<textarea class="form-control col-sm-5" rows="2" name="workDesc" id="workDesc"></textarea>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%; font-size: 13px;">주요지시내용</label>
												<div class="col-lg-3">
													<textarea class="form-control col-sm-5" rows="2" name="cmmnt" id="cmmnt"></textarea>
												</div>
											</div>


										</div>
										<div class="tab-pane show" id="tabs-2">
											<div class="col-lg-12">
												<div class="box ui-sortable-handle">
													<header>
														<h5>작업</h5>
														<div class="toolbar">
															<div class="" style="text-align:right;">
																<button type="button" class="btn btn-light btn-sm" id="jobAddRowSave">Add</button>
																<button type="button" class="btn btn-light btn-sm" id="jobDelRowSave">Delete</button>
																<button type="button" class="btn btn-light btn-sm" id="jobCancelBtnSave">Cancel</button>
																<a id="toggleBtn0" href="#defaultTable0" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true" style="font-size: 17px; margin-left: 10px;">
																	<i class="fa fa-angle-up"></i>
																</a>
															</div>
														</div>
													</header>
												</div>
												<div id="defaultTable0" class="body collapse in">
													<div style="position: grid;height:200px;" name="jobListNm" id="grid-parent1">
													    <div id="jobList" data-ax5grid="jobList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_JobList', grdNm:'작업' }" style="height: 100%;"></div>
													</div>
												</div>

											</div>
											<div class="col-lg-12">
												<div class="box ui-sortable-handle">
													<header>
														<h5>인건비</h5>
														<div class="toolbar">
															<div class="" style="text-align:right;">
																<button type="button" class="btn btn-light btn-sm" id="craftAddRowSave">Add</button>
																<button type="button" class="btn btn-light btn-sm" id="craftDelRowSave">Delete</button>
																<button type="button" class="btn btn-light btn-sm" id="craftCancelBtnSave">Cancel</button>
																<a id="toggleBtn1" href="#defaultTable1" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true" style="font-size: 17px; margin-left: 10px;">
																	<i class="fa fa-angle-down"></i>
																</a>
															</div>
														</div>
													</header>
												</div>
												<div id="defaultTable1" class="body collapse in">
													<div style="position: grid;height:200px;" name="craftListNm" id="grid-parent1">
													    <div id="craftList" data-ax5grid="craftList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_CraftList', grdNm:'인건비' }" style="height: 100%;"></div>
													</div>
												</div>
											</div>
											<div class="col-lg-12">
												<div class="box ui-sortable-handle">
													<header>
														<h5>자재</h5>
														<div class="toolbar">
															<div class="" style="text-align:right;">
																<button type="button" class="btn btn-light btn-sm" id="materialAddRowSave">Add</button>
																<button type="button" class="btn btn-light btn-sm" id="materialDelRowSave">Delete</button>
																<button type="button" class="btn btn-light btn-sm" id="materialCancelBtnSave">Cancel</button>
																<a id="toggleBtn2" href="#defaultTable2" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true" style="font-size: 17px; margin-left: 10px;">
																	<i class="fa fa-angle-down"></i>
																</a>
															</div>
														</div>
													</header>
												</div>
												<div id="defaultTable2" class="body collapse in">
													<div style="position: grid;height:200px;" >
													    <div id="materialList" data-ax5grid="materialList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_MaterialList', grdNm:'자재' }" style="height: 100%;"></div>
													</div>
												</div>
											</div>

										</div>

										<div class="tab-pane show" id="tabs-3">
											<div class="col-lg-12">
												<div class="box ui-sortable-handle">
													<header>
														<h5>현상리스트<label id="eqTp"></label></h5>
														<div class="toolbar">
															<div class="" style="text-align:right;">
																<button type="button" class="btn btn-light btn-sm" id="symAddRowSave">Add</button>
																<button type="button" class="btn btn-light btn-sm" id="symDelRowSave">Delete</button>
																<button type="button" class="btn btn-light btn-sm" id="symCancelBtnSave">Cancel</button>
															</div>
														</div>
													</header>
												</div>
												<div style="position: grid;height:140px;" name="symListNm" id="grid-parent1">
												    <div id="symList" data-ax5grid="symList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_SymList', grdNm:'현상'  }" style="height: 100%;"></div>
												</div>
											</div>
											<div class="col-lg-12">
												<div class="box ui-sortable-handle">
													<header>
														<h5>조치내역</h5>
														<div class="toolbar">
															<div class="" style="text-align:right;">
																<button type="button" class="btn btn-light btn-sm" id="resultAddRowSave">Add</button>
																<button type="button" class="btn btn-light btn-sm" id="resultDelRowSave">Delete</button>
																<button type="button" class="btn btn-light btn-sm" id="resultCancelBtnSave">Cancel</button>
															</div>
														</div>
													</header>
												</div>
												<div style="position: grid;height:140px;" name="resultListNm" id="grid-parent1">
												    <div id="resultList" data-ax5grid="resultList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_ResultList', grdNm:'조치내역'  }" style="height: 100%;"></div>
												</div>
											</div>

										</div>

									</div>
								</form>

							</div>
						</div>
					</div><!-- // row -->
				</div><!-- // row -->
			</div><!-- // row -->
		</div><!-- // contents -->
	</div><!-- // body -->
	<!--Bootstrap -->
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap.js"></ut:script>
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap-datetimepicker.min.js"></ut:script>
</body>
</html>