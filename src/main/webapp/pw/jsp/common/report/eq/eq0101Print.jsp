<%--===========================================================================
작업계획 List Print
===========================================================================--%>
<?xml version="1.0" encoding="UTF-8" ?>
<%@page import="idr.extend.util.config.ConfigUtil"%>
<%@page import="idr.extend.util.StringUtil"%>
<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@page import="net.sf.jasperreports.view.JasperViewer"%>
<%@page import="java.util.Map"%>
<%@page import="java.util.HashMap"%>
<%@page import="net.sf.jasperreports.engine.util.JRLoader"%>
<%@page import="net.sf.jasperreports.engine.*"%>
<%@page import="java.sql.DriverManager"%>
<%@page import="java.io.OutputStream"%>
<%@page import="java.sql.Connection"%>
<%@page import="java.io.File"%>
<%@page import="java.util.Properties" %>;

<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<%

   //파일위치지정
   String reportPath     = Constants.docRoot +"/report/eq/equipMasterReport.jasper";
   String subReportPath1 = Constants.docRoot +"/report/eq/equipMasterSubReport.jasper";
   String subReportPath2 = Constants.docRoot +"/report/eq/equipMasterSubReport2.jasper";
   String subReportPath3 = Constants.docRoot +"/report/eq/equipMasterSubReport3.jasper";
   String imagePath = Constants.docRoot;

   String equipNoArray = request.getParameter("eqNo");
   String equipNo = equipNoArray.replaceAll("/", "','").substring(0,equipNoArray.replaceAll("/", "','").length()-1);
   String revNo = request.getParameter("revNo");

   //Properties prop = new Properties();

   String driverClass = StringUtil.getText(ConfigUtil.getProperties().get("com.bqs.sys.database.driverClass"));
   String url = StringUtil.getText(ConfigUtil.getProperties().get("com.bqs.sys.database.url"));
   String user = StringUtil.getText(ConfigUtil.getProperties().get("com.bqs.sys.database.user"));
   String password = StringUtil.getText(ConfigUtil.getProperties().get("com.bqs.sys.database.password"));

   File reportFile    = new File(reportPath);

   if(reportFile.exists() == false) throw new Exception("Report File Not Found"+ reportFile.getPath());

   Connection conn = null;
   OutputStream os = null;

   try{

   	//Class.forName("oracle.jdbc.driver.OracleDriver");
   	Class.forName(driverClass);
   	//conn = DriverManager.getConnection(connConfig[0], connConfig[1], connConfig[2]);
   	//conn = DriverManager.getConnection("jdbc:oracle:thin:@211.32.143.69:1521:BQSPLUS", "bqsplus", "bequs123");
   	conn = DriverManager.getConnection(url, user, password);

   JasperReportsContext jasperReportsContext = new SimpleJasperReportsContext();
   JasperReport jasperReport = (JasperReport)JRLoader.loadObject(jasperReportsContext,reportFile);

   Map<String, Object> parameters = new HashMap<String, Object>();
   parameters.put("equipNo",equipNo);
   parameters.put("revNo",revNo);
   parameters.put("eqSubReport1",subReportPath1);
   parameters.put("eqSubReport2",subReportPath2);
   parameters.put("eqSubReport3",subReportPath3);
   parameters.put("imagePath",imagePath);

   JasperFillManager fillManager = JasperFillManager.getInstance(jasperReportsContext);
   JasperPrint jasperPrint = fillManager.fill(jasperReport, parameters, conn);

   out.clear();
   out = pageContext.pushBody();

   response.setContentType("application/pdf");
   response.setHeader("Content-Disposition", "inline");

   os = response.getOutputStream();
   JasperExportManager.exportReportToPdfStream(jasperPrint, os);

   os.flush();

   } catch(Exception e) {
      e.printStackTrace();
   } finally{
      if (conn != null) try { conn.close(); } catch(Exception x){}
      if (os != null) try { os.close(); } catch(Exception x){}
   }

%>

