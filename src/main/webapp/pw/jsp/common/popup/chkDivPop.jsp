<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="점검종류팝업" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>
    <ut:script src="${contextPath}/pw/jsp/common/popup/chkDivPop.js"/>

    <script type="text/javascript">
       var gContextPath = "${contextPath}";
       var datas = ${param.datas};
    </script>
</head>
<body id="popup" class="center">
<div class="header"><!-- header -->
    <strong class="title">점검종류</strong>
    <a href="#" onclick="return false;" class="close"><img id="btnClose" src="${contextPath}/images/popup/btn_close.png"
                                                           alt="" class="ico"/></a>
</div><!-- // header -->

<div class="container"><!-- container -->
    <div class="wrapper"><!-- wrapper -->
        <div id="sorter"><!-- sorter -->
            <!-- Button -->
            <div class="buttons">
                <button class="button-a s1" id="btnRetrieve">retrieve</button>
                <button class="button-a s1" id="btnConfirm">Confirm</button>
            </div>

            <form id="searchForm" action="" >
               <!--Retrieve Condition-->
               <div class="table-wrapper"><!-- table-wrapper -->
                  <table class="table-sort" cellspacing="0">
                     <tr>
                        <td><span class="subject">점검종류 번호</span><input type="text" name="commCd" id="commCd" value=""
                                                                    style="width:100px" class="text" title="점검종류 번호"/></td>
                        <td><span class="subject">점검종류명</span><input type="text" name="commCdNm" id="commCdNm" value=""
                                                                   style="width:150px" class="text" title="점검종류명"/></td>
                    </tr>
                </table>
               </div>
            <!--Retrieve Condition-->
            </form>
        </div>

        <div class="table"><!-- table-wrapper -->
            <div class="title"><span>점검종류</span> List<strong id="listCnt"></strong></div>
			<div style="position: grid;height:400px;">
			    <div id="chkDivGrid" data-ax5grid="chkDivGrid" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
			</div>
        </div>

    </div><!-- wrapper -->
</div><!--//contents-->
</body>
</html>