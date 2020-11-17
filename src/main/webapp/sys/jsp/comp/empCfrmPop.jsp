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
	<ut:script src="${contextPath}/sys/jsp/comp/empCfrmPop.js"></ut:script>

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
	var v_sEmpNm = gf_IsNull(datas.empNm) ? "" : datas.empNm;
	var v_sEmpNo = gf_IsNull(datas.empNo) ? "" : datas.empNo;
	var v_sRtrd = gf_IsNull(datas.isRtrd) ? "" : datas.isRtrd;
	var v_sPrivTp = gf_IsNull(datas.privTp) ? "" : datas.privTp;
</script>
</head>

<body id="popup" class="center">
	<div class="header"><!-- header -->
		<strong class="title">Employee Selection</strong>
		<a href="#" onclick="return false;" class="close"><img  id="btnClose" src="${contextPath}/images/popup/btn_close.png" alt="" class="ico" /></a>
	</div><!-- // header -->

	<div class="container"><!-- container -->
		<div class="wrapper"><!-- wrapper -->
			<div id="sorter"><!-- sorter -->
				<div class="buttons">
					<button class="button-a" id="btnConfirm">확인</button>
	            </div>

				<!--Retrieve Condition-->
				<div class="table-wrapper"><!-- table-wrapper -->
					<table class="table-sort" cellspacing="0">
					<tr>
						<td>
							<select name="srchCon" id="srchCon" style="width:126px" class="sel_st1" ></select>
							<input type="text" name="txtSrchTxt" id="txtSrchTxt" value="" style="width:150px;" class="text"/>
						<td>
							<span class="title">Month of Hired
							<select style="width:130px" class="sel_st1" name="srchMonth" id="srchMonth"></select>
						<td>
							<span class="pull">
								<a href="javascript:;" class="button-light" id="empSrch">Search</a>
							</span>
						</td>
					</tr>
				</table>
				</div>
				<!--//Retrieve Condition-->
			</div>

			<div class="row"><!-- row -->
				<div class="col-left"><!-- col-left -->
					<div class="table"><!-- table-wrapper -->
						<div class="title2"><span>Organizaiotn</span> List<strong id="listCnt"></strong>
<!-- 							<span class="pull-right"> -->
<!-- 								<a href="javascript:;" class="button-light" id="treeReset">Init</a> -->
<!-- 							</span> -->
						</div>
						<div class="menu-tree-list scroll" style="overflow:hidden; height:233px;">
							<ul id="orgTree" class="ztree" style="overflow: auto; height: 213px; padding:10px;"></ul>
						</div>
					</div><!--// table-wrapper -->
				</div><!--// col-left -->
				<div class="col-right"><!-- col-right -->
					<div class="col-upper"><!-- col-upper -->
						<div class="title2"><span>Employee</span> List<strong id="listCnt2"></strong></div>
						<div class="table-wrapper scroll"><!-- table-wrapper -->
							<table id="empList" style="width: 300px;"></table>
							<div id="empListPager"></div>
						</div>
					</div><!--// col-upper -->
					<div class="col-downer"><!-- col-downer -->
						<div class="table"><!-- table -->

						</div><!--// table -->
					</div><!--// col-downer -->

				</div><!--// col-right -->
			<div class="list_st1">
				<div class="content">
					<form id="empForm" action="" >
					<table width="100%" border="0" cellspacing="3" cellpadding="0" class="box_s2">
						<div class="title"><span>Employee Information</span></div>
						<td class="tit" rowspan="9" style="text-align:center ; width:110px">
						<div><img name="photoFileAtchId" id="photoFileAtchId" style="width: 125px; height:120px" margin-top:10px" src="${contextPath}"></div>
						<div>Status : <span id="status" style="width:75px; margin-top:3px" class="int_s5"><span id="status"></span></span></div>

						<tr>
							<td class="tit" style="width:100px">Emp. No.</td>
							<td class="inpt"><input id="empNo" name="empNo" style="border: 0;" class="text" readonly="readonly"></input></td>
							<td class="tit" style="width:100px">Emp. Name</td>
							<td class="inpt"><input id="empNm" name="empNm" style="border: 0;" class="text" readonly="readonly"></input></td>
						</tr>
						<tr>
							<td class="tit" style="width:100px">Org. Code</td>
							<td class="inpt"><input id="orgCd" name="orgCd" style="border: 0;" class="text" readonly="readonly"></input></td>
							<td class="tit" style="width:100px">Org. Name</td>
							<td class="inpt"><input id="orgNm" name="orgNm" style="border: 0;" class="text" readonly="readonly"></input></td>
						</tr>
						<tr>
							<td class="tit" style="width:100px">Job Title</td>
							<td class="inpt"><input id="jobspNm" name="jobspNm" style="border: 0;" class="text" readonly="readonly"></input></td>
							<td class="tit" style="width:100px">E-Mail</td>
							<td class="inpt"><input id="email" name="email" style="border: 0;" class="text" readonly="readonly"></input></td>
						</tr>
						<tr>
							<td class="tit" style="width:100px">Phone No.</td>
							<td class="inpt"><input id="telno" name="telno" style="border: 0;" class="text" readonly="readonly"></input></td>
							<td class="tit" style="width:100px">Mobile No.</td>
							<td class="inpt"><input id="mphoneNo" name="mphoneNo" style="border: 0;" class="text" readonly="readonly"></input></td>
						</tr>
					</table>
				</form>
				</div>
			</div>

				<div class="clear"></div>

			</div><!--// row -->
		</div><!--// wrapper -->
	</div><!--// container -->
</body>
</html>