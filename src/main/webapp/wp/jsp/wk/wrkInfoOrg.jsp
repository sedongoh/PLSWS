<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library 처리 -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="기준정보" name="title"/>
	</jsp:include>
	<!-- 파일  관리 컴포넌드 -->
	<jsp:include page="/jsp/comp/fileupload/uploadComp.jsp"/>

	<!-- Common : Session Info -->
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic 처리 -->
	<ut:script src="${contextPath}/wp/jsp/wk/wrkInfo.js"></ut:script>

	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">
// 		var orderCd = ${param.orderCd};
// 		var orderVer = ${param.orderVer};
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
					<button class="button-a" id="formMove">작업절차서 상세</button>
					<button class="button-a" id="formSave">Save</button>
					<button class="button-a" id="formRetrieve">Retrieve</button>
				</div>

				<form id="searchForm" action="" >
					<div class="table-wrapper"><!-- table-wrapper -->
						<table class="table-sort" cellspacing="0">
						<tr>
							<td>
								<span class="subject">검색</span>
								<input name="infoNm" id="infoNm" type="text" style="width:200px" class="text"/>
							</td>
						</tr>
						</table>
					</div>
				</form>
			</div><!-- //sorter -->

			<div class="row"><!-- row -->
				<!-- ProcessBase List-->
				<div class="col-upper"><!-- col-upper -->
					<div class="table">

						<p class="title">작업절차서 기본<strong id="listCnt1"></strong>
							<strong id="listCnt1"></strong>
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="verRowSave">작업버전추가</a>
								<a href="javascript:;" class="button-light" id="addRowSave">Add</a>
								<a href="javascript:;" class="button-light" id="delRowSave">Delete</a>
								<a href="javascript:;" class="button-light" id="cancelBtnSave">Cancel</a>
							</span>
						</p>

						<div style="position: grid;height:300px;">
						    <div id="workInfoList" data-ax5grid="workInfoList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
						</div>
					</div>
				</div>
				<div class="col-downer"><!-- col-downer -->
					<div class="wrapper">
						<div class="list_st1">
							<form id="workInfoForm" action="" >
								<table width="100%" border="0" cellspacing="3" cellpadding="0" class="box_s2">
									<col width="85px"/>
									<col width=""/>
									<col width="85px"/>
									<col width=""/>
									<col width="85px"/>
									<col width=""/>
									<tr>
										<td class="tit">리비전</td>
										<td class="inpt"><input name="revisionName" id="revisionNm" type="text" style="width:245px" class="text" readonly/></input>
										<a href="#0" id="btnRevisionPop" class="f_r" id="RevisionPop"><img src="/images/common/btn_search.png" ></a></td>
										<td class="tit">공정유형</td>
										<td class="inpt"><select name="processTp" id="processTp" type="text" style="width:265px" class="sel_st1"/></select></td>
										<td class="tit">작업버전</td>
										<td class="inpt"><input name="orderVer" id="orderVer" style="width:265px" class="text" readonly></input></td>
									</tr>
									<tr>
										<td class="tit">작업코드</td>
										<td class="inpt"><input name="orderCd" id="orderCd" style="width:265px" class="text"></input></td>
										<td class="tit">작업명</td>
										<td class="inpt"><input name="orderName" id="orderName" style="width:265px" class="text"></input></td>
										<td class="tit">작업책임자</td>
										<td class="inpt"><input name="workCharge" id="workCharge" style="width:265px" class="text"></input></td>
									</tr>
									<tr>
										<td class="tit">정비책임자</td>
										<td class="inpt"><input name="repairCharge" id="repairCharge" style="width:265px" class="text"></input></td>
										<td class="tit">안전책임자</td>
										<td class="inpt"><input name="safeCharge" id="safeCharge" type="text" style="width:265px" class="text"/></input></td>
										<td class="tit">품질책임자</td>
										<td class="inpt"><input name="qualityCharge" id="qualityCharge" type="text" style="width:265px" class="text"/></input></td>
									</tr>
									<tr>
										<td class="tit">작업장</td>
										<td class="inpt"><input name="workPlace" id="workPlace" type="text" style="width:265px" class="text"/></input></td>
										<td class="tit">비고</td>
										<td class="inpt"><input name="rem" id="rem" type="text" style="width:265px" class="text"/></input></td>
										<td class="tit">첨부파일</td>
										<td class="inpt"><input name="fileAtchId" id="fileAtchId" type="text" style="width:245px" class="text" readonly/></input>
										<a href="#0" id="btnfileAtchPop" class="f_r" id="fileAtchPop"><img src="/images/common/btn_search.png" ></a></td>
									</tr>
								</table>
							</form>
						</div><!--// list_st1-->
					</div><!--// wrapper-->
				</div><!-- //col-downer -->
			</div><!-- //row -->
		</div><!--//contents -->
	</div><!--//body-->
</body>
</html>