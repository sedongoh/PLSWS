<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library 처리 -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="기준정보" name="title"/>
	</jsp:include>

	<!-- Common : Session Info -->
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic 처리 -->
	<ut:script src="${contextPath}/wp/jsp/bi/basicWpMstr.js"></ut:script>

	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">
	</script>
</head>

<body class="page-sub">

	<div id="body"><!-- body -->

		<div id="contents"><!-- contents -->

			<div id="breadcrumb"><!-- breadcrumb -->
				<a href="#" onclick="return false;">기준정보 관리</a>
				&nbsp;&gt;&nbsp;
				<a href="#" onclick="return false;">기준정보</a>
			</div><!-- // breadcrumb -->

			<div id="sorter"><!-- sorter -->
				<div class="buttons">
					<button class="button-a" id="formSave">save</button>
					<button class="button-a" id="formRetrieve">retrieve</button>
					<button class="button-a" id="formReport">Report</button>
				</div>

				<form id="searchForm" action="" >
					<div class="table-wrapper"><!-- table-wrapper -->
						<table class="table-sort" cellspacing="0">
						<tr>
							<td>
								<span class="subject">검색</span>
								<input name="basicNm" id="basicNm" type="text" style="width:200px" class="text"/>
							</td>
						</tr>
					</table>
				</div>
				</form>
			</div><!-- //sorter -->


			<!--using Statistics list-->
			<div id="tabs" style="height:555px">
				<ul>
					<li><a href="#tabs-1">리비전</a></li>
					<li><a href="#tabs-2">공정</a></li>
					<li><a href="#tabs-3">자재</a></li>
					<li><a href="#tabs-4">인력</a></li>
				</ul>
				<div id="tabs-1">
					<div class="table">
						<p class="title">리비전관리 마스터 <strong id="listCnt1"></strong>
						<span class="pull-right">
							<a href="javascript:;" class="button-light" id="revisionAddRowSave">add</a>
							<a href="javascript:;" class="button-light" id="revisionDelRowSave">delete</a>
							<a href="javascript:;" class="button-light" id="revisionCancelBtnSave">cancel</a>
						</span>
						</p>

						<div style="position: grid;height:550px;" id="grid-parent1">
						    <div id="revisionList" data-ax5grid="revisionList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
						</div>
					</div>
				</div>
				<div id="tabs-2">
					<div class="table">
						<p class="title">공정관리 마스터 <strong id="listCnt2"></strong>
						<span class="pull-right">
							<a href="javascript:;" class="button-light" id="processAddRowSave">add</a>
							<a href="javascript:;" class="button-light" id="processDelRowSave">delete</a>
							<a href="javascript:;" class="button-light" id="processCancelBtnSave">cancel</a>
						</span>
						</p>

						<div style="position: grid;height:550px;" id="grid-parent1">
						    <div id="processList" data-ax5grid="processList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
						</div>
					</div>
				</div>
				<div id="tabs-3">
					<div class="table">
						<p class="title">자재관리 마스터<strong id="listCnt3"></strong>
						<span class="pull-right">
							<a href="javascript:;" class="button-light" id="materialAddRowSave">add</a>
							<a href="javascript:;" class="button-light" id="materialDelRowSave">delete</a>
							<a href="javascript:;" class="button-light" id="materialCancelBtnSave">cancel</a>
						</span>
						</p>
						<div style="position: grid;height:550px;" id="grid-parent2">
						    <div id="materialList" data-ax5grid="materialList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
						</div>
					</div>
				</div>
				<div id="tabs-4">
					<div class="table">
						<p class="title">인력관리 마스터 <strong id="listCnt4"></strong>
						<span class="pull-right">
							<a href="javascript:;" class="button-light" id="manpowerAddRowSave">add</a>
							<a href="javascript:;" class="button-light" id="manpowerDelRowSave">delete</a>
							<a href="javascript:;" class="button-light" id="manpowerCancelBtnSave">cancel</a>
						</span>
						<div style="position: grid;height:550px;" id="grid-parent3">
						    <div id="manpowerList" data-ax5grid="manpowerList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
						</div>

					</div>
				</div>
			</div>
		</div><!--//contents -->
	</div><!--//body-->
</body>
</html>