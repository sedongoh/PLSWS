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
		<jsp:param value="작업요청서집계" name="title"/>
    </jsp:include>

	<!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <!-- 파일  관리 컴포넌드 -->
	<jsp:include page="/jsp/comp/fileupload/uploadComp.jsp"/>

    <!-- Common : Session Info -->
	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!--  차크 관련 -->
    <ut:script src="${contextPath}/js/chart/highcharts.js"/>
    <ut:script src="${contextPath}/js/chart/exporting.js"/>

	<!-- JavaScript Logic 처리 -->
	<ut:script src="${contextPath}/pw/jsp/st/ST0101.js"></ut:script>

	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">
// 		var orderCd = ${param.orderCd};
// 		var orderVer = ${param.orderVer};
	</script>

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
								<h5 id="menuPath">통계현황 > 작업요청서 집계</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="formRetrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>
						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-6">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">조회기간</label>
											<div class="col-lg-9">
												<div class="input-group" data-ax5picker="basic">
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fStartDate" name="fStartDate">
										            <span class="input-group-addon">~</span>
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fEndDate" name="fEndDate">
										            <span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
										        </div>
											</div>
										</div>
										<div class="col-lg-6" id="lineDiv">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">라인</label>
											<div class="col-lg-9">
												<select class="sel_st1" name="flineCd" id="flineCd" multiple="multiple"></select>
<!-- 													<select class="form-control" name="flineCd" id="flineCd"></select> -->
											</div>
										</div>
										<div class="col-lg-6" id="reqUserDiv">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;" id="finputNm">요청자</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="finputNo" id="finputNo" type="text" style="display:inline-block;width:40%;" ondblclick="inputDbclick('finputDesc');"/>
												<a id="finputBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="finputDesc" id="finputDesc" type="text" readonly="readonly" style="display:inline-block;width:52%;" ondblclick="inputDbclick('finputNo');"/>
											</div>
										</div>
									</div>
									<div class="col-lg-12">
										<div class="col-lg-6">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">집계조건</label>
											<div class="col-lg-9" style="display: flex; line-height: 250%;">
												<!-- Default inline 3-->
												<div class="custom-control custom-checkbox custom-control-inline" style="width:20%;">
												  <input type="radio" class="custom-control-input" name="fcon" id="fcon3" value="C" checked="checked">
												  <label class="custom-control-label" for="fcon3">라인별</label>
												</div>
												<div class="custom-control custom-checkbox custom-control-inline" style="width:30%;">
												  <input type="radio" class="custom-control-input" name="fcon" id="fcon1" value="A">
												  <label class="custom-control-label" for="fcon1">요청부서별</label>
												</div>

												<!-- Default inline 2-->
<!-- 												<div class="custom-control custom-checkbox custom-control-inline" style="width:30%;"> -->
<!-- 												  <input type="radio" class="custom-control-input" name="fcon" id="fcon2" value="B"> -->
<!-- 												  <label class="custom-control-label" for="fcon2">계획부서별</label> -->
<!-- 												</div> -->

												<!-- Default inline 3-->
												<div class="custom-control custom-checkbox custom-control-inline" style="width:30%;">
												  <input type="radio" class="custom-control-input" name="fcon" id="fcon4" value="D">
												  <label class="custom-control-label" for="fcon4">요청자별</label>
												</div>
											</div>
										</div>
										<div class="col-lg-6">
										    <label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">건수</label>
										    <div class="col-lg-9">
										      <input class="form-control" name="sumCntS" id="sumCntS" type="text" placeholder=""/>
										    </div>
										</div>
									</div>

								</form>
							</div>
						</div>
						<div class="row">
							<div class="col-lg-12">
							    <div id="chartGrid" style="width: 99%; height: 350px; margin: 0 auto"></div>
							</div>
						</div>
						<div class="row">
							<div class="col-lg-12">
								<div class="col-lg-6">
									<div class="panel-body" style="position:grid; height:280px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
									    <div id="st0101List" data-ax5grid="st0101List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_ST0101List', grdNm:'라인별요청집계'}" style="height: 100%;"></div>
									</div>
								</div>
								<div class="col-lg-6">
									<div class="panel-body" style="position:grid; height:280px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
									    <div id="st0101SubList" data-ax5grid="st0101SubList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_ST0101SubList', grdNm:'설비별요청집계'}" style="height: 100%;"></div>
									</div>
								</div>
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