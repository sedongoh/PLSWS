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
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <!-- Common : Session Info -->
	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
	<ut:script src="${contextPath}/pw/jsp/common/tree/commonTree.js"/>
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic 처리 -->
	<ut:script src="${contextPath}/pw/jsp/eq/EQ0101.js"></ut:script>

	<style>
		.col-form-label { padding: 0px; font-size: 13px;}
		.padding-side-0 { padding-right: 0px; padding-left: 0px; margin-top: 5px; }
		.form-control { font-weight: bold; font-size: 12px;}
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
								<h5 id="menuPath">equipInfoMng > equipMaster</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="eq0101Copy">equipCopy</button> <!-- 설비복사 -->
<!-- 										<button type="button" class="btn btn-primary" id="eq0101Print">print</button> 인쇄 -->
										<button type="button" class="btn btn-primary" id="eq0101Save">save</button> <!-- 저장 -->
										<button type="button" class="btn btn-primary" id="eq0101Retrieve">retrieve</button> <!-- 조회 -->
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">설비번호(명)</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="eqNoS" id="eqNoS" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">설비상태</label>
											<div class="col-lg-9">
												<select class="sel_st1" name="filterEqStsS" id="filterEqStsS" multiple="multiple"></select>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">사용여부</label>
											<div class="col-lg-9">
												<select class="sel_st1" name="filterUseYnS" id="filterUseYnS" multiple="multiple"></select>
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
										<a class="nav-link active in" data-toggle="tab" href="#treeTabs-Prcs">eqPrcs</a> <!-- 설비공정 -->
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#treeTabs-Tp">eqTp</a> <!-- 설비종류 -->
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#treeTabs-Loc">eqLoc</a> <!-- 설비위치 -->
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#treeTabs-My">myEq</a> <!-- My설비 -->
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
											<h5>equipMaster</h5>
										</div>
										<div class="" style="text-align:right;">
											<button type="button" class="btn btn-light btn-sm" id="addRowSave">add</button> <!-- 추가 -->
											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button> <!-- 취소 -->
										</div>
									</header>
								</div>
								<div id="eq0101Div" style="position: grid;height:300px; margin-bottom:5px;">
								    <div id="eq0101List" data-ax5grid="eq0101List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_EQ0101List', grdNm:'설비리스트'}" style="height: 100%;"></div>
								</div>
								<ul class="nav nav-tabs" id="tabs">
									<li class="nav-item">
										<a class="nav-link active in" data-toggle="tab" href="#tabs-1">details</a><!-- 설비상세 -->
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-2">spec</a><!-- SPEC -->
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-3">mtHist</a> <!-- 정비이력 -->
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-4">inHist</a> <!-- 점검이력 -->
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-5">woStd</a> <!-- 작업표준서 -->
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-7">bom</a> <!-- BOM -->
									</li>
									<li class="nav-item">
										<a class="nav-link" data-toggle="tab" href="#tabs-9">Revision</a> <!-- 리비전 -->
									</li>
