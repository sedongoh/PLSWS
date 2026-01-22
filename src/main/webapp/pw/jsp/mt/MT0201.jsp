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
		<jsp:param value="예방정비일정생성" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/mt/MT0201.js"></ut:script>
	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">
		var v_pmNo = "${param.pmNo}";
	</script>

	<style>
		.col-form-label { padding: 0px; font-size: 13px;}
		.form-control { font-weight: bold; font-size: 12px;}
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
								<h5 id="menuPath">예방정비관리 > 예방정비일정생성</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="formRetrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>
						<div class="box" style="padding-top: 1%;">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">planYmd</label>	<!-- 계획작업기간 -->
											<div class="col-lg-9">
												<div class="input-group" data-ax5picker="basic">
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fStartDate" name="fStartDate" readonly="readonly">
										            <span class="input-group-addon">~</span>
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="fEndDate" name="fEndDate" readonly="readonly">
										            <span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
										        </div>
											</div>
										</div>

										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">pmNo</label>		<!-- 정비번호 -->
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fpmNo" id="fpmNo" type="text" style="display:inline-block;width:40%;" placeholder="PM No"/>
												<input class="form-control form-control-sm" name="fpmNm" id="fpmNm" type="text" style="display:inline-block;width:58%;" placeholder="정비명"/>
											</div>
										</div>
									</div>

									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">eqNo</label>		<!-- 설비번호 -->
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="feqNo" id="feqNo" type="text" style="display:inline-block;width:40%;" ondblclick="inputDbclick('feqNm');"/>
												<a id="feqNoBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="feqNm" id="feqNm" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
												<input name="fchildYn"  id="fchildYn" type="checkbox" value="Y"><label for="fchildYn" style="font-weight: normal;">하위폴더포함</label>
											</div>
										</div>

										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">chkOrg</label>	<!-- 점검부서 -->
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="forgCd" id="forgCd" type="text" style="display:inline-block;width:40%;" ondblclick="inputDbclick('forgNm');"/>
												<a id="forgCdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control form-control-sm" name="forgNm" id="forgNm" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
											</div>
										</div>

										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">cycle</label>		<!-- 주기 -->
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="fcycleCd" id="fcycleCd" type="text" style="display:inline-block;width:40%;"/>
												<select class="form-control" name="fcycleTp" id="fcycleTp" style="display:inline-block;width:58%;"></select>
											</div>
										</div>
									</div>

								</form>
							</div>
						</div>
						<div class="box ui-sortable-handle">
							<header>
								<h5>pmSchedule</h5>
								<div class="toolbar">
									<div class="" style="text-align:right;width: 550px;">
										<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 100%;margin-top: 8px;border-left-width: 30px;padding-left: 0px;margin-left: 60px;">변경일수</label>
										<input class="form-control form-control-sm" name="moveDays" id="moveDays" type="text" style="text-align:center;display:inline-block;width:20%;font-weight: bold;">
	<!-- 									<button type="button" class="btn btn-light btn-sm" id="moveDayMinus">계획일(-1일)변경</button> -->
	<!-- 									<button type="button" class="btn btn-light btn-sm" id="moveDayPlus">계획일(+1일)변경</button> -->
										<button type="button" class="btn btn-light btn-sm" id="moveDayPlus" style="font-weight: bold;">( + ) 변경</button>
										<button type="button" class="btn btn-light btn-sm" id="moveDayMinus" style="font-weight: bold;">( - ) 변경</button>
										<button type="button" class="btn btn-light btn-sm" id="createRowSave">createSchedule</button>
									</div>
								</div>
							</header>
						</div>
						<div class="row">
							<div class="col-lg-12">
								<div class="panel-body" style="position:grid; height:570px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="mt0201List" data-ax5grid="mt0201List" data-ax5grid-config="{ showLineNumber: false, showRowSelector: true, autowidth:true, sortable: true, header: {align:'center'}, dsNm:'ds_MT0201List', grdNm:'점비일정 생성'}" style="height: 100%;"></div>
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