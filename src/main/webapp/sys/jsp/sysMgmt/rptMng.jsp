<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library  -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="메뉴" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>
	<script src="https://use.fontawesome.com/releases/v5.2.0/js/all.js"></script>


	<!-- JavaScript Logic  -->
	<ut:script src="${contextPath}/sys/jsp/sysMgmt/rptMng.js"></ut:script>

	<!-- HTTP Request Parameter  -->
	<script type="text/javascript">
	</script>


</head>
<body class="page-sub">
<!--
	Class Name 	: eq0101.jsp
	Description : Menu Management - Add / Delete / Cancel
 -->
	<div id="body"><!-- body -->
		<div id="contents"><!-- contents -->

			<!--top_bar-->
			<div id="breadcrumb"><!-- breadcrumb -->
				<a href="javascript:;">시스템관리</a>
				&nbsp;&gt;&nbsp;
				<a href="#" onclick="return false;">메뉴</a>
			</div><!-- // breadcrumb -->
			<!--//top_bar-->

			<!--Search Cond-->
			<div id="sorter">
<!-- 				<span id="tempUserId" style="display:none ;width:170px; height:24px"></span> -->
				<!-- Button -->
				<div class="buttons">
					<button class="button-a" id="rptFilter">Grd Contents</button>
					<button class="button-a" id="rptRetrieve">retrieve</button>
				</div>
				<form id="searchForm" action="" >
					<div class="table-wrapper"><!-- table-wrapper -->
						<table class="table-sort" cellspacing="0">
							<tr>
								<td>
									<span class="subject">레포트구분</span>
									<select name="rptDiv" id="rptDiv" style="width:126px" class="sel_st1"></select>
									<td class="inpt"><textarea id="srcGrid" name="srcGrid" style="width:98%; height:100%; visibility: hidden;"></textarea></td>
								</td>
							</tr>
						</table>
					</div>
				</form>
			</div>

			<div class="row"><!-- row -->
				<div class="table"><!-- table wrapper -->
					<p class="title"><span id="orgTreeTitle">Report조회</span> <span></span> <strong id="listCnt1"></strong>
					</p>
				</div>
				<div style="position: grid;height:600px;">
				    <div id="rptGrd" data-ax5grid=rptGrd data-ax5grid-config="{ showLineNumber: true, autowidth:true, header: {align:'center'}, sortable: true, multiSort: true, multipleSelect: true}" style="height: 100%;"></div>
				</div>
				<div class="clear"></div><!-- clear fix -->
			</div><!-- // row -->
		</div><!-- // contents -->
	</div><!-- // body -->

</body>
</html>