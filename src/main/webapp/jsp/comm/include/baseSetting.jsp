<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@page import="idr.extend.config.Constants"%>
<%@page import="org.apache.commons.beanutils.BeanUtils"%>
<%@page import="idr.common.utils.MapUtil"%>
<%@ taglib prefix="c" uri="/c" %>
<%@ taglib prefix="fmt" uri="/fmt" %>
<%@ taglib prefix="fn" uri="/fn" %>
<%@ taglib prefix="ut" uri="/ut" %>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">

<%
	java.util.Map<String, Object> constantsMap = MapUtil.objectToMap(new Constants());
	request.setAttribute("constants", constantsMap);

	response.setHeader("X-Frame-Options", "ALLOW-FROM http://localhost:8051/iframe/index.jsp");
// 	response.setHeader("X-Frame-Options", "ALLOW-FROM http://idrenvision.iptime.org:8080");
	response.setHeader("P3P","CP='CAO PSA CONi OTR OUR DEM ONL'");
	response.addHeader("P3P","CP=\"IDC DSP COR ADM DEVi TAIi PSA PSD IVAi IVDi CONi HIS OUR IND CNT\"");

%>
<c:set var="contextPath" value="${pageContext.request.contextPath}" ></c:set>