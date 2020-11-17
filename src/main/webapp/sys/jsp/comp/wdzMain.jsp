<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library 처리 -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="결재시스템" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>

	<!-- 공통 : 세션정보 -->
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic 처리 -->
	<ut:script type="text/javascript" src="${contextPath}/sys/jsp/comp/wdzBaseData.js"></ut:script>
	<ut:script src="${contextPath}/sys/jsp/comp/wdzMain.js"></ut:script>
	<style type="text/css">
  body { min-width: 700px; background-color: #fff;}
  .column {list-style-type: none;height: 100%; width: 33%; float: left; padding-left: 0; padding-bottom: 100px; background-color: #F4F4F4;}
  .inner-west{background-color: #DFDFDF !important;}
  .portlet { margin: 0 0.5em 0.5em 0;}
  .add-portlet{width:170px;}
  .portlet-header { margin: 0.3em; padding-bottom: 4px; padding-left: 0.2em; }
  .portlet-header .ui-icon { float: right; }
  .portlet-content { padding: 0.4em; }
  /*.ui-sortable-placeholder { border: 1px dotted black; visibility: visible !important; height: 50px !important; }*/
  .ui-sortable-placeholder { border: 1px dotted black; visibility: visible;}
  .ui-sortable-placeholder * { visibility: hidden; }
  
  /*portlet Color*/
  .portlet-header-basic {
  	border: 1px solid #4297d7;
	background : #5c9ccc url(../../images/jqgrid/ui-bg_gloss-wave_55_5c9ccc_500x100.png) 50% 50% repeat-x;
	color: #ffffff;
	font-weight: bold; 
  }
  
  .portlet-header-dark {
  	border: 1px solid #050505;
	background : #000000 url(../../images/jqgrid/ui-bg_gloss-wave_55_5c9ccc_500x100.png) 50% 50% repeat-x;
	color: #ffffff;
	font-weight: bold;
  }
	</style>

	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.layout.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.layout-latest.js"></ut:script>

	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">
		var v_signbxCd = "${param.signbxCd}";
	</script>

	
</head>
<body class="page-sub">
<div class="inner-center container">
	<div style="height: 26px">
		<button id="showBaseWidget"> + </button> 
	</div>
	
	<ol id="col1" class="column">
	</ol>
	<ol id="col2" class="column">
	</ol>
	<ol id="col3" class="column">
	</ol>
</div>
<div class="inner-west container">
	<div style="height: 26px">
		<button id="hideBaseWidget"> - </button>
	</div>
	<ol  id="col0" class="addColumn">
	</ol>
</div>
	

</body>
</html>