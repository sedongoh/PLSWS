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
		<jsp:param value="작업요청서작성" name="title"/>
    </jsp:include>

	<!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap-datetimepicker.css" rel="stylesheet"></ut:link>
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/moment/moment.js"></ut:script>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <!-- Common : Session Info -->
	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
	<ut:script src="${contextPath}/pw/jsp/common/tree/commonTree.js"/>
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic 처리 -->
	<ut:script src="${contextPath}/pw/jsp/wo/WO0101.js"></ut:script>

	<style>
		.col-form-label { padding: 0px; font-size: 13px;}
		.form-control { font-weight: bold; font-size: 12px;}

		@media (min-width: 1200px){
			.col-lg-2-ds {
			    width: 15%;
			    float: left;
		        position: relative;
			    min-height: 1px;
			    padding-right: 15px;
			    padding-left: 15px;
			}
		}
		@media (min-width: 1200px){
			.col-lg-3-ds {
			    width: 20%;
			    float: left;
		        position: relative;
			    min-height: 1px;
			    padding-right: 15px;
			    padding-left: 15px;
			}
		}

	</style>

	<script type="text/javascript">
		var v_reqOrgCd = "${param.orgCd}";
		var v_reqOrgCdDesc = "${param.orgCdDesc}";
		var v_woReqSts = "${param.woSts}";
		var v_woNo = "${param.woNo}";
	</script>


</head>

<body class="  ">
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
								<h5 id="menuPath">정비작업관리 > 작업요청서작성</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
									    <button type="button" class="btn btn-primary btn-sm headBtn" id="reqCancelBtn" style="display: none;">reqCancel</button><!-- 요청취소  -->
									    <button type="button" class="btn btn-primary btn-sm headBtn" id="reqAccepBtn" style="display: none;">reqAccep</button><!-- 요청접수 -->
									    <button type="button" class="btn btn-primary btn-sm headBtn" id="createWorkResult" style="display: none;">createWoResult</button><!-- W/O수행생성 -->
									    <button type="button" class="btn btn-primary btn-sm headBtn" id="createWorkPlan" style="display: none;">createWoPlan</button><!-- 계획생성 -->
