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
	<ut:script src="${contextPath}/sys/jsp/authMgmt/authByUserSts.js"></ut:script>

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
				<a href="javascript:;">Authority Management</a>
				&nbsp;&gt;&nbsp;
				<a href="javascript:;">Authority by Users Status</a>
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
<!-- 					<button class="button-a" id="authUserSave">Save</button> -->
					<button class="button-a" id="authUserRetrieve">Retrieve</button>
				</div>

				<form id="searchForm" action="" >
					<div class="table-wrapper"><!-- table-wrapper -->
						<table class="table-sort" cellspacing="0">
							<tr>
								<td>
									<span class="subject">System</span>
									<select name="sysCd" id="sysCd" style="width:150px" class="sel_st1"></select>
								</td>
								<td>
									<span class="subject">Authority</span>
									<input name="privCd" id="privCd" type="text" style="width:150px" class="text"/>
								</td>
							</tr>
						</table>
					</div>
				</form>
			</div>
			<!--//Search Cond-->

			<div class="row"><!-- row -->
				<div class="col-left" style="margin-left: 15px; width: 30%;"><!-- col-left -->
					<div class="table"><!-- table wrapper -->
						<p class="title">Authority List<strong id="listCnt1"></strong></p>
						<table id="privList" class="table-b"></table>
					</div><!-- //table wrapper -->
				</div><!-- //col-left -->
				<div class="col-right width-73" style="width:67.9%"><!-- col-right -->
					<div class="table"><!-- table wrapper -->
						<p class="title">List of User<strong id="listCnt2"></strong>
							<span class="pull-right"></span>
						</p>
						<table id="authList" class="table-b"></table>
					</div><!-- //table wrapper -->
					<div class="table"><!-- table wrapper -->
						<p class="title"><span id="msgFormTitle">List of Authority</span><strong id="listCnt3"></strong>
							<span class="pull-right"></span>
						</p>

						<!--Outside receiver list-->
						<table id="authPrivList" style="width: 300px;"></table>

					</div><!--//table wrapper -->

				</div><!-- //col-right -->
				<div class="clear"></div><!-- clear fix -->
			</div> <!-- //row -->
		</div> <!--//contents-->
	</div><!--//body-->
</body>
</html>