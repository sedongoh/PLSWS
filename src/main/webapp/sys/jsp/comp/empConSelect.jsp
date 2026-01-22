<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="DNL System" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>

	<!-- Common : Session Information -->
	<ut:script src="${contextPath}/sys/jsp/comp/empConSelect.js"></ut:script>

<script type="text/javascript">
	var gContextPath = "${contextPath}";
	$.jgrid.no_legacy_api = true;
	$.jgrid.useJSON = true;
	var datas = ${param.datas};
</script>
</head>

<body id="popup" class="center">

	<div class="header"><!-- header -->
		<strong class="subject">Emp Selection</strong>
		<a href="#" onclick="return false;" class="close"><img  id="btnClose" src="${contextPath}/images/popup/btn_close.png" alt="" class="ico" /></a>
	</div><!-- // header -->


	<div class="container"><!-- container -->

		<div class="wrapper"><!-- wrapper -->

			<div id="sorter"><!-- sorter -->
				<!-- Button -->
				<div class="buttons">
					<button class="button-a s1" id="btnConfirm">확인</button>
					<button class="button-a s1" id="btnRetrieve">retrieve</button>
				</div>

			<!--Retrieve Condition-->
				<div class="table-wrapper"><!-- table-wrapper -->
					<table class="table-sort" cellspacing="0">
					<tr>
						<td><span class="title">Emp. Name
						<input type="text" name="empNm" id="empNm" value="" style="width:150px" class="text"/></td>
					</tr>
				</table>

				</div>
			</div>

			<!--Retrieve Condition-->

<!-- 			<div class="table">table-wrapper -->
				<div class="title"><span>Emp</span> List<strong id="listCnt"></strong></div>
			<!--리스트-->
				<table id="empList" style="width: 320px;"></table>
				<div id="empListPager"></div>

<!-- 			</div> -->

	</div><!-- wrapper -->
</div><!--//contents-->
</body>
</html>