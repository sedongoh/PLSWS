<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>

<c:set var="isSessionScript" value="false"/>
<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

<!--top-->
<div class="page-sub">
	<div id="header"><!-- header -->
		<div id="logo">
			<a href="#" id="btnLog"><img src="${contextPath}/images/top/logo.png" alt="" /></a>
		</div>

		<div id="gnb"><!-- gnb -->
			<ul class="tab"></ul>
		</div><!-- // gnb -->

		<div id="utility"><!-- utility -->
			<ul class="tab">
				<li><span><%=userInfo.getUserNm()%></span></li>
				<li class="logout">
					<a href="javascript:;" id="btnLogout"><img src="${contextPath}/images/top/btn_logout.png" alt="" /></a>
				</li>
			</ul>
		</div><!-- // utility -->

	</div><!-- // header -->
</div>
<form name='f' id='f' action='${pageContext.request.contextPath}/j_spring_security_checkout?pt=true' method='POST'></form>