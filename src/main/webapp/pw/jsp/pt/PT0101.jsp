<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library  -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="자재마스터" name="title"/>
		<jsp:param value="popup" name="type"/>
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
 	<ut:script src="${contextPath}/pw/jsp/pt/PT0101.js"></ut:script>

	<!-- HTTP Request Parameter  -->
	<script type="text/javascript">
	</script>

	<style>
		.col-form-label { padding: 0px; font-size: 13px;}
		.padding-side-0 { padding-right: 0px; padding-left: 0px; margin-top: 5px; }
		.form-control { font-weight: bold; font-size: 12px;}
	</style>


</head>
<body class="  ">
<!--
	Class Name 	: PT0101.jsp
	Description : Spare Management - Add / Delete / Cancel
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
								<h5 id="menuPath">자재관리 > 자재마스터</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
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
										<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">plantCode</label> <!-- 사업부 -->
									    <div class="col-lg-2">
									      <select class="form-control" id="plantCodeS" name="plantCodeS"></select>
									    </div>
									    <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">factoryCode</label> <!-- 사업장 -->
									    <div class="col-lg-2">
									      <select class="sel_st1" name="factoryCodeS" id="factoryCodeS" multiple="multiple"></select>
									    </div>
									    <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">material</label><!-- 자재 -->
									    <div class="col-lg-2">
									      <input class="form-control" name="partNmS" id="partNmS" type="text" style="" placeholder="codeOrName"/>
									    </div>
									    <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">수량관리품</label> <!-- 자재상태 -->
									    <div class="col-lg-2">
									      <select class="sel_st1" name="partStsS" id="partStsS" multiple="multiple"></select>
									    </div>
									</div>
									<div class="col-lg-12">
									    <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">spec</label><!-- 규격 -->
									    <div class="col-lg-2">
									      <input class="form-control" name="specS" id="specS" type="text"/>
									    </div>

									    <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">materialTp</label> <!-- 자재유형 -->
									    <div class="col-lg-2">
									      <select class="sel_st1" name="materialTpS" id="materialTpS" multiple="multiple"></select>
									    </div>

									    <label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">관리품/비관리품</label> <!-- 자재종류 -->
									    <div class="col-lg-2">
									      <select class="sel_st1" name="partTypeCdS" id="partTypeCdS" multiple="multiple"></select>
									    </div>
									</div>
								</form>
							</div>
						</div>

						<div class="row">
							<div class="col-lg-12">
								<div class="box ui-sortable-handle">
									<header>
										<h5>material</h5>
										<div class="" style="text-align:right;">
<!-- 											<button type="button" class="btn btn-light btn-sm" id="addRowSave">add</button> -->
<!-- 											<button type="button" class="btn btn-light btn-sm" id="delRowSave">delete</button> -->
											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
										</div>
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:440px;   padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="pt0101mList" data-ax5grid="pt0101mList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_PT0101MList', grdNm:'자재리스트'  }" style="height: 100%;"></div>
								</div>


								<div class="box" style="padding:10px 0px;">
									<div class="row">
										<form id="pt0101mForm" action="" >
											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">plantCode</label>
												<div class="col-lg-3">
													<select class="form-control" name="plantCode" id="plantCode"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">factoryCode</label>
												<div class="col-lg-3">
													<select class="form-control" name="factoryCode" id="factoryCode"></select>
												</div>

												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">materialTp</label>
												<div class="col-lg-3">
													<select class="form-control" name="materialTp" id="materialTp"></select>
												</div>
											</div>
											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">partCd</label>
												<div class="col-lg-3">
													<input class="form-control" name="partCd" id="partCd" type="text"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">partNm</label>
												<div class="col-lg-3">
													<input class="form-control" name="partNm" id="partNm" type="text"/>
												</div>
											</div>
											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">largeTypeCd</label>
												<div class="col-lg-3">
													<select class="form-control" name="largeTypeCd" id="largeTypeCd"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">middleTypeCd</label>
												<div class="col-lg-3">
													<select class="form-control" name="middleTypeCd" id="middleTypeCd"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">smallTypeCd</label>
												<div class="col-lg-3">
													<select class="form-control" name="smallTypeCd" id="smallTypeCd"></select>
												</div>
											</div>

											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">spec</label>
												<div class="col-lg-3">
													<input class="form-control" name="spec" id="spec" type="text"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">partTypeCd</label>
												<div class="col-lg-3">
													<select class="form-control" name="partTypeCd" id="partTypeCd"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">unitCd</label>
												<div class="col-lg-3">
													<input class="form-control" name="unitCd" id="unitCd" type="text"/>
												</div>
											</div>

											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">unitCost</label>
												<div class="col-lg-3">
													<input class="form-control" name="unitCost" type="text" onkeypress="return isNumberKey(event)" onkeyup="return delHangle(event)" style="display:inline-block; width:55%; text-align: right;"/>
													<select class="form-control" name="currencyCd" style="display:inline-block; width:40%;"></select>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">modelNo</label>
												<div class="col-lg-3">
													<input class="form-control" name="modelNo" id="modelNo" type="text"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">partSts</label>
												<div class="col-lg-3">
													<select class="form-control" name="partSts" id="partSts"></select>
												</div>

											</div>

											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">min</label>
												<div class="col-lg-3">
													<input class="form-control" name="minStockQty" id="minStockQty" type="text" onkeypress="return isNumberKey(event)" onkeyup="return delHangle(event)" style="text-align: right;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">max</label>
												<div class="col-lg-3">
													<input class="form-control" name="maxStockQty" id="maxStockQty" type="text" onkeypress="return isNumberKey(event)" onkeyup="return delHangle(event)" style="text-align: right;"/>
												</div>
											</div>

											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">manufacturer</label>
												<div class="col-lg-3">
													<input class="form-control form-control-sm" name="manufacturer" id="manufacturer" type="text" style="display:inline-block; width:90%; "/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">deliveryPeriod</label>
												<div class="col-lg-3">
													<input class="form-control" name="deliveryPeriod" id="deliveryPeriod" type="text" onkeypress="return isNumberKey(event)" onkeyup="return delHangle(event)" style="text-align: right;"/>
												</div>
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">useYn</label>
												<div class="col-lg-3">
													<select class="form-control" name="useYn" id="useYn"></select>
												</div>
											</div>

											<div class="col-lg-12 padding-side-0">
												<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">비고</label>
												<div class="col-lg-11">
													<input class="form-control" name="cmmnt" id="cmmnt" type="text"/>
												</div>
											</div>
										</form>
									</div>
								</div>
							</div>
						</div>
					</div><!-- // contents -->
				</div><!-- // contents -->
			</div><!-- // contents -->
		</div><!-- // contents -->
	</div><!-- // body -->
</body>
</html>