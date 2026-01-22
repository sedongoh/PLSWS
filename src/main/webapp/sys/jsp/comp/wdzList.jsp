<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library 처리 -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="결재시스템" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>

	<!-- JavaScript Logic 처리 -->
	<ut:script src="${contextPath}/sys/jsp/comp/wdzList.js"></ut:script>

	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">
		var v_signbxCd = "${param.signbxCd}";
	</script>

	
</head>
<body class="page-sub">

<!--
	Class Name 	: signBox.jsp
	Description : Doc. Box - Doc. Box 코드(signBox)를 통해 Doc. Status에 맞는 함으로 동작 함
	 			  - Pending box 		: B01
	 			  - 기안함 		: B02
	 			  - 진행함 		: B03
	 			  - Complete Box 		: B04
	 			  - Reject/Withdraw Box 	: B05
 -->
	<!--right-->

	<div id="body"><!-- body -->

		<div id="contents"><!-- contents -->

			<div id="breadcrumb"><!-- breadcrumb -->
				<a href="javascript:;">Doc. Box</a>
				&nbsp;&gt;&nbsp;
				<a href="javascript:;" id="signbxNmNavi"></a>
			</div><!-- // breadcrumb -->

			<div id="sorter"><!-- sorter -->
				<!-- Button -->
				<div class="buttons">
					<button class="button-a s1" id="wdzCreate">신규</button>
					<button class="button-a s1" id="wdzSearch">retrieve</button>
				</div>

				<form id="searchForm" action="" >
					<div class="table-wrapper"><!-- table-wrapper -->
						<table class="table-sort" cellspacing="0">
							<col width="33%">
							<col width="33%">
							<col width="33%">
							<tr>
								<td>
									<span class="subject">Biz. Class</span>
									<select name="sysCd" id="sysCd" style="width:126px" class="sel_st1"></select>
								</td>
							</tr>
						</table>
					</div>
				</form>
			</div><!-- // sorter -->

			<div class="table"><!-- table wrapper -->
				<p class="title"><span id="signbxNmCnt"></span>List&nbsp;<strong id="listCnt"></strong></p>

				<!--리스트-->
				<table id="wdzList" style="width: 900px;"></table>
				<div id="wdzPager"></div>
				<!--//리스트-->
			</div>
			<!--//Doc. Box 목록-->

		</div>
		<!--//CONTENTS-->
	</div>
	<!--//right-->

</body>
</html>