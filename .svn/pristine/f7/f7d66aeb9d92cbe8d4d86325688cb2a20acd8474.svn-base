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
		<jsp:param value="제품관리" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/pt/PT1901.js"></ut:script>

	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">
// 		var orderCd = ${param.orderCd};
// 		var orderVer = ${param.orderVer};
	</script>

	<style>
		.col-form-label { padding: 0px; font-size: 13px;}
		.form-control { font-weight: bold; font-size: 12px;}
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: PT1901.jsp
	Description : 품목정보 - Add / Delete / Cancel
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
								<h5 id="menuPath">자재관리 > 제품관리</h5>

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
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">plantCode</label>
									    <div class="col-lg-2">
									      <select class="form-control" id="plantCodeS" name="plantCodeS"></select>
									    </div>
									    <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">factoryCode</label>
									    <div class="col-lg-2">
									      <select class="sel_st1" name="factoryCodeS" id="factoryCodeS" multiple="multiple"></select>
									    </div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right; line-height: 250%;">제품번호</label>
											<div class="col-lg-9">
												<input class="form-control" name="fitemNm" id="fitemNm" type="text" placeholder="codeOrName"/>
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
										<div>
											<h5>품목리스트</h5>
										</div>
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:380px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="pt1901List" data-ax5grid="pt1901List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_PT1901List', grdNm:'제품관리 리스트'}" style="height: 100%;"></div>
								</div>
								<form id="pt1901Form" action="" >
									<div class="col-lg-12" style="margin-top:10px;">
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">제품코드</label>
										<div class="col-lg-3">
											<input class="form-control" name="itemId" id="itemId" type="text" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">제품명</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="itemNm" id="itemNm" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">자재그룹</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="matGrpCd" id="matGrpCd" disabled="disabled" readonly="readonly" />
										</div>
									</div>
									<div class="col-lg-12">
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">자재유형</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="matTpCd" id="matTpCd" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">크기/치수</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="itemSpec" id="itemSpec" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">재고단위코드</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="matUnitCd" id="matUnitCd" disabled="disabled" readonly="readonly" />
										</div>
									</div>
									<div class="col-lg-12">
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">형상번호</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="prodStepId" id="prodStepId" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">설계도면번호</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="validDrawNo" id="validDrawNo" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">대표 Brand 코드</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="primaryBandCd" id="primaryBandCd" disabled="disabled" readonly="readonly" />
										</div>
									</div>
									<div class="col-lg-12">
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">대표 Platform 코드</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="primaryPlatformCd" id="primaryPlatformCd" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">대표 Program 코드</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="primaryPgmCd" id="primaryPgmCd" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">대표 Model 코드</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="primaryModelCd" id="primaryModelCd" disabled="disabled" readonly="readonly" />
										</div>
									</div>
									<div class="col-lg-12">
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">평가클래스 </label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="evalClassCd" id="evalClassCd" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">조달유형</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="procurementTpCd" id="procurementTpCd" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">재질코드</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="matSymbolCd" id="matSymbolCd" disabled="disabled" readonly="readonly" />
										</div>
									</div>
									<div class="col-lg-12">
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">품목 분류 (레벨1)</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="item1" id="item1" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">품목 분류 (레벨2)</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="item2" id="item2" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">품목 분류 (레벨3)</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="item3" id="item3" disabled="disabled" readonly="readonly" />
										</div>
									</div>
									<div class="col-lg-12">
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">중량단위 코드</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="weightUnit" id="weightUnit" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">구ERP품번</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="oldItemId" id="oldItemId" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">순 중량</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="netWeight" id="netWeight" disabled="disabled" readonly="readonly" />
										</div>
									</div>
									<div class="col-lg-12">
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">사용유무</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="useYn" id="useYn" disabled="disabled" readonly="readonly" />
										</div>
										<label class="col-lg-1 col-form-label" style="text-align:right; line-height: 250%;">비고</label>
										<div class="col-lg-3">
											<input class="form-control editInput" name="remark" id="remark" disabled="disabled" readonly="readonly" />
										</div>
									</div>

								</form>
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