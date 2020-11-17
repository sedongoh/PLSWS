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

    <ut:script src="${contextPath}/pw/jsp/common/popup/planYmdListPop.js"/>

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
			<h5>정비일정 생성</h5>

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
		<div class="col-md-12">
			<div class="box ui-sortable-handle">
				<header>
					<h5>예방정비일정<strong id="in0101Cnt1"></strong></h5>
					<div class="" style="text-align:right;">
					    <button type="button" class="btn btn-primary btn-sm" id="saveBtnSave">Save</button>
					    <button type="button" class="btn btn-primary btn-sm" id="addBtnSave">Add</button>
					    <button type="button" class="btn btn-danger btn-sm" id="delBtnSave">Delete</button>
					    <button type="button" class="btn btn-primary btn-sm" id="createBtnSave">W/O 생성</button>
					    <button type="button" class="btn btn-default btn-sm" id="cancelBtnSave">Cancel</button>
					</div>
				</header>
			</div>
			<div class="row">
				<div class="col-md-12">
					<div style="position: grid;height:300px; margin-bottom:5px;">
					    <div id="planYmdListGrid" data-ax5grid="planYmdListGrid" data-ax5grid-config="{ showLineNumber: false, showRowSelector: true, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>



</body>
</html>