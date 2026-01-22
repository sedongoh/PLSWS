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
		<jsp:param value="수신문서" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/af/AF0301.js"></ut:script>

	<!-- HTTP Request Parameter  -->
	<script type="text/javascript">
		var v_flowSts = "${param.flowSts}";
		var v_apprDiv = "${param.apprDiv}";
		var v_flowTran = "${param.flowTran}";
	</script>

	<style>
		.col-form-label { padding: 0px; }
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: AF0301.jsp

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
								<h5 id="menuPath">결재관리 > 수신문서</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="af0301Confirm">확인</button>
										<button type="button" class="btn btn-primary" id="af0301Retrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">결재번호</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fApprNo" id="fApprNo" type="text"/>
											</div>
										</div>

										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">제목</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fApprNm" id="fApprNm" type="text"/>
											</div>
										</div>

										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">결재상태</label>
											<div class="col-lg-9">
												<select class="sel_st1" name="fApprSts" id="fApprSts" multiple="multiple"></select>
											</div>
										</div>

									</div>
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">확인 일자</label>
											<div class="col-lg-9">
												<div class="input-group" data-ax5picker="basic">
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="apprConfirmStartYmd" name="apprConfirmStartYmd">
										            <span class="input-group-addon">~</span>
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="apprConfirmEndYmd" name="apprConfirmEndYmd">
										            <span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
										        </div>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">기안 일자</label>
											<div class="col-lg-9">
												<div class="input-group" data-ax5picker="basic2">
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="apprStartYmd" name="apprStartYmd">
										            <span class="input-group-addon">~</span>
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="apprEndYmd" name="apprEndYmd">
										            <span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
										        </div>
											</div>
										</div>

										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">결재종류</label>
											<div class="col-lg-9">
												<select class="sel_st1" name="fApprTp" id="fApprTp" multiple="multiple"></select>
											</div>
										</div>
									</div>
									<div class="col-lg-12">
										<div class="col-lg-4">
											<div class="col-lg-3">
											</div>
											<div class="col-lg-9" style="display: flex; line-height: 250%;">
												<div class="custom-control custom-checkbox custom-control-inline" style="width:25%;">
												  <input type="radio" class="custom-control-input" name="fCheckR" id="fCheckR1" value="N" checked="checked">
												  <label class="custom-control-label" for="fCheckR1">미확인</label>
												</div>

												<!-- Default inline 2-->
												<div class="custom-control custom-checkbox custom-control-inline" style="width:20%;">
												  <input type="radio" class="custom-control-input" name="fCheckR" id="fCheckR2" value="Y">
												  <label class="custom-control-label" for="fCheckR2">확인</label>
												</div>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">문서번호</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fDutyNo" id="fDutyNo" type="text"/>
											</div>
										</div>
									</div>
<!-- 									<div class="col-lg-12"> -->
<!-- 										<div class="col-lg-4"> -->
<!-- 											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">결재구분</label> -->
<!-- 											<div class="col-lg-9"> -->
<!-- 												<select class="sel_st1" name="fApprDiv" id="fApprDiv" multiple="multiple"></select> -->
<!-- 											</div> -->
<!-- 										</div> -->

<!-- 										<div class="col-lg-4"> -->
<!-- 											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">결재처리구분</label> -->
<!-- 											<div class="col-lg-9"> -->
<!-- 												<select class="sel_st1" name="fFlowSts" id="fFlowSts" multiple="multiple"></select> -->
<!-- 											</div> -->
<!-- 										</div> -->

<!-- 										<div class="col-lg-4"> -->
<!-- 											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">결재진행상태</label> -->
<!-- 											<div class="col-lg-9"> -->
<!-- 												<select class="sel_st1" name="fFlowTran" id="fFlowTran" multiple="multiple"></select> -->
<!-- 											</div> -->
<!-- 										</div> -->

<!-- 									</div> -->
								</form>
							</div>
						</div>

						<div class="row">
							<div class="col-lg-12">
								<div class="box ui-sortable-handle">
									<header>
										<h5>수신문서</h5>
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:330px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="af0301List" data-ax5grid="af0201List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_AF0201List', grdNm:'문서리스트' }" style="height: 100%;"></div>
								</div>
							</div>
							<div class="col-lg-6">
								<div class="box">
									<div class="row">
										<form id="af0301Form" action="" >
											<div class="col-lg-12">
												<div class="col-lg-2">
													<label class="col-form-label" style="text-align:right;line-height: 250%;">결재 번호</label>
												</div>
												<div class="col-lg-4">
													<input class="form-control" name="apprNo" id="apprNo" type="text" style="width:100%" readonly="readonly" disabled="disabled"/>
												</div>
												<div class="col-lg-2">
													<label class="col-form-label" style="text-align:right;line-height: 250%;">결재상태</label>
												</div>
												<div class="col-lg-4">
													<select class="form-control form-control-sm" name="apprSts" id="apprSts" readonly="readonly" disabled="disabled"></select>
												</div>
											</div>
											<div class="col-lg-12">
												<div class="col-lg-2">
													<label class="col-form-label" style="text-align:right;line-height: 250%;">제목</label>
												</div>
												<div class="col-lg-10">
													<input class="form-control" name="title" id="title" type="text" style="width:100%" readonly="readonly" disabled="disabled"/>
												</div>
											</div>
											<div class="col-lg-12">
												<div class="col-lg-2">
													<label class="col-form-label" style="text-align:right;line-height: 250%;">결재 종류</label>
												</div>
												<div class="col-lg-4">
													<select class="form-control form-control-sm" name="apprTp" id="apprTp" readonly="readonly" disabled="disabled"></select>
												</div>
												<div class="col-lg-2">
													<label class="col-form-label" style="text-align:right;line-height: 250%;">문서번호</label>
												</div>
												<div class="col-lg-4">
													<input class="form-control" name="dutyNo" id="dutyNo" type="text" style="width:100%" readonly="readonly" disabled="disabled"/>
												</div>
											</div>
											<div class="col-lg-12">
												<div class="col-lg-2">
													<label class="col-form-label" style="text-align:right;line-height: 250%;">비고</label>
												</div>
												<div class="col-lg-10">
													<textarea class="form-control col-sm-5" rows="2" name="cmmnt" id="cmmnt" readonly="readonly"/></textarea>
												</div>
											</div>
										</form>
									</div>
								</div>
							</div>
							<div class="col-lg-6">
								<div class="panel-body" style="position:grid; height:250px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="af0301SubList" data-ax5grid="af0301SubList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_AF0301SubList', grdNm:'결재정보'}" style="height: 100%;"></div>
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