<!-- 									    <button type="button" class="btn btn-primary btn-sm headBtn" id="reqUserConf" style="display: none;">reqUserConfirm</button>요청자확인 -->
										<button type="button" class="btn btn-primary btn-sm headBtn" id="wo0101Regist" style="display: none;">save</button><!-- 저장 -->
										<button type="button" class="btn btn-primary btn-sm" id="wo0101Retrieve">retrieve</button><!-- 조회 -->
									</nav>
								</div>
							</header>
						</div>
						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">reqNo</label><!-- 요청번호 -->
										<div class="col-lg-2-ds">
											<input class="form-control form-control-sm" name="fReqNo" id="fReqNo" type="text"/>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">reqNm</label><!-- 요청명 -->
										<div class="col-lg-2-ds">
											<input class="form-control form-control-sm" name="fReqNm" id="fReqNm" type="text"/>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">woReqSts</label><!-- 요청상태 -->
										<div class="col-lg-2-ds">
											<select class="sel_st1" name="fReqSts" id="fReqSts" multiple="multiple"></select>
										</div>
									</div>

									<div class="col-lg-12">
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqNo</label><!-- 설비번호 -->
										<div class="col-lg-2-ds">
											<input class="form-control" name="feqNo" id="feqNo" type="text" style="display:inline-block;width:40%;" ondblclick="inputDbclick('feqNm');"/>
											<a id="feqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
											<input class="form-control" name="feqNoDesc" id="feqNm" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">reqOrgCd</label><!-- 요청부서 -->
										<div class="col-lg-2-ds">
											<input class="form-control" name="fReqOrgCd" id="fReqOrgCd" type="text" style="display:inline-block;width:40%;" ondblclick="inputDbclick('fReqOrgCdDesc');"/>
											<a id="fReqOrgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
											<input class="form-control" name="fReqOrgCdDesc" id="fReqOrgCdDesc" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">조회기간</label>
										<div class="col-lg-3-ds">
											<div class="input-group" data-ax5picker="basic">
									            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fStartYmd" name="fStartYmd">
									            <span class="input-group-addon">~</span>
									            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fEndYmd" name="fEndYmd">
									            <span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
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
											<h5>workRequest</h5>
										</div>
										<div class="" style="text-align:right;">
											<button type="button" class="btn btn-light btn-sm" id="addRowSave">add</button>
											<button type="button" class="btn btn-light btn-sm" id="delRowSave">delete</button>
											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
										</div>
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:280px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="wo0101List" data-ax5grid="wo0101List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_WO0101List', grdNm:'요청서리스트'}" style="height: 100%;"></div>
								</div>
								<form id="wo0101Form" action="">
									<div class="col-lg-12" style="margin-top:10px;">
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqLine</label><!-- 설비라인 -->
										<div class="col-lg-3">
											<input class="form-control" name="eqLineNm" id="eqLineNm" type="text" disabled="disabled" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">reqNo</label><!-- 요청번호 -->
										<div class="col-lg-3">
											<input class="form-control" name="reqNo" id="reqNo" type="text" disabled="disabled" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">reqNm</label><!-- 요청명 -->
										<div class="col-lg-3">
											<input class="form-control editInput" name="reqNm" id="reqNm" type="text"/>
										</div>
									</div>

									<div class="col-lg-12">
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqNo</label><!-- 설비번호 -->
										<div class="col-lg-3">
											<input class="form-control editInput" name="eqNo" id="eqNo" type="text" readonly="readonly" style="text-align:center; display:inline-block;width:40%;"/>
											<a id="eqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
											<input class="form-control" name="eqNm" id="eqNm" type="text" readonly="readonly" style="display:inline-block; width: 49%;"/>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">woTp</label><!-- 작업구분 -->
										<div class="col-lg-3">
											<select class="form-control editInput" name="woTp" id="woTp"></select>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">repairTp</label><!-- 수리구분 -->
										<div class="col-lg-3">
											<select class="form-control editInput" name="repairTp" id="repairTp"></select>
										</div>
									</div>

									<div class="col-lg-12">
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">reqUserId</label><!-- 요청자 -->
										<div class="col-lg-3">
											<input class="form-control" name="reqUserId" id="reqUserId" type="text" style="display:inline-block; width:40%;" disabled="disabled" />
											<input class="form-control" name="reqUserNm" id="reqUserNm" type="text" style="display:inline-block; width:57%;" disabled="disabled" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">reqOrgCd</label><!-- 요청부서 -->
										<div class="col-lg-3">
											<input class="form-control" name="reqOrgCd" id="reqOrgCd" type="text" style="text-align:center; display:inline-block; width:40%;" disabled="disabled" />
											<input class="form-control" name="reqOrgCdDesc" id="reqOrgCdDesc" type="text" style="display:inline-block; width:57%;" disabled="disabled" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">reqTp</label><!-- 요청경로 -->
										<div class="col-lg-3">
											<select class="form-control " name="reqTp" id="reqTp" disabled="disabled"></select>
										</div>
									</div>

									<div class="col-lg-12">
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">brokenDt</label><!-- 고장일시 -->
											<div class="col-lg-3" style="padding-right : 0px;">
												<input type="text" class="form-control editInput" name="brokenYmd" id="brokenYmd"  placeholder="yyyy-mm-dd" readonly="readonly" style="width:85%; display: inline-block;">
												<label for="brokenYmd" style="cursor:pointer; margin-left: 10px; margin-right:10px; align-self: center;"><i class="far fa-calendar-alt"></i></label>
											</div>
											<div class="col-lg-2" style="padding-left : 0px;">
	 											<input type="text" class="form-control editInput" name="brokenTime" id="brokenTime" onkeyup="timeColon(this)"/>
	<!-- 											<div class="input-group date" id="brokenTimeGrp"> -->
	<!-- 												<input type="text" class="form-control editInput" id="brokenTime" name="brokenTime" /> -->
	<!-- 												<span class="input-group-addon"> -->
	<!-- 													<span class="glyphicon glyphicon-time"></span> -->
	<!-- 												</span> -->
	<!-- 											</div> -->
											</div>
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">reqDt</label><!-- 요청일시 -->
											<div class="col-lg-3" style="padding-right : 0px;">
												<input type="text" class="form-control editInput" name="reqYmd" id="reqYmd"  placeholder="yyyy-mm-dd" readonly="readonly" style="width:85%; display: inline-block;">
												<label for="reqYmd" style="cursor:pointer; margin-left: 10px; margin-right:10px; align-self: center;"><i class="far fa-calendar-alt"></i></label>
											</div>
											<div class="col-lg-2" style="padding-left : 0px;">
	<!-- 											<div class='input-group date' id='reqTimeGrp'> -->
													<input type="text" class="form-control editInput" id="reqTime" name="reqTime" value="00:00" maxlength="5" onkeyup="timeColon(this)" />
	<!-- 												<span class="input-group-addon"> -->
	<!-- 													<span class="glyphicon glyphicon-time"></span> -->
	<!-- 												</span> -->
	<!-- 											</div> -->
											</div>
									</div>

