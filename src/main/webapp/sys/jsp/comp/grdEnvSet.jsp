<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="환경설정팝업" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>
    
<%-- 	<c:set var="isSessionEnvGrid" value="true" /> --%>
<%-- 	<c:set var="isSessionEnvSearch" value="true" /> --%>
<%-- 	<c:set var="isSessionEnvInput" value="true" /> --%>
<%-- 	<%@include file="/jsp/comm/include/sessionInfo.jsp" %> --%>
    <ut:script src="${contextPath}/sys/jsp/comp/grdEnvSet.js"></ut:script>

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
			<h5>환경설정</h5>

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
		<div class="col-lg-12">
			<div class="box" style="padding:5px 0px;">
				<div class="row">
					<form id="searchForm" action="" style="display:inline-flex; width:100%;">
						<input type="text" class="form-control" name="userId" id="userId" style="display:none;" >
						<input type="text" class="form-control" name="menuCd" id="menuCd" style="display:none;" >

						<div class="col-lg-12" style="display:inline-flex; width:100%;">
							<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 30px;">업무 ID</label>
							<div class="col-lg-7" style="width:60%;">
								<select class="form-control" name="gridId" id="gridId" ></select>
							</div>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>

	<div class="row" id="envMngSRow">
		<div class="col-lg-12">
			<div class="box">
				<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
					<p class="title"><span>메뉴별검색조건리스트  </span>
						<span class="pull-right">
							<button type="button" class="btn btn-light btn-sm" id="btnSubMoveUp">△</button>
							<button type="button" class="btn btn-light btn-sm" id="btnSubMoveDown">▽</button>
							<button type="button" class="btn btn-primary btn-sm" id="btnSubInit">초기화</button>
							<button type="button" class="btn btn-primary btn-sm" id="btnSubSave">적용</button>
							<button type="button" class="btn btn-primary btn-sm" id="btnSubRetrieve">retrieve</button>
						</span>
					</p>
				</div>
			</div>
			<div class="panel-body" style="position:grid; height:250px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
			    <div id="envMngSList" data-ax5grid="envMngSList" data-ax5grid-config="{ showLineNumber: false,autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_EnvMngS', grdNm:'검색조건리스트'  }" style="height: 100%;"></div>
			</div>
		</div>
	</div>

	<div class="row">
		<div class="col-lg-12">
			<div class="box">
				<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
					<p class="title"><span>그리드별컬럼리스트  </span>
						<span class="pull-right">
							<button type="button" class="btn btn-light btn-sm" id="btnMoveUp">△</button>
							<button type="button" class="btn btn-light btn-sm" id="btnMoveDown">▽</button>
							<button type="button" class="btn btn-primary btn-sm" id="btnInit">초기화</button>
							<button type="button" class="btn btn-primary btn-sm" id="btnSave">적용</button>
							<button type="button" class="btn btn-primary btn-sm" id="btnRetrieve">retrieve</button>
						</span>
					</p>
				</div>
			</div>
			<div class="panel-body" style="position:grid; height:340px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
			    <div id="envMngPList" data-ax5grid="envMngPList" data-ax5grid-config="{ showLineNumber: false,autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_EnvMngP', grdNm:'그리드컬럼리스트'  }" style="height: 100%;"></div>
			</div>
		</div>
	</div>
</div>




</body>
</html>