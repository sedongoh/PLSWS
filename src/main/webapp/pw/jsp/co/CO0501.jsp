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
		<jsp:param value="현상코드" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/co/CO0501.js"></ut:script>

	<style>
		.col-form-label { padding: 0px; }
	</style>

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
								<h5 id="menuPath">공통업무관리 > 현상코드</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="co0501Save">저장</button>
										<button type="button" class="btn btn-primary" id="co0501Retrieve">조회</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">   
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">현상명칭</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fActNm" id="fActNm" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">사용유무</label>
											<div class="col-lg-9">
												<select class="form-control form-control-sm" name="fUseYn" id="fUseYn"></select>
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
										<a class="nav-link active in" data-toggle="tab" href="#treeTabs-Tp">종류</a>
									</li>
								</ul>
								<div class="tab-content">
									<div class="tab-pane active" id="treeTabs-Tp">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="tpTree" class="ztree" style="overflow: auto; padding:10px;"></ul>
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
											<h5>현상코드목록</h5>
										</div>
										<div class="" style="text-align:right;">
											<button type="button" class="btn btn-light btn-sm" id="addRowSave">Add</button>
											<button type="button" class="btn btn-light btn-sm" id="delRowSave">Delete</button>
											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">Cancel</button>
										</div>
									</header>
								</div>
								<div id="co0501Div" style="position: grid;height:250px; margin-bottom:5px;">  
								    <div id="co0501List" data-ax5grid="co0501List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_CO0501List', grdNm:'현상코드목록'}" style="height: 100%;"></div>
								</div>
								<div class="box">
									<div class="row">
										<form id="co0501Form" action="" >
											<div class="col-lg-12" style="margin-top:10px;">
												<div class="col-lg-6">
													<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">설비종류</label>
													<div class="col-lg-9">
														<input class="form-control form-control-sm" name="prntActCd" id="prntActCd" type="text" readonly="readonly" style="text-align:center; display:inline-block;width:30%;"/>  
															<a id="eqTpBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
														<input class="form-control form-control-sm" name="prntActNm" id="prntActNm" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
														<input type="checkbox" class="custom-control-input" name="allYn" id="allYn"><label for="allYn" id="allTxt">전체</label>
													</div>
												</div>
												<div class="col-lg-6">
													<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">현상코드</label>
													<div class="col-lg-9">
														<input class="form-control" name="actCd" id="actCd" type="text"/>
													</div>
												</div>
											</div>

											<div class="col-lg-12">
												<div class="col-lg-6">
													<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">현상명</label>
													<div class="col-lg-9">
														<input class="form-control" name="actNm" id="actNm" type="text" />
													</div>
												</div>
												<div class="col-lg-6">
													<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">정렬순서</label>
													<div class="col-lg-9">
														<input class="form-control" name="arrayOrd" id="arrayOrd" type="text" />
													</div>
												</div>
											</div>
											
											<div class="col-lg-12">
												<div class="col-lg-6">
													<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">사용유무</label>
													<div class="col-lg-9">
														<select class="form-control form-control-sm" name="useYn" id="useYn"></select>
													</div>
												</div>
												<div class="col-lg-6">
													<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">비고</label>
													<div class="col-lg-9">
														<textarea class="form-control" rows="3" name="cmmnt" id="cmmnt"></textarea>
													</div>
												</div>
											</div>
										</form>
									</div>
								</div>
								<div class="row">  
									<div class="col-lg-6" id="co0501Sub01Div" style="position: grid;height:200px; margin-bottom:5px;">  
									    <div id="co0501Sub01List" data-ax5grid="co0501Sub01List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_CO0501Sub01List', grdNm:'원인코드목록'}" style="height: 100%;"></div>
									</div>
									<div class="col-lg-6" id="co0501Sub02Div" style="position: grid;height:200px; margin-bottom:5px;">  
									    <div id="co0501Sub02List" data-ax5grid="co0501Sub02List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_CO0501Sub02List', grdNm:'조치코드목록'}" style="height: 100%;"></div>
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