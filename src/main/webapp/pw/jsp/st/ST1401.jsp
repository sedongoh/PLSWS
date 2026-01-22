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
		<jsp:param value="W/O 현황" name="title"/>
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

	<!--  차크 관련 -->
    <ut:script src="${contextPath}/js/chart/highcharts.js"/>
    <ut:script src="${contextPath}/js/chart/exporting.js"/>

	<!-- JavaScript Logic 처리 -->
	<ut:script src="${contextPath}/pw/jsp/st/ST1401.js"></ut:script>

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
								<h5 id="menuPath">통계현황 > W/O현황</h5>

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
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">조회 기간</label>
										<div class="col-lg-3">
											<div class="input-group" data-ax5picker="basic">
									            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fStartDate" name="fStartDate">
									            <span class="input-group-addon">~</span>
									            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fEndDate" name="fEndDate">
									            <span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
									        </div>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업구분</label>
										<div class="col-lg-3">
											<select class="sel_st1" name="fWoTp" id="fWoTp" multiple="multiple"></select>
										</div>
									</div>
									<div class="col-lg-12">
										<div class="col-lg-5">
											<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">현황종류</label>
											<div class="col-lg-9" style="display: flex; line-height: 250%;">
												<div class="custom-control custom-checkbox custom-control-inline" style="width:30%;">
												  <input type="radio" class="custom-control-input" name="fcon" id="fcon1" value="A">
												  <label class="custom-control-label" for="fcon1">담당자별</label>
												</div>

												<!-- Default inline 2-->
												<div class="custom-control custom-checkbox custom-control-inline" style="width:30%;">
												  <input type="radio" class="custom-control-input" name="fcon" id="fcon2" value="B">
												  <label class="custom-control-label" for="fcon2">요일별</label>
												</div>

												<!-- Default inline 3-->
												<div class="custom-control custom-checkbox custom-control-inline" style="width:20%;">
												  <input type="radio" class="custom-control-input" name="fcon" id="fcon3" value="C">
												  <label class="custom-control-label" for="fcon3">시간별</label>
												</div>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>
						<div id="board1">
							<div class="row">
								<div class="col-lg-12">
								    <div id="chartGrid1" style="width: 99%; height: 350px; margin: 0 auto"></div>
								</div>
							</div>
							<div class="row">
								<div class="col-lg-12">
									<div class="panel-body" style="position:grid; height:300px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
									    <div id="st1401List1" data-ax5grid="st1401List1" data-ax5grid-config="{ showLineNumber: false, showRowSelector: false, autowidth:true, sortable: true, header: {align:'center'}, dsNm:'ds_ST1401List1', grdNm:'담당자별 W/O 현황'}" style="height: 100%;"></div>
									</div>
								</div>
							</div>
						</div>
						<div id="board2" style="display: none;">
							<div class="row">
								<div class="col-lg-12">
								    <div id="chartGrid2" style="width: 99%; height: 350px; margin: 0 auto"></div>
								</div>
							</div>
							<div class="row">
								<div class="col-lg-12">
									<div class="panel-body" style="position:grid; height:300px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
									    <div id="st1401List2" data-ax5grid="st1401List2" data-ax5grid-config="{ showLineNumber: false, showRowSelector: false, autowidth:true, sortable: true, header: {align:'center'}, dsNm:'ds_ST1401List2', grdNm:'요일별 W/O 현황'}" style="height: 100%;"></div>
									</div>
								</div>
							</div>
						</div>
						<div id="board3" style="display: none;">
							<div class="row">
								<div class="col-lg-12">
								    <div id="chartGrid3" style="width: 99%; height: 350px; margin: 0 auto"></div>
								</div>
							</div>
							<div class="row">
								<div class="col-lg-12">
									<div class="panel-body" style="position:grid; height:300px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
									    <div id="st1401List3" data-ax5grid="st1401List3" data-ax5grid-config="{ showLineNumber: false, showRowSelector: false, autowidth:true, sortable: true, header: {align:'center'}, dsNm:'ds_ST1401List3', grdNm:'시간별 W/O 현황'}" style="height: 100%;"></div>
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