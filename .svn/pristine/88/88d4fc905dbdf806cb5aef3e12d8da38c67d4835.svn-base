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
		<jsp:param value="자주작업결과서" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/wo/WO0601.js"></ut:script>
	<script type="text/javascript">
		var v_woNo = "${param.woNo}";
		var v_orgCd = "${param.orgCd}";
		var v_orgNm = "${param.orgCdDesc}";
		var v_woSts = "${param.woSts}";
	</script>

	<style>
		.col-form-label { padding: 0px; font-size: 13px;}
		.form-control { font-weight: bold; font-size: 12px;}
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: wo0601.jsp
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
								<h5 id="menuPath">정비작업관리 > 자주작업결과서</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary btn-sm" id="wo0601ApprovalStatus" style="display:none;">apprSts</button>
										<button type="button" class="btn btn-primary btn-sm" id="wo0601Approval">appr</button>
<!-- 										<button type="button" class="btn btn-primary btn-sm" id="wo0601WorkReq" style="display:none;">workRequest</button> -->
<!-- 									    <button type="button" class="btn btn-primary btn-sm" id="wo0601WorkPlan" style="display:none;">workPlan</button> -->
<!-- 									    <button type="button" class="btn btn-primary btn-sm" id="wo0601Print">print</button> -->
									    <button type="button" class="btn btn-primary btn-sm" id="wo0601PlanCancel" style="display:none;">결과취소</button>
										<button type="button" class="btn btn-primary btn-sm editBtn" id="wo0601Save">save</button>
										<button type="button" class="btn btn-primary btn-sm" id="wo0601Retrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-3">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">woNo</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fWoNo" id="fWoNo" type="text"/>
											</div>
										</div>
										<div class="col-lg-3">
											<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">woNm</label> <!-- 작업명 -->
											<div class="col-lg-10">
												<input class="form-control form-control-sm" name="fWoNm" id="fWoNm" type="text"/>
											</div>
										</div>
										<div class="col-lg-3">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">woTp</label> <!-- 작업구분 -->
											<div class="col-lg-9">
												<select class="sel_st1" name="fWoTp" id="fWoTp" multiple="multiple"></select>
											</div>
										</div>
										<div class="col-lg-3">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%; font-size: 12px;">woDiv</label> <!-- wo생성구분 -->
											<div class="col-lg-9">
												<select class="sel_st1" name="fWoDiv" id="fWoDiv" multiple="multiple"></select>
											</div>
										</div>
									</div>
									<div class="col-lg-12">
										<div class="col-lg-3">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">woSts</label> <!-- 작업상태 -->
											<div class="col-lg-9">
												<select class="sel_st1" name="fWoSts" id="fWoSts" multiple="multiple"></select>
											</div>
										</div>
										<div class="col-lg-3">
											<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">orgCd</label>  <!-- 작업부서 -->
											<div class="col-lg-10">
												<input class="form-control form-control-sm" name="fOrgCd" id="fOrgCd" type="text" style="display:inline-block;width:40%;" ondblclick="inputDbclick('fOrgNm');"/>
												<a id="forgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="fOrgNm" id="fOrgNm" type="text" readonly="readonly" style="display:inline-block;width:50%;"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">workDt</label> <!-- 작업일시 -->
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
											<h5>workResult</h5>
										</div>
										<div class="" style="text-align:right;">
											<button type="button" class="btn btn-light btn-sm" id="addRowSave">add</button>
											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
										</div>
									</header>
								</div>
								<div style="position: grid;height:250px; margin-bottom:5px;">
								    <div id="wo0601List" data-ax5grid="wo0601List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_WO0601List', grdNm:'리스트'}" style="height: 100%;"></div>
								</div>
								<form id="wo0601Form" action="">
									<ul class="nav nav-tabs" id="tabs">
										<li class="nav-item">
											<a class="nav-link active in" data-toggle="tab" href="#tabs-1">resultDetail</a>	<!-- 결과상세 -->
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#tabs-2">details</a>	<!-- 상세내역 -->
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#tabs-3">actionResult</a> <!-- 조치결과 -->
										</li>
									</ul>
									<div class="tab-content">
										<div class="tab-pane fade active" id="tabs-1">
											<div class="col-lg-12" style="margin-top:10px;">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">woNo</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="woNo" id="woNo" type="text" disabled="disabled"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">woNm</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm editInput" name="woNm" id="woNm" type="text"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">woSts</label>
												<div class="col-lg-3">
													<select class="form-control" name="woSts" id="woSts" disabled="disabled"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqNo</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="eqNo" id="eqNo" type="text" readonly="readonly" style="display:inline-block; width:40%;"/>
													<a id="eqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control form-control-sm" name="eqNm" id="eqNm" type="text" readonly="readonly" style="display:inline-block; width:49%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">woTp</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm editInput" name="woTp" id="woTp"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">woGrd</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm editInput" name="woGrd" id="woGrd"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">workCndtCd</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm editInput" name="workCndtCd" id="workCndtCd" style="display:inline-block;width:60%;"></select>
													<input class="form-control form-control-sm editInput" name="workCndtHour" id="workCndtHour" type="text" style="display:inline-block;width:20%;"/> (HR)
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">woKind</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm editInput" name="woKind" id="woKind"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">priorCd</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm editInput" name="priorCd" id="priorCd"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">planUserId</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="planUserId" id="planUserId" type="text" disabled="disabled" style="display:inline-block; width:40%;"/>
													<!-- <a id="planUserCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a> -->
													<input class="form-control form-control-sm" name="planUserDesc" id="planUserDesc" type="text" disabled="disabled" style="display:inline-block; width:57%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">planOrgCd</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="planOrgCd" id="planOrgCd" type="text" disabled="disabled" style="display:inline-block; width:40%;"/>
													<!-- <a id="PlanOrgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a> -->
													<input class="form-control form-control-sm" name="planOrgCdDesc" id="planOrgCdDesc" type="text" disabled="disabled" style="display:inline-block; width:57%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%; font-size:13px;">woDiv</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="woDiv" id="woDiv" disabled="disabled"></select>
												</div>
											</div>

											<div class="col-lg-12">
											    <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">planYmd</label><!-- 계획작업기간 -->
											    <div class="col-lg-2" style="padding-right : 0px;">
											        <input type="text" class="form-control" name="planStartYmd" id="planStartYmd"  placeholder="yyyy-mm-dd" disabled="disabled">
											    </div>
											    <div class="col-lg-2" style="padding : 0px;">
											        <div class='input-group date' id='planStartTimeGrp'>
											            <input type="text" class="form-control" id="planStartTime" name="planStartTime" maxlength="5" disabled="disabled" />
											            <span class="input-group-addon">
											                <span class="glyphicon glyphicon-time"></span>
											            </span>
											        </div>
											    </div>
											    <div class="col-lg-1" style="padding: 0px; text-align: center; width: 5%;">
											        <i class="fas fa-ellipsis-h" style="margin-top: 10px;"></i>
											    </div>
											    <div class="col-lg-2" style="padding : 0px;">
											        <input type="text" class="form-control" name="planEndYmd" id="planEndYmd"  placeholder="yyyy-mm-dd" disabled="disabled">
											    </div>
											    <div class="col-lg-2" style="padding : 0px;">
											        <div class='input-group date' id='planEndTimeGrp'>
											            <input type="text" class="form-control" id="planEndTime" name="planEndTime" maxlength="5" disabled="disabled" />
											            <span class="input-group-addon">
											                <span class="glyphicon glyphicon-time"></span>
											            </span>
											        </div>
											    </div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">workUserId</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm editInput" name="workUserId" id="workUserId" type="text" readonly="readonly" style="display:inline-block;width:40%;"/>
													<a id="workUserCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control form-control-sm editInput" name="workUserNm" id="workUserNm" type="text" readonly="readonly" style="display:inline-block; width:49%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">workOrgCd</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm editInput" name="orgCd" id="orgCd" type="text" readonly="readonly" style="display:inline-block;width:40%;"/>
													<a id="orgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control form-control-sm editInput" name="orgDesc" id="orgDesc" type="text" readonly="readonly" style="display:inline-block; width:49%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">fileAtchId</label>
												<div class="col-lg-3">
													<input class="form-control" name="fileAtchId" id="fileAtchId" type="hidden"/>
													<a id="btnfileAtchPop" href="javascript:" style="cursor:pointer;"><i id="atchIcon" class="fab fa-sistrix" style="font-size:25px;"></i></a>
												</div>
											</div>

											<div class="col-lg-12">
											    <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">brokenDt</label><!-- 고장시간 -->
											    <div class="col-lg-2" style="padding-right : 0px;">
											        <input type="text" class="form-control editInput" name="brokenStartYmd" id="brokenStartYmd"  placeholder="yyyy-mm-dd" readonly="readonly">
											    </div>
											    <div class="col-lg-2" style="padding : 0px;">
											        <div class='input-group date' id='brokenStartTimeGrp'>
											            <input type="text" class="form-control editInput" id="brokenStartTime" name="brokenStartTime" value="00:00" maxlength="5" onkeyup="timeColon(this)" />
											            <span class="input-group-addon">
											                <span class="glyphicon glyphicon-time"></span>
											            </span>
											        </div>
											    </div>
											    <div class="col-lg-1" style="padding: 0px; text-align: center; width: 5%;">
											        <i class="fas fa-ellipsis-h" style="margin-top: 10px;"></i>
											    </div>
											    <div class="col-lg-2" style="padding : 0px;">
											        <input type="text" class="form-control editInput" name="brokenEndYmd" id="brokenEndYmd"  placeholder="yyyy-mm-dd" readonly="readonly">
											    </div>
											    <div class="col-lg-2" style="padding : 0px;">
											        <div class='input-group date' id='brokenEndTimeGrp'>
											            <input type="text" class="form-control editInput" id="brokenEndTime" name="brokenEndTime" value="00:00" maxlength="5" onkeyup="timeColon(this)" />
											            <span class="input-group-addon">
											                <span class="glyphicon glyphicon-time"></span>
											            </span>
											        </div>
											    </div>
											</div>

											<div class="col-lg-12">
											    <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">workDt</label><!-- 작업일시 -->
											    <div class="col-lg-2" style="padding-right : 0px;">
											        <input type="text" class="form-control editInput" name="startYmd" id="startYmd"  placeholder="yyyy-mm-dd" readonly="readonly">
											    </div>
											    <div class="col-lg-2" style="padding : 0px;">
											        <div class='input-group date' id='startTimeGrp'>
											            <input type="text" class="form-control editInput" id="startTime" name="startTime" value="00:00" maxlength="5" onkeyup="timeColon(this)" />
											            <span class="input-group-addon">
											                <span class="glyphicon glyphicon-time"></span>
											            </span>
											        </div>
											    </div>
											    <div class="col-lg-1" style="padding: 0px; text-align: center; width: 5%;">
											        <i class="fas fa-ellipsis-h" style="margin-top: 10px;"></i>
											    </div>
											    <div class="col-lg-2" style="padding : 0px;">
											        <input type="text" class="form-control editInput" name="endYmd" id="endYmd"  placeholder="yyyy-mm-dd" readonly="readonly">
											    </div>
											    <div class="col-lg-2" style="padding : 0px;">
											        <div class='input-group date' id='endTimeGrp'>
											            <input type="text" class="form-control editInput" id="endTime" name="endTime" value="00:00" maxlength="5" onkeyup="timeColon(this)" />
											            <span class="input-group-addon">
											                <span class="glyphicon glyphicon-time"></span>
											            </span>
											        </div>
											    </div>
											</div>

											<div class="col-lg-12" style="margin-bottom:3px;">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">workDesc</label>
												<div class="col-lg-11">
													<textarea class="form-control col-sm-5 editInput" rows="3" name="workDesc" id="workDesc"></textarea>
												</div>
											</div>

											<div class="col-lg-12" style="margin-bottom:3px;">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">majorCmmnt</label>
												<div class="col-lg-11">
													<textarea class="form-control col-sm-5 editInput" rows="3" name="cmmnt" id="cmmnt"></textarea>
												</div>
											</div>

											<div class="col-lg-12" style="margin-bottom:1%;">

												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">workDelayCmmnt</label>
												<div class="col-lg-11">
													<textarea class="form-control col-sm-5 editInput" rows="3" name="workDelayCmmnt" id="workDelayCmmnt"></textarea>
												</div>
											</div>


										</div>
										<div class="tab-pane show" id="tabs-2">
											<div class="box ui-sortable-handle">
												<header>
													<h5>work</h5>
													<div class="toolbar">
														<h5>woStd</h5>
														<div class="btn-group">
															<input class="form-control" name="stdNo" id="stdNo" type="text" style="display:inline-block;width:20%;"/>
															<a id="stdNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
															<input class="form-control" name="stdNm" id="stdNm" type="text" readonly="readonly" style="display:inline-block;width:30%;"/>
															<button type="button" class="btn btn-light btn-sm" id="applyBtn" style="display:contents; margin-right: 5px;">apply</button>
														</div>
														<div class="btn-group">
															<button type="button" class="btn btn-light btn-sm editBtn" id="jobAddRowSave" style="margin-right: 5px;">add</button>
															<button type="button" class="btn btn-light btn-sm editBtn" id="jobDelRowSave" style="margin-right: 5px;">delete</button>
															<button type="button" class="btn btn-light btn-sm editBtn" id="jobCancelBtnSave" style="margin-right: 5px;">cancel</button>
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

											<div class="box ui-sortable-handle">
												<header>
													<h5>laborCost</h5>
													<div class="toolbar">
														<div class="" style="text-align:right;">
															<button type="button" class="btn btn-light btn-sm editBtn" id="craftAddRowSave">add</button>
															<button type="button" class="btn btn-light btn-sm editBtn" id="craftDelRowSave">delete</button>
															<button type="button" class="btn btn-light btn-sm editBtn" id="craftCancelBtnSave">cancel</button>
															<a id="toggleBtn1" href="#defaultTable1" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true" style="font-size: 17px; margin-left: 10px;">
																<i class="fa fa-angle-up"></i>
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

										<div class="tab-pane show" id="tabs-3">
											<div class="box ui-sortable-handle">
												<header>
													<h5>현상<label id="eqTp"></label></h5>
													<div class="toolbar">
														<div class="" style="text-align:right;">
															<button type="button" class="btn btn-light btn-sm editBtn" id="symAddRowSave">add</button>
															<button type="button" class="btn btn-light btn-sm editBtn" id="symDelRowSave">delete</button>
															<button type="button" class="btn btn-light btn-sm editBtn" id="symCancelBtnSave">cancel</button>
														</div>
													</div>
												</header>
											</div>
											<div style="position: grid;height:200px;" name="symListNm" id="grid-parent1">
											    <div id="symList" data-ax5grid="symList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_SymList', grdNm:'현상'  }" style="height: 100%;"></div>
											</div>
											<div class="box ui-sortable-handle">
												<header>
													<h5>actionResult</h5>
													<div class="toolbar">
														<div class="" style="text-align:right;">
															<button type="button" class="btn btn-light btn-sm editBtn" id="resultAddRowSave">add</button>
															<button type="button" class="btn btn-light btn-sm editBtn" id="resultDelRowSave">delete</button>
															<button type="button" class="btn btn-light btn-sm editBtn" id="resultCancelBtnSave">cancel</button>
														</div>
													</div>
												</header>
											</div>
											<div style="position: grid;height:200px;" id="grid-parent1">
											    <div id="resultList" data-ax5grid="resultList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_ResultList', grdNm:'조치내역'  }" style="height: 100%;"></div>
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