<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ page import="idr.extend.iam.UserInfo,idr.extend.iam.authentication.UserDefinition,idr.basis.iam.core.common.util.UserInfoHolder,idr.extend.core.mvc.context.WebContext,idr.extend.config.Constants,idr.extend.util.StringUtil"%>

<jsp:useBean id="userInfo" class="idr.extend.iam.UserInfo"/>
<%-- <c:set var="userDefinition" value="<%=userInfo.getUserInfo() %>"/> --%>
<%-- <c:set var="etcInfo" value="<%=userInfo.getUserInfo().getEtcInfo() %>"/> --%>
<%-- <c:set var="loclCd" value="${cookie.loclCd.value == null? 'en_US' :cookie.loclCd.value }" /> --%>

<!-- c:set var="menuPrivStr" value="<=etcInfo.get("JSONMenuAuth_" + loclCd) %>" / -->
<%
	UserDefinition uInfo = UserInfoHolder.getUserInfo(UserDefinition.class);
	String loclCd	 		= uInfo.getLoclCd();
	String userId			= uInfo.getUserId();
	String orgCd			= StringUtil.getText(uInfo.getOrgInfo().get("orgCd"));
	String orgNm       		= StringUtil.getText(uInfo.getOrgInfo().get("orgNm"));
	String orgTp       		= StringUtil.getText(uInfo.getOrgInfo().get("orgTp"));
	String userNm       	= uInfo.getUserNm();
	String userPositCd      = StringUtil.getText(uInfo.getTitleInfo().get("userPositCd"));
	String userRpswrkCd     = StringUtil.getText(uInfo.getTitleInfo().get("userRpswrkCd"));
	String userPhone       	= uInfo.getPhone();
	String userMphone  	    = uInfo.getmPhone();
	String userEmail       	= uInfo.getEmail();
	String decEmpNo       	= StringUtil.getText(uInfo.getTitleInfo().get("decEmpNo"));
	String ctgr       		= StringUtil.getText(uInfo.getTitleInfo().get("ctgr"));
	String decYn       		= StringUtil.getText(uInfo.getTitleInfo().get("decYn"));
	String myPrcsStr		= StringUtil.getText(uInfo.getEtcInfo().get("JSONmyPrcs")).replaceAll("`", ",");
	String envInputInfoStr	= StringUtil.getText(uInfo.getEtcInfo().get("JSONenvInputInfo")).replaceAll("`", ",");
	String envSearchInfoStr	= StringUtil.getText(uInfo.getEtcInfo().get("JSONenvSearchInfo")).replaceAll("`", ",");
	String envGridInfoStr	= StringUtil.getText(uInfo.getEtcInfo().get("JSONenvGridInfo")).replaceAll("`", ",");
	String menuPrivStr		= StringUtil.getText(uInfo.getEtcInfo().get("JSONMenuAuth_" + loclCd)).replaceAll("`", ",");
	String bizCd       		= StringUtil.getText(uInfo.getOrgInfo().get("bizCd"));
	String bizNm       		= StringUtil.getText(uInfo.getOrgInfo().get("bizNm"));
	String interval      	= StringUtil.getText(uInfo.getTitleInfo().get("interval"));
	String tradeCd      	= StringUtil.getText(uInfo.getTitleInfo().get("tradeCd"));
	String revNo	      	= StringUtil.getText(uInfo.getTitleInfo().get("revNo"));
	String treeOrgCd      	= StringUtil.getText(uInfo.getTitleInfo().get("treeOrgCd"));

	if(userRpswrkCd.equals("담당"))
		userRpswrkCd = "";

	if (userPhone == null) userPhone = "";
	if (userMphone == null) userMphone = "";
	if (userEmail == null) userEmail = "";

%>


