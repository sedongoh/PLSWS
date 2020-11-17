<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="설비종류" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <ut:script src="${contextPath}/pw/jsp/common/popup/wo0201DetailPop.js"/>

	<script type="text/javascript">
       var gContextPath = "${contextPath}";
       var datas = ${param.datas};
    </script>

</head>
<body>
	<div class="row">
		<div class="col-md-12">
			<div class="box">
				<header>
					<div class="icons">
						<i class="fa fa-th-large"></i>
					</div>
					<h5>작업계획서 POPUP</h5>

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
				<form id="wo0201Form" action="" >
					<div class="col-md-12">
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">W/O No</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="woNo" id="woNo" type="text" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">작업명</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="woNm" id="woNm" type="text" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">작업상태</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="woSts" id="woSts" type="hidden"/>
								<input class="form-control form-control-sm" name="woStsNm" id="woStsNm" type="text" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="itemNo" id="itemNo" type="text" readonly="readonly" disabled="disabled" style="display:inline-block;width:49%;"/>
								<input class="form-control form-control-sm" name="eqNm" id="eqNm" type="text" readonly="readonly" disabled="disabled" style="display:inline-block;width:49%;"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">작업구분</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="woTp" id="woTp" type="hidden"/>
								<input class="form-control form-control-sm" name="woTpNm" id="woTpNm" type="text" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
						<div class="col-md-6">   
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">작업중요도</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="woGrd" id="woGrd" type="hidden"/>
								<input class="form-control form-control-sm" name="woGrdNm" id="woGrdNm" type="text" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">작업조건</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="workCndtCd" id="workCndtCd" type="hidden"/>
								<input class="form-control form-control-sm" name="workCndtNm" id="workCndtNm" type="text" style="display:inline-block;width:40%;" readonly="readonly" disabled="disabled"/>
								<input class="form-control form-control-sm" name="workCndtHour" id="workCndtHour" type="text" style="display:inline-block;width:40%;" readonly="readonly" disabled="disabled"/>
								(HR)
							</div>
						</div>     
						<div class="col-md-6">      
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">작업종류</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="woKind" id="woKind" type="hidden"/>
								<input class="form-control form-control-sm" name="woKindNm" id="woKindNm" type="text" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">우선순위</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="priorCd" id="priorCd" type="hidden"/>
								<input class="form-control form-control-sm" name="priorNm" id="priorNm" type="text" readonly="readonly" disabled="disabled"/>
							</div>
						</div>     
						<div class="col-md-6">      
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">요청번호</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="reqNo" id="reqNo" type="text" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">작업요청부서</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="reqOrgCdDesc" id="reqOrgCdDesc" type="text" readonly="readonly" disabled="disabled"/>
							</div>
						</div>     
						<div class="col-md-6">      
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">작업요청일자</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="reqYmd" id="reqYmd" type="text" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">요청자</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="reqUserId" id="reqUserId" type="text" readonly="readonly" disabled="disabled"/>
							</div>
						</div>     
						<div class="col-md-6">      
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">요청작업기간</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="reqStartYmd" id="reqStartYmd" type="text" style="display:inline-block;width:45%;" readonly="readonly" disabled="disabled"/>
								~
								<input class="form-control form-control-sm" name="reqEndYmd" id="reqEndYmd" type="text" style="display:inline-block;width:45%;" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">   
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">계획자</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="planUserId" id="planUserId" type="text" style="display:inline-block;width:49%;" readonly="readonly" disabled="disabled"/>
								<input class="form-control form-control-sm" name="planUserDesc" id="planUserDesc" type="text" style="display:inline-block;width:49%;" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">계획부서</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="planOrgCd" id="planOrgCd" type="text" style="display:inline-block;width:49%;" readonly="readonly" disabled="disabled"/>
								<input class="form-control form-control-sm" name="planOrgCdDesc" id="planOrgCdDesc" type="text" style="display:inline-block;width:49%;" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">   
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">작업자</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="workUserId" id="workUserId" type="text" style="display:inline-block;width:49%;" readonly="readonly" disabled="disabled"/>
								<input class="form-control form-control-sm" name="workUserNm" id="workUserNm" type="text" style="display:inline-block;width:49%;" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">작업부서</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="orgCd" id="orgCd" type="text" style="display:inline-block;width:49%;" readonly="readonly" disabled="disabled"/>
								<input class="form-control form-control-sm" name="orgDesc" id="orgDesc" type="text" style="display:inline-block;width:49%;" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">      
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">계획작업기간</label>
							<div class="col-md-9" style="display: inline-flex;">
								<input type="text" class="form-control" name="planStartYmd" id="planStartYmd"  placeholder="yyyy-mm-dd" style="display: inline-block;" readonly="readonly" disabled="disabled">
								<input type='text' class="form-control" id="planStartTime" name="planStartTime" value="00:00" readonly="readonly" disabled="disabled" />
								<i class="fas fa-ellipsis-h" style="margin-top: 10px;"></i>
								<input type="text" class="form-control" name="planEndYmd" id="planEndYmd"  placeholder="yyyy-mm-dd" style="display: inline-block;" readonly="readonly" disabled="disabled">
								<input type='text' class="form-control" id="planEndTime" name="planEndTime" value="00:00" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">작업내용</label>
							<div class="col-md-9">
								<input class="form-control form-control-sm" name="cmmnt" id="cmmnt" type="text" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					
				</form>
			</div>
		</div>
	</div>

</body>
</html>