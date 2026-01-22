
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
		<jsp:param value="작업결과서" name="title"/>
    </jsp:include>

	<!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

	<!-- Bootstrap datetimepicker -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap-datetimepicker.css" rel="stylesheet"></ut:link>
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/moment/moment.js"></ut:script>

    <!-- Common : Session Info -->
	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- HighChart -->
	<ut:script src="${contextPath}/js/chart/highcharts.js"/>

	<!-- JavaScript Logic 처리 -->
	<ut:script src="${contextPath}/pw/jsp/kc/KC0201.js"></ut:script>
	<script type="text/javascript">
		var v_woNo = "${param.woNo}";
		var v_orgCd = "${param.orgCd}";
		var v_orgNm = "${param.orgCdDesc}";
		var v_woSts = "${param.woSts}";
	</script>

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

</head>
<body class="  ">
<!--
	Class Name 	: wo0301.jsp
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
								<h5 id="menuPath">정비작업관리 > 작업결과서작성</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary btn-sm" id="wo0301Retrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">woNo</label>
										<div class="col-lg-2-ds">
											<input class="form-control form-control-sm" name="fWoNo" id="fWoNo" type="text"/>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업명</label> <!-- 작업명 -->
										<div class="col-lg-2-ds">
											<input class="form-control form-control-sm" name="fWoNm" id="fWoNm" type="text"/>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업구분</label> <!-- 작업구분 -->
										<div class="col-lg-2-ds">
											<select class="sel_st1" name="fWoTp" id="fWoTp" multiple="multiple"></select>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">수리구분</label> <!-- 수리구분 -->
										<div class="col-lg-2-ds">
											<select class="sel_st1" name="fRepairTp" id="fRepairTp" multiple="multiple"></select>
										</div>
									</div>
									<div class="col-lg-12">
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업자</label>  <!-- 작업자 -->
										<div class="col-lg-2-ds">
											<input class="form-control form-control-sm" name="fUserId" id="fUserId" type="text" style="display:inline-block;width:40%;" ondblclick="inputDbclick('fUserNm');"/>
											<a id="fuserBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
											<input class="form-control form-control-sm" name="fUserNm" id="fUserNm" type="text" readonly="readonly" style="display:inline-block;width:45%;"/>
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
							<div id="toggleId" class="col-lg-12">
								<div class="box ui-sortable-handle">
									<header>
										<div class="icons" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" role="button" aria-expanded="true" aria-controls="#treeListId">
											<i id="toggleBtn" class="fa fa-angle-left"></i>
										</div>
										<div>
											<h5>workResult</h5>
										</div>
									</header>
								</div>
								<div style="position: grid;height:250px; margin-bottom:5px;">
								    <div id="wo0301List" data-ax5grid="wo0301List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_WO0301List', grdNm:'리스트'}" style="height: 100%;"></div>
								</div>
							</div>
							<div id="toggleId" class="col-lg-6">
								<div class="box ui-sortable-handle">
									<header>
										<div class="icons" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" role="button" aria-expanded="true" aria-controls="#treeListId">
											<i id="toggleBtn" class="fa fa-angle-left"></i>
										</div>
										<div>
											<h5>symp</h5>
										</div>
									</header>
								</div>
								<div style="position: grid;height:250px; margin-bottom:5px;">
									<div id="symList" data-ax5grid="symList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_SymList', grdNm:'현상'  }" style="height: 100%;"></div>
								</div>
							</div>
							<div id="toggleId" class="col-lg-6">
								<div class="box ui-sortable-handle">
									<header>
										<div class="icons" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" role="button" aria-expanded="true" aria-controls="#treeListId">
											<i id="toggleBtn" class="fa fa-angle-left"></i>
										</div>
										<div>
											<h5>actionResult</h5>
										</div>
									</header>
								</div>
								<div style="position: grid;height:250px; margin-bottom:5px;">
									<div id="resultList" data-ax5grid="resultList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'}, dsNm:'ds_ResultList', grdNm:'조치내역'  }" style="height: 100%;"></div>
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
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap-datetimepicker.min.js"></ut:script>
</body>
</html>