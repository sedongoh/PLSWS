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
		<jsp:param value="연간휴일 지정" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/mt/MT0301.js"></ut:script>

	<!-- HTTP Request Parameter  -->
	<script type="text/javascript">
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
								<h5 id="menuPath">예방정비관리 > 연간휴일지정</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="formSave">save</button>
										<button type="button" class="btn btn-primary" id="formRetrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box ui-sortable-handle">
							<header>
								<h5>연간휴일(CHECK BOX에 CHECK된 항목이 휴일지정)</h5>
								<div class="toolbar">
									<div class="" style="text-align:right;">
										<button type="button" class="btn btn-light btn-sm" id="addBtnSave">add</button>
										<button type="button" class="btn btn-light btn-sm" id="delBtnSave">delete</button>
										<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
									</div>
								</div>
							</header>
						</div>

						<div class="row">
							<div class="col-lg-12">
								<div class="panel-body" style="position:grid; height:290px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="mt0301List" data-ax5grid="mt0301List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_MT0301List', grdNm:'연간휴일 지정'}" style="height: 100%;"></div>
								</div>
							</div>
						</div>

						<div class="box ui-sortable-handle">
							<header>
								<h5>연간휴일상세</h5>
								<div class="toolbar">
									<div class="" style="text-align:right;">
										<button type="button" class="btn btn-light btn-sm" id="addSubBtnSave">add</button>
										<button type="button" class="btn btn-light btn-sm" id="delSubBtnSave">delete</button>
										<button type="button" class="btn btn-light btn-sm" id="cancelSubBtnSave">cancel</button>
									</div>
								</div>
							</header>
						</div>
						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">휴일 지정</label>
											<div class="col-lg-8">
												<input class="form-control form-control-sm" name="holYear" id="holYear" type="text" style="display:inline-block;width:30%;"/>
												<label for="holYear"><i class="far fa-calendar-alt" style="cursor:pointer;"></i></label>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>
						<div class="row">
							<div class="col-lg-12">
								<div class="panel-body" style="position:grid; height:300px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="mt0301Sub01List" data-ax5grid="mt0301Sub01List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_MT0301Sub01List', grdNm:'연간휴일 지정 상세'}" style="height: 100%;"></div>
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