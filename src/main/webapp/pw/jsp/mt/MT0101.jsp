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
		.col-form-label { padding: 0px; }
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
										<button type="button" class="btn btn-primary" id="formPrint">인쇄</button>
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
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">PM No</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fpmNo" id="fpmNo" type="text" style="display:inline-block;width:40%;" placeholder="PM No"/>
												<input class="form-control form-control-sm" name="fpmNm" id="fpmNm" type="text" style="display:inline-block;width:58%;" placeholder="정비명"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right; line-height: 250%;" >계획부서</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fplanOrgCd" id="fplanOrgCd" type="text" style="display:inline-block;width:40%;"/>
												<a id="fplanOrgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="fplanOrgCdDesc" id="fplanOrgCdDesc" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">작업중요도</label>
											<div class="col-lg-9">
												<select class="sel_st1" name="fwoGrd" id="fwoGrd" multiple="multiple"></select>
											</div>
										</div>
									</div>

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
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">PM구분</label>
											<div class="col-lg-9" style="display: flex; line-height: 250%;">
												<div class="custom-control custom-checkbox custom-control-inline" style="width:20%;">
												  <input type="radio" class="custom-control-input" name="fpmTp" id="fpmTp1" value="A" checked="checked">
												  <label class="custom-control-label" for="fpmTp1">전체</label>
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
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">주기</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fcycleCd" id="fcycleCd" type="text" style="display:inline-block;width:25%;"/>
												<!-- <select class="form-control" name="fcycleTp" id="fcycleTp" style="display:inline-block;width:58%;"></select>-->  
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
											<h5>예방정비마스터</h5>
										</div>
										<div class="toolbar">
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="addRowSave">Add</button>
												<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">Cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div style="position: grid;height:200px; margin-bottom:5px;">
								    <div id="mt0101List" data-ax5grid="mt0101List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_MT0101List', grdNm:'예방정비마스터작성'}" style="height: 100%;"></div>
								</div>
								<ul class="nav nav-tabs" id="tabs">
									<li class="nav-item">
										<a class="nav-link active in" data-toggle="tab" href="#tabs-1">상세내역</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-2">작업계획</a>
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-3">정비일정</a>
									</li>
								</ul>
								<div class="tab-content">
									<div class="tab-pane fade active" id="tabs-1">
										<form id="mt0101Form" action="" >
											<div class="col-lg-12" style="margin-top:10px;">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">PM No</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="pmNo" id="pmNo" type="text" disabled="disabled" readonly="readonly"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">정비명</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="pmNm" id="pmNm" type="text"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업중요도</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="woGrd" id="woGrd"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="eqNo" id="eqNo" type="text" readonly="readonly" style="text-align:center; display:inline-block;width:45%;"/>
													<a id="eqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control form-control-sm" name="eqNm" id="eqNm" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">휴일지정달력</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="calCd" id="calCd"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">우선순위</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="priorCd" id="priorCd"></select>
												</div>
											</div>

											<div class="col-lg-12">  
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">계획부서</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="planOrgCd" id="planOrgCd" type="text" readonly="readonly" style="text-align:center; display:inline-block;width:45%;"/>
													<a id="planOrgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control form-control-sm" name="planOrgCdDesc" id="planOrgCdDesc" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">정비시간</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="pmHour" id="pmHour" type="text" style="display: inline-block; width: 80%;"/> (Hr)
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">최근PM일자</label>
												<div class="col-lg-3">
													<input type="text" class="form-control" name="lastPmYmd" id="lastPmYmd"  placeholder="yyyy-mm-dd" style="width:91%; display: inline-block;">
													<label for="lastPmYmd"><i class="far fa-calendar-alt" style="cursor:pointer;"></i></label>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업조건</label>
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="workCndtCd" id="workCndtCd"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업조건시간</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="workCndtHour" id="workCndtHour" type="text" style="display: inline-block; width: 80%;"/> (Hr)
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">PM예정일</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="prevPmYmd" id="prevPmYmd" type="text" readonly="readonly" disabled="disabled"/>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">PM구분</label>
												<div class="col-lg-3" style="display: flex; line-height: 250%;">
													<div class="custom-control custom-checkbox custom-control-inline" style="width:40%;">
													  <input type="radio" class="custom-control-input" name="pmTp" id="pmTp1" value="T" checked="checked">
													  <label class="custom-control-label" for="pmTp1">TBM</label>
													</div>

													<!-- Default inline 2-->
													<div class="custom-control custom-checkbox custom-control-inline" style="width:40%;">
													  <input type="radio" class="custom-control-input" name="pmTp" id="pmTp2" value="U">
													  <label class="custom-control-label" for="pmTp2">UBM</label>
													</div>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">주기</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="cycleCd" id="cycleCd" type="text" style="display:inline-block;width:40%;"/>
													<select class="form-control" name="cycleTp" id="cycleTp" style="display:inline-block;width:50%;"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요일</label>
												<div class="col-lg-3">
													<select class="form-control" name="dayWeek" id="dayWeek"></select>
												</div>
											</div>

											<div class="col-lg-12">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">사용여부</label>
												<div class="col-lg-3">
													<input type="checkbox" class="custom-control-input" name="actYn" id="actYn" value="Y" style="">
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">단위</label>
												<div class="col-lg-3">
													<input class="form-control" name="useAmt" id="useAmt" type="text" style="display:inline-block;width:30%;"/>
													<input class="form-control" name="unitCd" id="unitCd" type="hidden"/>
													<a id="unitCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control" name="unitNm" id="unitNm" type="text" readonly="readonly" style="display:inline-block;width:50%;"/>																										
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">Group</label>
												<div class="col-lg-3">
													<input type="checkbox" class="custom-control-input" name="grpYn" id="grpYn" value="Y" style="">
												</div>  
											</div>
											
											<div class="col-lg-12" style="margin-bottom:1%;">  
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업내용</label>
												<div class="col-lg-11">
													<textarea class="form-control col-sm-5" rows="2" name="workDesc" id="workDesc" ></textarea>
												</div>
											</div>											

											<div class="col-lg-12" >
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">비고</label>
												<div class="col-lg-11">
													<input class="form-control form-control-sm" name="cmmnt" id="cmmnt" type="text" style="width:100%"/>
												</div>  
											</div>


										</form>
									</div>
									<div class="tab-pane show" id="tabs-2">
										<div class="col-lg-12">
											<div class="box ui-sortable-handle">
												<header>
													<h5>작업</h5>
													
													<div class="toolbar">
														<h5>작업표준서</h5>
														<div class="btn-group">
															<input class="form-control" name="stdNo" id="stdNo" type="text" style="display:inline-block;width:20%;"/>
															<a id="stdNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
															<input class="form-control" name="stdNm" id="stdNm" type="text" readonly="readonly" style="display:inline-block;width:30%;"/>
															<button type="button" class="btn btn-light btn-sm" id="applyBtn" style="display:contents; margin-right: 5px;">적용</button>
														</div>
														<div class="btn-group">
															<button type="button" class="btn btn-light btn-sm" id="addRowSaveJob" style="margin-right: 5px;">추가</button>
															<button type="button" class="btn btn-light btn-sm" id="delRowSaveJob" style="margin-right: 5px;">Delete</button>
															<button type="button" class="btn btn-light btn-sm" id="cancelBtnSaveJob" style="margin-right: 5px;">Cancel</button>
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
										</div>

										<div class="col-lg-12">
											<div class="box ui-sortable-handle">
												<header>
													<h5>인건비</h5>
													<div class="toolbar">
														<div class="" style="text-align:right;">
															<button type="button" class="btn btn-light btn-sm" id="addRowSaveCraft">Add</button>
															<button type="button" class="btn btn-light btn-sm" id="delRowSaveCraft">Delete</button>
															<button type="button" class="btn btn-light btn-sm" id="cancelBtnSaveCraft">Cancel</button>
															<a id="toggleBtn1" href="#defaultTable1" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true" style="font-size: 17px; margin-left: 10px;">
																<i class="fa fa-angle-down"></i>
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
										</div>

										<div class="col-lg-12">
											<div class="box ui-sortable-handle">
												<header>
													<h5>자재</h5>
													<div class="toolbar">
														<div class="" style="text-align:right;">
															<button type="button" class="btn btn-light btn-sm" id="addRowSavePart">Add</button>
															<button type="button" class="btn btn-light btn-sm" id="delRowSavePart">Delete</button>
															<button type="button" class="btn btn-light btn-sm" id="cancelBtnSavePart">Cancel</button>
															<a id="toggleBtn2" href="#defaultTable2" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true" style="font-size: 17px; margin-left: 10px;">
																<i class="fa fa-angle-down"></i>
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
									</div>
									<div class="tab-pane show" id="tabs-3">
										<form id="mt0101FormTab" action="" >
											<div class="col-lg-12">
												<div class="box ui-sortable-handle">
													<header>
														<h5>예방정비일정</h5>
													</header>
												</div>
												<div id="grid-parent1" style="position: grid;height:305px;">
												    <div id="mt0101Sub01List" data-ax5grid="mt0101Sub01List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_MT0101Sub01List', grdNm:'정비일정'}" style="height: 100%;"></div>
												</div>
											</div>
										</form>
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