<!-- 									<div class="col-lg-12" style="margin-bottom:1%;"> -->
<!-- 									</div> -->

									<div class="col-lg-12" style="margin-bottom:1%;">
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">receiptUserId</label><!-- 접수자 -->
										<div class="col-lg-3">
											<input class="form-control form-control-sm" name="receiptUserId" id="receiptUserId" type="hidden" />
											<input class="form-control form-control-sm" name="receiptUserNm" id="receiptUserNm" type="text" readonly="readonly"/>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">receiptDt</label><!-- 접수시간 -->
										<div class="col-lg-3">
											<input class="form-control form-control-sm" name="receiptDt" id="receiptDt" type="text" readonly="readonly"/>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">woReqSts</label><!-- 요청상태 -->
										<div class="col-lg-3">
											<select class="form-control" name="woReqSts" id="woReqSts" disabled="disabled"></select>
										</div>
									</div>

									<div class="col-lg-12" style="margin-bottom:1%;">
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">fileAtchId</label><!-- 첨부파일 -->
										<div class="col-lg-3">
											<input class="form-control" name="fileAtchId" id="fileAtchId" type="hidden"/>
											<a id="btnfileAtchPop" href="javascript:" style="cursor:pointer;"><i id="atchIcon" class="fab fa-sistrix" style="font-size:25px;"></i></a>
										</div>
									</div>

									<div id="cancelDescDiv" style="display: none;">
										<div class="col-lg-12" style="margin-bottom:1%;">
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">cancelUserId</label><!-- 취소자 -->
											<div class="col-lg-3">
												<input class="form-control form-control-sm" name="cancelUserId" id="cancelUserId" type="text" readonly="readonly" style="display:inline-block;width:40%;"/>
												<input class="form-control form-control-sm" name="cancelUserNm" id="cancelUserNm" type="text" readonly="readonly" style="display:inline-block;width:57%; background-color: #fff; "/>
											</div>
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">cancelDt</label><!-- 취소날짜 -->
											<div class="col-lg-3">
												<input class="form-control form-control-sm" name="cancelDt" id="cancelDt" type="text" readonly="readonly"/>
											</div>
										</div>
										<div class="col-lg-12" style="margin-bottom:1%;">
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">cancelDesc</label><!-- 취소사유 -->
											<div class="col-lg-11">
												<textarea class="form-control col-sm-5" rows="3" name="cancelDesc" id="cancelDesc" readonly="readonly"></textarea>
											</div>
										</div>
									</div>
									<div class="col-lg-12" style="margin-bottom:1%;">
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">reqDesc</label><!-- 요청내용 -->
										<div class="col-lg-11">
											<textarea class="form-control col-sm-5 editInput" rows="3" name="reqDesc" id="reqDesc"></textarea>
										</div>
									</div>

									<div class="col-lg-12" id="symDiv">
										<div class="box ui-sortable-handle" >
											<header>
												<h5>symp</h5><!-- 현상 -->
												<div class="" style="text-align:right;">
														<button type="button" class="btn btn-light btn-sm sympBtn" id="symAddRowSave">add</button>
														<button type="button" class="btn btn-light btn-sm sympBtn" id="symDelRowSave">delete</button>
														<button type="button" class="btn btn-light btn-sm sympBtn" id="symCancelBtnSave">cancel</button>
												</div>
											</header>
										</div>
										<div id="grid-parent1" style="position: grid;height:220px;">
										    <div id="symList" data-ax5grid="symList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_SymList', grdNm:'현상 리스트'}" style="height: 100%;"></div>
										</div>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div><!--//contents-->
	</div>
	<!--Bootstrap -->
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap.js"></ut:script>
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap-datetimepicker.min.js"></ut:script>
</body>
</html>