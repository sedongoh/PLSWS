<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="DNL System" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>

	<!-- Common : Session Information -->
	<ut:script src="${contextPath}/sys/jsp/comp/orgEmpPop.js"></ut:script>

<script type="text/javascript">
	var gContextPath = "${contextPath}";
	$.jgrid.no_legacy_api = true;
	$.jgrid.useJSON = true;
	var datas = ${param.datas};
	var v_userId = gv_userId;
	var v_orgCd = gv_orgCd;
</script>
</head>

<body id="popup" class="center">
	<div class="header"><!-- header -->
		<strong class="title">Organization / Employee</strong>
		<a href="#" onclick="return false;" class="close"><img  id="btnClose" src="${contextPath}/images/popup/btn_close.png" alt="" class="ico" /></a>
	</div><!-- // header -->

	<div id="content">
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
						<td><span class="subject"><span>Organization</span>/<span>Emp Name</span>
							<input name="txtSrchTxt" id="txtSrchTxt"  type="text" style="width:250px" class="text"/>
						</td>
					</tr>
				</table>
				</div>
			</div>
			<!--Retrieve Condition-->
			<div class="table"><!-- table-wrapper -->
				<p class="title2"><span>Organizaiotn</span> List<strong id="listCnt"></strong></p>
			<!--List-->
				<div class="buttons">
					<button class="button-b s1" id="treeReset">Init</button>
				</div>
				<div class="menu-tree-list scroll" style="overflow:hidden; height:390px;"> <!-- 375 -->
					<ul id="orgTree" class="ztree" style="overflow: auto; height: 380px; padding:10px;"></ul> <!-- 355 -->
				</div>
			</div>

			<div class="table"><!-- table-wrapper -->
				<div class="title"><span>Emp</span> List<strong id="listCnt"></strong></div>
			<!--List-->
				<table id="empList" style="width: 320px;"></table>
				<div id="empListPager"></div>
			</div>

			<div class="table"><!-- table-wrapper -->
				<div class="title"><span>Select</span> List<strong id="listCnt1"></strong></div>
				<!-- Button -->
				<div class="buttons">
					<button class="button-b s1" id="addEmp">Add▼</button>
					<button class="button-b s1" id="delEmp">Delete▲</button>
				</div>
				<table id="selOrgEmp" style="width: 320px;"></table>
				<div id="selOrgEmpPager"></div>
			</div>

			<div class="clear"></div>
		</div><!-- wrapper -->
	</div><!--//contents-->
</body>
</html>