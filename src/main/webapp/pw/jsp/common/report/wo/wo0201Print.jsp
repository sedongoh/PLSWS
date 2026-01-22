<%--===========================================================================
작업계획 List Print
===========================================================================--%>
<?xml version="1.0" encoding="UTF-8" ?>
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
   String reportPath     = Constants.docRoot.replaceAll("%23", "#") + "/report/wo/wo0201MasterReport.jasper";
   String subReportPath1 = Constants.docRoot.replaceAll("%23", "#") + "/report/wo/wo0201MasterSubReport1.jasper";
   String subReportPath2 = Constants.docRoot.replaceAll("%23", "#") + "/report/wo/wo0201MasterSubReport2.jasper";
   String subReportPath3 = Constants.docRoot.replaceAll("%23", "#") + "/report/wo/wo0201MasterSubReport3.jasper";
   String imagePath = Constants.docRoot.replaceAll("%23", "#");

   String woNoArray = request.getParameter("woNo");
   String woNo = woNoArray.replaceAll("/", "','").substring(0,woNoArray.replaceAll("/", "','").length()-1);
   String revNo = request.getParameter("revNo");

   String stageDiv = request.getParameter("stageDiv");

   System.out.println("stageDiv : " + stageDiv);

   String driverClass = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
   String url = "";
   String user = "";
   String password = "";

   if ( stageDiv.equals("L") ){
	   url = "jdbc:sqlserver://idrenvision.iptime.org:1433;DatabaseName=idrCloud";
	   user = "sa";
	   password = "idr!23";
   } else if ( stageDiv.equals("Q") ){
	   url = "jdbc:sqlserver://10.10.91.115:1433;DatabaseName=idrCloud";
	   user = "EMS_USR";
	   password = "ems2021!";
   } else if ( stageDiv.equals("P") ){
	   url = "jdbc:sqlserver://10.10.89.80:1433;DatabaseName=idrCloud";
	   user = "EMS_USR";
	   password = "ems2021!";
   }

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
   parameters.put("woNo",woNo);
   parameters.put("revNo",revNo);
   parameters.put("subWoPlanReport1",subReportPath1);
   parameters.put("subWoPlanReport2",subReportPath2);
   parameters.put("subWoPlanReport3",subReportPath3);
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