<!-- 									<li class="nav-item"> -->
<!-- 										<a class="nav-link" data-toggle="tab" href="#tabs-10">plcInfo</a> PLC -->
<!-- 									</li> -->
								</ul>

								<div class="tab-content" style="height: 100%;">
									<div class="tab-pane fade active" id="tabs-1">
										<form id="eq0101Form" action="" >
											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">prntEqNo</label> <!-- 상위설비번호 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="prntEqNo" id="prntEqNo" type="text" disabled="disabled"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqNo</label> <!-- 설비번호 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="eqNo" id="eqNo" type="text" disabled="disabled"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqNm</label> <!-- 설비명 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="eqNm" id="eqNm" type="text" style="width:100%"/>
												</div>
											</div>

											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">assetMng</label><!-- 자산관리 -->
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="assetMng" id="assetMng"></select>
												</div>
											</div>

											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">plantCode</label><!-- 사업부 -->
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="plantCode" id="plantCode"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">factoryCode</label><!-- 사업장 -->
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="factoryCode" id="factoryCode"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqGrd</label><!-- 설비등급 -->
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="eqGrd" id="eqGrd"></select>
												</div>
											</div>

											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqPrcs</label><!-- 설비기능 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="eqPrcs" id="eqPrcs" type="text" readonly="readonly" style="text-align:center; display:inline-block; width:40%;"/>
													<a id="eqPrcsBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control form-control-sm" name="eqPrcsNm" id="eqPrcsNm" data-toggle="tooltip" data-placement="bottom" type="text" readonly="readonly" style="display:inline-block; width:49%; "/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqTp</label><!-- 설비종류 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="eqTp" id="eqTp" type="text" readonly="readonly" style="text-align:center; display:inline-block; width:40%; "/>
													<a id="eqTpBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control form-control-sm" name="eqTpNm" id="eqTpNm" data-toggle="tooltip" data-placement="bottom" type="text" readonly="readonly" style="display:inline-block; width:49%; "/>
												</div>

												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqLoc</label><!-- 설비위치 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="eqLoc" id="eqLoc" type="text" readonly="readonly" style="text-align:center; display:inline-block; width:49%; "/>
													<a id="eqLocBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
													<input class="form-control form-control-sm" name="eqLocNm" id="eqLocNm" data-toggle="tooltip" data-placement="bottom" type="text" readonly="readonly" style="display:inline-block; width:40%; "/>
												</div>
											</div>

											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqSts</label><!-- 설비상태 -->
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="eqSts" id="eqSts"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">제작업체</label><!-- 제작사 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="mnfctrVndr" id="mnfctrVndr" type="text"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">mngOrgNm</label><!-- 관리부서 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="mngOrgNm" id="mngOrgNm" type="text" readonly="readonly" style="display:inline-block; width:90%; "/>
													<a id="btnOrgPop" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												</div>
											</div>

											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">modelNo</label><!-- 모델번호 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="modelNo" id="modelNo" type="text"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">serialNo</label><!-- 일련번호 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="serialNo" id="serialNo" type="text"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">useYn</label><!-- 사용여부 -->
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="useYn" id="useYn"></select>
												</div>
											</div>

											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">제작일자</label><!-- 제작일자 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="mnfctrYmd" id="mnfctrYmd" type="text" readonly="readonly" />
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">instYmd</label><!-- 설치일자 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="instYmd" id="instYmd" type="text" readonly="readonly" placeholder="Open Calendar"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">fileAtchId</label><!-- 첨부파일 -->
												<div class="col-lg-3">
													<input class="form-control" name="fileAtchId" id="fileAtchId" type="hidden"/>
													<a id="btnfileAtchPop" href="javascript:" style="cursor:pointer;"><i id="atchIcon" class="fab fa-sistrix" style="font-size:25px;"></i></a>
												</div>
											</div>

											<!-- 설비마스터 상세 컬럼 추가 [START] -->
											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqRevNo</label><!-- 설비리비전번호 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="eqRevNo" id="eqRevNo" type="text" disabled="disabled"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%; font-size: 13px;">eqRevStartYmd</label><!-- 설비리비전일자 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="eqRevStartYmd" id="eqRevStartYmd" type="text" disabled="disabled"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%; font-size: 13px;">eqRevSts</label><!-- 설비리비전상태 -->
												<div class="col-lg-3">
													<select class="form-control form-control-sm" name="eqRevSts" id="eqRevSts" disabled="disabled"></select>
												</div>
											</div>
											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">mngRecNo</label><!-- 관리인식번호 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="mngRecNo" id="mngRecNo" type="text"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">mngRecNm</label><!-- 관리인식명 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="mngRecNm" id="mngRecNm" type="text"/>
												</div>
											</div>
											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">납품업체</label><!-- 납품업체 -->
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="supplierNm" id="supplierNm" type="text" readonly="readonly" style="display:inline-block; width:90%; "/>
													<input class="form-control form-control-sm" name="supplierCd" id="supplierCd" type="hidden"/>
													<a id="btnSupplierPop" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												</div>
											</div>

											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">cmmnt</label><!-- 비고 -->
												<div class="col-lg-11">
													<input class="form-control form-control-sm" name="cmmnt" id="cmmnt" type="text"/>
												</div>
											</div>
											<!-- 설비마스터 상세 컬럼 추가 [END] -->
										</form>
									</div>
									<div class="tab-pane show" id="tabs-2" >
										<div class="box ui-sortable-handle">
											<header>
												<h5>commSpec</h5>
											</header>
										</div>
										<div class="row">
											<form id="eq0108MForm" action="">
												<div class="col-lg-12 padding-side-0">
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">mnfctrCost</label><!-- 제작금액 -->
													<div class="col-lg-3">
