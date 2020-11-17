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

    <%@include file="/jsp/comm/include/sessionInfo.jsp" %>
    <ut:script src="${contextPath}/pw/jsp/common/popup/wo0101DetailPop.js"/>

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
					<h5>작업요청서 POPUP</h5>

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
				<form id="wo0101Form" action="" >
					<div class="col-md-12">
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">요청번호</label>
							<div class="col-md-9">
								<input class="form-control" name="reqNo" id="reqNo" type="text" style="width:100%" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">요청명</label>
							<div class="col-md-9">
								<input class="form-control" name="reqNm" id="reqNm" type="text" style="width:100%" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">요청상태</label>
							<div class="col-md-9">   
								<input class="form-control" name="woReqSts" id="woReqSts" type="hidden" />
								<input class="form-control" name="woReqStsNm" id="woReqStsNm" type="text" style="width:100%" readonly="readonly" disabled="disabled"/>
							</div>   
						</div>
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
							<div class="col-md-9">
								<input class="form-control" name="itemNo" id="itemNo" type="text" style="display:inline-block;width:45%;" readonly="readonly" disabled="disabled"/>
								<input class="form-control" name="eqNm" id="eqNm" type="text" style="display:inline-block;width:45%;" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">작업구분</label>
							<div class="col-md-9">
								<input class="form-control" name="woTp" id="woTp" type="hidden"/>
								<input class="form-control" name="woTpNm" id="woTpNm" type="text" style="width:100%" readonly="readonly" disabled="disabled"/>
							</div>   
						</div>
						<div class="col-md-6">   
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">작업중요도</label>
							<div class="col-md-9">   
								<input class="form-control" name="woGrd" id="woGrd" type="hidden"/>
								<input class="form-control" name="woGrdNm" id="woGrdNm" type="text" style="width:100%" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">우선순위</label>
							<div class="col-md-9">
								<input class="form-control" name="priorCd" id="priorCd" type="hidden"/>    
								<input class="form-control" name="priorNm" id="priorNm" type="text" style="width:100%" readonly="readonly" disabled="disabled"/>
							</div>
						</div>     
						<div class="col-md-6">      
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">요청일자</label>
							<div class="col-md-9">
								<input class="form-control" name="reqYmd" id="reqYmd" type="text" style="width:100%" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">계획부서</label>
							<div class="col-md-9">
								<input class="form-control" name="planOrgCd" id="planOrgCd" type="hidden"/>
								<input class="form-control" name="planOrgCdDesc" id="planOrgCdDesc" type="text" readonly="readonly" disabled="disabled"/>
							</div>
						</div>     
						<div class="col-md-6">      
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">요청일자</label>
							<div class="col-md-9">
								<input class="form-control" name="reqYmd" id="reqYmd" type="text" style="width:100%" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">요청자</label>   
							<div class="col-md-9">
								<input class="form-control" name="reqUserId" id="reqUserId" type="text" style="display:inline-block; width:49%;" readonly="readonly"/>
								<input class="form-control" name="reqUserNm" id="reqUserNm" type="text" style="display:inline-block; width:49%;" readonly="readonly"/>
							</div>
						</div>     
						<div class="col-md-6">      
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">요청일자</label>
							<div class="col-md-9">
								<input class="form-control" name="reqYmd" id="reqYmd" type="text" style="width:100%" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">요청작업기간</label>
							<div class="col-md-9">
								<div class="input-group" data-ax5picker="basic">
						            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="reqStartYmd" name="reqStartYmd" readonly="readonly" disabled="disabled">
						            <span class="input-group-addon">~</span>
						            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="reqEndYmd" name="reqEndYmd" readonly="readonly" disabled="disabled">
						        </div>
							</div>
						</div>     
						<div class="col-md-6">      
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">요청부서</label>
							<div class="col-md-9">  
								<input class="form-control" name="reqOrgCd" id="reqOrgCd" type="text" style="display:inline-block; width:49%;" readonly="readonly" disabled="disabled"/>
								<input class="form-control" name="reqOrgCdDesc" id="reqOrgCdDesc" type="text" style="display:inline-block; width:49%;" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
					<div class="col-md-12">
						<div class="col-md-6">   
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">비고</label>
							<div class="col-md-9">
								<input class="form-control" name="cmmnt" id="cmmnt" type="text" style="width:100%" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
						<div class="col-md-6">
							<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">첨부파일</label>
							<div class="col-md-9">
								<input class="form-control" name="fileAtchId" id="fileAtchId" type="text" readonly="readonly" disabled="disabled"/>
							</div>
						</div>
					</div>
					
				</form>
			</div>
		</div>
	</div>

</body>
</html>