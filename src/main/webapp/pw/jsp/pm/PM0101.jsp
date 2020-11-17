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
		<jsp:param value="THING관리" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/pm/PM0101.js"></ut:script>

	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">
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
								<h5 id="menuPath">설비상태모니터링 > THING관리</h5>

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
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="feqNo" id="feqNo" type="text" style="display:inline-block;width:40%;"/>
												<a id="feqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="feqNoDesc" id="feqNoDesc" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
											</div>
										</div>

										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">THING명칭</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fthingNm" id="fthingNm" type="text"/>
											</div>
										</div>
									</div>

									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">THING구분</label>
											<div class="col-lg-9">
												<select class="sel_st1" name="fthingUseDiv" id="fthingUseDiv" multiple="multiple"></select>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">THING상태</label>
											<div class="col-lg-9">
												<select class="sel_st1" name="fthingSts" id="fthingSts" multiple="multiple"></select>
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
											<h5>THING관리</h5>
										</div>
										<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="addRowSave">미등록THING</button>
												<button type="button" class="btn btn-light btn-sm" id="delRowSave">Delete</button>
												<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">Cancel</button>
										</div>
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:300px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="pm0101List" data-ax5grid="pm0101List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_PM0101List', grdNm:'THING관리'}" style="height: 100%;"></div>
								</div>
								<ul class="nav nav-tabs" id="tabs">
									<li class="nav-item">
										<a class="nav-link active in" data-toggle="tab" href="#tabs-1">상세내역</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-2">관리이력</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-3">자료전송내역</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-4">자료전송이력</a>
									</li>
								</ul>
								<div class="tab-content">
									<div class="tab-pane fade active" id="tabs-1">
										<form id="pm0101Form" action="" >
											<div class="col-lg-12" style="margin-top:10px;">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">THING ID</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="thingId" id="thingId" type="text" disabled="disabled" readonly="readonly"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">THING명칭</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="thingNm" id="thingNm" type="text" />
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">THING구분</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="thingUseDiv" id="thingUseDiv"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="eqNo" id="eqNo" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
													<a id="eqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control form-control-sm" name="eqNm" id="eqNm" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">BAR코드</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="barCd" id="barCd" type="text" />
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">QR코드</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="qrCd" id="qrCd" type="text" />
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">THING상태</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="thingSts" id="thingSts"></select>
												</div>

												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">자료전송주기</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="dataCycle" id="dataCycle" type="text" />
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">자료단위</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="dataUnit" id="dataUnit"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">점검기준값</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="chkStdVal" id="chkStdVal" type="text" />
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">허용하한값</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="chkMinVal" id="chkMinVal" type="text" />
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">허용상한값</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="chkMaxVal" id="chkMaxVal" type="text" />
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">경고하한값</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="warnMinVal" id="warnMinVal" type="text" />
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">경고상한값</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="warnMaxVal" id="warnMaxVal" type="text" />
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">사용유무</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="useYn" id="useYn"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">비고</label>
												<div class="col-lg-11">
													<input class="form-control form-control-sm" name="cmmnt" id="cmmnt" type="text" />
												</div>
											</div>

										</form>
									</div>
									<div class="tab-pane show" id="tabs-2">
										<div class="col-lg-12">
											<div class="box ui-sortable-handle">
												<header>
													<h5>이력</h5>
													<div class="toolbar">
													</div>
												</header>
											</div>
											<div id="grid-parent1" style="position: grid;height:230px;">
											    <div id="pm0101Sub01List" data-ax5grid="pm0101Sub01List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_PM0101Sub01List', grdNm:'이력'}" style="height: 100%;"></div>
											</div>
										</div>
									</div>

									<div class="tab-pane show" id="tabs-3">
										<div class="col-lg-12">
											<div class="box ui-sortable-handle">
												<header>
													<h5>자료전송내역</h5>
													<div class="toolbar">
														<div class="btn-group" style="display: inline-flex;">
															<div class="input-group" style="display: inline-flex;margin:0px;">
																<input type="text" class="form-control" name="fStartDate1" id="fStartDate1"  placeholder="yyyy-mm-dd" style="width: 130px;">
															 	<div class='input-group' id='startTimeGrp1'>
																	<input type='text' class="form-control" id="fStartTime1" name="fStartTime1" value="00:00:00"  style="width: 100px;">
																	<span class="input-group-addon">
																		<span class="glyphicon glyphicon-time"></span>
																	</span>
																</div>

																<span class="input-group-addon" style="width:auto;">~</span>
																<input type="text" class="form-control" name="fEndDate1" id="fEndDate1"  placeholder="yyyy-mm-dd" style="width: 130px;">
																<div class='input-group' id='endTimeGrp1' >
																	<input type='text' class="form-control" id="fEndTime1" name="fEndTime1" value="00:00:00" style="width: 100px;">
																	<span class="input-group-addon">
																		<span class="glyphicon glyphicon-time"></span>
																	</span>
																</div>
															</div>
															<button type="button" class="btn btn-light btn-sm" style="margin-left: 1%;" id="retrievevSub2">내역조회</button>
														</div>
													</div>
												</header>
											</div>
											<div id="grid-parent1" style="position: grid;height:230px;">
											    <div id="pm0101Sub02List" data-ax5grid="pm0101Sub02List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_PM0101Sub02List', grdNm:'자료전송내역'}" style="height: 100%;"></div>
											</div>
										</div>
									</div>

									<div class="tab-pane show" id="tabs-4">
										<div class="col-lg-12">
											<div class="box ui-sortable-handle">
												<header>
													<h5>자료전송이력</h5>
													<div class="toolbar">
														<div class="btn-group" style="display: inline-flex;">
															<div class="input-group" style="display: inline-flex;margin:0px;">
																<input type="text" class="form-control" name="fStartDate2" id="fStartDate2"  placeholder="yyyy-mm-dd" style="width: 130px;">
															 	<div class='input-group' id='startTimeGrp2'>
																	<input type='text' class="form-control" id="fStartTime2" name="fStartTime2" value="00:00:00"  style="width: 100px;">
																	<span class="input-group-addon">
																		<span class="glyphicon glyphicon-time"></span>
																	</span>
																</div>

																<span class="input-group-addon" style="width:auto;">~</span>
																<input type="text" class="form-control" name="fEndDate2" id="fEndDate2"  placeholder="yyyy-mm-dd" style="width: 130px;">
																<div class='input-group' id='endTimeGrp2' >
																	<input type='text' class="form-control" id="fEndTime2" name="fEndTime2" value="00:00:00" style="width: 100px;">
																	<span class="input-group-addon">
																		<span class="glyphicon glyphicon-time"></span>
																	</span>
																</div>
															</div>
															<button type="button" class="btn btn-light btn-sm" style="margin-left: 1%;" id="retrievevSub3">이력조회</button>
														</div>
													</div>
												</header>
											</div>
											<div id="grid-parent1" style="position: grid;height:230px;">
											    <div id="pm0101Sub03List" data-ax5grid="pm0101Sub03List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_PM0101Sub03List', grdNm:'자료전송이력'}" style="height: 100%;"></div>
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
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap-datetimepicker.min.js"></ut:script>
</body>
</html>