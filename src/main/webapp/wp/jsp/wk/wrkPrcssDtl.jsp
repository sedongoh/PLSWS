<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="플러스워크" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>

	<jsp:include page="/jsp/comp/fileupload/uploadComp.jsp"/>

	<!-- Common : Session Info -->
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic -->
	<ut:script src="${contextPath}/wp/jsp/wk/wrkPrcssDtl.js"></ut:script>

	<style type="text/css">
	/* 해당화면에만 적용되어야 하는 스타일 */
	.WC_style{
		font-weight: bold;
		color: red;
	}
	.WD_style{
		color: blue;
	}
	.WP_style{
		color: green;
	}
	</style>

	<!-- HTTP Request Parameter -->
	<script type="text/javascript">
// 		var orderCd = ${param.orderCd};
// 		var orderVer = ${param.orderVer};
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
				<a href="javascript:;">플러스워크</a>
				&nbsp;&gt;&nbsp;
				<a href="javascript:;">작업절차상세</a>
			</div><!-- // breadcrumb -->
			<!--//top_bar-->

			<!--Search Cond-->
			<div id="sorter">
				<span id="tempUserId" style="display:none ;width:170px; height:24px"></span>
				<!-- Button -->
				<div class="buttons">
					<input type="file" name="file" id="file" multiple="" style="display:none" lang="kr">
