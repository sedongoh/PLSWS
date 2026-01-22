<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="결재" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <ut:script src="${contextPath}/pw/jsp/common/popup/afReqPop.js"/>
    <ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>

    <script type="text/javascript">
       var gContextPath = "${contextPath}";
       var datas = ${param.datas};
    </script>

    <style>
		.form-control { font-weight: bold; font-size: 12px;}
	</style>

</head>
<body>
<div class="row">
<div class="col-lg-12">
	<div class="box">
		<header>
			<div class="icons">
				<i class="fa fa-th-large"></i>
			</div>
			<h5>전자결재</h5>

			<div class="toolbar">
				<nav style="padding: 6px;">
					<a href="#" onclick="return false;" class="close" id="btnClose" >
						<i class="fa fa-window-close" style="font-size:25px;"></i>
					</a>
				</nav>
			</div>
		</header>
	</div>
</div>
</div>
<div id="content">
	<div class="row">
		<div class="col-lg-12">
			<div class="box">
				<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
					<p class="title"><span>결재 리스트  </span>
						<span class="pull-right">
							<button type="button" class="btn btn-primary btn-sm" id="btnSelfConfirm">전결처리</button>
							<button type="button" class="btn btn-primary btn-sm" id="btnConfirm">결재요청</button>
						</span>
					</p>
				</div>
			</div>
		</div>
		<div class="col-lg-12">
			<div class="panel-body" style="position:grid; height:200px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
			    <div id="reqGrid" data-ax5grid="reqGrid" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
			</div>
		</div>
	</div>

	<div class="row">
		<form id="reqForm" action="" >
			<div class="col-lg-12">
				<div id="borderedTable" class="body collapse in">
					<table class="table table-bordered responsive-table">
						<tbody>
							<tr>
								<td><label class="col-form-label" >결재번호</label></td>
								<td><input class="form-control form-control-sm" type="text" name="apprNo" id="apprNo" class="text" disabled="disabled"/></td>
								<td><label class="col-form-label" >결재상태</label></td>
								<td><select class="form-control form-control-sm" name="apprSts" id="apprSts" disabled="disabled"></select></td>
							</tr>
							<tr>
								<td><label class="col-form-label" >제목</label></td>
								<td colspan="3"><input class="form-control form-control-sm" name="title" id="title" type="text" class="text"/></td>
							</tr>
							<tr>
								<td><label class="col-form-label" >기안일자</label></td>
								<td><input class="form-control form-control-sm" name="appYmd" id="appYmd" type="text" class="text" disabled="disabled"/></td>
								<td><label class="col-form-label" >기안자</label></td>
								<td><input class="form-control form-control-sm" name="appUser" id="appUser" type="text" class="text" readonly="readonly"/></td>
							</tr>
							<tr>
								<td><label class="col-form-label" >결재종류</label></td>
								<td><select class="form-control form-control-sm" name="apprTp" id="apprTp" disabled="disabled"></select></td>
								<td><label class="col-form-label" >문서번호</label></td>
								<td><input class="form-control form-control-sm" name="dutyNo" id="dutyNo" type="text" class="text" readonly="readonly"/></td>
							</tr>
							<tr>
								<td><label class="col-form-label" >내용</label></td>
								<td colspan="3">
									<textarea class="form-control form-control-sm" name="cmmnt" id="cmmnt" maxlength="1024" style="width: 100%;" rows="3"></textarea>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</div>
		</form>
	</div>
	<div class="row">
		<div class="col-lg-12">
			<div class="box">
				<div class="table" style="margin: 10px 0px;"><!-- table wrapper -->
					<p class="title"><span>결재 리스트  </span>
						<span class="pull-right">
							<button type="button" class="btn btn-primary btn-sm" id="apprMoveUp">△</button>
							<button type="button" class="btn btn-primary btn-sm" id="apprMoveDown">▽</button>
							<button type="button" class="btn btn-primary btn-sm" id="apprLineSave">결재라인저장</button>
							<button type="button" class="btn btn-primary btn-sm" id="apprLine">결재라인</button>
							<button type="button" class="btn btn-primary btn-sm" id="apprUser">결재자지정</button>
							<button type="button" class="btn btn-primary btn-sm" id="apprDel">결재자삭제</button>
							<button type="button" class="btn btn-primary btn-sm" id="apprInit">초기화</button>
						</span>
					</p>
				</div>
			</div>
		</div>
		<div class="col-lg-12" id="titleDiv" style="display:none;">
			<div class="box">
				<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">결재라인명</label>
				<div class="col-lg-9" style="display: inline-flex;">
					<input class="form-control" name="apprLinetitle" id=apprLinetitle type="text"/>
					<button type="button" class="btn btn-light btn-sm" id="lineBtnSave">save</button>
				</div>
			</div>
		</div>
		<div class="col-lg-12">
			<div class="panel-body" style="position:grid; height:250px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
			    <div id="apprGrid" data-ax5grid="apprGrid" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
			</div>
		</div>
	</div>
</div>




</body>
</html>