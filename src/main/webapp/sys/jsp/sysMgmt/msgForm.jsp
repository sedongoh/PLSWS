<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!--IE Compatibility modes-->
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <!--Mobile first-->
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <!-- The above 3 meta tags *must* come first in the head; any other head content must come *after* these tags -->
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="메시지" name="title"/>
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

	<!-- JavaScript Logic  -->
	<ut:script src="${contextPath}/sys/jsp/sysMgmt/msgForm.js"></ut:script>

	<!-- HTTP Request Parameter  -->
	<script type="text/javascript">
	</script>


</head>
<body class="  ">
<!--
	Class Name 	: sysCd.jsp
	Description : System Code Management - System Inside Using System Code Addition/Delete.
 -->
	<!--right-->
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
								<h5 id="menuPath">시스템관리 > 시스템관리 > 메시지</h5>
								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="msgFormRefresh">Refresh</button>
										<button type="button" class="btn btn-primary" id="msgFormSave">save</button>
										<button type="button" class="btn btn-primary" id="msgFormRetrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-3">
											<label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">시스템</label>
											<div class="col-lg-6">
												<select class="form-control" name="sysCdS" id="sysCdS"></select>
											</div>
										</div>
										<div class="col-lg-3">
											<label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">언어</label>
											<div class="col-lg-6">
												<select class="form-control" name="loclCdS" id="loclCdS"></select>
											</div>
										</div>
										<div class="col-lg-3">
											<label class="col-lg-6 col-form-label" style="text-align:right;line-height: 250%;">메시지 ID</label>
											<div class="col-lg-6">
												<input class="form-control" name="msgIdS" id="msgIdS" type="text"/>
											</div>
										</div>
										<div class="col-lg-3">
											<label class="col-lg-6 col-form-label" style="text-align:right;line-height: 250%;">메시지명</label>
											<div class="col-lg-6">
												<input class="form-control" name="msgNmS" id="msgNmS" type="text"/>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>

						<div class="row">
							<div class="col-lg-12">
								<div class="box">
									<div class="" style="text-align:right;">
										<button type="button" class="btn btn-light btn-sm" id="addRowSave">add</button>
										<button type="button" class="btn btn-light btn-sm" id="delRowSave">delete</button>
										<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
										<button type="button" class="btn btn-light btn-sm" id="transBtnSave">번역</button>
									</div>
								</div>
								<div class="panel-body" style="position:grid; height:645px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="msgFormList" data-ax5grid="msgFormList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_MsgFormList', grdNm:'메시지 리스트'  }" style="height: 100%;"></div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	<!--//right-->
</body>
</html>