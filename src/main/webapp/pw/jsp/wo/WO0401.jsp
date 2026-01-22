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
		<jsp:param value="수기작업결과" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/wo/WO0401.js"></ut:script>
	<script type="text/javascript">
		var v_woNo = "${param.woNo}";
	</script>

	<style>
		.col-form-label { padding: 0px; font-size: 13px;}
		.form-control { font-weight: bold; font-size: 12px;}
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: wo0401.jsp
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
								<h5 id="menuPath">정비작업관리 > 수기작업결과</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary btn-sm" id="wo0401Save">save</button>
										<button type="button" class="btn btn-primary btn-sm" id="wo0401Retrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">inputNo</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fInputNo" id="fInputNo" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">woNm</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fInputNm" id="fInputNm" type="text"/>
											</div>
										</div>

									</div>
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">workOrgCd</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fOrgCd" id="fOrgCd" type="text" style="display:inline-block;width:40%;" ondblclick="inputDbclick('fOrgNm');"/>
												<a id="forgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="fOrgNm" id="fOrgNm" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">workDt</label>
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
											<h5>수기작업결과</h5>
										</div>
										<div class="" style="text-align:right;">
											<button type="button" class="btn btn-light btn-sm" id="excelUpload">excelUpload</button>
											<button type="button" class="btn btn-light btn-sm" id="addRowSave">add</button>
											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
										</div>
									</header>
								</div>
								<div style="position: grid;height:250px; margin-bottom:5px;">
								    <div id="wo0401List" data-ax5grid="wo0401List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_WO0401List', grdNm:'리스트'}" style="height: 100%;"></div>
								</div>
								<form id="wo0401Form" action="">
								    <div class="col-lg-12" style="margin-top:10px;">
									    <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">inputNo</label>
										<div class="col-lg-3">
										    <input class="form-control form-control-sm" name="inputNo" id="inputNo" type="text" readonly="readonly" disabled="disabled"/>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">woNm</label>
										<div class="col-lg-3">
										    <input class="form-control form-control-sm" name="inputNm" id="inputNm" type="text"/>
										</div>
									</div>

									<div class="col-lg-12">
									    <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqNo</label>
										<div class="col-lg-3">
										    <input class="form-control form-control-sm" name="eqNo" id="eqNo" type="text" readonly="readonly" style="display:inline-block; width:40%;"/>
											<a id="eqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
											<input class="form-control form-control-sm" name="eqNm" id="eqNm" type="text" readonly="readonly" style="display:inline-block; width:49%; background-color: #fff;"/>
										</div>

										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">workUserId</label>
										<div class="col-lg-3">
   										    <input class="form-control form-control-sm" name="workUserId" id="workUserId" type="text" readonly="readonly" style="display:inline-block;width:40%;"/>
											<a id="workUserCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
											<input class="form-control form-control-sm" name="workUserNm" id="workUserNm" type="text" readonly="readonly" style="display:inline-block; width:49%; background-color: #fff;"/>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">workOrgCd</label>
										<div class="col-lg-3">
										    <input class="form-control form-control-sm" name="orgCd" id="orgCd" type="text" readonly="readonly" style="display:inline-block;width:40%;"/>
											<a id="orgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
											<input class="form-control form-control-sm" name="orgDesc" id="orgDesc" type="text" readonly="readonly" style="display:inline-block; width:49%; background-color: #fff;"/>
										</div>
									</div>

									<div class="col-lg-12">
									    <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">workDt</label>
										<div class="col-lg-7" style="display: inline-flex;">
										    <input type="text" class="form-control" name="startYmd" id="startYmd"  placeholder="yyyy-mm-dd" style="width:60%; display: inline-block;">
										    <label for="startYmd" style="cursor:pointer; margin-left: 10px; margin-right:10px; align-self: center;"><i class="far fa-calendar-alt"></i></label>
											<div class='input-group date' id='startTimeGrp1'>
											    <input type='text' class="form-control" id="startTime" name="startTime" value="00:00" maxlength="5" onkeyup="timeColon(this)"/>
											    <span class="input-group-addon">
												    <span class="glyphicon glyphicon-time"></span>
												</span>
											</div>

											<i class="fas fa-ellipsis-h" style="margin-top: 10px;"></i>

											<input type="text" class="form-control" name="endYmd" id="endYmd"  placeholder="yyyy-mm-dd" style="width:60%; display: inline-block;">
											<label for="endYmd" style="cursor:pointer; margin-left: 10px; margin-right:10px; align-self: center;"><i class="far fa-calendar-alt"></i></label>
											<div class='input-group date' id='endTimeGrp1'>
											    <input type='text' class="form-control" id="endTime" name="endTime" value="00:00" maxlength="5" onkeyup="timeColon(this)"/>
												<span class="input-group-addon">
												    <span class="glyphicon glyphicon-time"></span>
												</span>
											</div>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">fileAtchId</label>
										<div class="col-lg-3">
										    <input class="form-control" name="fileAtchId" id="fileAtchId" type="hidden"/>
											<a id="btnfileAtchPop" href="javascript:" style="cursor:pointer;"><i id="atchIcon" class="fab fa-sistrix" style="font-size:25px;"></i></a>
										</div>
									</div>

									<div class="col-lg-12" style="margin-bottom:1%;">
									    <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%; font-size: 13px;">작업내용</label>
										<div class="col-lg-11">
										    <textarea class="form-control col-sm-5" rows="3" name="workDesc" id="workDesc" style="height:200px;"></textarea>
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