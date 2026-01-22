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
		<jsp:param value="스펙코드작성" name="title"/>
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
	<ut:script src="${contextPath}/pw/jsp/co/CO0101.js"></ut:script>


	<style>
		.col-form-label { padding: 0px; }
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: CO0101.jsp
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
								<h5 id="menuPath">공통업무 > 스펙코드작성</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
<!-- 										<button type="button" class="btn btn-primary btn-sm" id="commonTemp">Temp</button> -->
<!-- 										<button type="button" class="btn btn-primary btn-sm" id="commonReg">RegExp</button> -->
										<button type="button" class="btn btn-primary btn-sm" id="commonSave">save</button>
										<button type="button" class="btn btn-primary btn-sm" id="commonRetrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">설비종류</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="eqTpS" id="eqTpS" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">스펙명</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="specNmS" id="specNmS" type="text"/>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">항목명</label>
											<div class="col-lg-9">
												<input class="form-control form-control-sm" name="specDescS" id="specDescS" type="text"/>
											</div>
										</div>

									</div>
								</form>
							</div>
						</div>

						<div class="row">
							<div class="col-lg-4">
								<div class="box ui-sortable-handle">
									<header>
										<h5>스펙</h5>
										<div class="toolbar">
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="grpAddRowSave" style="margin-right: 10px;">add</button>
												<button type="button" class="btn btn-light btn-sm" id="grpDelRowSave" style="margin-right: 10px;">delete</button>
												<button type="button" class="btn btn-light btn-sm" id="grpCancelBtnSave">cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div style="position: grid;height:665px;">
								    <div id="co0101MList" data-ax5grid="co0101MList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_CO0101MList', grdNm:'스펙 리스트' }" style="height: 100%;"></div>
								</div>
							</div>
							<div class="col-lg-8">
								<div class="box ui-sortable-handle">
									<header>
										<h5>스펙상세</h5>
										<div class="toolbar">
											<div class="" style="text-align:right;">
												<button type="button" class="btn btn-light btn-sm" id="cdAddRowSave" style="margin-right: 10px;">add</button>
												<button type="button" class="btn btn-light btn-sm" id="cdDelRowSave" style="margin-right: 10px;">delete</button>
												<button type="button" class="btn btn-light btn-sm" id="cdCancelBtnSave">cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div style="position: grid;height:665px;">
								    <div id="co0101DList" data-ax5grid="co0101DList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_CO0101DList', grdNm:'스펙상세 리스트'  }" style="height: 100%;"></div>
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