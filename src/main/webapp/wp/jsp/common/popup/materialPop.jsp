<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="자재 팝업" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>
    <ut:script src="${contextPath}/wp/jsp/common/popup/materialPop.js"/>

    <script type="text/javascript">
        var gContextPath = "${contextPath}";
        var datas = ${param.datas};
    </script>
</head>
<body id="popup" class="center">
<div class="header"><!-- header -->
    <strong class="title">자재</strong>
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

            <!--Retrieve Condition-->
            <div class="table-wrapper"><!-- table-wrapper -->
                <table class="table-sort" cellspacing="0">
                    <tr>
                        <td><span class="subject">자재코드</span><input type="text" name="materialCd" id="materialCd" value=""
                                                                    style="width:150px" class="text" title="자재코드"/></td>
                        <td><span class="subject">자재명</span><input type="text" name="materialName" id="materialName" value=""
                                                                   style="width:150px" class="text" title="자재명"/></td>
                    </tr>
                </table>
            </div>
            <!--Retrieve Condition-->
        </div>

        <div class="table"><!-- table-wrapper -->
            <div class="title"><span>자재</span> List<strong id="listCnt"></strong></div>
			<div style="position: grid;height:400px;">
			    <div id="materialList" data-ax5grid="materialList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: false, sortable: true, header: {align:'center'} }" style="height: 100%;"></div>
			</div>
        </div>

    </div><!-- wrapper -->
</div><!--//contents-->
</body>
</html>