<c:if test="${ isSessionScript != 'false'}">
 	<script type="text/javascript">
	var gv_userId = "<%=userId%>";
	var gv_decEmpNo = "<%=decEmpNo%>";
	var gv_decYn = "<%=decYn%>";
	var gv_ctgr = "<%=ctgr%>";
	var gv_userNm = "<%=userNm%>";
	var gv_orgCd = "<%=orgCd%>";
	var gv_orgNm = "<%=orgNm%>";
	var gv_orgTp = "<%=orgTp%>";
	var gv_userPositCd = "<%=userPositCd%>";
	var gv_userRpswrkCd = "<%=userRpswrkCd%>";
	var userPhone = "<%=userPhone%>";
	var userMphone = "<%=userMphone%>";
	var userEmail = "<%=userEmail%>";
	var gv_privs = "<%=uInfo.getPriv()%>";
	var gv_bizCd = "<%=bizCd%>";
	var gv_bizNm = "<%=bizNm%>";
	var gv_interval = "<%=interval%>";
	var gv_tradeCd = "<%=tradeCd%>";
	var gv_revNo = "<%=revNo%>";
	var gv_treeOrgCd = "10000001";
	var gv_treeTabIndex = 0 ;
	var gv_eqNo = "" ;
	</script>
</c:if>

<c:if test="${ isSessionMenu == 'true'}">
	<script type="text/javascript">
	var gv_MenuPrivStr = <%=menuPrivStr%>;
	var gds_MenuPriv = new DataSet(["menuId", "menuCd", "menuNm", "menuUrl", "menuDepth", "menuTp", "menuVar", "parentId", "parentCd", "menuSeq", "dutySysCd", "menuPath", "helpUri", "favorites", "privTp", "userPriv"]);
	gds_MenuPriv.setAllData(gv_MenuPrivStr);

	var gds_MyMenuPriv = new DataSet(["menuId", "menuCd", "menuNm", "menuUrl", "menuDepth", "menuTp", "menuVar", "parentId", "parentCd", "menuSeq", "dutySysCd", "menuPath", "helpUri", "favorites", "privTp", "userPriv"]);
	gds_MyMenuPriv.setAllData(gv_MenuPrivStr);
	gds_MyMenuPriv.filter("favorites == 'Y'") ;
	gds_MyMenuPriv.setAllData(gds_MyMenuPriv.getViewAll());	
	</script>
</c:if>

<c:if test="${ isSessionTree == 'true'}">
	<script type="text/javascript">
	var gds_PrcsTreeM = new DataSet(["commGrpCd", "code", "value", "hgrCommCd", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//설비포함공정
	var gds_TpTreeM = new DataSet(["commGrpCd", "code", "value", "hgrCommCd", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//설비포함종류
	var gds_LocTreeM = new DataSet(["commGrpCd", "code", "value", "hgrCommCd", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//설비포함위치
	var gds_PrcsTree = new DataSet(["commGrpCd", "code", "value", "hgrCommCd", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//설비미포함공정
	var gds_TpTree = new DataSet(["commGrpCd", "code", "value", "hgrCommCd", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//설비미포함종류
	var gds_LocTree = new DataSet(["commGrpCd", "code", "value", "hgrCommCd", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//설비미포함위치
	var gds_MyPrcs = new DataSet(["commGrpCd", "code", "value", "hgrCommCd", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//My설비
	</script>
</c:if>

<c:if test="${ isSessionEnvGrid == 'true'}">
	<script type="text/javascript">
	var gv_EnvGridInfoStr = <%=envGridInfoStr%>;
	var gds_EnvGridInfo = new DataSet(["menuCd", "gridId", "colKey", "colLabel", "colWidth", "colAlign", "colFormatter", "colOption", "colDisable", "colSortable", "sortSeq", "colFrozen", "colColspan", "colGroup", "colSummary", "mergeCells", "colSeq", "colHidden", "colMax", "keyYn", "colReqYn", "colFilter"]);
	gds_EnvGridInfo.setAllData(gv_EnvGridInfoStr);
	</script>
</c:if>

<c:if test="${ isSessionEnvSearch == 'true'}">
	<script type="text/javascript">
	var gv_EnvSearchInfoStr = <%=envSearchInfoStr%>;
	var gds_EnvSearchInfo = new DataSet(["menuCd", "rptObj", "objTitle", "rptCondition", "rptConditionTp", "rptConditionCont", "useYn", "arrayOrd"]);
	gds_EnvSearchInfo.setAllData(gv_EnvSearchInfoStr);
	</script>
</c:if>

<c:if test="${ isSessionEnvInput == 'true'}">
	<script type="text/javascript">
	var gv_EnvInputInfoStr = <%=envInputInfoStr%>;
	</script>
</c:if>