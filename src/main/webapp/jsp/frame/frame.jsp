<%@ page language="java" contentType="text/html; charset=UTF-8"
	pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp"%>
<html>

<head>
<meta charset="UTF-8">
<!--IE Compatibility modes-->
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<!--Mobile first-->
<meta name="viewport" content="width=device-width, initial-scale=1">
<ut:script type="text/javascript" src="${contextPath}/js/comm/dataSet-2.0.js"></ut:script>
<ut:script type="text/javascript" src="${contextPath}/js/comm/dataSet.bind-1.5.js"></ut:script>
<!-- The above 3 meta tags *must* come first in the head; any other head content must come *after* these tags -->
<title>PLUS-WORKS</title>

<!-- 공통 : 세션정보 -->
<c:set var="isSessionEnvGrid" value="true" />
<c:set var="isSessionEnvSearch" value="true" />
<c:set var="isSessionEnvInput" value="true" />
<c:set var="isSessionMenu" value="true" />
<c:set var="isSessionTree" value="true" />
<%@include file="/jsp/comm/include/sessionInfo.jsp"%>


<meta name="description" content="Plus-works Framework!">
<meta name="author" content="">

<!-- <meta name="msapplication-TileColor" content="#5bc0de" /> -->
<!-- <meta name="msapplication-TileImage" content="assets/img/idr.png" /> -->


<!-- Bootstrap -->
<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>
<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap-datetimepicker.css" rel="stylesheet"></ut:link>

<!-- Font Awesome -->
<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/all.min.css" rel="stylesheet"></ut:link>
<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/js/all.min.js"/>

<ut:link rel="stylesheet" type="text/css" href="${contextPath}/css/framework/ax5ui/ax5dialog.css"></ut:link>
<ut:link rel="stylesheet" type="text/css" href="${contextPath}/css/framework/ax5ui/ax5grid.css"></ut:link>
<ut:link href="${contextPath}/css/framework/metro.css" type="text/css" rel="stylesheet" />

<!-- Metis core stylesheet -->
<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>
<!--     <link rel="stylesheet" href="assets/css/main.css"> -->
<ut:link href="${contextPath}/css/base.css" rel="stylesheet" type="text/css" />
<ut:link href="${contextPath}/css/framework/jquery-ui-custom.css" type="text/css" rel="stylesheet" />

<ut:script type="text/javascript" src="${contextPath}/js/webSocket/sockjs.min.js"></ut:script>
<ut:script type="text/javascript" src="${contextPath}/js/webSocket/stomp.min.js"></ut:script>

<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
<ut:script src="${contextPath}/pw/jsp/common/tree/commonTree.js"/>
<ut:script src="${contextPath}/sys/jsp/main/dashboard.js"></ut:script>

<style type="text/css">
.form-control {
	height : auto;
}
#wrap {
	height: 100%;
}

#menu {
	background-color: #293042 !important;
}
#myMenu {
	background-color: #293042 !important;
}
.nav-tabs > li.active > a, .nav-tabs > li.active > a:hover, .nav-tabs > li.active > a:focus {
	color: #fff;
    cursor: default;
    background-color: #293042;
    border: 1px solid #ddd;
    border-bottom-color: transparent;
    font-weight: bold;
}
.ui-widget-content a {
	color: #9d9d9d;
}

@media (max-width: 900px) {
	.ax5-ui-dialog {
		width: 100% !important;
		height: 100% !important;
		left: 0% !important;
		top: 0% !important;
	}
}


</style>

<script type="text/javascript">
	var gv_ContextPath = "${contextPath}";
// 	var menuArr = gv_MenuPrivStr;
	var menuArr = parent.gds_MenuPriv.getAllData() ;		//나에게 권한 있는 Menu List
	var menuMyArr = parent.gds_MyMenuPriv.getAllData() ;	//My Menu List
	var v_OpenMenuCds = "${param.openMenuCds}";

