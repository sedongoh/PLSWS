<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="작업결과서정보" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <ut:script src="${contextPath}/pw/jsp/common/popup/wo0301DetailPop.js"/>

	<script type="text/javascript">
       var gContextPath = "${contextPath}";
       var datas = ${param.datas};
    </script>

    <style>
		.col-form-label { padding: 0px; font-size: 12px;}
		.form-control { font-weight: bold; font-size: 12px;}
		.form-row { margin-bottom: 3px;}
	</style>

</head>
<body>
	<div class="row">
		<div class="col-md-12">
			<div class="box">
				<header>
					<div class="icons">
						<i class="fa fa-th-large"></i>
					</div>
					<h5>[결재정보]-W/O 결과서</h5>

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
			<div class="col-md-7">
				<div class="box">
					<form id="wo0301Form" action="" >
						<div class="col-md-12 form-row">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">설비라인</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="eqLine" id="eqLine" type="text" readonly="readonly"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">W/O No</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="woNo" id="woNo" type="text" readonly="readonly"/>
							</div>
						</div>

						<div class="col-md-12 form-row">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="eqNo" id="eqNo" type="text" readonly="readonly"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">작업구분</label>
							<div class="col-md-5">
								<select class="form-control form-control-sm" name="woTp" id="woTp" disabled="disabled"></select>
							</div>
						</div>

						<div class="col-md-12 form-row">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">작업상태</label>
							<div class="col-md-5">
								<select class="form-control form-control-sm" name="woSts" id="woSts" disabled="disabled"></select>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">수리구분</label>
							<div class="col-md-5">
								<select class="form-control form-control-sm" name="repairTp" id="repairTp" disabled="disabled"></select>
							</div>
						</div>

						<div class="col-md-12 form-row">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">요청번호</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="reqNo" id="reqNo" type="text" readonly="readonly"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">요청자</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="reqUserId" id="reqUserId" type="text" readonly="readonly"/>
							</div>
						</div>

						<div class="col-md-12 form-row">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">계획자</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="planUserId" id="planUserId" type="text" readonly="readonly"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">계획부서</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="planOrgCd" id="planOrgCd" type="text" readonly="readonly"/>
							</div>
						</div>

						<div class="col-md-12 form-row">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">요청경로</label>
							<div class="col-md-5">
								<select class="form-control form-control-sm" name="reqTp" id="reqTp" disabled="disabled"></select>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">W/O생성구분</label>
							<div class="col-md-5">
								<select class="form-control form-control-sm" name="woDiv" id="woDiv" disabled="disabled"></select>
							</div>
						</div>

						<div class="col-md-12 form-row">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">요청일시</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="reqDt" id="reqDt" type="text" readonly="readonly"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">접수일시</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="receiptDt" id="receiptDt" type="text" readonly="readonly"/>
							</div>
						</div>

						<div class="col-md-12 form-row">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">계획작업기간</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="planTerm" id="planTerm" type="text" readonly="readonly"/>
							</div>
						</div>

						<div class="col-md-12 form-row">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">작업자</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="workUserId" id="workUserId" type="text" readonly="readonly"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">작업부서</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="orgCd" id="orgCd" type="text" readonly="readonly"/>
							</div>
						</div>

						<div class="col-md-12 form-row">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">고장기간</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="brokenTerm" id="brokenTerm" type="text" readonly="readonly"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">작업기간</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="workTerm" id="workTerm" type="text" readonly="readonly"/>
							</div>
						</div>

						<div class="col-md-12" style="margin-bottom: 5px;">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">작업내용</label>
							<div class="col-md-11">
								<textarea class="form-control col-sm-5" rows="4" name="workDesc" id="workDesc" readonly="readonly"></textarea>
							</div>
						</div>

						<div class="col-md-12" style="margin-bottom: 5px;">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">주요지시사항</label>
							<div class="col-md-11">
								<textarea class="form-control col-sm-5" rows="1" name="cmmnt" id="cmmnt" readonly="readonly"></textarea>
							</div>
						</div>

						<div class="col-md-12 form-row">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">첫생산확인자</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="fstProdChkUserId" id="fstProdChkUserId" type="text" readonly="readonly"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">첫생산품확인</label>
							<div class="col-md-5">
								<select class="form-control form-control-sm" name="fstPprodChk" id="fstPprodChk" disabled="disabled"></select>
							</div>
						</div>

						<div class="col-md-12 form-row">
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">수리지연사유</label>
							<div class="col-md-5">
								<input class="form-control form-control-sm" name="workDelayCmmnt" id="workDelayCmmnt" type="text" readonly="readonly"/>
							</div>
						</div>
					</form>
				</div>
			</div>
			<div class="col-md-5">
				<div class="box ui-sortable-handle">
					<header>
						<h5>인건비</h5>
					</header>
				</div>
				<div id="defaultTable1" class="body collapse in">
					<div style="position: grid;height:200px;">
					    <div id="apprCraftList" data-ax5grid="apprCraftList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'}, dsNm:'ds_CraftList', grdNm:'인건비' }" style="height: 100%;"></div>
					</div>
				</div>
				<div class="box ui-sortable-handle">
					<header>
						<h5>자재</h5>
					</header>
				</div>
				<div id="defaultTable1" class="body collapse in">
					<div style="position: grid;height:200px;">
					    <div id="apprMaterialList" data-ax5grid="apprMaterialList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'}, dsNm:'ds_MaterialList', grdNm:'자재' }" style="height: 100%;"></div>
					</div>
				</div>
			</div>
		</div>
	</div>

</body>
</html>