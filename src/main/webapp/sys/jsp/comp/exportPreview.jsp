<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="DNL System" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>
	<!-- Rexpert Viewer -->
	<script language="javascript" src="/RexServer30/rexscript/rexpert.js"></script>
	<script language="javascript" src="/RexServer30/rexscript/rexpert_properties.js"></script>
	<script language="javascript" src="/RexServer30/rexscript/rexpert_properties.jsp"></script>
	<ut:script src="${contextPath}/js/comm/comreport.js"></ut:script>

	<!-- Common : Session Information -->
	<ut:script src="${contextPath}/sys/jsp/comp/exportPreview.js"></ut:script>

<script type="text/javascript">
	var gContextPath = "${contextPath}";
	$.jgrid.no_legacy_api = true;
	$.jgrid.useJSON = true;
	var datas = ${param.datas};
</script>
</head>

<body id="popup" class="center">
	<div class="header"><!-- header -->
		<strong class="title">Export Preview</strong>
		<a href="#" onclick="return false;" class="close"><img  id="btnClose" src="${contextPath}/images/popup/btn_close.png" alt="" class="ico" /></a>
	</div><!-- // header -->
	<div class="container"><!-- container -->
		<div class="wrapper"><!-- wrapper -->
			<!--Retrieve Condition-->

			<div class="table" style="height:520px"><!-- table-wrapper -->
				<iframe id="reportBox" name="reportBox" style="overflow:hidden; width:100%; height:100%;" frameborder="0"></iframe>
	<!-- <iframe id="ifrmRexPreview1" name="ifrmRexPreview1" src="" width="100%"
		height="100%" frameborder="0"></iframe> -->
			</div>

		</div><!-- wrapper -->
	</div><!--//contents-->
</body>
</html>