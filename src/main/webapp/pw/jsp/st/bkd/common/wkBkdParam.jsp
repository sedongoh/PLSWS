<%--===========================================================================
고장건수Top10 공통
since   1.0
===========================================================================--%>
<%@ page language="java" buffer="8kb"%>
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ page session="true" autoFlush="true" isErrorPage="false"%>
<%@ taglib uri="/WEB-INF/tld/struts-html.tld" prefix="html"%>
<html:hidden property="strutsAction"/>

<!-- Filter 조건 -->
<html:hidden property="wkBkdCommonDTO.equipNo"/>
<html:hidden property="wkBkdCommonDTO.woType"/>
<html:hidden property="wkBkdCommonDTO.startDate"/>
<html:hidden property="wkBkdCommonDTO.endDate"/>