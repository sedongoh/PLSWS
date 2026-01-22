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
		<jsp:param value="예방점검결과작성" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/in/IN0401.js"></ut:script>

	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">
		var v_date = "${param.fDate}";
		var v_orgCdDesc = "${param.orgCdDesc}";
		var v_orgCd = "${param.orgCd}";
		var v_actlYmd = "${param.actlYmd}";
		var v_cmplYmd = "${param.cmplYmd}";
		var v_cmpltYn = "${param.cmpltYn}";
	</script>

	<style>
		.col-form-label { padding: 0px; }
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: IN0401.jsp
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
								<h5 id="menuPath">예방점검관리 > 예방점검결과작성</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
<!-- 										<button type="button" class="btn btn-primary" id="formPrint">인쇄</button> -->
										<button type="button" class="btn btn-primary" id="formSave">save</button>
										<button type="button" class="btn btn-primary" id="formRetrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">계획일자</label>
											<div class="col-lg-9">
												<div class="input-group" data-ax5picker="basic1">
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fStartActlDate" name="fStartActlDate">
										            <span class="input-group-addon">~</span>
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fEndActlDate" name="fEndActlDate">
										            <span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
										        </div>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">완료일자</label>
											<div class="col-lg-9">
												<div class="input-group" data-ax5picker="basic2">
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fStartCmplDate" name="fStartCmplDate">
										            <span class="input-group-addon">~</span>
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fEndCmplDate" name="fEndCmplDate">
										            <span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
										        </div>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="feqNo" id="feqNo" type="text" style="display:inline-block;width:40%;"ondblclick="inputDbclick('feqNoDesc');"/>
												<a id="feqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="feqNoDesc" id="feqNoDesc" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
											</div>
										</div>
									</div>
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">점검부서</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="forgCd" id="forgCd" type="text" style="display:inline-block;width:40%;"ondblclick="inputDbclick('forgCdDesc');"/>
												<a id="forgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="forgCdDesc" id="forgCdDesc" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">점검명</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fchkNm" id="fchkNm" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">완료여부</label>
											<div class="col-lg-9" style="display: flex; line-height: 250%;">
												<div class="custom-control custom-checkbox custom-control-inline" style="width:20%;">
												  <input type="radio" class="custom-control-input" name="fcmpltYn" id="fcmpltYn1" value="A" checked="checked">
												  <label class="custom-control-label" for="fcmpltYn1">전체</label>
												</div>

												<!-- Default inline 2-->
												<div class="custom-control custom-checkbox custom-control-inline" style="width:30%;">
												  <input type="radio" class="custom-control-input" name="fcmpltYn" id="fcmpltYn2" value="Y">
												  <label class="custom-control-label" for="fcmpltYn2">점검완료</label>
												</div>

												<!-- Default inline 3-->
												<div class="custom-control custom-checkbox custom-control-inline" style="width:30%;">
												  <input type="radio" class="custom-control-input" name="fcmpltYn" id="fcmpltYn3" value="N">
												  <label class="custom-control-label" for="fcmpltYn3">미점검</label>
												</div>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>

						<div class="row">
							<div class="col-lg-12">
								<div class="box ui-sortable-handle">
									<header>
										<h5>예방점검결과</h5>
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:300px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="in0401List" data-ax5grid="in0401List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_IN0401List', grdNm:'설비별 점검마스터 검색'}" style="height: 100%;"></div>
								</div>
							</div>

							<div class="col-lg-12">
								<div class="box ui-sortable-handle">
									<header>
										<h5>예방점검결과상세</h5>
										<div class="toolbar">
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="allRegBtnSave">일괄입력</button>
												<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:270px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="in0401Sub01List" data-ax5grid="in0401Sub01List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_IN0401Sub01List', grdNm:'설비별 점검마스터 상세내역'}" style="height: 100%;"></div>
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