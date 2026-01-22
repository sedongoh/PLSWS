<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="설비마스터정보" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <ut:script src="${contextPath}/pw/jsp/common/popup/eq0101DetailPop.js"/>

	<script type="text/javascript">
       var gContextPath = "${contextPath}";
       var datas = ${param.datas};
    </script>

    <style>
		.col-form-label { padding: 0px; font-size: 13px;}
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
					<h5>[결재정보]-설비마스터</h5>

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
			<div class="box">
				<form id="eq0101Form" action="" >
					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">상위설비</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="prntEqNo" id="prntEqNo" type="text" readonly="readonly"/>
						</div>
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="eqNo" id="eqNo" type="text" readonly="readonly"/>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">사업부</label>
						<div class="col-md-4">
							<select class="form-control form-control-sm" name="plantCode" id="plantCode" disabled="disabled"></select>
						</div>
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">사업장</label>
						<div class="col-md-4">
							<select class="form-control form-control-sm" name="factoryCode" id="factoryCode" disabled="disabled"></select>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">자산관리품목</label>
						<div class="col-md-4">
							<select class="form-control form-control-sm" name="assetMng" id="assetMng" disabled="disabled"></select>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">기능</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="eqPrcs" id="eqPrcs" type="text" readonly="readonly"/>
						</div>
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">종류</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="eqTp" id="eqTp" type="text" readonly="readonly"/>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">위치</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="eqLoc" id="eqLoc" type="text" readonly="readonly"/>
						</div>
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">설비등급</label>
						<div class="col-md-4">
							<select class="form-control form-control-sm" name="eqGrd" id="eqGrd" disabled="disabled"></select>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">관리부서</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="mngOrgCd" id="mngOrgCd" type="text" readonly="readonly"/>
						</div>
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">설비운영</label>
						<div class="col-md-4">
							<select class="form-control form-control-sm" name="eqSts" id="eqSts" disabled="disabled"></select>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">제작사</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="mnfctrVndr" id="mnfctrVndr" type="text" readonly="readonly"/>
						</div>
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">제작일자</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="mnfctrYmd" id="mnfctrYmd" type="text" readonly="readonly"/>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">설치일자</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="instYmd" id="instYmd" type="text" readonly="readonly"/>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">Model No.</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="modelNo" id="modelNo" type="text" readonly="readonly"/>
						</div>
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">Serial No.</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="serialNo" id="serialNo" type="text" readonly="readonly"/>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">관리인식번호</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="mngRecNo" id="mngRecNo" type="text" readonly="readonly"/>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">납품업체</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="supplierCd" id="supplierCd" type="text" readonly="readonly"/>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">세부내용</label>
						<div class="col-md-9">
							<textarea class="form-control col-sm-5" rows="3" name="cmmnt" id="cmmnt" readonly="readonly"></textarea>
						</div>
					</div>
				</form>
			</div>
		</div>
	</div>

</body>
</html>