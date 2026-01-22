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
		<jsp:param value="작업완료현황리스트" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/wo/WO1001.js"></ut:script>

	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">

	</script>

	<style>
		.col-form-label { padding: 0px; width:5%; }
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: WO1001.jsp
	Description : 작업완료현황 조회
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
								<h5 id="menuPath">작업관리 > 작업완료현황</h5>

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
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">사업부</label>
										<div class="col-lg-2">
											<select class="sel_st1" name="fPlantCode" id="fPlantCode" multiple="multiple"></select>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">사업장</label>
										<div class="col-lg-2">
											<select class="sel_st1" name="fFactoryCode" id="fFactoryCode" multiple="multiple"></select>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업일</label>
										<div class="col-lg-3">
											<div class="input-group" data-ax5picker="basic1">
									            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fworkStartYmd" name="fworkStartYmd">
									            <span class="input-group-addon">~</span>
									            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fworkEndYmd" name="fworkEndYmd">
									            <span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
									        </div>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">생성구분</label>
										<div class="col-lg-2">
											<select class="sel_st1" name="fwoDiv" id="fwoDiv" multiple="multiple"></select>
										</div>
									</div>
									<div class="col-lg-12">
										<!-- <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">W/O No</label>
										<div class="col-lg-2">
											<input class="form-control form-control-sm" name="fwoNo" id="fwoNo" type="text"/>
										</div> -->
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%">수리구분</label>
										<div class="col-lg-2">
											<select class="sel_st1" name="frepairTp" id="frepairTp" multiple="multiple"></select>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%">작업상태</label>
										<div class="col-lg-2">
											<select class="sel_st1" name="fwoSts" id="fwoSts" multiple="multiple"></select>
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비라인</label>
										<div class="col-lg-2">
											<select class="sel_st1" name="flineCd" id="flineCd" multiple="multiple"></select>
										</div>
										<!-- <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
										<div class="col-lg-3">
											<input class="form-control form-control-sm" name="feqNo" id="feqNo" type="text" style="display:inline-block;width:40%;" ondblclick="inputDbclick('feqNm');"/>
											<a id="feqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
											<input class="form-control form-control-sm" name="feqNm" id="feqNm" type="text" readonly="readonly" style="display:inline-block;width:52%;" ondblclick="inputDbclick('feqNo');"/>
										</div> -->
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업구분</label>
										<div class="col-lg-2">
											<select class="sel_st1" name="fwoTp" id="fwoTp" multiple="multiple"></select>
										</div>
									</div>
								</form>
							</div>
						</div>

						<div class="row">
							<div class="col-lg-12">
								<div class="box ui-sortable-handle">
									<header>
										<h5>작업현황리스트</h5>
										<div class="toolbar">
										</div>
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:620px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="wo1001List" data-ax5grid="wo1001List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_WO1001List', grdNm:'작업완료현황리스트'}" style="height: 100%;"></div>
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