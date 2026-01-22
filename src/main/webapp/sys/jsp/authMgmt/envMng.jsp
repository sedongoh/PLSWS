<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library  -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="환경관리" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>

	<!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap-datetimepicker.css" rel="stylesheet"></ut:link>
    <ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/moment/moment.js"></ut:script>

    <!-- Common : Session Info -->
	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic  -->
	<ut:script src="${contextPath}/sys/jsp/authMgmt/envMng.js"></ut:script>

	<!-- HTTP Request Parameter  -->
	<script type="text/javascript">
	</script>


</head>
<body class="  ">
<!--
	Class Name 	: menuForm.jsp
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
								<h5 id="menuPath">시스템관리 > 환경설정 > 그리드환경설정</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="rptSave">save</button>
										<button type="button" class="btn btn-primary" id="rptRetrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
							            <div class="col-lg-3">
										    <label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">업무구분</label>
										    <div class="col-lg-8">
										      <select class="sel_st1" name="dutyCdS" id="dutyCdS" multiple="multiple" ></select>
										    </div>
										  </div>
							            <div class="col-lg-3">
										    <label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">매뉴코드</label>
										    <div class="col-lg-8">
										      <input class="form-control" name="menuCdS" id="menuCdS" type="text" />
										    </div>
										  </div>
							            <div class="col-lg-3">
										    <label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">그리드명</label>
										    <div class="col-lg-8">
										      <input class="form-control" name="cmmntNmS" id="cmmntNmS" type="text" style=""/>
										    </div>
										  </div>
							            <div class="col-lg-3">
										    <label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">그리드ID</label>
										    <div class="col-lg-8">
										      <input class="form-control" name="gridIdS" id="gridIdS" type="text" style=""/>
										    </div>
										  </div>
									</div>
								</form>
							</div>
						</div>

						<div class="row">
							<div class="col-lg-4">
								<div class="box">
									<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
										<p class="title"><span id="orgTreeTitle">프로그램리스트</span>
											<span class="pull-right">
												<button type="button" class="btn btn-light btn-sm" id="grpAddRowSave">add</button>
												<button type="button" class="btn btn-light btn-sm" id="grpDelRowSave">delete</button>
												<button type="button" class="btn btn-light btn-sm" id="grpCancelBtnSave">cancel</button>
											</span>
										</p>
									</div>
								</div>

								<div class="panel-body" style="position:grid; height:620px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="envMngMList" data-ax5grid="envMngMList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_EnvMngMList', grdNm:'프로그램리스트'  }" style="height: 100%;"></div>
								</div>

							</div>
							<div class="col-lg-8">
								<div class="box">
									<div class="row">
										<form id="envForm" action="" >
											<div class="col-lg-12">
												<div class="col-lg-4">
													<label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">업무명</label>
													<div class="col-lg-8">
														<select class="form-control" name="dutyCd" id="dutyCd"></select>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">정렬순서</label>
													<div class="col-lg-8">
														<input class="form-control" name="arrayOrd" id="arrayOrd" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">메뉴코드</label>
													<div class="col-lg-8">
														<input class="form-control" name="menuCd" id="menuCd" type="text"/>
													</div>
												</div>
											</div>

											<div class="col-lg-12">
												<div class="col-lg-4">
													<label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">그리드ID</label>
													<div class="col-lg-8">
														<input class="form-control" name="gridId" id="gridId" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">그리드명</label>
													<div class="col-lg-8">
														<input class="form-control" name="cmmnt" id="cmmnt" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">사용유무</label>
													<div class="col-lg-8">
														<select class="form-control" name="useYn" id="useYn"></select>
													</div>
												</div>
											</div>

										</form>
									</div>
								</div>

								<div class="box">
									<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
										<p class="title"><span id="envMngRListTitle">조건항목 리스트  </span>
											<span class="pull-right">
												<a class="btn btn-default btn-sm minimize-box" data-toggle="collapse" href="#envMngRList" role="button" aria-expanded="true" aria-controls="#envMngRList">
													<i id="iconId200" class="fa fa-angle-up"></i>
												</a>
												<button type="button" class="btn btn-light btn-sm" id="subAddRowSave">add</button>
												<button type="button" class="btn btn-light btn-sm" id="subDelRowSave">delete</button>
												<button type="button" class="btn btn-light btn-sm" id="subCancelBtnSave">cancel</button>
												<button type="button" class="btn btn-light btn-sm" id="btnSubMoveUp">△</button>
												<button type="button" class="btn btn-light btn-sm" id="btnSubMoveDown">▽</button>
											</span>
										</p>
									</div>
								</div>
								<div class="panel-body" style="position:grid; height:200px;   padding-top: 5px; padding-right: 0px; padding-left: 0px;" id="envMngRListDiv">
								    <div id="envMngRList" class="show.bs.collapse collapse in" data-ax5grid="envMngRList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_EnvMngRList', grdNm:'레포트조건리스트'  }" style="height: 200px;"></div>
								</div>

								<div class="box" style="margin-top: 10px;">
									<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
										<p class="title"><span id="orgTreeTitle">컬럼 리스트  </span>
											<span class="pull-right">
												<a class="btn btn-default btn-sm minimize-box" data-toggle="collapse" href="#envMngDList" role="button" aria-expanded="true" aria-controls="#envMngDList">
													<i id="iconId300" class="fa fa-angle-up"></i>
												</a>

												<button type="button" class="btn btn-light btn-sm" id="cdAddRowSave">add</button>
												<button type="button" class="btn btn-light btn-sm" id="cdDelRowSave">delete</button>
												<button type="button" class="btn btn-light btn-sm" id="cdCancelBtnSave">cancel</button>
												<button type="button" class="btn btn-light btn-sm" id="btnMoveUp">△</button>
												<button type="button" class="btn btn-light btn-sm" id="btnMoveDown">▽</button>
											</span>
										</p>
									</div>
								</div>
								<div class="panel-body" style="position:grid; height:300px;   padding-top: 5px; padding-right: 0px; padding-left: 0px;" id="envMngDListDiv">
								    <div id="envMngDList" class="show.bs.collapse collapse in" data-ax5grid="envMngDList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_EnvMngDList', grdNm:'그리드컬럼리스트'  }" style="height: 100%;"></div>
								</div>

								<div class="box">
									<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
										<p class="title"><span id="envMngIListTitle">입력항목 리스트  </span>
											<span class="pull-right">
												<a class="btn btn-default btn-sm minimize-box" data-toggle="collapse" href="#envMngIList" role="button" aria-expanded="true" aria-controls="#envMngIList">
													<i id="iconId201" class="fa fa-angle-up"></i>
												</a>
												<button type="button" class="btn btn-light btn-sm" id="inputAddRowSave">add</button>
												<button type="button" class="btn btn-light btn-sm" id="inputDelRowSave">delete</button>
												<button type="button" class="btn btn-light btn-sm" id="inputCancelBtnSave">cancel</button>
												<button type="button" class="btn btn-light btn-sm" id="btnInputMoveUp">△</button>
												<button type="button" class="btn btn-light btn-sm" id="btnInputMoveDown">▽</button>
											</span>
										</p>
									</div>
								</div>
								<div class="panel-body" style="position:grid; height:200px;   padding-top: 5px; padding-right: 0px; padding-left: 0px;" id="envMngIListDiv">
								    <div id="envMngIList" class="show.bs.collapse collapse in" data-ax5grid="envMngRList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_EnvMngIList', grdNm:'입력항목 리스트'  }" style="height: 200px;"></div>
								</div>
							</div>
						</div>
					</div><!-- // contents -->
				</div><!-- // contents -->
			</div><!-- // contents -->
		</div><!-- // contents -->
	</div><!-- // body -->
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap.js"></ut:script>
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap-datetimepicker.min.js"></ut:script>
</body>
</html>