<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="DNL System" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>

	<!-- Common : Session Information -->
	<ut:script src="${contextPath}/sys/jsp/comp/boardPermissionPop.js"></ut:script>

<script type="text/javascript">
	var gContextPath = "${contextPath}";
	$.jgrid.no_legacy_api = true;
	$.jgrid.useJSON = true;
	var datas = ${param.datas};
</script>
</head>

<body id="popup" class="center">
	<div class="header"><!-- header -->
		<strong class="title">Board Permission Selection</strong>
		<a href="#" onclick="return false;" class="close"><img  id="btnClose" src="${contextPath}/images/popup/btn_close.png" alt="" class="ico" /></a>
	</div><!-- // header -->

	<div class="container"><!-- container -->
		<div class="wrapper"><!-- wrapper -->
			<div id="sorter"><!-- sorter -->
				<!-- Button -->
				<div class="buttons">
					<button class="button-a s1" id="btnConfirm">확인</button>
					<button class="button-a s1" id="btnRetrieve">save</button>
				</div>

				<!--Retrieve Condition-->
				<div class="table-wrapper"><!-- table-wrapper -->
					<form id="searchForm" action="" >
						<table class="table-sort" cellspacing="0">
							<tr>
								<td><span class="subject">User/Dept. Name</span>
								<input type="text" name="txtSrchTxt" id="txtSrchTxt" value="" style="width:150px" class="text"/></td>
							</tr>
						</table>
					</form>
				</div>
				<!--Retrieve Condition-->
			</div>

			<div class="row"><!-- row -->
				<div class="col-left" style="width: 40%"><!-- col-left -->
					<div class="table"><!-- table-wrapper -->
						<div class="title2"> <span id="boardGroupTitle">Organization</span> List
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="btnOrganization">Organization</a>
								<a href="javascript:;" class="button-light" id="btnPosition">Grade</a>
								<a href="javascript:;" class="button-light" id="btnTitle">Position</a>
							</span>
						</div>
						<div class="menu-tree-list scroll" style="overflow:hidden; height:390px;"> <!-- 375 -->
							<ul id="orgTree" class="ztree" style="overflow: auto; height: 380px; padding:10px;"></ul> <!-- 355 -->
						</div>
					</div>
				</div><!--// col-left -->

				<div class="col-right" style="width: 58%"><!-- col-right -->
					<div class="col-upper"><!-- col-upper -->
						<div class="title2"><!-- title -->
							<span id="userListTitle">User</span> List <strong id="listCnt1"></strong>
						</div>
						<div class="table-wrapper scroll"><!-- table-wrapper -->
							<!--List-->
							<table id="userList" style="width: 320px;"></table>
							<div id="userListPager"></div>
						</div>
					</div><!--// col-upper -->

					<div class="col-downer"><!-- col-downer -->
						<div class="title2"><!-- title -->
							Selected List
							<span class="pull-right">
								<a href="javascript:;" class="button-light button-arrow" id="addUser"><img src="${contextPath}/images/common/arrow_down.png" alt="Down" class="ico"/></a>
								<a href="javascript:;" class="button-light button-arrow" id="delUser"><img src="${contextPath}/images/common/arrow_up.png" alt="Up" class="ico"/></a>
							</span>
						</div>
						<div class="table-wrapper scroll"><!-- table-wrapper -->
							<table id="selOrgUser" style="width: 320px;"></table>
							<div id="selOrgUserPager"></div>
						</div>
					</div><!--// col-downer -->
				</div><!--// col-right -->
			</div><!--// row -->
		</div><!-- wrapper -->
	</div><!--//contents-->
</body>
</html>