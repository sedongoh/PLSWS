<%@ page language="java" contentType="text/html; charset=UTF-8"
	pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp"%>
<html>
<head>
<jsp:include page="/jsp/comm/include/clientLib.jsp">
	<jsp:param value="Selection Organization" name="title" />
	<jsp:param value="popup" name="type" />
</jsp:include>
<ut:script src="${contextPath}/sys/jsp/comp/orgSelect.js"></ut:script>

<script type="text/javascript">
	var gContextPath = "${contextPath}";
	$.jgrid.no_legacy_api = true;
	$.jgrid.useJSON = true;
	var datas = ${param.datas};
</script>
</head>
<body id="popup" class="center">
	<div class="header"><!-- header -->
		<strong class="title">Organization Select</strong>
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
						<td><span class="subject">Org. Name
						<input type="text" name="orgNm" id="orgNm" value="" style="width:150px" class="text"/></td>
					</tr>
				</table>
				</div>
			</div>
			<!--Retrieve Condition-->

			<div class="table"><!-- table-wrapper -->
				<div class="title"><span>Organization</span> List<strong id="listCnt"></strong></div>
			<!--List-->
				<table id="orgList" style="width: 320px;"></table>
				<div id="orgListPager"></div>
			</div>

		</div><!-- wrapper -->
	</div><!--//contents-->
</body>
</html>