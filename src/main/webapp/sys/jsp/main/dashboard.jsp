<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>

<head>
    <meta charset="UTF-8">
    <!--IE Compatibility modes-->
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <!--Mobile first-->
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <!-- The above 3 meta tags *must* come first in the head; any other head content must come *after* these tags -->
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="Dashboard" name="title"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

	<!-- Common : Session Info -->
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>
	<!-- Calendar 용 -->
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/moment/moment.min.js"></ut:script>
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/fullcalendar/fullcalendar.min.js"></ut:script>
	
	<!--  차크 관련 -->
    <ut:script src="${contextPath}/js/chart/highcharts.js"/>
    <ut:script src="${contextPath}/js/chart/exporting.js"/>

	<ut:script src="${contextPath}/sys/jsp/main/dashboard.js"></ut:script>
	<style>
	.chart svg {background-color:#ffffff !important}
	.chart text {fill: #000000; font:10px Arial;}
	.chart-grid line {stroke: #aaaaaa !important; }


	#process .WP{
	    background-color: blue; color: white ;
 	    animation-name: status;
 	    animation-duration: 3s;
 	    animation-iteration-count: infinite;

 	    -webkit-animation-name: status; /* Safari 4.0 - 8.0 */
 	    -webkit-animation-duration: 3s; /* Safari 4.0 - 8.0 */
 	    -webkit-animation-iteration-count: infinite;
	}
 	#process .WC{
 	    background-color: red; color: white ;
 	}

 	#process .WD{
 	    background-color: gray; color: white ;
 	}

	/* Safari 4.0 - 8.0 */
	@-webkit-keyframes status {
	    from {background-color: blue; color: white;}
	    to {background-color: blue; color: white;}
	}

	/* Standard syntax */
	@keyframes status {
	    from {background-color: #000066; color: white;}
	    to {background-color: #666633;color: white;}

/* 	    0% {background-color: blue; color: white;} */
/* 	    95% {background-color: blue; color: white;} */
/* 	    96% {background-color: white; color: black;} */
/* 	    100% {background-color: white; color: black;} */
	}
	
	
	.row_fair{ height: 200px; border: 2px solid #A4A4A4; margin: 10px 0px 5px 0px; border-radius: 10px 10px 10px 10px;}
	.fair_top { height: 60%; border-bottom: 3px solid #BDBDBD; padding: 3% 0px 0px 30%;}    
	
	.hoverclass:hover { color : #ec971f;}
	
	
	</style>

  </head>

	<body>
		<div class="bg-dark dk" id="wrap">     
			<div id="contents">   
				<div class="inner bg-light lter">          
					<div class="row">    
						<div class="col-lg-8">
							<div class="row">
								<div class="col-lg-12">     
									<div class="col-lg-12 ui-sortable">    
										<div class="box ui-sortable-handle" style="border:none;">
											<header>
												<h5 style="font-size: 1.2em;">설비기상도</h5>
												<div class="toolbar" style="margin-top: 0.5%;">
													<div class="btn-group">
														<button type="button" class="btn btn-default" style="height: 24px; line-height: 70%; background-color: #000; color: #fff; font-weight:bold;" id="prcsWeather">공정</button>
														<button type="button" class="btn btn-default" style="height: 24px; line-height: 70%;" id="tpWeather">종류</button>
														<button type="button" class="btn btn-default" style="height: 24px; line-height: 70%;" id="locWeather">위치</button>
														<a class="btn btn-sm btn-default minimize-box" id="btnSync">
															<i class="fas fa-sync" style="cursor:pointer;"></i>
														</a>
														<a id="toggleBtn0" class="btn btn-sm btn-default minimize-box" aria-expanded="true">
															<i id="collapseBtn" class="fa fa-angle-down"></i>
														</a>
													</div>
												</div>
											</header>   
											<div id="defaultTable0" class="">
												<div id="weather" class="col-lg-12 col-md-12">
													<ul id="weatherUl" class="row" id="weatherRow" style="">
													</ul>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
							
							<div class="col-lg-6">
								<div class="row">
									<div class="col-lg-12">
										<div class="col-lg-12 ui-sortable">
											<div class="box ui-sortable-handle">  
												<header>
													<h5 style="font-size: 1.2em;">작업정보</h5>
													<div class="toolbar" style="margin-top: 1%;">  
														<div class="btn-group">
															<a class="btn btn-sm btn-default minimize-box" onclick="retrieveWorkInfoCntList();">
																<i class="fas fa-sync" style="cursor:pointer;"></i>    
															</a>
															<a id="toggleBtn1" href="#defaultTable1" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true">
																<i class="fa fa-angle-up"></i>
															</a>
														</div>
													</div>
												</header>
												
												<div id="defaultTable1" class="body collapse in">
													<table class="table responsive-table">
														<tbody id="woList">
															<tr>
																<td style="text-align:left;">작업요청</td>
																<td id="woReq" style="text-align:left; cursor: pointer;"></td>
															</tr>
															
															<tr>
																<td style="text-align:left;">작업계획 중</td>
																<td id="woPlan" style="text-align:left; cursor: pointer;"></td>
															</tr>
															
															<tr>  
																<td style="text-align:left;">작업진행 중</td>
																<td id="wo" style="text-align:left; cursor: pointer;"></td>
															</tr>
															
															<tr>
																<td style="text-align:left;">금일점검</td>
																<td id="pmi" style="text-align:left; cursor: pointer;"></td>
															</tr>
														</tbody>
													</table>
												</div>
											</div> 
										</div>
									
									</div>
								</div>
								
								<div class="row">
									<div class="col-lg-12">
										<div class="col-lg-12 ui-sortable">
											<div class="box ui-sortable-handle">  
												<header>
													<h5 style="font-size: 1.2em;">공지사항</h5>
													<div class="toolbar" style="margin-top: 1%;">  
														<div class="btn-group">
															<a class="btn btn-sm btn-default minimize-box" onclick="retrieveNotiList();">  
																<i class="fas fa-sync" style="cursor:pointer;"></i>    
															</a>
															<a id="toggleBtn3" href="#defaultTable3" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true">
																<i class="fa fa-angle-up"></i>
															</a>
															<a class="btn btn-default btn-sm close-box" id="notiGoAdd">
																<i class="far fa-plus-square"></i>
															</a>
														</div>
													</div>
												</header>
												
												<div id="defaultTable3" class="body collapse in">
													<table class="table responsive-table">
														<tbody id="notiList">
														</tbody>
													</table>
												</div>
											</div>  
										</div>
									
									</div>
								</div>
							</div>
							
							
							<div class="col-lg-6">
								<div class="row">
									<div class="col-lg-12">
										<div class="col-lg-12 ui-sortable">
											<div class="box ui-sortable-handle">  
												<header>
													<h5 style="font-size: 1.2em;">결재정보</h5>
													<div class="toolbar" style="margin-top: 1%;">  
														<div class="btn-group">
															<a class="btn btn-sm btn-default minimize-box" onclick="retrieveApprInfoCntList();">
																<i class="fas fa-sync" style="cursor:pointer;"></i>    
															</a>
															<a id="toggleBtn2" href="#defaultTable2" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true">
																<i class="fa fa-angle-up"></i>
															</a>
														</div>
													</div>
												</header>
												
												<div id="defaultTable2" class="body collapse in">
													<table class="table responsive-table">
														<tbody id="apprList">
															<tr>
																<td style="text-align:left;">결재할문서</td>
																<td id="appCount" style="text-align:left;"></td>
															</tr>
															<tr>
																<td style="text-align:left;">결재요청문서</td>
																<td id="reqCount" style="text-align:left;"></td>
															</tr>
															<tr>  
																<td style="text-align:left;">결재완료요청문서</td>
																<td id="compCount" style="text-align:left;"></td>
															</tr>
															<tr>  
																<td style="text-align:left;">통보문서</td>
																<td id="notCount" style="text-align:left;"></td>
															</tr>
														</tbody>  
													
													</table>
												
												</div>
											</div> 
										</div>
									
									</div>
								</div>
								
								<div class="row" style="height:300px;">
									<div class="col-lg-12">    
										<div class="col-lg-12 ui-sortable">
											<div class="box ui-sortable-handle">  
												<header>
													<h5 style="font-size: 1.2em;">안전속보</h5>
													<div class="toolbar" style="margin-top: 1%;">  
														<div class="btn-group">
															<a class="btn btn-sm btn-default minimize-box" onclick="retrieveSafetyList();">
																<i class="fas fa-sync" style="cursor:pointer;"></i>    
															</a>
															<a id="toggleBtn4" href="#defaultTable4" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true">
																<i class="fa fa-angle-up"></i>
															</a>
															<a class="btn btn-default btn-sm close-box" id="safetyGoAdd">  
																<i class="far fa-plus-square"></i>
															</a>
														</div>
													</div>
												</header>
												<div id="defaultTable4" class="body collapse in">
													<table class="table responsive-table">
														<tbody id="safetyList">  
														
														</tbody>
													
													</table>
												
												</div>
											</div>  
										</div>
									
									</div>
								</div>
							</div>
							
							

						</div>
						<div class="col-lg-4">
							<div class="row">
								<div class="col-lg-12 ui-sortable">
									<div class="box ui-sortable-handle">  
										<header>
											<h5 style="font-size: 1.2em;">주간점검현황</h5>
											<div class="toolbar" style="margin-top: 1%;">  
												<div class="btn-group">
													<a class="btn btn-sm btn-default minimize-box" onclick="retrieveWeekInspectionChart();">
														<i class="fas fa-sync" style="cursor:pointer;"></i>    
													</a>
													<a id="toggleBtn5" href="#defaultTable5" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true">
														<i class="fa fa-angle-up"></i>
													</a>  
												</div>
											</div>   
										</header>
										
										<div id="defaultTable5" class="body collapse in">
											<table class="table responsive-table">
												<thead>   
													<tr>
														<th style="text-align:center;">
															<figure class="highcharts-figure">
															    <div id="container1"></div>
															</figure>
														</th>  
													</tr>
												</thead>
											</table>
										</div>
									</div>   
								</div>
							</div>
							<div class="row">
								<div class="col-lg-12 ui-sortable">
									<div class="box ui-sortable-handle">  
										<header>
											<h5 style="font-size: 1.2em;">작업요청 추이분석</h5>
											<div class="toolbar" style="margin-top: 1%;">  
												<div class="btn-group">
													<a class="btn btn-sm btn-default minimize-box" onclick="retrieveWorkOrderAnalysisChart();">
														<i class="fas fa-sync" style="cursor:pointer;"></i>    
													</a>
													<a id="toggleBtn6" href="#defaultTable6" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" aria-expanded="true">
														<i class="fa fa-angle-up"></i>
													</a>
												</div>
											</div>
										</header>
										
										<div id="defaultTable6" class="body collapse in">
											<table class="table responsive-table">
												<thead>   
													<tr>
														<th style="text-align:center;">
															<figure class="highcharts-figure">
															    <div id="container2"></div>
															</figure>
														</th>  
													</tr>
												</thead>
											</table>
										</div>
									</div>   
								</div>
							</div>
						</div>
					</div>
				</div>
			<!-- /.inner -->
			</div>
			<!-- /#content -->

		</div>
		<!-- /#wrap -->
		
		<!-- 공지사항 Modal -->
		<div id="notiModal" class="modal fade " role="dialog">
			<input type="hidden" id="notiDivVal">
		    <div class="modal-dialog bg-light lter">
		        <div class="modal-content">
		                <div class="modal-header">
		                <div class="box">
		                    <noti-header>
		                        <div class="icons">
		                            <i class="fa fa-bullhorn"></i>
		                        </div>
		                        <h5 id="notiModalTitle"> Title</h5>
		                        <div class="noti-right">
		                            <h5 id="notiModalUser"> Title</h5>
		                        </modal-header>
		                    </div>
		                </div>
		                <div class="box" id="fileAtchDiv" style="display:none;">
		                    <div class="row">
		                        <div class="col-lg-12" style="padding-top:5px;">
		                            <label class="col-lg-2 col-form-label">첨부파일</label>
		                            <div class="col-lg-10">
		                                <input type="hidden" id="fileAtchId" value="" />
		                                <a id="fileAtchImg" ><i class="far fa-save" style="font-size: 1.5em; cursor: pointer;"></i></a>
		                            </div>
		                        </div>
		                    </div>
		
		                </div>
		                <div class="box">
		                    <textarea name="notiModalContent" id="notiModalContent" maxlength="1024" style="width:100%; height:180px; resize: none;" class="form-control"  readonly></textarea>
		                </div>
		                <div class="modal-footer" style="padding-bottom: 0px;">
		                    <button id="modalNotiGo" type="button" class="btn btn-primary"></button>
		                    <button type="button" class="btn btn-primary" data-dismiss="modal"><span class="fa fa-times"></span> Close</button>
		                </div>
		            </div>
		            <!-- /.modal-content -->
		        </div>
		        <!-- /.modal-dialog -->
		    </div>
		</div>
		<!-- /공지사항 Modal -->
		
		
		
		<!--Bootstrap -->
		<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap.js"></ut:script>
		<!-- fullcalendar -->
		<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/fullcalendar/fullcalendar.css" rel="stylesheet"></ut:link>
	</body>

</html>
