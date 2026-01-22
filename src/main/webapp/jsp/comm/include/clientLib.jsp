<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="/c" %>
<%@ taglib prefix="fmt" uri="/fmt" %>
<%@ taglib prefix="fn" uri="/fn" %>
<%@ taglib prefix="ut" uri="/ut" %>
<c:set var="contextPath" value="${pageContext.request.contextPath}" ></c:set>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
	<title>${param.title}</title>

	<script type="text/javascript">
	var gv_ContextPath = "${contextPath}";
	</script>


	<ut:link href="${contextPath}/css/base.css" rel="stylesheet" type="text/css" />
<%-- 	<ut:link href="${contextPath}/css/framework/ui.jqgrid.css" type="text/css" rel="stylesheet" /> --%>
	<ut:link href="${contextPath}/css/framework/jquery-ui-custom.css" type="text/css" rel="stylesheet" />
<%-- 	<ut:link href="${contextPath}/css/framework/jquery.contextMenu.css" type="text/css" rel="stylesheet" /> --%>
	<ut:link href="${contextPath}/css/framework/metro.css" type="text/css" rel="stylesheet" />

	<ut:link rel="stylesheet" type="text/css" href="${contextPath}/css/framework/ax5ui/ax5calendar.css"></ut:link>
	<ut:link rel="stylesheet" type="text/css" href="${contextPath}/css/framework/ax5ui/ax5picker.css"></ut:link>
	<ut:link rel="stylesheet" type="text/css" href="${contextPath}/css/framework/ax5ui/ax5select.css"></ut:link>
	<ut:link rel="stylesheet" type="text/css" href="${contextPath}/css/framework/ax5ui/ax5grid.css"></ut:link>
	<ut:link rel="stylesheet" type="text/css" href="${contextPath}/css/framework/ax5ui/ax5menu.css"></ut:link>
	<ut:link rel="stylesheet" type="text/css" href="${contextPath}/css/framework/ax5ui/ax5toast.css"></ut:link>
	<ut:link rel="stylesheet" type="text/css" href="${contextPath}/css/framework/ax5ui/ax5dialog.css"></ut:link>
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>
<c:choose>
	<c:when test="${param.type == 'print'}">
		<ut:link href="${contextPath}/css/print.css" media="print" rel="stylesheet" type="text/css" />
	</c:when>
</c:choose>
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/all.min.css" rel="stylesheet"></ut:link>
    <ut:script src="${contextPath}/js/framework/bootstrap/public/assets/js/all.min.js"/>

	<ut:script type="text/javascript" src="${contextPath}/js/framework/json2.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery-1.12.4.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery-ext.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.base64.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.csv-0.71.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery-ui-custom.min.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery-ui-timepicker.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.ui.monthpicker.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery-ScrollableTab-1.0.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.ztree.all-3.5.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.maskedinput.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.validate.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.ui.position.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.contextmenu.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery-lang.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.blockUI.js"></ut:script>
<%-- 	<ut:script type="text/javascript" src="${contextPath}/js/framework/jqGrid/i18n/grid.locale-en.js"></ut:script> --%>
<%-- 	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.jqGrid.src.js"></ut:script> --%>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.autosize.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/framework/jquery.autosize.min.js"></ut:script>
<%-- 	<ut:script type="text/javascript" src="${contextPath}/js/cache/commCd_en_US.js"></ut:script> --%>
<%-- 	<ut:script type="text/javascript" src="${contextPath}/js/cache/commCd_ko_KR.js"></ut:script> --%>
<%-- 	<ut:script type="text/javascript" src="${contextPath}/js/cache/message_en_US.js"></ut:script> --%>
<%-- 	<ut:script type="text/javascript" src="${contextPath}/js/cache/message_ko_KR.js"></ut:script> --%>
<%-- 	<ut:script type="text/javascript" src="${contextPath}/js/cache/mlang_en_US.js"></ut:script> --%>
<%-- 	<ut:script type="text/javascript" src="${contextPath}/js/cache/mlang_ko_KR.js"></ut:script> --%>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/dataSet-2.0.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/dataSet.bind-1.5.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/comutil.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/comjsbn.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/comrsa.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/comprng4.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/comrng.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/comcrypto.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/comtran.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/comcomp.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/comm/globalvariable.js"></ut:script>
<%-- 	<ut:script type="text/javascript" src="${contextPath}/js/speech/microsoft.cognitiveservices.speech.sdk.bundle.js"></ut:script> --%>
	<ut:script type="text/javascript" src="${contextPath}/js/kakao/kakao.js"></ut:script>

  	<ut:script type="text/javascript" src="${contextPath}/js/webSocket/sockjs.min.js"></ut:script>
	<ut:script type="text/javascript" src="${contextPath}/js/webSocket/stomp.min.js"></ut:script>

	<ut:script type="text/javascript" src="${contextPath}/js/framework/bootstrap/public/assets/js/all.js"></ut:script>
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
