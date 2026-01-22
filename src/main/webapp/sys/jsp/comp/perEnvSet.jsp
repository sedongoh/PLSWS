<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp"%>
<html>
<head>
	<!-- Common Library 처리 -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="GROUPWARE-ENVIRONMENT SETTING" name="title" />
		<jsp:param value="popup" name="type"/>

	</jsp:include>
	<!-- JavaScript Logic 처리  -->
	<ut:script src="${contextPath}/sys/jsp/comp/perEnvSet.js"></ut:script>

	<!-- 공통 : 세션정보 -->
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

<script type="text/javascript">
	var datas = ${param.datas};	// 파라메터로 인코딩 된 데이터

</script>

<link href="${contextPath}/css/base.css" type="text/css"
	rel="stylesheet" />

</head>
<body id="popup" class="center">
	<div class="header"><!-- header -->
		<strong class="title">Setting</strong>
		<a href="#" onclick="return false;" class="close"><img  id="btnClose" src="${contextPath}/images/popup/btn_close.png" alt="" class="ico" /></a>
	</div><!-- // header -->
	<div class="container"><!-- container -->
		<div class="wrapper"><!-- wrapper -->
			<div id="sorter"><!-- sorter -->
				<!-- Button -->
				<div class="buttons">
<!-- 					<button class="button-a s1" id="formReset">Reset</button> -->
<!-- 					<button class="button-a s1" id="formSave">save</button> -->
				</div>
			</div>



			<div class="list_st1">
				<div class="content">
					<form id="perEnvSetForm" onsubmit="validate();">
						<div class="title"><span>Change Password</span>&nbsp;&nbsp;<span>(More than 5 digits or characters)</span>
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="pwdSave">저장</a>
							</span>
						</div>
						<table width="100%" border="0" cellspacing="3" cellpadding="0" class="box_s2">
							<col width="149">
							<col width="">
	<!-- 						<tr> -->
	<!-- 							<td class="tit">Current Password</td> -->
	<!-- 							<td class="inpt">&nbsp; -->
	<!-- 								<input type="text" name="pwd" > -->
	<!-- 							</td> -->
	<!-- 						</tr> -->
							<tr>
								<td class="tit">New Password</td>
								<td class="inpt">&nbsp;
	<!-- 								<input type="password" name="nPwd" > -->
									<input type="password" name="newPwd" id="newPwd" style="width:152px" class="text"></input>
								</td>
							</tr>
							<tr>
								<td class="tit">Confirm Password</td>
								<td class="inpt">&nbsp;
									<input type="password" name="cfrPwd" id="cfrPwd" style="width:152px" class="text"></input>
								</td>
							</tr>
						</table>
						<br>
						<div class="title"><span>Language Setting</span>
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="localSave">save</a>
							</span>
						</div>
						<table width="100%" border="0" cellspacing="3" cellpadding="0" class="box_s2">
							<col width="149">
							<col width="">
							<tr>
								<td class="tit">Language</td>
								<td class="inpt">
									<select name='langCd' style="width:152px">
										<option value="en_US">English</option>
										<option value="ko_KR">Korean</option>
									</select>
								</td>
							</tr>
						</table>
						<br>
						<div class="title"><span>Alert Setting</span>
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="alertSave">save</a>
							</span>
						</div>
						<table width="100%" border="0" cellspacing="3" cellpadding="0" class="box_s2">
							<col width="149">
							<col width="149">
							<col width="120">
							<col width="">
							<tr>
								<td class="tit">Mail Alert</td>
								<td class="inpt">
									<input type="radio"	name="emailSendYn" value="Y"><span>&nbsp;Yes</span>
									<input type="radio" name="emailSendYn" value="N"><span>&nbsp;No</span>
								</td>
								<td class="tit">Message Alert</td>
								<td class="inpt" colspan="3">
									<input type="radio"	name="msgSendYn" value="Y"><span>&nbsp;Yes</span>
									<input type="radio" name="msgSendYn" value="N"><span>&nbsp;No</span>
								</td>
							</tr>
						</table>
						<br>
						<div id="substituterTitle" class="title"><span>Substituter Setting</span>
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="subSave">save</a>
							</span>
						</div>
						<table id="substituterTable" width="100%" border="0" cellspacing="3" cellpadding="0" class="box_s2">
							<col width="149">
							<col width="149">
							<col width="120">
							<col width="">
							<tr>
								<td class="tit">Absence</td>
								<td class="inpt radio_sel1">
									<input type="radio"	name="proxySignYn" value="Y"><span>&nbsp;Yes</span>
									<input type="radio" name="proxySignYn" value="N"><span>&nbsp;No</span>
								</td>
								<td class="tit">Substituter</td>
								<td class="inpt">
								 	<span id="emp" style="width:170px"></span>
								</td>
							</tr>
							<!-- <tr>
								<td class="tit">E-mail Receive Setting</td>
								<td class="inpt" colspan="3">
									<input type="radio"	name="signEmailSendYn" value="Y"><span>&nbsp;Yes</span>
									<input type="radio" name="signEmailSendYn" value="N"><span>&nbsp;No</span>
								</td>
							</tr> -->
							<tr>
								<td class="tit">Absence Period</td>
								<td class="inpt" colspan="3">
									<input type="text" name="stDt" id="stDt" style="width:130px" class="text" >
									<span>&nbsp;~&nbsp;</span>
									<input type="text" name="edDt" id="edDt" style="width:130px" class="text" >
								</td>
							</tr>
							<tr>
								<td class="tit">Reason of Proxy Approve</td>
								<td class="inpt" colspan="3">
									<textarea name="proxySignResn"rows="5" style="width:98%;"></textarea>
								</td>
							</tr>
						</table>
					</form>
				</div>
			</div>
		</div>
		<!-- wrapper -->
	</div>
	<!-- container -->
</body>
</html>