</script>
</head>

<body class="sidebar-left-hidden" style="margin-bottom: 0; min-height: 100%; background-color: #3a3a3a !important;">
	<div class="bg-dark dk" id="wrap">
		<div id="top">
			<!-- .navbar -->
			<nav class="navbar navbar-inverse navbar-static-bottom">
				<div class="container-fluid">

					<!-- Brand and toggle get grouped for better mobile display -->
					<header class="navbar-header">

						<button type="button" class="navbar-toggle" data-toggle="collapse"
							data-target=".navbar-ex1-collapse">
							<span class="sr-only">Toggle navigation</span>
							<span class="icon-bar"></span>
							<span class="icon-bar"></span>
							<span class="icon-bar"></span>
						</button>
						<a href="${contextPath}/sys/jsp/main/dashboard.jsp" class="navbar-brand">
							<img id="frameLogo" src="${contextPath}/images/login/plusworksLogo1.png" style="width: 250px; height: 50px;" alt="">
						</a>

					</header>

					<div class="topnav">
						<div id="loginInfoTxt" class="btn-group">  <%=userInfo.getUserNm()%> (<%=orgNm%>) [ <%=loginDate%> ]</div>

						<div class="btn-group">
							<a data-placement="bottom" data-original-title="Grid Setting"
								data-toggle="tooltip" class="btn btn-warning btn-sm gridSetting"
								id="gridSetting"> <i class="fa fa-th fa-1g"></i>
							</a>
						</div>
						<div class="btn-group">
							<a data-placement="bottom" data-original-title="Environment"
								data-toggle="tooltip" class="btn btn-success btn-sm environment"
								id="environment"> <i class="fa fa-cogs"></i>
							</a>
						</div>
						<div class="btn-group">
							<a data-placement="bottom" data-original-title="Show/Hide Left"
								data-toggle="tooltip" class="btn btn-primary btn-sm toggle-left"
								id="menu-toggle"> <i class="fa fa-bars"></i>
							</a>
						</div>
						<div class="btn-group" id="logout">
							<a href="#"
								data-toggle="tooltip" data-original-title="Logout"
								data-placement="bottom" class="btn btn-metis-1 btn-sm"> <i
								class="fa fa-power-off"></i>
							</a>
						</div>

					</div>
					<div class="collapse navbar-collapse navbar-ex1-collapse">

						<!-- .nav -->
						<ul class="nav navbar-nav">
							<li><a
								href="${contextPath}/sys/jsp/main/dashboard.jsp">Dashboard</a></li>
							<%-- <li><a
								href="${contextPath}/js/framework/bootstrap/public/table.html">Tables</a></li> --%>
							<%-- <li class='dropdown '><a href="#" class="dropdown-toggle"
								data-toggle="dropdown"> Form Elements <b class="caret"></b>
							</a>
								<ul class="dropdown-menu">
									<li><a
										href="${contextPath}/js/framework/bootstrap/public/form-general.html">General</a></li>
									<li><a
										href="${contextPath}/js/framework/bootstrap/public/form-validation.html">Validation</a></li>
									<li><a
										href="${contextPath}/js/framework/bootstrap/public/form-wysiwyg.html">WYSIWYG</a></li>
									<li><a
										href="${contextPath}/js/framework/bootstrap/public/form-wizard.html">Wizard
											&amp; File Upload</a></li>
								</ul></li> --%>
						</ul>
						<!-- /.nav -->
					</div>
				</div>
				<!-- /.container-fluid -->
			</nav>
			<!-- /.navbar -->
			<header class="head"> </header>
			<!-- /.head -->
		</div>
		<!-- /#top -->
		<div id="left">
			<!-- #menu -->
			<ul class="nav nav-tabs" id="menus" style="background-color : #293042;">
				<li class="nav-item">
					<a class="nav-link active in" id="menu1" data-toggle="tab" href="#menus-1">메뉴</a>
				</li>
				<li class="nav-item">
					<a class="nav-link" data-toggle="tab" href="#menus-2">My 메뉴</a>
				</li>
			</ul>
			<div class="tab-content">
				<div class="tab-pane fade active" id="menus-1">
					<ul id="menu" class="bg-blue dker">
						<li class="nav-header">Dash Board</li>
						<li class="nav-divider"></li>

						<li class="nav-divider" style="visibility: hidden;"></li>
					</ul>
					<!-- /#menu -->
				</div>
				<div class="tab-pane fade active" id="menus-2">
					<ul id="myMenu" class="bg-blue dker">
						<li class="nav-header" style="padding: 3px 15px !important; text-transform: uppercase; font-weight: bold; font-size: 12px; border-top: 1px solid rgba(0, 0, 0, 0.1); box-shadow: 0px 1px 0px rgba(255, 255, 255, 0.05) inset; text-shadow: 0px 1px 0px rgba(0, 0, 0, 0.5); background: rgba(0, 0, 0, 0.1);"><i class="fas fa-star"></i> My 메뉴</li>
						<li class="nav-divider" style="height: 1rem; margin: 0; background: rgba(0, 0, 0, 0.2); box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.1) inset;"></li>

						<li class="nav-divider" style="visibility: hidden;"></li>
					</ul>
				</div>
			</div>
		</div>
		<!-- /#left -->
		<div id="content">
			<!-- <iframe style="width: 100%; height: 100%; border: 0;" src="/sys/jsp/sysMgmt/commCd.jsp"></iframe> -->
			<div id="main" style="height:868px;">
				<iframe style="width: 100%; height: 868px; border: 0; overflow:hidden;"></iframe>
			</div>
			<div id="tabMain" style="display: none;"><ul></ul></div>
		</div>
		<!-- /#content -->

	</div>
	<!-- /#wrap -->
	<footer class="Footer bg-dark dker" style="height: 0;"> </footer>
	<!-- /#footer -->
	<form name='f' id='f' action='${pageContext.request.contextPath}/j_spring_security_checkout?pt=true' method='post'></form>
	<!--jQuery -->
	<ut:script
		src="${contextPath}/js/framework/bootstrap/public/assets/lib/jquery/jquery.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery-ui-custom.min.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.blockUI.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/dataSet-2.0.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/dataSet.bind-1.5.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/cache/commCd_en_US.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/cache/commCd_ko_KR.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/cache/message_en_US.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/cache/message_ko_KR.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/cache/mlang_en_US.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/cache/mlang_ko_KR.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery-lang.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/comutil.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/comcomp.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/ax5ui/ax5core.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/ax5ui/ax5calendar.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/ax5ui/ax5picker.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/ax5ui/ax5formatter.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/ax5ui/ax5select.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/ax5ui/ax5grid.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/ax5ui/ax5menu.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/ax5ui/multiple-select.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/ax5ui/ax5grid.editor.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/ax5ui/ax5grid.formatter.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/ax5ui/ax5toast.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/ax5ui/ax5dialog.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/globalvariable.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.ztree.all-3.5.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/comtran.js"></ut:script>

	<!--Bootstrap -->
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap.js"></ut:script>
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/moment/moment.js"></ut:script>
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap-datetimepicker.min.js"></ut:script>

	<!-- MetisMenu -->
	<ut:script
		src="${contextPath}/js/framework/bootstrap/public/assets/lib/metismenu/metisMenu.js"></ut:script>
	<!-- Screenfull -->
	<ut:script
		src="${contextPath}/js/framework/bootstrap/public/assets/lib/screenfull/screenfull.js"></ut:script>
	<!-- Metis core scripts -->
	<ut:script
		src="${contextPath}/js/framework/bootstrap/public/assets/js/core.js"></ut:script>
	<ut:script type="text/javascript"
		src="${contextPath}/jsp/frame/frame.js"></ut:script>

</body>

</html>
