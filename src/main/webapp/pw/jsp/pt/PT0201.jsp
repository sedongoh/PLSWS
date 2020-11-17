<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library  -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="자재재고검색" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/pt/PT0201.js"></ut:script>
	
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
								<h5 id="menuPath">자재관리 > 자재재고검색</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="formSave">저장</button>
										<button type="button" class="btn btn-primary" id="formRetrieve">조회</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">자재코드</label>
											<div class="col-lg-7">
												<input class="form-control" name="partCdS" id="partCdS" type="text" style="width:100%;"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">자재명</label>
											<div class="col-lg-7">
												<input class="form-control" name="partNmS" id="partNmS" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">자재그룹</label>
											<div class="col-lg-7">
												<select class="form-control" name="ptGroupS" id="ptGroupS"></select>
											</div>
										</div>
									</div>

									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">제조사</label>
											<div class="col-lg-7">
												<input class="form-control" name="ptVndrCdS" id="ptVndrCdS" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">모델번호</label>
											<div class="col-lg-7">
												<input class="form-control" name="modelNoS" id="modelNoS" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">스펙</label>
											<div class="col-lg-7">
												<input class="form-control" name="partSpecNmS" id="partSpecNmS" type="text"/>
											</div>
										</div>
									</div>

									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">사용유무</label>
											<div class="col-lg-7">
												<select class="form-control" name="useYnS" id="useYnS"></select>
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
										<h5>재고리스트</h5>
<!-- 										<div class="" style="text-align:right;"> -->
<!-- 											<button type="button" class="btn btn-light btn-sm" id="addRowSave">Add</button> -->
<!-- 											<button type="button" class="btn btn-light btn-sm" id="delRowSave">Delete</button> -->
<!-- 											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">Cancel</button> -->
<!-- 										</div> -->
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:580px;   padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="pt0201mList" data-ax5grid="pt0201mList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_PT0201MList', grdNm:'창고코드리스트'  }" style="height: 100%;"></div>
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