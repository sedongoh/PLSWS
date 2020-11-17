<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library 처리 -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="Main" name="title"/>
	</jsp:include>

	<!-- Common : Session Info -->
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<script type="text/javascript">
		var v_ImageUrl = "${constants.centerUrl}/file/downloadFileStream.xpl";
	</script>

	<ut:script type="text/javascript" src="${contextPath}/js/comm/slides.js"></ut:script>
	<ut:link href="${contextPath}/css/ui-progress-bar.css" rel="stylesheet" type="text/css" />

	<!-- JavaScript Logic 처리 -->
	<ut:script src="${contextPath}/sys/jsp/main/main.js"></ut:script>
	<style type="text/css">
	body{
		width: auto;
		padding: 23px 0 0 17px;
	}

	.section-slide .slide{
		width:100%;
	}

	.left-info-both {
		clear: both;
		border-top: solid 1px #d6d6d6;
	}

	.progressBox{
		width 222px; height:22px; border:solid 1px #c8dfec; padding:10px 5px 0 5px;  background: url('${contextPath}/images/container/bg_use.gif') no-repeat;
	}
	.mail-usage-label{
		font-size: 11px;
		text-align:right;
		margin-top: 10px;
		margin-bottom: 10px;
	}
	.help-buttons{
		font-size: 11px;
		text-align:left;
		margin-bottom: 10px;
		float:left;
	}
	.ui-menu { position: absolute; width: 50px; border: 1px solid #79b7e7;}

	ul.reset li>a>span { color:#F00; font-weight: bold; }

	</style>


	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">

	</script>
</head>
<body class="page-main">

	<div id="aside"><!-- aside -->

		<div id="member"><!-- member -->
			<div class="row profile">
				<div class="col col-left thumb">
					<img id="photoFileAtchId" class="thumb" style="width: 50px; height: 50px;" src="${contextPath}" />
				</div>
				<div class="col col-left description">
					<p>
						<span id="usrOrgNm"></span>
					<p>
					<p>
						<strong id="usrNm"></strong> <strong id="positNm"></strong>
					</p>
					<p>
						<img src="${contextPath}/images/left/icon_in.png" alt="" class="ico" />
						<span id="loginDate"></span>
					</p>
				</div>
				<p>
					<strong id="email"></strong>
				</p>
			</div>
			<div class="row items">
				<ul class="reset">
					<li><a href="javascript:;" id="aMail">Mail : <span id="mail">0</span> Items</a></li>
					<li><a href="javascript:;" id="aApproval">Approval : <span id="approval">0</span> Items</a></li>
<!-- 					<li class="on"><a href="javascript:;" id="aView">View : <strong><span id="view">0</span> Items</strong></a></li> -->
					<li><a href="javascript:;" id="aView">View : <span id="view">0</span> Items</a></li>
					<li><a href="javascript:;" id="aNotice">Notice : <span id="notice">0</span> Items</a></li>
				</ul>
			</div>
		</div><!-- // member -->

		<div id="mailUsageDiv" class="wrapper left-info-both">
			<div class="widget">
				<div class="subject">
					<strong class="title">Mail Usage</strong>
				</div>

				<div class="progressBox">
					<div class="ui-progress-bar ui-container" id="progress_bar">
						<div class="ui-progress" style="width: 0%;"></div>
					</div>
				</div>

				<div class="mail-usage-label">
					(<span class="value">0%</span>/100%)
				</div>
			</div>
		</div>

		<div class="wrapper left-info-both">
			<div class="widget">
				<div class="subject">
					<strong class="title">Manual Download</strong>
				</div>

				<span id="manualBtn" class="pull-right help-buttons">
					<a href="${contextPath}/jsp/help/GW/DNL Groupware.html" target="_blank" class="button-light" id="cancelBtn">GW</a>
					  <ul>
					    <li><a href="${contextPath}/jsp/help/GW/DNL Groupware.html" target="_blank">HTML</a></li>
					    <li><a href="${contextPath}/jsp/help/GW/DNL Groupware.chm">CHM</a></li>
					  </ul>
					<a href="${contextPath}/jsp/help/GA/DNL General Affairs.html" target="_blank" class="button-light" id="cancelBtn">G/A</a>
					  <ul>
					    <li><a href="${contextPath}/jsp/help/GA/DNL General Affairs.html" target="_blank">HTML</a></li>
					    <li><a href="${contextPath}/jsp/help/GA/DNL General Affairs.chm">CHM</a></li>
					  </ul>
					<a href="${contextPath}/jsp/help/HR/DNL HR.html" target="_blank" class="button-light" id="cancelBtn">HR </a>
					  <ul>
					    <li><a href="${contextPath}/jsp/help/HR/DNL HR.html" target="_blank">HTML</a></li>
					    <li><a href="${contextPath}/jsp/help/HR/DNL HR.chm">CHM</a></li>
					  </ul>
					<a href="${contextPath}/jsp/help/Messenger/DNL Messenger.html" class="button-light" id="delRow">Messenger </a>
					  <ul>
					    <li><a href="${contextPath}/jsp/help/Messenger/DNL Messenger.html" target="_blank">HTML</a></li>
					    <li><a href="${contextPath}/jsp/help/Messenger/DNL Messenger.chm">CHM</a></li>
					  </ul>
					<a href="${contextPath}/jsp/help/GW Admin/DNL Groupware Admin.html" target="_blank" class="button-light" id="delRow">Admin </a>
					  <ul>
					    <li><a href="${contextPath}/jsp/help/GW Admin/DNL Groupware Admin.html" target="_blank">HTML</a></li>
					    <li><a href="${contextPath}/jsp/help/GW Admin/DNL Groupware Admin.chm">CHM</a></li>
					  </ul>
				</span>
			</div>
		</div>

		<div id="birthday"><!-- birthday -->
			<div class="inner">

				<div class="row title">
					<img src="${contextPath}/images/left/subject_birthday.png" alt="" />
				</div>


				<!-- section-slide -->
				<div class="section-slide js-slide slides" id="slides" style="height:87px;">
				</div><!-- // section-slide -->

			</div><!-- // inner -->
		</div><!-- // birthday -->

	</div><!-- // aside -->

	<div id="body"><!-- body -->

		<div id="jumbotron"><!-- jumbotron -->
			<img src="${contextPath}/images/common/jumbotron.png" alt="" />
		</div><!-- // jumbotron -->

		<div id="contents"><!-- contents -->

			<div class="row row-first"><!-- row -->

				<div class="col col-left widget"><!-- col -->
					<div class="subject">
						<strong class="title">Pending Approval</strong>
						<span class="more"><a id="morePending" href="javascript:;"><img src="${contextPath}/images/common/btn_more.png" alt="" /></a></span>
					</div>

					<div class="section-slide-tab">
						<ul class="tab">
							<li><a href="javascript:;" class="tabLink"><span class="tabSpan">All</span></a></li>
							<li><a href="javascript:;" class="tabLink"><span class="tabSpan">Managerial Approval</span></a></li>
							<!-- <li><a href="javascript:;" class="tabLink"><span class="tabSpan">Request Vehicle Allocation</span></a></li> -->
							<li><a href="javascript:;" class="tabLink"><span class="tabSpan">Material Requisition</span></a></li>
						</ul>
					</div>
					<div id="approvalContents" class="section-slide js-tab">
						<div class="slide" >
							<iframe src="${contextPath}/sys/jsp/main/wPendingAppAll.jsp" frameborder="0" width="400" height="200" marginwidth="0" marginheight="0" scrolling="no"></iframe>
						</div>
						<div class="slide">
							<iframe src="${contextPath}/sys/jsp/main/wNormalDraft.jsp" frameborder="0" width="400" height="200" marginwidth="0" marginheight="0" scrolling="no"></iframe>
						</div>
						<%-- <div class="slide">
							<iframe src="${contextPath}/sys/jsp/main/wReqVehicleAll.jsp" frameborder="0" width="400" height="200" marginwidth="0" marginheight="0" scrolling="no"></iframe>
						</div> --%>
						<div class="slide">
							<iframe src="${contextPath}/sys/jsp/main/wMaterialReq.jsp" frameborder="0" width="400" height="200" marginwidth="0" marginheight="0" scrolling="no"></iframe>
						</div>
					</div>
				</div><!-- // col -->

				<div class="col col-right widget"><!-- col -->
					<div class="subject">
						<strong class="title">Bulletins</strong>
						<span class="more"><a href="javascript:;" id="noticeBoardMore"><img src="${contextPath}/images/common/btn_more.png" alt="" /></a></span>
					</div>
					<div class="section-slide-tab">
						<ul class="tab">
							<li><a href="javascript:;" class="tabLink"><span class="tabSpan">Notices</span></a></li>
							<li><a href="javascript:;" class="tabLink"><span class="tabSpan">New1</span></a></li>
						</ul>
					</div>
					<div class="section-slide js-tab">
						<div class="slide">
<%-- 							<iframe src="${contextPath}/sys/jsp/main/wMail.jsp" frameborder="0" width="400" height="200" marginwidth="0" marginheight="0" scrolling="no"></iframe> --%>
							<iframe src="${contextPath}/sys/jsp/main/wNotice.jsp?noticeYn=Y" frameborder="0" width="400" height="200" marginwidth="0" marginheight="0" scrolling="no"></iframe>
						</div>
						<div class="slide">
							<iframe src="${contextPath}/sys/jsp/main/wNotice.jsp?noticeYn=N" frameborder="0" width="400" height="200" marginwidth="0" marginheight="0" scrolling="no"></iframe>
<%-- 							<iframe src="${contextPath}/sys/jsp/main/wSiteBoard.jsp" frameborder="0" width="400" height="200" marginwidth="0" marginheight="0" scrolling="no"></iframe> --%>
						</div>
					</div>
				</div><!-- // col -->

				<div class="clear"></div><!-- clear fix -->

			</div><!-- // row -->

			<div class="row row-first"><!-- row -->
				<div class="col widget"><!-- col -->
<!-- 					<div class="subject"> -->
<!-- 						<strong class="title">General Affairs</strong> -->
<%-- 						<span class="more"><a href="javascript:;"><img src="${contextPath}/images/common/btn_more.png" alt="" /></a></span> --%>
<!-- 					</div> -->

					<div class="section-slide-tab">
						<ul class="tab">
							<li><a href="javascript:;" class="tabLink"><span class="tabSpan">Residents History</span></a></li>
							<li><a href="javascript:;" class="tabLink"><span class="tabSpan">Incoming</span></a></li>
							<li><a href="javascript:;" class="tabLink"><span class="tabSpan">Outgoing</span></a></li>
						</ul>
						<span class="more"><a href="javascript:;" id="btnMore"><img src="${contextPath}/images/common/btn_more.png" alt="" /></a></span>
					</div>


					<div class="section-slide js-tab" style="height:120px">
						<div class="slide">
							<iframe src="${contextPath}/sys/jsp/main/wVisitor.jsp?showNum=3" frameborder="0" width="100%" height="120" marginwidth="0" marginheight="0" scrolling="no"></iframe>
						</div>
						<div class="slide">
							<iframe src="${contextPath}/sys/jsp/main/wIncome.jsp?showNum=3" frameborder="0" width="100%" height="120" marginwidth="0" marginheight="0" scrolling="no"></iframe>
						</div>
						<div class="slide">
							<iframe src="${contextPath}/sys/jsp/main/wOutgo.jsp?showNum=3" frameborder="0" width="100%" height="120" marginwidth="0" marginheight="0" scrolling="no"></iframe>
						</div>
					</div><!-- // col -->
				</div>
			</div>
		</div><!-- // contents -->

	</div><!-- // body -->

</body>
</html>