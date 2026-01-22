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
		<jsp:param value="레포트작성" name="title"/>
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
	<ut:script src="${contextPath}/sys/jsp/sysMgmt/rptMngCd.js"></ut:script>

	<!-- HTTP Request Parameter  -->
	<script type="text/javascript">
	</script>


	<style>
		.col-form-label { padding: 0px; }
	</style>

</head>
<body class="  ">
<!--
	Class Name 	: CO0301.jsp
	Description : Menu Management - Add / Delete / Cancel
 -->
	<div class="bg-dark dk" id="wrap">
		<div id="contents">
			<div class="inner bg-light lter">

				<div class="row">
					<div class="col-lg-12">
						<div class="box">
							<header>
								<div class="icons">
									<i class="fa fa-th-large"></i>
								</div>
								<h5 id="menuPath">공통업무 > 레포트작성</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary btn-sm" id="rptSave">save</button>
										<button type="button" class="btn btn-primary btn-sm" id="rptRetrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">업무코드</label>
											<div class="col-lg-9">
												<select class="form-control" name="dutyCdS" id="dutyCdS"></select>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">레포트구분</label>
											<div class="col-lg-9">
												<select class="form-control" name="rptDivS" id="rptDivS"></select>
											</div>
										</div>

									</div>
								</form>
							</div>
						</div>

						<div class="row">
							<div class="col-lg-3">
								<div class="box ui-sortable-handle">
									<header>
										<h5>레포트 리스트</h5>
										<div class="toolbar">
											<div class="btn-group">
												<button type="button" class="btn btn-light btn-sm" id="grpAddRowSave" style="margin-right: 10px;">add</button>
												<button type="button" class="btn btn-light btn-sm" id="grpDelRowSave" style="margin-right: 10px;">delete</button>
												<button type="button" class="btn btn-light btn-sm" id="grpCancelBtnSave">cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div style="position: grid;height:600px;">
								    <div id="rptMngHList" data-ax5grid="rptMngHList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
								</div>
							</div>
							<div class="col-lg-9">
								<div class="box">
									<div class="row">
										<form id="rptForm" action="" >
											<div class="col-lg-12">
												<div class="col-lg-1">
													<label class="col-form-label" style="text-align:right;line-height: 250%;">업무명</label>
												</div>
												<div class="col-lg-5">
													<select class="form-control form-control-sm" name="dutyCd" id="dutyCd"></select>
												</div>
												<div class="col-lg-1" style="padding-right:0px;">
													<label class="col-form-label" style="text-align:right;line-height: 250%;">레포트구분</label>
												</div>
												<div class="col-lg-5">
													<select class="form-control form-control-sm" name="rptDiv" id="rptDiv"></select>
												</div>
											</div>
											<div class="col-lg-12">
												<div class="col-lg-1">
													<label class="col-form-label" style="text-align:right;line-height: 250%;">레포트명</label>
												</div>
												<div class="col-lg-5">
													<input class="form-control" name="cmmnt" id="cmmnt" type="text" style="width:100%"/>
												</div>
												<div class="col-lg-1">
													<label class="col-form-label" style="text-align:right;line-height: 250%;">사용유무</label>
												</div>
												<div class="col-lg-5">
													<select class="form-control form-control-sm" name="useYn" id="useYn"></select>
												</div>
											</div>
											<div class="col-lg-12">
												<div class="col-lg-1" style="padding-right:0px;">
													<label class="col-form-label" style="text-align:right;line-height: 250%; font-size: 11px;">SQL HEADER</label>
												</div>
												<div class="col-lg-5">
													<textarea class="form-control col-sm-5" rows="10" name="rptSqlHead" id="rptSqlHead"/></textarea>
												</div>
												<div class="col-lg-1" style="padding-right:0px;">
													<label class="col-form-label" style="text-align:right;line-height: 250%;">SQL TAIL</label>
												</div>
												<div class="col-lg-5">
													<textarea class="form-control col-sm-5" rows="10" name="rptSqlTail" id="rptSqlTail"/></textarea>
												</div>
											</div>
										</form>
									</div>
								</div>
								<div class="box ui-sortable-handle">
									<header>
										<h5>레포트 상세 리스트</h5>
										<div class="toolbar">
											<div class="btn-group">
												<button type="button" class="btn btn-light btn-sm" id="cdAddRowSave" style="margin-right: 10px;">add</button>
												<button type="button" class="btn btn-light btn-sm" id="cdDelRowSave" style="margin-right: 10px;">delete</button>
												<button type="button" class="btn btn-light btn-sm" id="cdCancelBtnSave">cancel</button>
											</div>
										</div>
									</header>
								</div>
								<div style="position: grid;height:250px;">
								    <div id="rptMngDList" data-ax5grid="rptMngDList" data-ax5grid-config="{ showLineNumber: true,showRowSelector: true,multipleSelect: true,lineNumberColumnWidth: 40,rowSelectorColumnWidth: 27 }" style="height: 100%;"></div>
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