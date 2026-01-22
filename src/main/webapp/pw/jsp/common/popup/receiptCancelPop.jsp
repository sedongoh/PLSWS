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

	<ut:script src="${contextPath}/pw/jsp/common/popup/receiptCancelPop.js"/>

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
			<h5>요청취소</h5>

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
					<button type="button" class="btn btn-primary btn-sm" id="btnSave">요청취소</button>
				</div>
			</div>
			<div class="box" style="padding:5px 0px;">
				<div class="row">
					<div class="col-sm-12">
						<label class="col-sm-2 col-form-label" style="text-align:right;line-height: 250%;">취소자</label>
						<div class="col-sm-4">
							<input type="text" class="form-control" name="cancelUserId" id="cancelUserId" readonly="readonly" />
						</div>
					</div>
				</div>
				<div class="row">
					<div class="col-sm-12">
						<label class="col-sm-2 col-form-label" style="text-align:right;line-height: 250%;">취소사유</label>
						<div class="col-sm-10">
							<textarea class="form-control col-sm-5 editInput" rows="5" name="cancelDesc" id="cancelDesc"></textarea>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>




</body>
</html>