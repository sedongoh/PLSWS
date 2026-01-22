<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library  -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="업체관리" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/co/CO0401.js"></ut:script>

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
								<h5 id="menuPath">공통관리 > 업체</h5>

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
							            <div class="col-lg-6">
										    <label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">업체</label>
										    <div class="col-lg-4">
										      <input class="form-control" name="tradeNmS" id="tradeNmS" type="text" style=""/>
										    </div>
										</div>
										<div class="col-lg-6">
											<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">업체구분</label>
											<div class="col-lg-4">
												<select class="form-control" name="tradeDivS" id="tradeDivS"></select>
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
										<h5>거레처</h5>
										<div class="" style="text-align:right;">
											<button type="button" class="btn btn-light btn-sm" id="addRowSave">add</button>
<!-- 											<button type="button" class="btn btn-light btn-sm" id="delRowSave">delete</button> -->
											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
										</div>
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:350px;   padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="tradeList" data-ax5grid="tradeList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_TradeList', grdNm:'업체리스트'  }" style="height: 100%;"></div>
								</div>


								<div class="box" style="padding:10px 0px;">
									<div class="row">
										<form id="tradeForm" action="" >
											<div class="col-lg-12">
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">업체구분</label>
													<div class="col-lg-7">
														<select class="form-control" name="tradeDiv" id="tradeDiv"></select>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">업체코드</label>
													<div class="col-lg-7">
														<input class="form-control" name="tradeCd" id="tradeCd" type="text" style="width:100%;" readonly />
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">업체명</label>
													<div class="col-lg-7">
														<input class="form-control" name="tradeNm" id="tradeNm" type="text"/>
													</div>
												</div>
											</div>

											<div class="col-lg-12">
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">단축명</label>
													<div class="col-lg-7">
														<input class="form-control" name="tradeSnm" id="tradeSnm" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">영문명</label>
													<div class="col-lg-7">
														<input class="form-control" name="tradeEnm" id="tradeEnm" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">거래시작일</label>
													<div class="col-lg-7">
														<input class="form-control" name="tradeStartYmd" id="tradeStartYmd" type="text"/>
													</div>
												</div>
											</div>


											<div class="col-lg-12">
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">대표자명</label>
													<div class="col-lg-7">
														<input class="form-control" name="presidentNm" id="presidentNm" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">대표전화</label>
													<div class="col-lg-7">
														<input class="form-control" name="telNo" id="telNo" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">대표이메일</label>
													<div class="col-lg-7">
														<input class="form-control" name="email" id="email" type="text"/>

													</div>
												</div>
											</div>

											<div class="col-lg-12">
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">담당자명</label>
													<div class="col-lg-7">
														<input class="form-control" name="manageNm" id="manageNm" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">담당자전화</label>
													<div class="col-lg-7">
														<input class="form-control" name="manageTelNo" id="manageTelNo" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">담당자이메일</label>
													<div class="col-lg-7">
														<input class="form-control" name="manageEmail" id="manageEmail" type="text"/>
													</div>
												</div>
											</div>

											<div class="col-lg-12">
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">사업자번호</label>
													<div class="col-lg-7">
														<input class="form-control" name="businessNo" id="businessNo" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">법인번호</label>
													<div class="col-lg-7">
														<input class="form-control" name="corporateNo" id="corporateNo" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">팩스번호</label>
													<div class="col-lg-7">
														<input class="form-control" name="faxNo" id="faxNo" type="text"/>
													</div>
												</div>
											</div>

											<div class="col-lg-12">
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">우편번호</label>
													<div class="col-lg-7">
														<input class="form-control" name="postNo" id="postNo" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">주소</label>
													<div class="col-lg-7">
														<input class="form-control" name="addr" id="addr" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">거래유무</label>
													<div class="col-lg-7">
														<select class="form-control" name="useYn" id="useYn"></select>
													</div>
												</div>
											</div>

											<div class="col-lg-12">
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">대표URL</label>
													<div class="col-lg-7">
														<input class="form-control" name="tradeUrl" id="tradeUrl" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">업태</label>
													<div class="col-lg-7">
														<input class="form-control" name="businessType" id="businessType" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">업종</label>
													<div class="col-lg-7">
														<input class="form-control" name="businessCls" id="businessCls" type="text"/>
													</div>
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