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
		.col-form-label { padding: 0px; }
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
										<button type="button" class="btn btn-primary btn-sm" id="wo0101ApprovalStatus" style="display:none;">결재상태</button>
										<button type="button" class="btn btn-primary btn-sm" id="wo0101Approval">결재</button>
									    <button type="button" class="btn btn-primary btn-sm" id="wo0101WorkPlan" style="display:none;">작업계획서</button>
									    <button type="button" class="btn btn-primary btn-sm" id="wo0101WorkResult" style="display:none;">작업결과서</button>
									    <button type="button" class="btn btn-primary btn-sm" id="wo0101ReqPrint" style="display:none;">작업의뢰서</button>
									    <button type="button" class="btn btn-primary btn-sm" id="wo0101PtwPrint" style="display:none;">작업허가서</button>
									    <button type="button" class="btn btn-primary btn-sm" id="wo0101ReqCancel" style="display:none;">요청취소</button>
										<button type="button" class="btn btn-primary btn-sm" id="wo0101Save">저장</button>
										<button type="button" class="btn btn-primary btn-sm" id="wo0101Retrieve">조회</button>
									</nav>
								</div>
							</header>
						</div>
						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">요청번호</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fReqNo" id="fReqNo" type="text"/>
											</div>
										</div>

										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">요청명</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fReqNm" id="fReqNm" type="text"/>
											</div>
										</div>

										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">요청상태</label>
											<div class="col-lg-9">
												<select class="sel_st1" name="fReqSts" id="fReqSts" multiple="multiple"></select>
											</div>
										</div>
									</div>

									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
											<div class="col-lg-9">
												<input class="form-control" name="feqNo" id="feqNo" type="text" style="display:inline-block;width:40%;"/>
												<a id="feqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control" name="feqNoDesc" id="feqNoDesc" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
											</div>
										</div>

										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">계획부서</label>
											<div class="col-lg-9">
												<input class="form-control" name="fPlanOrgCd" id="fPlanOrgCd" type="text" style="display:inline-block;width:40%;"/>
												<a id="forgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control" name="fPlanOrgCdDesc" id="fPlanOrgCdDesc" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
											</div>
										</div>

										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">요청부서</label>
											<div class="col-lg-9">
												<input class="form-control" name="fReqOrgCd" id="fReqOrgCd" type="text" style="display:inline-block;width:40%;"/>
												<a id="fReqOrgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control" name="fReqOrgCdDesc" id="fReqOrgCdDesc" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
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
											<h5>작업요청서</h5>
										</div>
										<div class="" style="text-align:right;">
											<button type="button" class="btn btn-light btn-sm" id="addRowSave">Add</button>
											<button type="button" class="btn btn-light btn-sm" id="delRowSave">Delete</button>
											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">Cancel</button>
										</div>
									</header>  
								</div>  
								<div class="panel-body" style="position:grid; height:280px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="wo0101List" data-ax5grid="wo0101List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_WO0101List', grdNm:'요청서리스트'}" style="height: 100%;"></div>
								</div>
								<form id="wo0101Form" action="">
									<ul class="nav nav-tabs" id="tabs">
										<li class="nav-item">
											<a class="nav-link active in" data-toggle="tab" href="#tabs-1">요청상세</a>
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#tabs-2">현상</a>
										</li>
									</ul>
									<div class="tab-content">
										<div class="tab-pane fade active" id="tabs-1">
											<div class="col-lg-12" style="margin-top:10px;">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청번호</label>
												<div class="col-lg-3">
													<input class="form-control" name="reqNo" id="reqNo" type="text" disabled="disabled" readonly="readonly"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청명</label>
												<div class="col-lg-3">
													<input class="form-control" name="reqNm" id="reqNm" type="text"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청상태</label>
												<div class="col-lg-3">
													<select class="form-control" name="woReqSts" id="woReqSts"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
												<div class="col-lg-3">
													<input class="form-control" name="eqNo" id="eqNo" type="text" readonly="readonly" style="text-align:center; display:inline-block;width:40%;"/>
													<a id="eqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control" name="eqNm" id="eqNm" type="text" readonly="readonly" style="display:inline-block; width: 45%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업구분</label>
												<div class="col-lg-3">
													<select class="form-control" name="woTp" id="woTp"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업중요도</label>
												<div class="col-lg-3">
													<select class="form-control" name="woGrd" id="woGrd"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">우선순위</label>
												<div class="col-lg-3">
													<select class="form-control" name="priorCd" id="priorCd"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청일자</label>
												<div class="col-lg-3">
													<input class="form-control" name="reqYmd" id="reqYmd" type="text" style="width:100%"/>
												</div>
												<label id="planNmL" class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">계획부서</label>
												<div class="col-lg-3">
													<input class="form-control" name="planOrgCd" id="planOrgCd" type="text" readonly="readonly" style="text-align:center; display:inline-block;width:40%;"/>
													<a id="orgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control" name="planOrgCdDesc" id="planOrgCdDesc" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청자</label>
												<div class="col-lg-3">
													<input class="form-control" name="reqUserId" id="reqUserId" type="text" style="display:inline-block; width:45%;" readonly="readonly" disabled="disabled" />
													<input class="form-control" name="reqUserNm" id="reqUserNm" type="text" style="display:inline-block; width:45%;" readonly="readonly" disabled="disabled" />
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청부서</label>
												<div class="col-lg-3">
													<input class="form-control" name="reqOrgCd" id="reqOrgCd" type="text" style="text-align:center; display:inline-block; width:45%;" readonly="readonly" disabled="disabled" />
													<input class="form-control" name="reqOrgCdDesc" id="reqOrgCdDesc" type="text" style="display:inline-block; width:45%;" readonly="readonly" disabled="disabled" />
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">첨부파일</label>
												<div class="col-lg-3">
													<input class="form-control" name="fileAtchId" id="fileAtchId" type="hidden"/>
													<a id="btnfileAtchPop" href="javascript:" style="cursor:pointer;"><i id="atchIcon" class="fab fa-sistrix" style="font-size:25px;"></i></a>
												</div>
											</div>

											<div class="col-lg-12" style="margin-bottom:1%;">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%; font-size : 13px;">요청작업기간</label>
												<div class="col-lg-6">
													<div class="input-group" data-ax5picker="basic">
											            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="reqStartYmd" name="reqStartYmd">
											            <span class="input-group-addon">~</span>
											            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="reqEndYmd" name="reqEndYmd">
											            <span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
											        </div>
												</div>
											</div>
											
											<div class="col-lg-12" style="margin-bottom:1%;">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청상세</label>
												<div class="col-lg-11">  
													<textarea class="form-control col-sm-5" rows="2" name="reqDesc" id="reqDesc"></textarea>
												</div>
											</div>


<!-- 											<div class="col-lg-12" style="margin-bottom: 50px;"> -->
<!-- 												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">비고</label> -->
<!-- 												<div class="col-lg-7"> -->
<!-- 													<input class="form-control" name="cmmnt" id="cmmnt" type="text"/> -->
<!-- 												</div> -->
<!-- 											</div> -->
										</div>
										<div class="tab-pane show" id="tabs-2">
											<div class="col-lg-12">
												<div class="box ui-sortable-handle">
													<header>
														<h5>현상 리스트 <label id="eqTp"></label></h5>
														<div class="" style="text-align:right;">
																<button type="button" class="btn btn-light btn-sm" id="symAddRowSave">Add</button>
																<button type="button" class="btn btn-light btn-sm" id="symDelRowSave">Delete</button>
																<button type="button" class="btn btn-light btn-sm" id="symCancelBtnSave">Cancel</button>
														</div>
													</header>
												</div>
												<div id="grid-parent1" style="position: grid;height:220px;">
												    <div id="symList" data-ax5grid="symList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_SymList', grdNm:'현상 리스트'}" style="height: 100%;"></div>
												</div>
											</div>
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
</body>
</html>