<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library 처리 -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="결재시스템" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>
	
	<ut:script type="text/javascript" src="${contextPath}/js/framework/ace/ace.js"></ut:script>

	<!-- JavaScript Logic 처리 -->
	<ut:script type="text/javascript" src="${contextPath}/sys/jsp/comp/wdzBaseData.js"></ut:script>
	<ut:script src="${contextPath}/sys/jsp/comp/wdzEditor.js"></ut:script>
	
	<style type="text/css">
	#editBox { width: 50%; float: left; }
	.editor { width: 100%; height: 200px; }	
	#imgBox { width: 80% }
	
	.ui-icon-border { border: 1px dotted #000; }
	.ui-icon-hover { background-color: #000; }
	
	.icon-add-box div{float:right;}
	.icon-add-box div *{float:left;}
	
	.column {
		list-style-type: none;
		width: 100%;
		float: left;
		padding-left: 0;
		padding-bottom: 100px;
		background-color: #F4F4F4;
	}
	
	.portlet { margin: 0 0.5em 0.5em 0; }
	
	.add-portlet { width: 170px; }
	
	.portlet-header { margin: 0.3em; padding-bottom: 4px; padding-left: 0.2em; }
	
	.portlet-header .ui-icon { float: right; }
	
	.portlet-content { padding: 0.4em; }
	/*.ui-sortable-placeholder { border: 1px dotted black; visibility: visible !important; height: 50px !important; }*/
	.ui-sortable-placeholder {
		border: 1px dotted black;
		visibility: visible;
	}
	
	.ui-sortable-placeholder * {
		visibility: hidden;
	}
	
	/*portlet Color*/
	.portlet-header-basic {
		border: 1px solid #4297d7;
		background: #5c9ccc
			url(../../images/jqgrid/ui-bg_gloss-wave_55_5c9ccc_500x100.png) 50%
			50% repeat-x;
		color: #ffffff;
		font-weight: bold;
	}
	
	.portlet-header-dark {
		border: 1px solid #050505;
		background: #000000
			url(../../images/jqgrid/ui-bg_gloss-wave_55_5c9ccc_500x100.png) 50%
			50% repeat-x;
		color: #ffffff;
		font-weight: bold;
	}
</style>

	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">
		var datas = ${param.datas};
	</script>

	
</head>
<body class="page-sub">
	<!--
	Class Name 	: formBox.jsp
	Description : 작성함 - 양식관리에 등록된 결재양식 목록
 -->
 	<div id="body"><!-- body -->
		<div id="contents"><!-- contents -->

			<div id="breadcrumb"><!-- breadcrumb -->
				<a href="javascript:;">Doc. Box</a>
				&nbsp;&gt;&nbsp;
				<a href="javascript:;">Form Box</a>
				<!--
				<a href="javascript:;" id="signbxNmNavi"></a>
				-->
			</div><!-- // breadcrumb -->

			<!--Search Cond-->
			<div id="sorter">
				<!-- Button -->
				<div class="buttons">
					<button class="button-a" id="wzdSaved">save</button>
				</div>
				
			</div>
			<!--//검색설정-->

			<!--양식 목록-->
			<div class="row"><!-- row -->
				<div class="col-left" style="margin-left: 15px; width: 45%;"><!-- col-left --><form id="perForm" action="" >
					
					<div class="table"><!-- table wrapper -->
						<p class="title">
							Recent Forms
							<strong id="rcListCnt"></strong>
							<span class="pull-right">
								<a href="javascript:;" class="button-light" id="addIcon">헤더 버튼추가</a>
								<a href="javascript:;" class="button-light" id="addSaveData">저장데이터</a>
								<a href="javascript:;" class="button-light" id="scriptRun">Run</a>
							</span>
						</p>
						
						<div class="list_st1">
						<table width="100%" border="0" cellspacing="3" cellpadding="0" class="box_s2">
							<tr>
								<td class="tit">제목</td>
								<td class="inpt"><input name="title" id="title" type="text" style="width:152px" class="text"></input></td>
							</tr>
							<tr>
								<td class="tit">테마</td>
								<td class="inpt"><select name="theme" id="theme"></select></td>
							</tr>
							<tr>
								<td class="tit">저장데이터</td>
								<td class="inpt" id="saveDatas"></td>
							</tr>
							<tr>
								<td class="tit">Icon</td>
								<td class="inpt" id="addIcons"></td>
							</tr>
						</table>
						</div>
						
						<div id="tabs">
							<ul>
								<li><a href="#tabs-1">html 에디터</a></li>
								<li><a href="#tabs-2">script 에디터</a></li>
							</ul>
							<div id="tabs-1">
								<div id="htmlEditor" class="editor">내용</div>
							</div>
							<div id="tabs-2">
								<div id="scriptEditor" class="editor"></div>
							</div>
						</div>
						<div id="imgBox"></div>
						
					</div><!-- //table wrapper -->
				</div><!-- //col-left -->
				<div class="col-right" style="margin-right: 15px; width: 50%; border-left: 0;"><!-- col-right -->
					<div class="table"><!-- table wrapper -->
						<p class="title">
							All Forms <strong id="listCnt2"></strong>
						</p>
						
						<ol id="col1" class="column">
						</ol>
					</div><!-- //table wrapper -->
				</div><!-- //col-right -->
				<div class="clear"></div><!-- clear fix -->

				</div> <!-- //row -->
		</div> <!--//contents-->
	</div><!--//body-->

</body>
</html>