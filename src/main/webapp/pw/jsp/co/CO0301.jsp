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
		<jsp:param value="작업표준코드작성" name="title"/>
    </jsp:include>

	<!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <!-- Common : Session Info -->
	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic 처리 -->
	<ut:script src="${contextPath}/pw/jsp/co/CO0301.js"></ut:script>


	<style>
		.col-form-label { padding: 0px; }
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: CO0301.jsp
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
								<h5 id="menuPath">공통업무 > 작업표준코드작성</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary btn-sm" id="commonSave">Save</button>
										<button type="button" class="btn btn-primary btn-sm" id="commonRetrieve">Retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12" style="margin-top:10px;">
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">표준번호</label>
											<div class="col-lg-3">
												<input class="form-control form-control-sm" name="stdNoS" id="stdNoS" type="text"/>
											</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업표준명</label>
											<div class="col-lg-3">
												<input class="form-control form-control-sm" name="stdNmS" id="stdNmS" type="text"/>
											</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비종류</label>
											<div class="col-lg-3">
												<input class="form-control form-control-sm" name="eqTp" id="eqTp" type="text" style="text-align:center; display:inline-block;width:40%;"/>  
												<a id="eqTpBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="eqTpNm" id="eqTpNm" type="text" readonly="readonly" style="display:inline-block;width:51%;"/>
											</div>
									</div>
									<div class="col-lg-12" style="margin-top:10px;">
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">사용유무</label>
											<div class="col-lg-3">
												<select class="form-control" name="useYnS" id="useYnS"></select>
											</div>
									</div>										
								</form>
							</div>
						</div>

						<div class="row">
							<div class="col-lg-4">
								<div class="box ui-sortable-handle">
									<header>
										<h5>단위</h5>
										<div class="toolbar">
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="mAddRowSave" >Add</button>
												<button type="button" class="btn btn-light btn-sm" id="mDelRowSave" >Delete</button>
												<button type="button" class="btn btn-light btn-sm" id="mCancelBtnSave">Cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div style="position: grid;height:630px;">
								    <div id="co0301MList" data-ax5grid="co0301MList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_CO0301MList', grdNm:'작업표준 리스트' }" style="height: 100%;"></div>
								</div>
							</div>
							<div class="col-lg-8">
								<div class="box ui-sortable-handle">
									<header>
										<h5>작업</h5>
										<div class="toolbar">
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="jAddRowSave" >Add</button>
												<button type="button" class="btn btn-light btn-sm" id="jDelRowSave" >Delete</button>
												<button type="button" class="btn btn-light btn-sm" id="jCancelBtnSave">Cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div style="position: grid;height:175px;">
								    <div id="co0301JList" data-ax5grid="co0301JList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_CO0301JList', grdNm:'잡 리스트'  }" style="height: 100%;"></div>
								</div>
								<div class="box ui-sortable-handle">
									<header>
										<h5>인건비</h5>
										<div class="toolbar">
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="cAddRowSave" >Add</button>
												<button type="button" class="btn btn-light btn-sm" id="cDelRowSave" >Delete</button>
												<button type="button" class="btn btn-light btn-sm" id="cCancelBtnSave">Cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div style="position: grid;height:175px;">
								    <div id="co0301CList" data-ax5grid="co0301CList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_CO0301CList', grdNm:'직종 리스트'  }" style="height: 100%;"></div>
								</div>
								<div class="box ui-sortable-handle">  
									<header>
										<h5>자재</h5>
										<div class="toolbar">
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="pAddRowSave" >Add</button>
												<button type="button" class="btn btn-light btn-sm" id="pDelRowSave" >Delete</button>
												<button type="button" class="btn btn-light btn-sm" id="pCancelBtnSave">Cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div style="position: grid;height:175px;">
								    <div id="co0301PList" data-ax5grid="co0301PList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_CO0301PList', grdNm:'자재 리스트'  }" style="height: 100%;"></div>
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