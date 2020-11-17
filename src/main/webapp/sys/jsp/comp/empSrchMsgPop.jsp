<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="DNL System" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>

	<!-- Common : Session Info -->
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- Common : Session Information -->
	<ut:script src="${contextPath}/sys/jsp/comp/empSrchMsgPop.js"></ut:script>
	
	<style type="text/css">
	#empForm input{
		width:98%;
	}
	</style>

<script type="text/javascript">
	var v_ImageUrl = "${constants.centerUrl}/file/downloadFileStream.xpl";
	var gContextPath = "${contextPath}";
	$.jgrid.no_legacy_api = true;
	$.jgrid.useJSON = true;
	var datas = ${param.datas};
	var v_sEmpNo = gf_IsNull(datas.empNo) ? "1400066" : datas.empNo;
</script>
</head>

<body id="popup" class="center">
	<div class="header"><!-- header -->
		<strong class="title">Employee Infomation</strong>
		<a href="#" onclick="return false;" class="close"><img  id="btnClose" src="${contextPath}/images/popup/btn_close.png" alt="" class="ico" /></a>
	</div><!-- // header -->

	<div class="container"><!-- container -->
		<div class="wrapper"><!-- wrapper -->

			<div class="list_st1">
				<div class="content">
					<form id="empForm" action="" >
					<table width="100%" border="0" cellspacing="3" cellpadding="0" class="box_s2">
						<tr>
						<td class="tit" rowspan="4" style="text-align:center ; width:110px">
						<div><img name="photoFileAtchId" id="photoFileAtchId" style="width: 125px; height:120px" margin-top:10px" src="${contextPath}"></div>


							<td class="tit" style="width:100px">Emp. No.</td>
							<td class="inpt"><input id="empNo" name="empNo" style="border: 0;" class="text" readonly></input></td>
						</tr>
						<tr>
							<td class="tit" style="width:100px">Emp. Name</td>
							<td class="inpt"><input id="empNm" name="empNm" style="border: 0;" class="text" readonly></input></td>
						</tr>
						<tr>
							<td class="tit" style="width:100px">Org. Code</td>
							<td class="inpt"><input id="orgCd" name="orgCd" style="border: 0;" class="text" readonly></input></td>
						</tr>
						<tr>
							<td class="tit" style="width:100px">Org. Name</td>
							<td class="inpt"><input id="orgNm" name="orgNm" style="border: 0;" class="text" readonly></input></td>
						</tr>
						<tr>
							<td class="tit" style="width:100px">Job Title</td>
							<td colspan="2" class="inpt"><input id="jobspNm" name="jobspNm" style="border: 0;" class="text" readonly></input></td>
						</tr>
						<tr>
							<td class="tit" style="width:100px">Phone No.</td>
							<td colspan="2" class="inpt"><input id="telno" name="telno" style="border: 0;" class="text" readonly></input></td>
						</tr>
						<tr>
							<td class="tit" style="width:100px">Mobile No.</td>
							<td colspan="2" class="inpt"><input id="mphoneNo" name="mphoneNo" style="border: 0;" class="text" readonly></input></td>
						</tr>
						<tr>
							<td class="tit" style="width:100px">E-Mail</td>
							<td colspan="2" class="inpt"><input id="email" name="email" style="border: 0;" class="text" readonly></input></td>
						</tr>
					</table>
				</form>
				</div>
			</div>
		</div><!--// wrapper -->
	</div><!--// container -->
</body>
</html>