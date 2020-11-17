<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library  -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="Access Log" name="title"/>
	</jsp:include>

	<!-- JavaScript Logic  -->
	<ut:script src="${contextPath}/sys/jsp/accessLog/accessLog.js"></ut:script>

	<style type="text/css">

		.row .col-left {  width: 20%; float: left; }
		.row .col-center { width: 35%; float: left; margin-left: 15px; text-align: left; border-left: solid 1px #c8dfec;}
		.row .col-right { width: 40%; float: right; margin-left: 15px;}
	</style>

	<!-- HTTP Request Parameter  -->
	<script type="text/javascript">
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
				<a href="javascript:;" onclick="return false;">Access Log</a>
			</div><!-- // breadcrumb -->
		<!--CONTENTS-->
			<div id="sorter"><!-- sorter -->
				<div class="buttons">
					<button class="button-a" id="formSave">Log Cache Save</button>
					<button class="button-a" id="formRetrieve">Retrieve</button>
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
									<span class="subject">Site/Dept.</span>
									<span id="org" style="display:inline-block;width:150px; height:22px"></span>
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
			<div class="row"><!-- row -->
				<div class="col-left"><!-- col-left -->
					<div class="table"><!-- table wrapper -->
						<p class="title">
							System
							<strong id="listCnt1"></strong>
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="formSysDownload">Print/SaveAs</a>
							</span>
						</p>
						<table id="accessSystemList" class="table-b"></table>
					</div><!-- //table wrapper -->
				</div><!-- //col-left -->

				<div class="col-center" ><!-- col-left -->
					<div class="table"><!-- table wrapper -->
						<p class="title">
							Menu
							<strong id="listCnt2"></strong>
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="formMenuDownload">Print/SaveAs</a>
							</span>
						</p>
						<table id="accessMenuList" class="table-b"></table>
					</div><!-- //table wrapper -->
				</div><!-- //col-left -->

				<div class="col-right"><!-- col-right -->
					<div class="table"><!-- table wrapper -->
						<p class="title">
							User
							<strong id="listCnt3"></strong>
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="formUserDownload">Print/SaveAs</a>
							</span>
						</p>
						<table id="accessUserList" class="table-b"></table>
					</div><!-- //table wrapper -->
				</div><!-- //col-right -->
				<div class="clear"></div><!-- clear fix -->
			</div> <!-- //row -->
		</div><!-- // contents -->
	</div><!-- // body -->

</body>
</html>