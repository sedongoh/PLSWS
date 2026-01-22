<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library  -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="Holiday Management" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>

	<!-- JavaScript Logic  -->
	<ut:script src="${contextPath}/sys/jsp/sysMgmt/holiday.js"></ut:script>

	<!-- HTTP Request Parameter  -->
	<script type="text/javascript">
	</script>


</head>
<body class="page-sub">
<!--
	Class Name 	: holiday.jsp
	Description : Holiday Management - Add / Delete / Cancel
 -->
	<!--right-->
	<div id="body"><!-- body -->
		<div id="contents"><!-- contents -->
			<!--top_bar-->
			<div id="breadcrumb"><!-- breadcrumb -->
				<a href="javascript:;">System Management</a>
				&nbsp;&gt;&nbsp;
				<a href="#" onclick="return false;">Holiday</a>
			</div><!-- // breadcrumb -->
			<!--//top_bar-->

			<!--Search Cond-->
			<div id="sorter">
				<span id="tempUserId" style="display:none ;width:170px; height:24px"></span>
				<!-- Button -->
				<div class="buttons">
					<button class="button-a" id="formSave">save</button>
					<button class="button-a" id="formRetrieve">retrieve</button>
				</div>
			</div>

			<br>

			<!-- Holiday List -->
			<div class="table">
				<p class="title"><span id="msgFormTitle">Holiday</span> <span>List</span> <strong id="listCnt"></strong>
					<span class="pull-right">
						<a href="javascript:;" class="button-light" id="addRowSave">add</a>
						<a href="javascript:;" class="button-light" id="delRowSave">delete</a>
						<a href="javascript:;" class="button-light" id="cancelRowSave">cancel</a>
					</span>
				</p>

				<table id="holidayList" style="width: 400px;"></table>
				<div id="holidayPager"></div>
			</div>
			<!--//Holiday List -->
		</div>
	</div>
	<!--//right-->

</body>
</html>