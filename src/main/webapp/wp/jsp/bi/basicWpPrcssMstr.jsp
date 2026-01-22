<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library  -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="공정관리" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>

	<!-- Common : Session Info -->
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic  -->
	<ut:script src="${contextPath}/wp/jsp/bi/basicWpPrcssMstr.js"></ut:script>

	<!-- HTTP Request Parameter  -->
	<script type="text/javascript">
	</script>


</head>
<body class="page-sub">
	<div id="body"><!-- body -->
		<div id="contents"><!-- contents -->
			<!--top_bar-->
			<div id="breadcrumb"><!-- breadcrumb -->
				<a href="javascript:;">공정관리</a>
				&nbsp;&gt;&nbsp;
				<a href="#" onclick="return false;">공정관리</a>
			</div><!-- // breadcrumb -->
			<!--//top_bar-->

			<!--Search Cond-->
			<div id="sorter"><!-- sorter -->
				<div class="buttons">
					<button class="button-a" id="formSave">save</button>
					<button class="button-a" id="formRetrieve">retrieve</button>
				</div>

				<form id="searchForm" action="" >
					<div class="table-wrapper"><!-- table-wrapper -->
						<table class="table-sort" cellspacing="0">
						<tr>
							<td>
 								<span class="subject">리비전명</span>
								<select name="revisionCd" id="revisionCd" style="width:300px" class="sel_st1"></select>
 							</td>
						</tr>
					</table>
				</div>
				</form>
			</div><!-- //sorter -->

			<div class="row"><!-- row -->
				<div class="col-left"><!-- col-left -->
					<div class="table"><!-- table wrapper -->
						<p class="title"><span id="orgTreeTitle">공정관리트리</span> <span></span> <strong id="listCnt1"></strong>
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="treeExpand">펼치기</a>
							</span>
						</p>
					</div>
					<div class="menu-tree-list"><!-- menu-tree-list -->
						<ul id="processFormTree" class="ztree" style="overflow: auto; height: 450px; padding:10px;"></ul>
					</div><!-- // menu-tree-list -->
				</div><!-- // col-left -->
				<div class="col-right"><!-- col-right -->
					<div class="table"><!-- table wrapper -->
						<p class="title"><span>공정관리리스트</span> <strong id="listCnt2"></strong>
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="addRowSave">add</a>
								<a href="javascript:;" class="button-light" id="delRowSave">delete</a>
								<a href="javascript:;" class="button-light" id="cancelBtnSave">cancel</a>
							</span>
						</p>
						<div style="position: grid;height:400px;">
						    <div id="processFormList" data-ax5grid="processFormList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
						</div>
					</div><!-- // table wrapper -->

					<div class="table"><!-- table wrapper -->
						<p class="title"><span>리비전관리</span> <strong id="listCnt2"></strong>
							<span class="pull-right">
 								<span class="subject">기존리비전선택</span>
								<select name="revisionCdTemp" id="revisionCdTemp" style="width:300px" class="sel_st1"></select>
								<a href="javascript:;" class="button-light" id="revisionAddRowCopy">Copy</a>
								<a href="javascript:;" class="button-light" id="revisionAddRowSave">add</a>
								<a href="javascript:;" class="button-light" id="revisionCancelBtnSave">cancel</a>
							</span>
						</p>
						<div style="position: grid;height:200px;">
						    <div id="revisionList" data-ax5grid="revisionList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
						</div>
					</div><!-- // table wrapper -->
				</div><!-- // col-right -->
		 		<div class="clear"></div><!-- clear fix -->

			</div><!-- // row -->

		</div><!-- // contents -->
	</div><!-- // body -->
</body>
</html>