<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library  -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="Access Log" name="title"/>
	</jsp:include>

	<!-- JavaScript Logic  -->
	<ut:script src="${contextPath}/sys/jsp/accessLog/accessList.js"></ut:script>

	<style type="text/css">
	</style>

	<!-- HTTP Request Parameter  -->
	<script type="text/javascript">
	var v_userId = "${param.userId}";
	var v_userNm = "${param.userNm}";
	var v_menuCd = "${param.menuCd}";
	var v_fromDate = "${param.fromDate}";
	var v_toDate = "${param.toDate}";
	</script>


</head>
<body class="page-sub">
<!--
	Class Name 	: accessLog.jsp
	Description : Access Log - Add / Delete / Save / Search
 -->
	<div id="body"><!-- body -->
		<div id="contents"><!-- contents -->
			<div id="breadcrumb"><!-- breadcrumb -->
				<a href="javascript:;" onclick="return false;">Access Log</a>
				&nbsp;&gt;&nbsp;
				<a href="javascript:;" onclick="return false;">Access List</a>
			</div><!-- // breadcrumb -->
		<!--CONTENTS-->
			<div id="sorter"><!-- sorter -->
				<div class="buttons">
 				<button class="button-a" id="formDownload">Print/SaveAs</button>
					<button class="button-a" id="formRetrieve">retrieve</button>
				</div>

				<div class="table-wrapper"><!-- table-wrapper -->
					<form id="searchForm" action="" >
						<table width="100%" border="0" cellspacing="0" cellpadding="0">
							<tr>
								<td>
									<span class="subject">Period</span>
									<input type="text" name="fromDate" id="fromDate" style="width:90px" class="text">
									<span>&nbsp;~&nbsp;</span>
									<input type="text" name="toDate" id="toDate" style="width:90px" class="text">
								</td>
	 							<td>
									<span class="subject">Menu</span>
									<input type="text" name="menuCd" id="menuCd" style="width:126px" class="text"></select>
								</td>
								<td>
									<span class="subject">User</span>
									<span id="user" style="display:inline-block;width:150px; height:22px"></span>
								</td>
							</tr>
						</table>
					</form>
				</div>
			</div>

			<div class="table"><!-- table wrapper -->
				<p class="title">
					List of History
					<strong id="listCnt"></strong>
					<span class="pull-right"></span>
				</p>
				<table id="accessList" class="table-b"></table>
			</div><!-- //table wrapper -->
		</div><!-- // contents -->
	</div><!-- // body -->

</body>
</html>