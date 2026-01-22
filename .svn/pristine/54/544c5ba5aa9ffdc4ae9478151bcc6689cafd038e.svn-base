<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="예방정비마스터정보" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
    <ut:script src="${contextPath}/pw/jsp/common/popup/mt0101DetailPop.js"/>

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
					<h5>[결재정보]-예방정비마스터</h5>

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
				<form id="mt0101Form" action="" >
					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">설비라인</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="eqLine" id="eqLine" type="text" readonly="readonly"/>
						</div>
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">예방정비</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="pmNo" id="pmNo" type="text" readonly="readonly"/>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="eqNo" id="eqNo" type="text" readonly="readonly"/>
						</div>
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">작업중요도</label>
						<div class="col-md-4">
							<select class="form-control form-control-sm" name="woGrd" id="woGrd" disabled="disabled"></select>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">휴일지정당력</label>
						<div class="col-md-4">
							<select class="form-control form-control-sm" name="calCd" id="calCd" disabled="disabled"></select>
						</div>
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">우선순위</label>
						<div class="col-md-4">
							<select class="form-control form-control-sm" name="priorCd" id="priorCd" disabled="disabled"></select>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">계획부서</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="planOrgCd" id="planOrgCd" type="text" readonly="readonly"/>
						</div>
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">정비시간</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="pmHour" id="pmHour" type="text" readonly="readonly"/>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">최근PM일자</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="lastPmYmd" id="lastPmYmd" type="text" readonly="readonly"/>
						</div>
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">PM예정일</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="prevPmYmd" id="prevPmYmd" type="text" readonly="readonly"/>
						</div>
					</div>

					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">작업조건</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="workCndtCd" id="workCndtCd" type="text" readonly="readonly"/>
						</div>
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">PM구분</label>
						<div class="col-md-4">
							<select class="form-control form-control-sm" name="pmTp" id="pmTp" disabled="disabled"></select>
						</div>
					</div>
					<div class="col-md-12 form-row">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">주기</label>
						<div class="col-md-4">
							<input class="form-control form-control-sm" name="cycleCd" id="cycleCd" type="text" readonly="readonly"/>
						</div>
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">정비요일</label>
						<div class="col-md-4">
							<select class="form-control form-control-sm" name="dayWeek" id="dayWeek" disabled="disabled"></select>
						</div>
					</div>

					<div class="col-md-12" style="margin-bottom: 5px;">
						<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">작업내용</label>
						<div class="col-md-9">
							<textarea class="form-control col-sm-5" rows="3" name="workDesc" id="workDesc" readonly="readonly"></textarea>
						</div>
					</div>

					<div class="col-md-12" style="margin-bottom: 5px;">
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