<!-- 					<a class="button-light file-select" onclick="f_onFileSelect()" lang="kr" data-deftext="Open File">Open File</a> -->
 					<button class="button-a" onclick="f_SaveUsbData" id="wrkPrcssDtlUsbSave">USB 자료 생성</button>
 					<button class="button-a" id="wrkPrcssDtlUsbMSave">USB 자료 업로드</button>
					<button class="button-a" id="wrkPrcssDtlMove">작업절차서 기본</button>
					<button class="button-a" id="wrkPrcssDtlSave">save</button>
					<button class="button-a" id="wrkPrcssDtlRetrieve">retrieve</button>
				</div>

				<form id="searchForm" action="" >
					<div class="table-wrapper"><!-- table-wrapper -->
						<table class="table-sort" cellspacing="0">
							<tr>
								<td>
									<span class="subject">작업코드</span>
									<select name="orderCd" id="orderCd" style="width:300px" class="sel_st1"></select>
								</td>
								<td>
									<span class="subject">작업 Ver</span>
									<select name="orderVer" id="orderVer" style="width:100px" class="sel_st1"></select>
								</td>
								<td>
									<span class="subject">공정</span>
									<select name="lProcessCd" id="lProcessCd" style="width:400px" class="sel_st1"></select>
								</td>
							</tr>
						</table>
					</div>
				</form>
			</div>
			<!--//Search Cond-->

			<div class="row"><!-- row -->
				<div class="col-left" style="margin-left: 5px; width: 45%;"><!-- col-left -->
					<div class="table"><!-- table wrapper -->
						<p class="title">중공정<strong id="listCnt1"></strong>
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="mAddRowSave">add</a>
								<a href="javascript:;" class="button-light" id="mDelRowSave">delete</a>
								<a href="javascript:;" class="button-light" id="mCancelBtnSave">cancel</a>
							</span>
						</p>
							<div style="position: grid;height:390px;">
							    <div id="mProcessCdList" data-ax5grid="mProcessCdList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
							</div>
					</div><!-- //table wrapper -->
				</div><!-- //col-left -->
				<div class="col-right" style="margin-right: 15px; width: 52%; border-left: 0;"><!-- col-right -->
					<div class="table"><!-- table wrapper -->
						<p class="title">세부내역<strong id="listCnt2"></strong>
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="sAddRowSave">add</a>
								<a href="javascript:;" class="button-light" id="sDelRowSave">delete</a>
								<a href="javascript:;" class="button-light" id="sCancelBtnSave">cancel</a>
							</span>
						</p>
							<div style="position: grid;height:390px;">
							    <div id="sProcessCdList" data-ax5grid="sProcessCdList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
							</div>
					</div><!-- //table wrapper -->
				</div><!-- //col-right -->

				<div class="col-left" style="margin-left: 5px; width: 45%;"><!-- col-left -->
					<div class="table"><!-- table wrapper -->
						<!--using Statistics list-->
						<div id="tabs" style="height:275px">
							<ul>
								<li><a href="#tabs-1">예비품</a></li>
								<li><a href="#tabs-2">소요자재</a></li>
								<li><a href="#tabs-3">소요공기구</a></li>
								<li><a href="#tabs-4">인력</a></li>
							</ul>
							<div id="tabs-1">
								<div class="table">
									<p class="title">예비품 리스트 <strong id="listCnt1"></strong>
									<span class="pull-right">
										<a href="javascript:;" class="button-light" id="sMatAddRowSave">add</a>
										<a href="javascript:;" class="button-light" id="sMatDelRowSave">delete</a>
										<a href="javascript:;" class="button-light" id="sMatCancelBtnSave">cancel</a>
									</span>
									</p>

									<div style="position: grid;height:200px;">
									    <div id="sMatList" data-ax5grid="sMatList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
									</div>
								</div>
							</div>
							<div id="tabs-2">
								<div class="table">
									<p class="title">소요자재 리스트 <strong id="listCnt2"></strong>
									<span class="pull-right">
										<a href="javascript:;" class="button-light" id="mMatAddRowSave">add</a>
										<a href="javascript:;" class="button-light" id="mMatDelRowSave">delete</a>
										<a href="javascript:;" class="button-light" id="mMatCancelBtnSave">cancel</a>
									</span>
									</p>
									<div style="position: grid;height:200px;">
									    <div id="mMatList" data-ax5grid="mMatList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
									</div>
								</div>
							</div>
							<div id="tabs-3">
								<div class="table">
									<p class="title">소요공기구 리스트 <strong id="listCnt3"></strong>
									<span class="pull-right">
										<a href="javascript:;" class="button-light" id="eMatAddRowSave">add</a>
										<a href="javascript:;" class="button-light" id="eMatDelRowSave">delete</a>
										<a href="javascript:;" class="button-light" id="eMatCancelBtnSave">cancel</a>
									</span>
									<div style="position: grid;height:200px;">
									    <div id="eMatList" data-ax5grid="eMatList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
									</div>
								</div>
							</div>
							<div id="tabs-4">
								<div class="table">
									<p class="title">인력 리스트 <strong id="listCnt4"></strong>
									<span class="pull-right">
										<a href="javascript:;" class="button-light" id="manAddRowSave">add</a>
										<a href="javascript:;" class="button-light" id="manDelRowSave">delete</a>
										<a href="javascript:;" class="button-light" id="manCancelBtnSave">cancel</a>
									</span>
									<div style="position: grid;height:200px;">
									    <div id="manList" data-ax5grid="manList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
									</div>
								</div>
							</div>
						</div>
					</div><!-- //table wrapper -->
				</div><!-- //col-left -->
				<div class="col-right" style="margin-right: 15px; width: 52%; border-left: 0;"><!-- col-right -->
					<div class="table"><!-- table wrapper -->
						<!--using Statistics list-->
						<div id="tabs1" style="height:275px">
							<ul>
								<li><a href="#tabs1-1">사고사례</a></li>
								<li><a href="#tabs1-2">Work Sheet</a></li>
								<li><a href="#tabs1-3">안전요소</a></li>
								<li><a href="#tabs1-4">주의사항</a></li>
								<li><a href="#tabs1-5">수행자확인</a></li>
								<li><a href="#tabs1-6">병렬수행</a></li>
							</ul>
							<div id="tabs1-1">
								<div class="table">
									<p class="title">사고사례 <strong id="slistCnt1"></strong>
									<span class="pull-right">
										<a href="javascript:;" class="button-light" id="referenceAddRowSave">add</a>
										<a href="javascript:;" class="button-light" id="referenceDelRowSave">delete</a>
										<a href="javascript:;" class="button-light" id="referenceCancelBtnSave">cancel</a>
									</span>
									</p>

									<form id="referenceForm" action="" >
										<textarea id="referenceCont"  name="referenceCont" style="width:100%; height:195px" disabled="disabled"></textarea>
									</form>
								</div>
							</div>
							<div id="tabs1-2">
								<div class="table">
									<p class="title">Work Sheet 리스트 <strong id="slistCnt2"></strong>
									<span class="pull-right">
										<a href="javascript:;" class="button-light" id="worksheetAddRowSave">add</a>
										<a href="javascript:;" class="button-light" id="worksheetDelRowSave">delete</a>
										<a href="javascript:;" class="button-light" id="worksheetCancelBtnSave">cancel</a>
									</span>
									</p>
									<div style="position: grid;height:200px;">
									    <div id="worksheetList" data-ax5grid="worksheetList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
									</div>
								</div>
							</div>
							<div id="tabs1-3">
								<div class="table">
									<p class="title">안전요소 리스트 <strong id="slistCnt3"></strong>
									<span class="pull-right">
										<a href="javascript:;" class="button-light" id="safeAddRowSave">add</a>
										<a href="javascript:;" class="button-light" id="safeDelRowSave">delete</a>
										<a href="javascript:;" class="button-light" id="safeCancelBtnSave">cancel</a>
									</span>
									<div style="position: grid;height:200px;">
									    <div id="safeList" data-ax5grid="safeList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
									</div>
								</div>
							</div>
							<div id="tabs1-4">
								<div class="table">
									<p class="title">주의사항 <strong id="slistCnt4"></strong>
									<span class="pull-right">
										<a href="javascript:;" class="button-light" id="noticeAddRowSave">add</a>
										<a href="javascript:;" class="button-light" id="noticeDelRowSave">delete</a>
										<a href="javascript:;" class="button-light" id="noticeCancelBtnSave">cancel</a>
									</span>
									<form id="noticeForm" action="" >
										<br><textarea id="noticeCont"  name="noticeCont" style="width:100%; height:195px" disabled="disabled"></textarea></br>
									</form>
								</div>
							</div>
							<div id="tabs1-5">
								<div class="table">
									<p class="title">수행자확인<strong id="slistCnt5"></strong>
									<span class="pull-right">
										<a href="javascript:;" class="button-light" id="performerAddRowSave">add</a>
										<a href="javascript:;" class="button-light" id="performerDelRowSave">delete</a>
										<a href="javascript:;" class="button-light" id="performerCancelBtnSave">cancel</a>
									</span>
									<div style="position: grid;height:200px;">
									    <div id="performerList" data-ax5grid="performerList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
									</div>
								</div>
							</div>
							<div id="tabs1-6">
								<div class="table">
									<p class="title">병렬수행<strong id="slistCnt6"></strong>
									<span class="pull-right">
										<a href="javascript:;" class="button-light" id="parallelAddRowSave">add</a>
										<a href="javascript:;" class="button-light" id="parallelDelRowSave">delete</a>
										<a href="javascript:;" class="button-light" id="parallelCancelBtnSave">cancel</a>
									</span>
									<div style="position: grid;height:200px;">
									    <div id="parallelList" data-ax5grid="parallelList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
									</div>
								</div>
							</div>
						</div>
					</div><!-- //table wrapper -->
				</div><!-- //col-right -->

				<div class="clear"></div><!-- clear fix -->
			</div> <!-- //row -->

		</div> <!--//contents-->
	</div><!--//body-->
</body>
</html>