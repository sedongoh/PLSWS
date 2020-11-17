<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@page import="idr.extend.core.mvc.context.WebContext"%>
<%@ taglib prefix="c" uri="/c" %>
<%@ taglib prefix="fmt" uri="/fmt" %>
<%@ taglib prefix="fn" uri="/fn" %>
<%@ taglib prefix="ut" uri="/ut" %>
<c:set var="contextPath" value="${pageContext.request.contextPath}" ></c:set>
<ut:script type="text/javascript" src="${contextPath}/js/comp/upload/fileupload.js"></ut:script>
<ut:link href="${contextPath}/css/fileupload.css" type="text/css" rel="stylesheet" />
