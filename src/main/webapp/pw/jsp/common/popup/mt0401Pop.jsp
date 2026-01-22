<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="UNM Input" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

	<ut:script src="${contextPath}/pw/jsp/common/popup/mt0401Pop.js"/>

	<script type="text/javascript">
       var gContextPath = "${contextPath}";
       var datas = ${param.datas};
    </script>

</head>
<body>
<div class="row">
<div class="col-lg-12">
	<div class="box">
		<header>
			<div class="icons">
				<i class="fa fa-th-large"></i>
			</div>
			<h5>UBM 사용시간 입력</h5>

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
		<div class="col-sm-12">
			<div class="box">
				<div class="" style="text-align:right; ">
					<button type="button" class="btn btn-primary btn-sm" id="btnSave">save</button>
				</div>
			</div>
			<div class="box" style="padding:5px 0px;">
				<div class="row">
					<div class="col-sm-12" style="display: inline-flex;">
						<label class="col-sm-2 col-form-label" style="text-align:right;line-height: 250%;">사용일자</label>
						<div class="col-sm-4">
							<input type="text" class="form-control" name="useYmd" id="useYmd"  placeholder="yyyy-mm-dd">
						</div>
						<label class="col-sm-2 col-form-label" style="text-align:right;line-height: 250%;">총사용량</label>
						<div class="col-sm-4">
							<input class="form-control" name="useAmt" id="useAmt" type="text"/>
						</div>
					</div>
				</div>
			</div>
			<div class="box" style="padding:5px 0px;">
				<div class="row">
					<form id="inputForm1" action="">
						<div class="col-sm-12" style="display: inline-flex;">
							<label class="col-sm-3 col-form-label" style="text-align:right;line-height: 250%;">최근사용일 수정</label>
							<div class="col-sm-3">
								<input name="useDayModify"  id="useDayModify" type="checkbox" value="Y">
							</div>

						</div>
						<div class="col-sm-12" style="display: inline-flex;">
							<label class="col-sm-3 col-form-label" style="text-align:right;line-height: 250%;">최근사용일</label>
							<div class="col-sm-3">
								<input type="text" class="form-control" name="lastYmd" id="lastYmd"  placeholder="yyyy-mm-dd">
							</div>
							<label class="col-sm-3 col-form-label" style="text-align:right;line-height: 250%;">총 누적 사용량</label>
							<div class="col-sm-3">
								<input type="text" class="form-control" name="lastAmt" id="lastAmt" >
							</div>
						</div>
						<div class="col-sm-12" style="display: inline-flex;">
							<label class="col-sm-3 col-form-label" style="text-align:right;line-height: 250%;">이전사용일</label>
							<div class="col-sm-3">
								<input type="text" class="form-control" name="extYmd" id="extYmd"">
							</div>
							<label class="col-sm-3 col-form-label" style="text-align:right;line-height: 250%;">이전 총 사용량</label>
							<div class="col-sm-3">
								<input type="text" class="form-control" name="extAmt" id="extAmt" >
							</div>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>

<!-- 	<div class="row"> -->
<!-- 		<div class="col-sm-12"> -->
<!-- 			<div style="position: grid;height:150px; margin-bottom:5px;"> -->
<!-- 			    <div id="stNoListGrid1" data-ax5grid="stNoListGrid1" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'} }" style="height: 100%;"></div> -->
<!-- 			</div> -->
<!-- 		</div> -->
<!-- 		<div class="col-sm-12"> -->
<!-- 			<div style="position: grid;height:150px; margin-bottom:5px;"> -->
<!-- 			    <div id="stNoListGrid2" data-ax5grid="stNoListGrid2" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'} }" style="height: 100%;"></div> -->
<!-- 			</div> -->
<!-- 		</div> -->
<!-- 		<div class="col-sm-12"> -->
<!-- 			<div style="position: grid;height:150px; width:60%; margin-bottom:5px;"> -->
<!-- 			    <div id="stNoListGrid3" data-ax5grid="stNoListGrid3" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'} }" style="height: 100%;"></div> -->
<!-- 			</div> -->
<!-- 			<div style="position: grid;height:150px; width:60%; margin-bottom:5px;"> -->
<!-- 			    <div id="stNoListGrid4" data-ax5grid="stNoListGrid4" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'} }" style="height: 100%;"></div> -->
<!-- 			</div> -->
<!-- 		</div> -->
<!-- 	</div> -->

</div>




</body>
</html>