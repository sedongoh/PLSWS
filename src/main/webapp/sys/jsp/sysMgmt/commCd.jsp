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
		<jsp:param value="공통코드" name="title"/>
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
	<ut:script src="${contextPath}/sys/jsp/sysMgmt/commCd.js"></ut:script>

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
								<h5 id="menuPath">시스템관리 > 시스템관리 > 공통코드</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="commonRefresh">Refresh</button>
										<button type="button" class="btn btn-primary" id="commonSave">save</button>
										<button type="button" class="btn btn-primary" id="commonRetrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">시스템</label>
											<div class="col-lg-6">
												<select class="form-control" name="sysCdS" id="sysCdS"></select>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">업무코드</label>
											<div class="col-lg-6">
												<select class="form-control" name="dutySysCdS" id="dutySysCdS"></select>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-4 col-form-label" style="text-align:right;line-height: 250%;">그룹명</label>
											<div class="col-lg-6">
												<input class="form-control" name="commGrpCdNmS" id="commGrpCdNmS" type="text"/>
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
										<button type="button" class="btn btn-light btn-sm" id="grpAddRowSave">add</button>
										<button type="button" class="btn btn-light btn-sm" id="grpDelRowSave">delete</button>
										<button type="button" class="btn btn-light btn-sm" id="grpCancelBtnSave">cancel</button>
									</div>
								</div>
								<div class="panel-body" style="position:grid; height:300px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="commGrpCdList" data-ax5grid="commGrpCdList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_CommGrpCdList', grdNm:'코드 그룹 리스트'  }" style="height: 100%;"></div>
								</div>
							</div>
						</div>

						<div class="row">
							<div class="col-lg-12">
								<div class="box" id="buttonBox">
									<div class="" style="text-align:right;">
<!-- 										<button type="button" class="btn btn-light btn-sm" id="cdAutoSort">Auto Sort</button> -->
										<button type="button" class="btn btn-light btn-sm" id="cdAddRowSave">add</button>
										<button type="button" class="btn btn-light btn-sm" id="cdDelRowSave">delete</button>
										<button type="button" class="btn btn-light btn-sm" id="cdCancelBtnSave">cancel</button>
									</div>
								</div>
								<div class="panel-body" style="position:grid; height:300px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="commCdList" data-ax5grid="commCdList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_CommCdList', grdNm:'공통 코드 리스트'  }" style="height: 100%;"></div>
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