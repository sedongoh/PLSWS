<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="결재라인" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>
	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>
    <ut:script src="${contextPath}/pw/jsp/common/popup/afApprPop.js"/>

	<script type="text/javascript">
       var gContextPath = "${contextPath}";
       var datas = ${param.datas};
    </script>

</head>
<body>
<div class="row">
<div class="col-lg-12">
	<div class="box">
		<header>
			<div class="icons">
				<i class="fa fa-th-large"></i>
			</div>
			<h5>결재라인</h5>

			<div class="toolbar">
				<nav style="padding: 6px;">
					<a href="#" onclick="return false;" class="close" id="btnClose" >
						<i class="fa fa-window-close" style="font-size:25px;"></i>
					</a>
				</nav>
			</div>
		</header>
	</div>
</div>
</div>
<div id="content">
	<div class="row">
		<div class="col-sm-10">
			<div class="box" style="padding:5px 0px;">
				<div class="row">
					<form id="searchForm" action="">
						<div class="col-sm-10">
							<label class="col-sm-2 col-form-label" style="text-align:right;line-height: 250%;">결재라인구분</label>
							<div class="col-sm-8" style="display: flex; line-height: 250%;">
								<!-- Default inline 2-->
								<div class="custom-control custom-checkbox custom-control-inline">
								  <input type="radio" class="custom-control-input" name="flowTp" id="flowTpU" value="U" checked="checked">
								  <label class="custom-control-label" for="flowTpU">사용자</label>
								</div>

								<!-- Default inline 3-->
								<div class="custom-control custom-checkbox custom-control-inline" style="margin-left: 5%;">
								  <input type="radio" class="custom-control-input" name="flowTp" id="flowTpD" value="D">
								  <label class="custom-control-label" for="flowTpD">부서</label>
								</div>
							</div>
							<label class="col-sm-2 col-form-label" style="text-align:right;line-height: 250%;">결재라인</label>
							<div class="col-sm-8">
								<select class="form-control" name="apprLine" id="apprLine" ></select>
							</div>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>

	<div class="row" id="envMngSRow">
		<div class="col-sm-10">
			<div class="box">
				<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
					<p class="title"><span>결재라인 List</span><strong id="listCnt"></strong>
						<span class="pull-right">
							<button type="button" class="btn btn-primary btn-sm" id="btnConfirm">선택</button>
						</span>
					</p>
				</div>
			</div>
			<div class="panel-body" style="position:grid; height:250px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
			    <div id="apprGrid" data-ax5grid="apprGrid" data-ax5grid-config="{ showLineNumber: false,autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_EnvMngS', grdNm:'검색조건리스트'  }" style="height: 100%;"></div>
			</div>
		</div>
	</div>

</div>




</body>
</html>