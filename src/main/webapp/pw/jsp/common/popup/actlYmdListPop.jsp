<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="Check Mon List" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <ut:script src="${contextPath}/pw/jsp/common/popup/actlYmdListPop.js"/>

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
			<h5>Check Mon List</h5>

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
			<div class="box">
				<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
					<p class="title"><span>점검마스터작성 </span>
						<span class="pull-right">
							<button type="button" class="btn btn-primary btn-sm" id="saveBtnSave">save</button>
							<button type="button" class="btn btn-primary btn-sm" id="addBtnSave">add</button>
							<!-- <button type="button" class="btn btn-danger btn-sm" id="delBtnSave">delete</button> -->
							<button type="button" class="btn btn-default btn-sm" id="cancelBtnSave">cancel</button>
						</span>
					</p>
				</div>
			</div>
		</div>
		<div class="col-lg-12">
			<div class="panel-body" style="position:grid; height:300px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
			    <div id="actlYmdListGrid" data-ax5grid="actlYmdListGrid" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
			</div>
		</div>
	</div>
</div>




</body>
</html>