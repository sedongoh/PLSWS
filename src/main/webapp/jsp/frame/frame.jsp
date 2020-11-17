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
	
<style type="text/css">
.form-control {
	height : auto;
}
#wrap {
	height: 100%;
}

#menu {
	background-color: #333333 !important;
}
#myMenu {
	background-color: #333333 !important;
}
.nav-tabs > li.active > a, .nav-tabs > li.active > a:hover, .nav-tabs > li.active > a:focus {
	color: #fff;
    cursor: default;
    background-color: #222222;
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
							<img src="${contextPath}/images/login/plusworksLogo1.png" style="width: 250px; height: 50px;" alt="">
						</a>

					</header>

					<div class="topnav">
						<div class="btn-group">  <%=userInfo.getUserNm()%> (<%=orgNm%>)</div>
						
						<div class="btn-group">
							<a data-placement="bottom" data-original-title="EQ Summary"
								data-toggle="tooltip" class="btn btn-info btn-sm drillDown"
								id="drillDown"> <i class="far fa-window-restore fa-1g"></i>
							</a>
						</div>

						<div class="btn-group">
							<a data-placement="bottom" data-original-title="Grid Setting"
								data-toggle="tooltip" class="btn btn-warning btn-sm gridSetting"
								id="gridSetting"> <i class="fa fa-th fa-1g"></i>
							</a>
						</div>
<!-- 						<div class="btn-group"> -->
<!-- 							<a data-placement="bottom" data-original-title="Environment" -->
<!-- 								data-toggle="tooltip" class="btn btn-success btn-sm environment" -->
<!-- 								id="environment"> <i class="fa fa-cogs"></i> -->
<!-- 							</a> -->
<!-- 						</div> -->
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
			<ul class="nav nav-tabs" id="menus" style="background-color : #222222;">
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

		<div id="popTreeListId" data-ax5-ui="dialog" class="ax5-ui-dialog ui-draggable" style="overflow-y: auto; width: 1400px; height: 800px; left: 10%; top: 2%;">
            <div style="background: #000;" class="ax-dialog-header">
                <h5 style="color:#fff; font-weight:bold;">Equipment Summary</h5>
            </div>
            <div class="ax-dialog-body">
                
                <div class="ax-dialog-prompt">
                    <div class="form-group">
                    
						<div class="row">
							<div class="box">
								<header>
									<div class="toolbar">
										<nav>
											<button type="button" class="btn btn-primary" id="pageMove">화면이동</button>
											<button type="button" class="btn btn-danger" id="modalClose">닫기</button>
										</nav>
									</div>
								</header>
							</div>
							<div class="col-lg-12">
								<div class="show.bs.collapse collapse in col-lg-3" style="height: 650px; border-right: 2px solid #cccccc;">
									<div class="box">
										<div style="">
											<a class="btn btn-sm btn-default minimize-box" id="popTreePrev" title="이전찾기">
												<i class="fas fa-step-backward" style="cursor:pointer;"></i>
											</a>
											<input name="findPopTreeName" id="findPopTreeName" type="text" style="width:30%; border-radius: 4px; border: 1px solid #ccc; line-height: 25px;"/>
											<a class="btn btn-sm btn-default minimize-box" id="popTreeNext" title="다음찾기">
												<i class="fas fa-step-forward" style="cursor:pointer;"></i>
											</a>
											<a class="btn btn-sm btn-default minimize-box" id="treeExpand" title="펼치기">
												<i class="far fa-plus-square" style="cursor:pointer;"></i>
											</a>
											<a class="btn btn-sm btn-default minimize-box" id="popTreeInit" title="초기화">
												<i class="fas fa-undo" style="cursor:pointer;"></i>
											</a>
										</div>
									</div>
						
									<ul class="nav nav-tabs" id="popTreeTabs">
										<li class="nav-item">
											<a class="nav-link active in" data-toggle="tab" href="#popTreeTabs-Prcs">공정</a>
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#popTreeTabs-Tp">종류</a>
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#popTreeTabs-Loc">위치</a>
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#popTreeTabs-My">My설비</a>
										</li>
									</ul>
						
									<div class="tab-content">
										<div class="dropdown open" id="treeContextMenu" style="display: none;position: absolute">
											<button type="button" class="btn btn-primary" id="myPrcsSave" onclick="myPrcsSave();">My설비</button>
										</div>
										<div class="tab-pane fade active" id="popTreeTabs-Prcs">
											<div class="menu-tree-list"><!-- menu-tree-list -->
												<ul id="prcsPopTree" class="ztree" style="overflow: auto; height: 100%; padding:10px;"></ul>
											</div><!-- // menu-tree-list -->
										</div>
										<div class="tab-pane show" id="popTreeTabs-Tp">
											<div class="menu-tree-list"><!-- menu-tree-list -->
												<ul id="tpPopTree" class="ztree" style="overflow: auto; height: 100%; padding:10px;"></ul>
											</div><!-- // menu-tree-list -->
										</div>
										<div class="tab-pane show" id="popTreeTabs-Loc">
											<div class="menu-tree-list"><!-- menu-tree-list -->
												<ul id="locPopTree" class="ztree" style="overflow: auto; height: 100%; padding:10px;"></ul>
											</div><!-- // menu-tree-list -->
										</div>
										<div class="tab-pane show" id="popTreeTabs-My">
											<div class="menu-tree-list"><!-- menu-tree-list -->
												<ul id="myTree" class="ztree" style="overflow: auto; height: 100%; padding:10px;"></ul>
											</div><!-- // menu-tree-list -->
										</div>
									</div>
								</div>
								<div id="popToggleId" class="col-lg-8">
								    <ul class="nav nav-tabs" id="popTabs">
										<li class="nav-item">
											<a class="nav-link active in" data-toggle="tab" href="#popTabs-eq">설비상세</a>
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#popTabs-woReq">작업요청서</a>
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#popTabs-woPlan">작업계획서</a>
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#popTabs-woRes">작업결과서</a>
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#popTabs-maint">예방정비</a>
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#popTabs-chk">예방점검</a>
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#popTabs-spec">스펙&이동이력</a>
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#popTabs-doc">기술문서</a>
										</li>
										<li class="nav-item">
											<a class="nav-link" data-toggle="tab" href="#popTabs-thing">Thing관리</a>
										</li>
									</ul>
									
									
									<div class="tab-content">
										<div class="tab-pane show" id="popTabs-thing">
											<div class="box ui-sortable-handle">
												<header>
													<h5>Thing관리</h5>
												</header>
											</div>
											<div style="position: grid;height:200px;">   
								    			<div id="thingList" data-ax5grid="thingList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_ThingList', grdNm:'Thing관리 리스트'}" style="height: 100%;"></div>
											</div>
											<ul class="nav nav-tabs" id="tabs" style="margin-top:5px;">
												<li class="nav-item">
													<a class="nav-link active in" data-toggle="tab" href="#thingTabs-1">상세내역</a>
												</li>
												<li class="nav-item">
													<a class="nav-link" data-toggle="tab" href="#thingTabs-2">자료전송내역</a>
												</li>
												<li class="nav-item">
													<a class="nav-link" data-toggle="tab" href="#thingTabs-3">자료전송이력</a>
												</li>
											</ul>
											<div class="tab-content">
												<div class="tab-pane fade active" id="thingTabs-1">
													<form id="thingForm" action="">
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">Thing ID</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="thingId" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">THING명칭</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="thingNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">THING구분</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="thingUseDivNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
					
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="eqNo" type="text" disabled="disabled" style="background-color: #fff;" />
																<input class="form-control" name="eqNm" type="hidden" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">BAR코드</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="barCd" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">QR코드</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="qrCd" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
					
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">THING상태</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="thingStsNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">자료전송주기</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="dataCycle" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">자료단위</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="dataUnit" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>  
					
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">점검기준값</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="chkStdVal" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">허용하한값</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="chkMinVal" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">허용상한값</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="chkMaxVal" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div> 
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">경고하한값</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="warnMinVal" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">경고상한값</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="warnMaxVal" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">사용유무</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="useYn" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">주요지시사항</label>
															<div class="col-lg-6" style="display: inline-flex; width:48.2%;">
																<input class="form-control" name="cmmnt" type="text" disabled="disabled" style="background-color: #fff;"/>
															</div>
														</div>  
														
													</form>
												</div>
												<div class="tab-pane show" id="thingTabs-2">
													<div class="box ui-sortable-handle">
														<header>
															<h5>자료전송내역</h5>
															<div class="toolbar">
																<div class="btn-group" style="display: inline-flex;">
																	<div class="input-group" style="display: inline-flex;margin:0px;">
																		<input type="text" class="form-control" name="fStartDate1" id="fStartDate1"  placeholder="yyyy-mm-dd" style="width: 130px;">
																	 	<div class='input-group' id='startTimeGrp1'>
																			<input type='text' class="form-control" id="fStartTime1" name="fStartTime1" value="00:00:00"  style="width: 100px;">
																			<span class="input-group-addon">
																				<span class="glyphicon glyphicon-time"></span>
																			</span>
																		</div>
		
																		<span class="input-group-addon" style="width:auto;">~</span>
																		<input type="text" class="form-control" name="fEndDate1" id="fEndDate1"  placeholder="yyyy-mm-dd" style="width: 130px;">
																		<div class='input-group' id='endTimeGrp1' >
																			<input type='text' class="form-control" id="fEndTime1" name="fEndTime1" value="23:59:59" style="width: 100px;">
																			<span class="input-group-addon">
																				<span class="glyphicon glyphicon-time"></span>
																			</span>
																		</div>
																	</div>
																	<button type="button" class="btn btn-light btn-sm" style="margin-left: 1%;" id="retrievevSub1">조회</button>
																</div>
															</div>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:230px;">
													    <div id="thingSub01List" data-ax5grid="thingSub01List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_ThingSub01List', grdNm:'자료전송내역'}" style="height: 100%;"></div>
													</div>
												</div>
												<div class="tab-pane show" id="thingTabs-3">
													<div class="box ui-sortable-handle">
														<header>
															<h5>자료전송이력</h5>
															<div class="toolbar">
																<div class="btn-group" style="display: inline-flex;">
																	<div class="input-group" style="display: inline-flex;margin:0px;">
																		<input type="text" class="form-control" name="fStartDate2" id="fStartDate2"  placeholder="yyyy-mm-dd" style="width: 130px;">
																	 	<div class='input-group' id='startTimeGrp2'>
																			<input type='text' class="form-control" id="fStartTime2" name="fStartTime2" value="00:00:00"  style="width: 100px;">
																			<span class="input-group-addon">
																				<span class="glyphicon glyphicon-time"></span>
																			</span>
																		</div>
		
																		<span class="input-group-addon" style="width:auto;">~</span>
																		<input type="text" class="form-control" name="fEndDate2" id="fEndDate2"  placeholder="yyyy-mm-dd" style="width: 130px;">
																		<div class='input-group' id='endTimeGrp2' >
																			<input type='text' class="form-control" id="fEndTime2" name="fEndTime2" value="23:59:59" style="width: 100px;">
																			<span class="input-group-addon">
																				<span class="glyphicon glyphicon-time"></span>
																			</span>
																		</div>
																	</div>
																	<button type="button" class="btn btn-light btn-sm" style="margin-left: 1%;" id="retrievevSub2">조회</button>
																</div>
															</div>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:230px;">
													    <div id="thingSub02List" data-ax5grid="thingSub02List" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_ThingSub02List', grdNm:'자료전송이력'}" style="height: 100%;"></div>
													</div>
												</div>
											</div>
											
										</div>
										
										<div class="tab-pane fade active" id="popTabs-eq">
											<form action="" id="eqForm">
												<div class="col-lg-12" style="margin-top:5px;">
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">상위설비</label>
													<div class="col-lg-4">
														<input class="form-control" name="prntEqNo" id="eq0101prntEqNo" type="text" disabled="disabled" style="background-color: #fff;"/>
													</div>
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">설비번호</label>
													<div class="col-lg-4">
														<input class="form-control" name="eqNo" id="eq0101EqNo" type="text" disabled="disabled" style="background-color: #fff;"/>
													</div>
												</div>
						
												<div class="col-lg-12" style="margin-top:5px;">
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">설비명</label>
													<div class="col-lg-4">
														<input class="form-control" name="eqNm" id="eq0101EqNm" type="text" disabled="disabled" style="background-color: #fff;"/>
													</div>
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">설비공정</label>
													<div class="col-lg-4">
														<input class="form-control" name="eqPrcs" id="eq0101EqPrcs" type="hidden"/>
														<input class="form-control" name="eqPrcsNm" id="eq0101EqPrcsNm" type="text" disabled="disabled" style="background-color: #fff;"/>
													</div>
													
												</div>
						
												<div class="col-lg-12" style="margin-top:5px;">
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">설비경로</label>
													<div class="col-lg-10">
														<input class="form-control" name="funcLoc" id="eq0101funcLoc" type="text" disabled="disabled" style="background-color: #fff; width: 98%;"/>
													</div>
												</div>
												<div class="col-lg-12" style="margin-top:5px;">
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">설비종류</label>
													<div class="col-lg-4">
														<input class="form-control" name="eqTp" id="eq0101EqTp" type="hidden"/>
														<input class="form-control" name="eqTpNm" id="eq0101EqTpNm" type="text" disabled="disabled" style="background-color: #fff;"/>
													</div>
						
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">설비위치</label>
													<div class="col-lg-4">
														<input class="form-control" name="eqLoc" id="eq0101EqLoc" type="hidden" />
														<input class="form-control" name="eqLocNm" id="eq0101EqLocNm" type="text" disabled="disabled" style="background-color: #fff;"/>
													</div>
												</div>
						
												<div class="col-lg-12" style="margin-top:5px;">
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">설비등급</label>
													<div class="col-lg-4">
														<input class="form-control" name="eqGrd" id="eq0101EqGrd" type="hidden"/>
														<input class="form-control" name="eqGrdNm" id="eq0101EqGrdNm" disabled="disabled" style="background-color: #fff;"/>
													</div>
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">설비상태</label>
													<div class="col-lg-4">
														<input class="form-control" name="eqSts" id="eq0101EqSts" type="hidden"/>
														<input class="form-control" name="eqStsNm" id="eq0101EqStsNm" disabled="disabled" style="background-color: #fff;"/>
													</div>
												</div>
												<div class="col-lg-12" style="margin-top:5px;">
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">제작사</label>
													<div class="col-lg-4">
														<input class="form-control" name="mnfctrVndr" id="eq0101MnfctrVndr" type="text" disabled="disabled" style="background-color: #fff;"/>
													</div>
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">관리부서</label>
													<div class="col-lg-4">
														<input class="form-control" name="mngOrgNm" id="eq0101MngOrgNm" type="text" disabled="disabled" style="background-color: #fff;"/>
													</div>
												</div>
												<div class="col-lg-12" style="margin-top:5px;">
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">Tag No</label>
													<div class="col-lg-4">
														<input class="form-control" name="tagNo" id="eq0101TagNo" type="text" disabled="disabled" style="background-color: #fff;"/>
													</div>
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">Model No</label>
													<div class="col-lg-4">
														<input class="form-control" name="modelNo" id="eq0101ModelNo" type="text" disabled="disabled" style="background-color: #fff;"/>
													</div>
												</div>
						
												<div class="col-lg-12" style="margin-top:5px;">
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">Serial No</label>
													<div class="col-lg-4">
														<input class="form-control" name="serialNo" id="eq0101SerialNo" type="text" disabled="disabled" style="background-color: #fff;"/>
													</div>
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">제작일자</label>
													<div class="col-lg-4">
														<input class="form-control" name="mnfctrYmd" id="eq0101MnfctrYmd" type="text" disabled="disabled" style="background-color: #fff;"/>
													</div>
												</div>
												<div class="col-lg-12" style="margin-top:5px;">
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">설치일자</label>
													<div class="col-lg-4">
														<input class="form-control" name="instYmd" id="eq0101InstYmd" type="text" disabled="disabled" style="background-color: #fff;"/>
													</div>
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">첨부파일</label>
													<div class="col-lg-4">
														<input class="form-control" name="fileAtchId" id="eq0101FileAtchId" type="hidden"/>
														<a id="btnfileAtchPop" href="javascript:" style="cursor:pointer;"><i id="atchIcon" class="fas fa-save" style="font-size:25px;"></i></a>
													</div>
												</div>
						
												<div class="col-lg-12" style="margin-top:5px;">
													<label class="col-lg-1" style="text-align:right;line-height: 250%;">비고</label>
													<div class="col-lg-10">
														<input class="form-control" name="cmmnt" id="eq0101Cmmnt" type="text" disabled="disabled" style="background-color: #fff; width: 98%;"/>
													</div>
												</div>
											</form>
										</div>
										
										<div class="tab-pane show" id="popTabs-spec">
											<div class="box ui-sortable-handle">
												<header>
													<h5>SPEC 리스트</h5>
												</header>
											</div>
											<div style="position: grid;height:250px;">
											    <div id="modalSpecList" data-ax5grid="modalSpecList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'}, dsNm:'ds_ModalSpecList', grdNm:'스펙'}" style="height: 100%;"></div>
											</div>
											<div class="box ui-sortable-handle">
												<header>
													<h5>이동이력검색</h5>
												</header>
											</div>
											<div style="position: grid;height:250px;">
											   	<div id="modalLoHist" data-ax5grid="modalLoHist" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'}, dsNm:'ds_ModalLoHist', grdNm:'이동이력' }" style="height: 100%;"></div>
											</div>
										</div>
										
										<div class="tab-pane show" id="popTabs-doc">
											<div class="box ui-sortable-handle">
												<header>
													<h5>기술문서</h5>
												</header>
											</div>
											<div style="position: grid;height:550px;">
								    			<div id="techDocList" data-ax5grid="techDocList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_EQTechDocList', grdNm:'기술문서목록'}" style="height: 100%;"></div>
											</div>
										</div>
										
										<div class="tab-pane show" id="popTabs-woReq">
											<div class="box ui-sortable-handle">
												<header>
													<h5>작업요청서</h5>
												</header>
											</div>
											<div style="position: grid;height:200px;">   
								    			<div id="woReqList" data-ax5grid="woReqList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_WoReqList', grdNm:'작업요청서'}" style="height: 100%;"></div>
											</div>
											<ul class="nav nav-tabs" id="tabs" style="margin-top:5px;">
												<li class="nav-item">
													<a class="nav-link active in" data-toggle="tab" href="#woReqTabs-1">요청상세</a>
												</li>
												<li class="nav-item">
													<a class="nav-link" data-toggle="tab" href="#woReqTabs-2">현상</a>
												</li>
											</ul>
											<div class="tab-content">
												<div class="tab-pane fade active" id="woReqTabs-1">
													<form id="woReqForm" action="">
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청번호</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="reqNo" id="wo0101ReqNo" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청명</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="reqNm" id="wo0101ReqNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청상태</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woReqStsNm" id="wo0101WoReqStsNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
					
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="eqNo" id="wo0101EqNo" type="text" disabled="disabled" style="background-color: #fff;" />
																<input class="form-control" name="eqNm" id="wo0101EqNm" type="hidden" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업구분</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woTpNm" id="wo0101WoTpNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업중요도</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woGrdNm" id="wo0101WoGrdNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
					
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">우선순위</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="priorNm" id="wo0101PriorNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청일자</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="reqYmd" id="wo0101ReqYmd" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">계획부서</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="planOrgCd" id="wo0101PlanOrgCd" type="hidden" disabled="disabled"/>
																<input class="form-control" name="planOrgCdDesc" id="wo0101PlanOrgCdDesc" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>  
					
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청자</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="reqUserId" id="wo0101ReqUserId" type="hidden" disabled="disabled" />
																<input class="form-control" name="reqUserNm" id="wo0101ReqUserNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청부서</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="reqOrgCd" id="wo0101ReqOrgCd" type="hidden" />
																<input class="form-control" name="reqOrgCdDesc" id="wo0101ReqOrgCdDesc" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청작업기간</label>
															<div class="col-lg-6" style="display: inline-flex;">
																<input class="form-control" name="reqStartYmd" id="wo0101ReqStartYmd" type="text" disabled="disabled" style="background-color: #fff;" />
																<i class="fas fa-ellipsis-h" style="margin: 0px 5px 0px 5px; line-height: 250%;"></i>
																<input class="form-control" name="reqEndYmd" id="wo0101ReqEndYmd" type="text" disabled="disabled" style="background-color: #fff;"/>
															</div>
														</div>
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청상세</label>
															<div class="col-lg-6" style="display: inline-flex;">
																<textarea class="form-control col-sm-5" rows="1" name="reqDesc" id="wo0101ReqDesc" disabled="disabled" style="background-color: #fff;"></textarea>
															</div>  
														</div>
														
					
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">비고</label>
															<div class="col-lg-6" style="display: inline-flex;">
																<input class="form-control" name="cmmnt" id="wo0101Cmmnt" type="text" disabled="disabled" style="background-color: #fff;"/>
															</div>  
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">첨부파일</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="fileAtchId" id="wo0101FileAtchId" type="hidden"/>
																<a id="btnWoReqfileAtchPop" href="javascript:" style="cursor:pointer;"><i id="atchIcon" class="fas fa-save" style="font-size:25px;"></i></a>
															</div>  
														</div>  
													</form>
												</div>
												<div class="tab-pane show" id="woReqTabs-2">
													<div class="box ui-sortable-handle">
														<header>
															<h5>현상 리스트 </h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:250px;">
													    <div id="modalSymList" data-ax5grid="modalSymList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_ModalSymList', grdNm:'현상 리스트'}" style="height: 100%;"></div>
													</div>
												</div>
											</div>
											
										</div>
										
										<div class="tab-pane show" id="popTabs-woPlan">
											<div class="box ui-sortable-handle">
												<header>
													<h5>작업계획서</h5>
												</header>
											</div>
											<div style="position: grid;height:180px;">
								    			<div id="woPlanList" data-ax5grid="woPlanList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_WoPlanList', grdNm:'작업계획서'}" style="height: 100%;"></div>
											</div>
											<ul class="nav nav-tabs" id="tabs" style="margin-top:5px;">
												<li class="nav-item">
													<a class="nav-link active in" data-toggle="tab" href="#woPlanTabs-1">계획상세</a>
												</li>
												<li class="nav-item">
													<a class="nav-link" data-toggle="tab" href="#woPlanTabs-2">계획내역</a>
												</li>
											</ul>
											<div class="tab-content">
												<div class="tab-pane fade active" id="woPlanTabs-1">
													<form id="woPlanForm" action="">
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">W/O No</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woNo" id="wo0201WoNo" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업명</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woNm" id="wo0201WoNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업상태</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woStsNm" id="wo0201WoStsNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>  
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="eqNo" id="wo0201EqNo" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업구분</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woTpNm" id="wo0201WoTpNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업중요도</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woGrdNm" id="wo0201WoGrdNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업조건</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="workCndtNm" id="wo0201WorkCndtCd" type="text" disabled="disabled" style="background-color: #fff; width: 80%;" />
																<input class="form-control" name="workCndtHour" id="wo0201WorkCndtHour" type="text" disabled="disabled" style="background-color: #fff; width: 20%; text-align: right;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업종류</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woKindNm" id="wo0201WoKindNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">우선순위</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="priorNm" id="wo0201PriorNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청번호</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="reqNo" id="wo0201ReqNo" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업요청부서</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="reqOrgCdDesc" id="wo0201ReqOrgCdDesc" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업요청일자</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="reqYmd" id="wo0201ReqYmd" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청자</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="reqUserId" id="wo0201ReqUserId" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요청작업기간</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="reqStartYmd" id="wo0201ReqStartYmd" type="text" disabled="disabled" style="background-color: #fff;" />
																<input class="form-control" name="reqEndYmd" id="wo0201ReqEndYmd" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">W/O생성구분</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woDivNm" id="wo0201WoDivNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">계획자</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="planUserId" id="wo0201PlanUserId" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">계획부서</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="planOrgCdDesc" id="wo0201PlanOrgCdDesc" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업자</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="workUserId" id="wo0201WorkUserId" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>  
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">계획작업기간</label>
															<div class="col-lg-6" style="display: inline-flex; width:48.2%;">
																<input class="form-control" name="planStartYmd" id="wo0201PlanStartYmd" type="text" disabled="disabled" style="background-color: #fff;" />
																<input class="form-control" name="planStartTime" id="wo0201PlanStartTime" type="text" disabled="disabled" style="background-color: #fff;"/>
																<i class="fas fa-ellipsis-h" style="margin: 0px 5px 0px 5px; line-height: 250%;"></i>
																<input class="form-control" name="planEndYmd" id="wo0201PlanEndYmd" type="text" disabled="disabled" style="background-color: #fff;" />
																<input class="form-control" name="planEndTime" id="wo0201PlanEndTime" type="text" disabled="disabled" style="background-color: #fff;"/>
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업부서</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="orgDesc" id="wo0201OrgDesc" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업지시내용</label>
															<div class="col-lg-6" style="display: inline-flex; width:48.2%;">
																<textarea class="form-control col-sm-5" rows="1" name="workDesc" id="wo0201WorkDesc" disabled="disabled" style="background-color: #fff;"></textarea>
															</div>  
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">주요지시사항</label>
															<div class="col-lg-6" style="display: inline-flex; width:48.2%;">
																<input class="form-control" name="cmmnt" id="wo0201Cmmnt" type="text" disabled="disabled" style="background-color: #fff;"/>
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">첨부파일</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="fileAtchId" id="wo0201FileAtchId" type="hidden"/>
																<a id="btnWoPlanfileAtchPop" href="javascript:" style="cursor:pointer;"><i id="atchIcon" class="fas fa-save" style="font-size:25px;"></i></a>
															</div>  
														</div>  
														
													</form>
												</div>
												<div class="tab-pane show" id="woPlanTabs-2">
													<div class="box ui-sortable-handle">
														<header>
															<h5>작업 리스트 </h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:150px;">
													    <div id="modalJobList" data-ax5grid="modalJobList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_ModalJobList', grdNm:'작업 리스트'}" style="height: 100%;"></div>
													</div>
													
													<div class="box ui-sortable-handle">
														<header>
															<h5>인건비</h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:150px;">
													    <div id="modalCraftList" data-ax5grid="modalCraftList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_ModalCraftList', grdNm:'인건비리스트'}" style="height: 100%;"></div>
													</div>
													<div class="box ui-sortable-handle">
														<header>
															<h5>자재</h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:150px;">
													    <div id="modalMaterialList" data-ax5grid="modalMaterialList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_ModalMaterialList', grdNm:'자재 리스트'}" style="height: 100%;"></div>
													</div>
												</div>
											</div>
											
										</div>
										
										<div class="tab-pane show" id="popTabs-woRes">
											<div class="box ui-sortable-handle">
												<header>
													<h5>작업결과서</h5>
												</header>
											</div>
											<div style="position: grid;height:180px;">
								    			<div id="woResultList" data-ax5grid="woResultList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_WoResultList', grdNm:'작업결과서'}" style="height: 100%;"></div>
											</div>
											<ul class="nav nav-tabs" id="tabs" style="margin-top:5px;">
												<li class="nav-item">
													<a class="nav-link active in" data-toggle="tab" href="#woResultTabs-1">결과상세</a>
												</li>
												<li class="nav-item">
													<a class="nav-link" data-toggle="tab" href="#woResultTabs-2">결과내역</a>
												</li>
												<li class="nav-item">
													<a class="nav-link" data-toggle="tab" href="#woResultTabs-3">조치결과</a>
												</li>
											</ul>
											<div class="tab-content">
												<div class="tab-pane fade active" id="woResultTabs-1">
													<form id="woResultForm" action="">
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">W/O No</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woNo" id="wo0301WoNo" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업명</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woNm" id="wo0301WoNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업상태</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woStsNm" id="wo0301WoStsNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>  
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="eqNo" id="wo0301EqNo" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업구분</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woTpNm" id="wo0301WoTpNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업중요도</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woGrdNm" id="wo0301WoGrdNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업조건</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="workCndtNm" id="wo0301WorkCndtCd" type="text" disabled="disabled" style="background-color: #fff; width: 80%;" />
																<input class="form-control" name="workCndtHour" id="wo0301WorkCndtHour" type="text" disabled="disabled" style="background-color: #fff; width: 20%; text-align: right;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업종류</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woKindNm" id="wo0301WoKindNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">우선순위</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="priorNm" id="wo0301PriorNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">계획자</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="planUserId" id="wo0301PlanUserId" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">계획부서</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="planOrgCdDesc" id="wo0301PlanOrgCdDesc" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">W/O생성구분</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woDivNm" id="wo0301WoDivNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">계획작업기간</label>
															<div class="col-lg-6" style="display: inline-flex; width: 48.2%;">
																<input class="form-control" name="planStartYmd" id="wo0301PlanStartYmd" type="text" disabled="disabled" style="background-color: #fff;" />
																<input class="form-control" name="planStartTime" id="wo0301PlanStartTime" type="text" disabled="disabled" style="background-color: #fff;"/>
																<i class="fas fa-ellipsis-h" style="margin: 0px 5px 0px 5px; line-height: 250%;"></i>
																<input class="form-control" name="planEndYmd" id="wo0301PlanEndYmd" type="text" disabled="disabled" style="background-color: #fff;" />
																<input class="form-control" name="planEndTime" id="wo0301PlanEndTime" type="text" disabled="disabled" style="background-color: #fff;"/>
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업자</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="workUserId" id="wo0301WorkUserId" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업기간</label>
															<div class="col-lg-6" style="display: inline-flex; width: 48.2%;">
																<input class="form-control" name="startYmd" id="wo0301StartYmd" type="text" disabled="disabled" style="background-color: #fff;" />
																<input class="form-control" name="startTime" id="wo0301StartTime" type="text" disabled="disabled" style="background-color: #fff;"/>
																<i class="fas fa-ellipsis-h" style="margin: 0px 5px 0px 5px; line-height: 250%;"></i>
																<input class="form-control" name="endYmd" id="wo0301EndYmd" type="text" disabled="disabled" style="background-color: #fff;" />
																<input class="form-control" name="endTime" id="wo0301EndTime" type="text" disabled="disabled" style="background-color: #fff;"/>
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업부서</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="orgDesc" id="wo0301OrgDesc" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업지시내용</label>
															<div class="col-lg-6" style="display: inline-flex;">
																<textarea class="form-control col-sm-5" rows="1" name="workDesc" id="wo0301WorkDesc" disabled="disabled" style="background-color: #fff;"></textarea>
															</div>  
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">주요지시사항</label>
															<div class="col-lg-6" style="display: inline-flex;">
																<input class="form-control" name="cmmnt" id="wo0301Cmmnt" type="text" disabled="disabled" style="background-color: #fff;"/>
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">첨부파일</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="fileAtchId" id="wo0301FileAtchId" type="hidden"/>
																<a id="btnWoResultfileAtchPop" href="javascript:" style="cursor:pointer;"><i id="atchIcon" class="fas fa-save" style="font-size:25px;"></i></a>
															</div>  
														</div>  
														
													</form>
												</div>
												
												<div class="tab-pane show" id="woResultTabs-2">
													<div class="box ui-sortable-handle">
														<header>
															<h5>작업 리스트 </h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:150px;">
													    <div id="resultJobList" data-ax5grid="resultJobList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_ResultJobList', grdNm:'작업 리스트'}" style="height: 100%;"></div>
													</div>
													
													<div class="box ui-sortable-handle">
														<header>
															<h5>인건비</h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:150px;">
													    <div id="resultCraftList" data-ax5grid="resultCraftList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_ResultCraftList', grdNm:'인건비리스트'}" style="height: 100%;"></div>
													</div>
													<div class="box ui-sortable-handle">
														<header>
															<h5>자재</h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:150px;">
													    <div id="resultMaterialList" data-ax5grid="resultMaterialList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_ResultMaterialList', grdNm:'자재 리스트'}" style="height: 100%;"></div>
													</div>
												</div>
												
												<div class="tab-pane show" id="woResultTabs-3">
													<div class="box ui-sortable-handle">
														<header>
															<h5>현상 리스트 </h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:150px;">
													    <div id="resultSymList" data-ax5grid="resultSymList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_ResultSymList', grdNm:'현상리스트'}" style="height: 100%;"></div>
													</div>
													<div class="box ui-sortable-handle">
														<header>
															<h5>조치내역</h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:150px;">
													    <div id="resultList" data-ax5grid="resultList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_ResultList', grdNm:'조치내역리스트'}" style="height: 100%;"></div>
													</div>
												</div>
											</div>
										</div>
										<div class="tab-pane show" id="popTabs-maint">
											<div class="box ui-sortable-handle">
												<header>
													<h5>예방정비마스터</h5>
												</header>
											</div>  
											<div style="position: grid;height:180px;">
								    			<div id="prevMaintList" data-ax5grid="prevMaintList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true , sortable: false, header: {align:'center'}, dsNm:'ds_PrevMaintList', grdNm:'예방정비마스터'}" style="height: 100%;"></div>
											</div>
											<ul class="nav nav-tabs" id="prevMaintTabs" style="margin-top:5px;">
												<li class="nav-item">
													<a class="nav-link active in" data-toggle="tab" href="#prevMaintTabs-1">상세내역</a>
												</li>
												<li class="nav-item">
													<a class="nav-link" data-toggle="tab" href="#prevMaintTabs-2">작업계획</a>
												</li>
												<li class="nav-item">
													<a class="nav-link" data-toggle="tab" href="#prevMaintTabs-3">정비일정</a>
												</li>
											</ul>
											<div class="tab-content">
												<div class="tab-pane fade active" id="prevMaintTabs-1">
													<form id="prevMaintForm" action="">
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">PM No</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="pmNo" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">정비명</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="pmNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업중요도</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="woGrdNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="eqNo" type="text" disabled="disabled" style="background-color: #fff;" />
																<input class="form-control" name="eqNm" type="hidden" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">휴일지정달력</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="calCd" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">우선순위</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="priorNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">계획부서</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="planOrgCdDesc" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">정비시간</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="pmHour" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">최근PM일자</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="lastPmYmd" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업조건</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="workCndtNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업조건시간</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="workCndtHour" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">PM예정일</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="prevPmYmd" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">PM구분</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="pmTpNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">주기</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="cycleDesc" type="text" disabled="disabled" style="background-color: #fff;"/>
																
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요일</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="dayWeekNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">사용여부</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="actYn" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">단위</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="useAmt" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">Group</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="grpYn" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">작업내용</label>
															<div class="col-lg-10" style="display: inline-flex; width: 80%;">
																<textarea class="form-control col-sm-5" rows="1" name="workDesc" disabled="disabled" style="background-color: #fff;"></textarea>
															</div>  
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">비고</label>
															<div class="col-lg-10" style="display: inline-flex; width: 80%;">
																<textarea class="form-control col-sm-5" rows="1" name="cmmnt" disabled="disabled" style="background-color: #fff;"></textarea>
															</div>
														</div>
														
													</form>
												</div>
												<div class="tab-pane show" id="prevMaintTabs-2">
													<div class="box ui-sortable-handle">
														<header>
															<h5>작업 리스트 </h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:150px;">
													    <div id="prevMaintJobList" data-ax5grid="prevMaintJobList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_PrevMaintJobList', grdNm:'작업 리스트'}" style="height: 100%;"></div>
													</div>
													
													<div class="box ui-sortable-handle">
														<header>
															<h5>인건비</h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:150px;">
													    <div id="prevMaintCraftList" data-ax5grid="prevMaintCraftList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_PrevMaintCraftList', grdNm:'인건비리스트'}" style="height: 100%;"></div>
													</div>
													<div class="box ui-sortable-handle">
														<header>
															<h5>자재</h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:150px;">
													    <div id="prevMaintMaterialList" data-ax5grid="prevMaintMaterialList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_PrevMaintMaterialList', grdNm:'자재 리스트'}" style="height: 100%;"></div>
													</div>
												</div>
												<div class="tab-pane show" id="prevMaintTabs-3">
													<div class="box ui-sortable-handle">
														<header>
															<h5>예방정비일정</h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:250px;">
													    <div id="prevMaintSubList" data-ax5grid="prevMaintSubList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_PrevMaintSubList', grdNm:'예방정비일정'}" style="height: 100%;"></div>
													</div>
												</div>
											</div>
										</div>
										<div class="tab-pane show" id="popTabs-chk">
											<div class="box ui-sortable-handle">
												<header>
													<h5>예방점검마스터</h5>
												</header>
											</div>
											<div style="position: grid;height:180px;">
								    			<div id="prevChkList" data-ax5grid="prevChkList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_PrevChkList', grdNm:'예방점검마스터'}" style="height: 100%;"></div>
											</div>
											<ul class="nav nav-tabs" id="prevChkTabs" style="margin-top:5px;">
												<li class="nav-item">
													<a class="nav-link active in" data-toggle="tab" href="#prevChkTabs-1">상세내역</a>
												</li>
												<li class="nav-item">
													<a class="nav-link" data-toggle="tab" href="#prevChkTabs-2">점검항목</a>
												</li>
												<li class="nav-item">
													<a class="nav-link" data-toggle="tab" href="#prevChkTabs-3">점검일정</a>
												</li>
												<li class="nav-item">
													<a class="nav-link" data-toggle="tab" href="#prevChkTabs-4">점검이력</a>
												</li>
											</ul>
											<div class="tab-content">
												<div class="tab-pane fade active" id="prevChkTabs-1">
													<form id="prevChkForm" action="">
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">점검번호</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="chkNo" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">점검명</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="chkNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">점검구분</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="chkTpNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">점검종류</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="chkDivDesc" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">일상점검</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="dayYn" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="eqNo" type="text" disabled="disabled" style="background-color: #fff;" />
																<input class="form-control" name="eqNm" type="hidden" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">휴일지정달력</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="calCd" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">최종점검일</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="lastChkYmd" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">점검부서</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="orgCdDesc" type="text" disabled="disabled" style="background-color: #fff;" />
																<input class="form-control" name="orgCd" type="hidden" />
															</div>
														</div>
														
														<div class="col-lg-12" style="margin-top:5px;">
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">주기</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="cycleDesc" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
															<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">요일</label>
															<div class="col-lg-2" style="display: inline-flex;">
																<input class="form-control" name="dayWeekNm" type="text" disabled="disabled" style="background-color: #fff;" />
															</div>
														</div>
														
													</form>
												</div>
												
												<div class="tab-pane show" id="prevChkTabs-2">
													<div class="box ui-sortable-handle">
														<header>
															<h5>예방점검항목</h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:250px;">
													    <div id="prevChkSubList" data-ax5grid="prevChkSubList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_PrevChkSubList', grdNm:'예방점검항목'}" style="height: 100%;"></div>
													</div>
												</div>
												
												<div class="tab-pane show" id="prevChkTabs-3">
													<div class="box ui-sortable-handle">
														<header>
															<h5>예방점검일정</h5>
														</header>
													</div>
													<div id="grid-parent1" style="position: grid;height:250px;">
													    <div id="prevChkScheduleList" data-ax5grid="prevChkScheduleList" data-ax5grid-config = "{ showLineNumber: true, showRowSelector: false, autowidth:true, sortable: false, header: {align:'center'}, dsNm:'ds_PrevChkScheduleList', grdNm:'예방점검항목'}" style="height: 100%;"></div>
													</div>
												</div>
												
												<div class="tab-pane show" id="prevChkTabs-4">
													<div class="box ui-sortable-handle">
														<header>
															<h5>점검이력</h5>
															<div class="toolbar">
																<div class="btn-group" style="display: inline-flex;margin:0px;">
																	<div class="input-group" data-ax5picker="basic">
														            	<input type="text" class="form-control" placeholder="yyyy-mm-dd" id="mStartDate" name="mStartDate" style="width:130px;">
														            	<span class="input-group-addon">~</span>
														            	<input type="text" class="form-control" placeholder="yyyy-mm-dd" id="mEndDate" name="mEndDate" style="width:130px;">
														            	<span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
														        	</div>
																	<button type="button" class="btn btn-light btn-sm" style="margin-left: 1%;" id="retrievevModalInspBtn">점검이력조회</button>
																</div>
															</div>
														</header>
													</div>
													<div style="position: grid;height:250px;">
												    	<div id="modalInspHistList" data-ax5grid="modalInspHistList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'}, dsNm:'ds_ModalInspHistList', grdNm:'점검이력' }" style="height: 100%;"></div>
													</div>
												</div>
												
											</div>
										</div>
									</div>
									
							    </div>
							</div><!-- // row -->
						</div><!-- // row -->
                    </div>
                </div>
            </div>
        </div>

</body>

</html>