<!--  														<input class="form-control form-control-sm" name="mnfctrCost" id="mnfctrCost" type="text" onkeyup="numberWithCommas(event)" style="display:inline-block; width:55%;"/> -->
 														<input class="form-control form-control-sm" name="mnfctrCost" id="mnfctrCost" type="input" style="display:inline-block; width:55%;"/>
														<select class="form-control form-control-sm" name="mnfctrCostCd" style="display:inline-block; width:40%;"></select>
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqWeight</label><!-- 설비중량 -->
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="eqWeight" type="text" onkeypress="return isNumberKey(event)" onkeyup="return delHangle(event)" />
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">phaseDiv</label><!-- 상 구분 -->
													<div class="col-lg-3">
														<select class="form-control form-control-sm" name="phaseDiv"></select>
													</div>
												</div>

												<div class="col-lg-12 padding-side-0" >
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">voltage</label><!-- 사용전압(v) -->
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="voltage" type="text" onkeypress="return isNumberKey(event)" onkeyup="return delHangle(event)" />
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">powerConsum</label><!-- 소비전력 -->
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="powerConsum" type="text" onkeypress="return isNumberKey(event)" onkeyup="return delHangle(event)" />
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">powerEfficient</label><!-- 전력효율(%) -->
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="powerEfficient" type="text" disabled="disabled" />
													</div>
												</div>

												<div class="col-lg-12 padding-side-0" >
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">horizontal</label><!-- 가로(m) -->
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="horizontal" type="text" onkeypress="return isNumberKey(event)" onkeyup="return delHangle(event)" />
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">vertical</label><!-- 세로(m) -->
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="vertical" type="text" onkeypress="return isNumberKey(event)" onkeyup="return delHangle(event)" />
													</div>
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">squareMeter</label><!-- 투영면적(평방미터) -->
													<div class="col-lg-3">
														<input class="form-control form-control-sm" name="squareMeter" type="text" onkeypress="return isNumberKey(event)" onkeyup="return delHangle(event)" />
													</div>
												</div>

												<div class="col-lg-12 padding-side-0">
													<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">remarks</label><!-- 특기사항 -->
													<div class="col-lg-11">
														<textarea class="form-control form-control-sm" rows="4" name="remarks"></textarea>
													</div>
												</div>
											</form>
										</div>
										<div class="box ui-sortable-handle">
											<header>
												<h5>spec</h5>
												<div class="toolbar">
													<h5>stdSpec</h5>
													<div class="btn-group">
														<input class="form-control" name="specNo" id="specNo" type="text" style="display:inline-block;width:20%;"/>
														<a id="specNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
														<input class="form-control" name="specNm" id="specNm" type="text" readonly="readonly" style="display:inline-block;width:30%;"/>
														<button type="button" class="btn btn-light btn-sm" id="applyBtn" style="display:contents; margin-right: 5px;">apply</button>
													</div>
													<div class="btn-group">
														<button type="button" class="btn btn-light btn-sm" id="specAddRowSave">add</button>
														<button type="button" class="btn btn-light btn-sm" id="specDelRowSave">delete</button>
														<button type="button" class="btn btn-light btn-sm" id="specCancelBtnSave">cancel</button>
													</div>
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
												<h5>wo</h5><!-- 작업오더 -->
											</header>
										</div>
										<div id="grid-parent1" style="position: grid;height:200px;">
										   <div id="woHist" data-ax5grid="woHist" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'}, dsNm:'ds_WoHist', grdNm:'작업오더' }" style="height: 100%;"></div>
										</div>
										<div class="box ui-sortable-handle">
											<header>
												<h5>수기작업결과이력</h5><!-- 수기이력 -->
												<div class="toolbar">
												</div>
											</header>
										</div>
										<div id="grid-parent1" style="position: grid;height:200px;">
										   <div id="eqHist" data-ax5grid="eqHist" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'}, dsNm:'ds_EqHist', grdNm:'수기이력' }" style="height: 100%;"></div>
										</div>
									</div>
									<div class="tab-pane show" id="tabs-4" style="height: 300px;">
										<div class="col-lg-6">
											<div class="box ui-sortable-handle">
												<header>
													<h5>prevChk</h5><!-- 예방점검 -->
												</header>
											</div>
											<div style="position: grid;height:230px;">
								    			<div id="inspList" data-ax5grid="inspList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_InspList', grdNm:'예방점검마스터'}" style="height: 100%;"></div>
											</div>
										</div>
										<div class="col-lg-6">
											<div class="box ui-sortable-handle">
												<header>
													<h5>chkHist</h5><!-- 점검이력 -->
													<div class="toolbar">
														<div class="btn-group" style="display: inline-flex;margin:0px;">
															<div class="input-group" data-ax5picker="basic">
												            	<input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fStartDate" name="fStartDate" readonly="readonly" style="width:130px;">
												            	<span class="input-group-addon">~</span>
												            	<input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fEndDate" name="fEndDate" readonly="readonly" style="width:130px;">
												            	<span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
												        	</div>
															<button type="button" class="btn btn-light btn-sm" style="margin-left: 1%;" id="retrievevInspBtn">retrieve</button>
														</div>
													</div>
												</header>
											</div>
											<div style="position: grid;height:230px;">
										    	<div id="inspHistList" data-ax5grid="inspHistList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'}, dsNm:'ds_InspHistList', grdNm:'점검이력' }" style="height: 100%;"></div>
											</div>
										</div>
									</div>
									<div class="tab-pane show" id="tabs-5" style="height: 300px;">
										<div class="box ui-sortable-handle">
											<header>
												<h5>woStd</h5><!-- 작업표준 -->
												<div class="toolbar">
													<div class="" style="text-align:right;">
														<button type="button" class="btn btn-light btn-sm" id="stdAddRowSave">add</button>
														<button type="button" class="btn btn-light btn-sm" id="stdDelRowSave">delete</button>
														<button type="button" class="btn btn-light btn-sm" id="stdCancelBtnSave">cancel</button>
													</div>

												</div>
											</header>
										</div>
										<div id="grid-parent1" style="position: grid;height:230px;">
										    <div id="eqStd" data-ax5grid="eqStd" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_EqStd', grdNm:'작업표준' }" style="height: 100%;"></div>
										</div>
									</div>
									<div class="tab-pane show" id="tabs-7" style="height: 300px;">
										<div class="box ui-sortable-handle">
											<header>
												<h5>bom</h5>
												<div class="toolbar">
													<div class="" style="text-align:right;">
														<button type="button" class="btn btn-light btn-sm" id="bomAddRowSave">add</button>
														<button type="button" class="btn btn-light btn-sm" id="bomDelRowSave">delete</button>
														<button type="button" class="btn btn-light btn-sm" id="bomCancelBtnSave">cancel</button>
													</div>
												</div>
											</header>
										</div>
										<div id="grid-parent1" style="position: grid;height:230px;">
										    <div id="bomList" data-ax5grid="bomList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_BomList', grdNm:'BOM 리스트' }" style="height: 100%;"></div>
										</div>
									</div>
									<div class="tab-pane show" id="tabs-9">
										<div class="box ui-sortable-handle">
											<header>
												<h5>rev</h5>
												<div class="toolbar">
													<div class="" style="text-align:right;">
														<button type="button" class="btn btn-light btn-sm" id="revDeleteBtn">delete</button> <!-- 삭제 -->
														<button type="button" class="btn btn-primary btn-sm" id="eq0101RAppr">appr</button> <!-- 결재 -->
													</div>
												</div>
											</header>
										</div>
										<div id="grid-parent1" style="position: grid;height:180px;">
										    <div id="eq0101RList" data-ax5grid="eq0101RList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'}, dsNm:'ds_EQ0101RList', grdNm:'설비Revision 리스트' }" style="height: 100%;"></div>
										</div>
										<ul class="nav nav-tabs" id="revTabs">
											<li class="nav-item">
												<a class="nav-link active in" data-toggle="tab" href="#revTabs-1">details</a><!-- 상세 -->
											</li>
											<li class="nav-item">
												<a class="nav-link" data-toggle="tab" href="#revTabs-2">spec</a><!-- SPEC -->
											</li>
										</ul>

										<div class="tab-content">
											<div class="tab-pane fade active" id="revTabs-1">
												<form id="eq0101RForm" action="" >
													<div class="col-lg-12 padding-side-0" >
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">prntEqNo</label><!-- 상위설비번호 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="prntEqNo" type="text" readonly="readonly" />
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqNo</label><!-- 설비번호 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="eqNo" type="text" readonly="readonly" />
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqNm</label><!-- 설비명 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="eqNm" type="text" readonly="readonly" />
														</div>
													</div>
													<div class="col-lg-12 padding-side-0">
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">assetMng</label><!-- 자산관리 -->
														<div class="col-lg-3">
															<select class="form-control form-control-sm" name="assetMng" disabled="disabled"></select>
														</div>
													</div>

													<div class="col-lg-12 padding-side-0">
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">plantCode</label><!-- 사업부 -->
														<div class="col-lg-3">
															<select class="form-control form-control-sm" name="plantCode" disabled="disabled"></select>
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">factoryCode</label><!-- 사업장 -->
														<div class="col-lg-3">
															<select class="form-control form-control-sm" name="factoryCode" disabled="disabled"></select>
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqGrd</label><!-- 설비등급 -->
														<div class="col-lg-3">
															<select class="form-control form-control-sm" name="eqGrd" disabled="disabled" ></select>
														</div>
													</div>

													<div class="col-lg-12 padding-side-0">
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqPrcs</label><!-- 설비공정 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="eqPrcs" type="text" readonly="readonly" style="text-align:center; display:inline-block; width:40%;"/>
															<input class="form-control form-control-sm" name="eqPrcsNm" type="text" data-toggle="tooltip" data-placement="bottom" readonly="readonly" style="display:inline-block; width:55%;"/>
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqTp</label><!-- 설비종류 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="eqTp" type="text" readonly="readonly" style="text-align:center; display:inline-block; width:40%; "/>
															<input class="form-control form-control-sm" name="eqTpNm" type="text" data-toggle="tooltip" data-placement="bottom" readonly="readonly" style="display:inline-block; width:55%; "/>
														</div>

														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqLoc</label><!-- 설비위치 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="eqLoc" type="text" readonly="readonly" style="text-align:center; display:inline-block; width:55%; " />
															<input class="form-control form-control-sm" name="eqLocNm" type="text" data-toggle="tooltip" data-placement="bottom" readonly="readonly" style="display:inline-block; width:40%; "/>
														</div>
													</div>

													<div class="col-lg-12 padding-side-0">
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비상태</label><!-- 설비상태 -->
														<div class="col-lg-3">
															<select class="form-control form-control-sm" name="eqSts" disabled="disabled" ></select>
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">제작업체</label><!-- 제작사 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="mnfctrVndr" type="text" readonly="readonly" />
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">mngOrgNm</label><!-- 관리부서 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="mngOrgNm" type="text" readonly="readonly" />
														</div>
													</div>

													<div class="col-lg-12 padding-side-0">
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">modelNo</label><!-- 모델번호 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="modelNo" type="text" readonly="readonly" />
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">serialNo</label><!-- 일련번호 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="serialNo" type="text" readonly="readonly" />
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">useYn</label><!-- 사용여부 -->
														<div class="col-lg-3">
															<select class="form-control form-control-sm" name="useYn" disabled="disabled"></select>
														</div>
													</div>

													<div class="col-lg-12 padding-side-0">
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">제작일자</label><!-- 제작일자 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="mnfctrYmd" type="text" readonly="readonly" />
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">instYmd</label><!-- 설치일자 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="instYmd" type="text" readonly="readonly" />
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">fileAtchId</label><!-- 첨부파일 -->
														<div class="col-lg-3">
															<input class="form-control" name="fileAtchId" type="hidden"/>
															<a id="btnRevfileAtchPop" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix" style="font-size:25px;"></i></a>
														</div>
													</div>

													<!-- 설비마스터 상세 컬럼 추가 [START] -->
													<div class="col-lg-12 padding-side-0">
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqRevNo</label><!-- 설비리비전번호 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="eqRevNo" type="text" readonly="readonly" />
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%; font-size: 13px;">eqRevStartYmd</label><!-- 설비리비전 일자 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="eqRevStartYmd" type="text" readonly="readonly" />
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%; font-size: 13px;">eqRevSts</label><!-- 설비리비전 상태 -->
														<div class="col-lg-3">
															<select class="form-control form-control-sm" name="eqRevSts" disabled="disabled" ></select>
														</div>
													</div>
													<div class="col-lg-12 padding-side-0">
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">mngRecNo</label><!-- 관리인식번호 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="mngRecNo" type="text" readonly="readonly" />
														</div>
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">mngRecNm</label><!-- 관리인식명 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="mngRecNm" type="text" readonly="readonly" />
														</div>
													</div>
													<div class="col-lg-12 padding-side-0">
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">납품업체</label><!-- 납품업체 -->
														<div class="col-lg-3">
															<input class="form-control form-control-sm" name="supplierNm" type="text" readonly="readonly" />
															<input class="form-control form-control-sm" name="supplierCd" type="hidden"/>
														</div>
													</div>

													<div class="col-lg-12 padding-side-0">
														<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">cmmnt</label><!-- 비고 -->
														<div class="col-lg-11">
															<input class="form-control form-control-sm" name="cmmnt" type="text" readonly="readonly" />
														</div>
													</div>

													<!-- 설비마스터 상세 컬럼 추가 [END] -->
												</form>
											</div>
											<div class="tab-pane show" id="revTabs-2">
												<div class="box ui-sortable-handle">
													<header>
														<h5>commSpec</h5>
													</header>
												</div>
												<div class="row">
													<form id="eq0108RForm" action="">
														<div class="col-lg-12 padding-side-0">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">mnfctrCost</label><!-- 제작금액 -->
															<div class="col-lg-3">
																<input class="form-control form-control-sm" name="mnfctrCost" type="text" onkeyup="numberWithCommas(event)" readonly="readonly" style="display:inline-block; width:55%;"/>
																<select class="form-control form-control-sm" name="mnfctrCostCd" style="display:inline-block; width:40%;" disabled="disabled"></select>
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">eqWeight</label><!-- 설비중량 -->
															<div class="col-lg-3">
																<input class="form-control form-control-sm" name="eqWeight" type="text" readonly="readonly" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">phaseDiv</label><!-- 상 구분 -->
															<div class="col-lg-3">
																<select class="form-control form-control-sm" name="phaseDiv" disabled="disabled"></select>
															</div>
														</div>

														<div class="col-lg-12 padding-side-0" >
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">voltage</label><!-- 사용전압(v) -->
															<div class="col-lg-3">
																<input class="form-control form-control-sm" name="voltage" type="text" readonly="readonly"/>
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">powerConsum</label><!-- 소비전력 -->
															<div class="col-lg-3">
																<input class="form-control form-control-sm" name="powerConsum" type="text" readonly="readonly"/>
															</div>
														</div>

														<div class="col-lg-12 padding-side-0" >
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">horizontal</label><!-- 가로(m) -->
															<div class="col-lg-3">
																<input class="form-control form-control-sm" name="horizontal" type="text" readonly="readonly"/>
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">vertical</label><!-- 세로(m) -->
															<div class="col-lg-3">
																<input class="form-control form-control-sm" name="vertical" type="text" readonly="readonly"/>
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">squareMeter</label><!-- 투영면적(평방미터) -->
															<div class="col-lg-3">
																<input class="form-control form-control-sm" name="squareMeter" type="text" readonly="readonly"/>
															</div>
														</div>

														<div class="col-lg-12 padding-side-0">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">remarks</label><!-- 특기사항 -->
															<div class="col-lg-11">
																<textarea class="form-control form-control-sm" rows="4" name="remarks" readonly="readonly"></textarea>
															</div>
														</div>
													</form>
												</div>
												<div class="box ui-sortable-handle">
													<header>
														<h5>spec</h5>
													</header>
												</div>
												<div id="grid-parent1" style="position: grid;height:180px;">
												    <div id="eq0102RList" data-ax5grid="eq0102RList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'}, dsNm:'ds_EQ0102RList', grdNm:'스펙리비전 리스트' }" style="height: 100%;"></div>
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
