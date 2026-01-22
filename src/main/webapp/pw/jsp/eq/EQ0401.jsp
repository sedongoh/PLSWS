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
		<jsp:param value="기술문서작성" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/eq/EQ0401.js"></ut:script>
	<style>
		.col-form-label { padding: 0px; font-size: 13px;}
		.padding-side-0 { padding-right: 0px; padding-left: 0px; margin-top: 5px; }
		.form-control { font-weight: bold; font-size: 12px;}
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: eq0301.jsp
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
								<h5 id="menuPath">설비정보관리 > 기술문서작성</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="kc0201Save">save</button><!-- 저장 -->
										<button type="button" class="btn btn-primary" id="kc0201Retrieve">retrieve</button><!-- 조회 -->
									</nav>
								</div>
							</header>
						</div>
						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">문서ID</label> <!-- 기술문서번호 -->
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="docIdS" id="docIdS" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">문서유형</label><!-- 기술문서명 -->
											<div class="col-lg-9">
												<select class="form-control" name="docTpS" id="docTpS"></select>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">제목</label><!-- 기술문서명 -->
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="docTitleS" id="docTitleS" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">사용유무</label><!-- 기술문서명 -->
											<div class="col-lg-9">
												<select class="form-control" name="useYnS" id="useYnS"></select>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">공유유무</label><!-- 기술문서명 -->
											<div class="col-lg-9">
												<select class="form-control" name="shareYn" id="shareYnS"></select>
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
										<div>
											<h5>techDoc</h5>
										</div>
										<div class="" style="text-align:right;">
											<button type="button" class="btn btn-light btn-sm" id="addRowSave">add</button>
											<button type="button" class="btn btn-light btn-sm" id="delRowSave">delete</button>
											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
										</div>
									</header>
								</div>
								<div style="position: grid;height:310px; margin-bottom:5px;">
								    <div id="kc0201List" data-ax5grid="kc0201List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_EQ0301List', grdNm:'기술문서' }" style="height: 100%;"></div>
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