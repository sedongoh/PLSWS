<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="결재진행상태" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <ut:script src="${contextPath}/pw/jsp/common/popup/afStsPop.js"/>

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
			<h5>결재진행상태</h5>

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
			<div class="panel-body" style="position:grid; height:250px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
			    <div id="afStsList" data-ax5grid="afStsList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'afStsList', grdNm:'문서리스트' }" style="height: 100%;"></div>
			</div>
		</div>
	</div>
	<div class="row">
		<div class="col-lg-12">
			<div class="panel-body" style="position:grid; height:200px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
			    <div id="afStsListSub" data-ax5grid="afStsListSub" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: false, header: {align:'center'}, dsNm:'afStsListSub', grdNm:'결재내역'}" style="height: 100%;"></div>
			</div>
		</div>
	</div>
</div>




</body>
</html>