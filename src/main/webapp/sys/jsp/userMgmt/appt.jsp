<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="System Management" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>

	<!-- JavaScript Logic -->
	<ut:script src="${contextPath}/sys/jsp/userMgmt/appt.js"></ut:script>

	<!-- HTTP Request Parameter -->
	<script type="text/javascript">
	</script>


</head>
<body class="page-sub">
<!--
	Class Name 	: authByUser.jsp
	Description : Authorized By The User : Add/Delete/Cancel
 -->
	<div id="body"><!-- body -->
		<div id="contents"><!-- contents -->
			<!--top_bar-->
			<div id="breadcrumb"><!-- breadcrumb -->
				<a href="javascript:;">Admin</a>
				&nbsp;&gt;&nbsp;
				<a href="javascript:;">User Management</a>
				&nbsp;&gt;&nbsp;
				<a href="javascript:;">Additional Position</a>
				<!--
				<a href="javascript:;" id="signbxNmNavi"></a>
				-->
			</div><!-- // breadcrumb -->
			<!--//top_bar-->

			<!--Search Cond-->
			<div id="sorter">
				<span id="tempUserId" style="display:none ;width:170px; height:24px"></span>
				<!-- Button -->
				<div class="buttons">
					<button class="button-a" id="apptSave">save</button>
					<button class="button-a" id="apptRetrieve">retrieve</button>
				</div>

				<form id="searchForm" action="" >
					<div class="table-wrapper"><!-- table-wrapper -->
						<table class="table-sort" cellspacing="0">
							<tr>
								<td>
									<span class="subject">User</span>
									<input name="userId" id="userId" type="text" style="width:126px" class="text"/>
								</td>
							</tr>
						</table>
					</div>
				</form>
			</div>

			<div class="row"><!-- row -->
				<div class="col-left" style="margin-left: 15px; width: 30%;"><!-- col-left -->
					<div class="table"><!-- table wrapper -->
						<p class="title">
							User List
							<strong id="listCnt1"></strong>
						</p>
						<table id="userList" class="table-b"></table>
					</div><!-- //table wrapper -->
				</div><!-- //col-left -->

				<div class="col-right" style="margin-right: 15px; width: 66%; border-left: 0;"><!-- col-right -->
					<div class="table"><!-- table wrapper -->
						<p class="title">
							Additional Position List
							<strong id="listCnt2"></strong>
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="addRowSave">add</a>
								<a href="javascript:;" class="button-light" id="delRowSave">delete</a>
								<a href="javascript:;" class="button-light" id="cancelBtnSave">cancel</a>
							</span>
						</p>
						<table id="apptList" class="table-b"></table>
					</div><!-- //table wrapper -->
				</div><!-- //col-right -->
				<div class="clear"></div><!-- clear fix -->
			</div> <!-- //row -->
		</div> <!--//contents-->
	</div><!--//body-->


</body>
</html>