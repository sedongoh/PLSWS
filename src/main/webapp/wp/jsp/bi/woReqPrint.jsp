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
<%@page import="idr.common.metaData.service.support.JdbcDataSource" %>

<%
   String reportPath = "D:\\Bqs-IDE\\workspace\\bqsPlusWeb\\src\\main\\webapp\\WEB-INF\\report\\wo\\woPermitReport_t1.jasper";

   //var jdbcDriver = appProperties.getProperty("com.bqs.sys.database.driverClass");

   String woNoArray = request.getParameter("woNo");
   String woNo = woNoArray.replaceAll("/", "','").substring(0,woNoArray.replaceAll("/", "','").length()-1);

   File reportFile    = new File(reportPath);

   if(reportFile.exists() == false) throw new Exception("Report File Not Found"+ reportFile.getPath());

   Connection conn = null;
   OutputStream os = null;

   try{
	   //String [] connConfig = JdbcDataSource.getDbInfo();

	   //String [] connConfig = CommonUtil.getConn();

   	//Class.forName("com.idr.common.db.JndiObjectFactoryBeanUtil");
   	Class.forName("oracle.jdbc.driver.OracleDriver");
   	//conn = DriverManager.getConnection(connConfig[0], connConfig[1], connConfig[2]);
   	conn = DriverManager.getConnection("jdbc:oracle:thin:@idrenvision.iptime.org:1521:BQSPLUS", "bqsplus", "bequs123");

   JasperReportsContext jasperReportsContext = new SimpleJasperReportsContext();
   JasperReport jasperReport = (JasperReport)JRLoader.loadObject(jasperReportsContext,reportFile);

   Map<String, Object> parameters = new HashMap<String, Object>();
   parameters.put("woNo",woNo);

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

