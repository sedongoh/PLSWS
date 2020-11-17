<%--===========================================================================
고장건수Top10 - 목록
since   1.0
===========================================================================--%>
<%@page import="com.idr.common.tree.action.TreeAction"%>
<%@page import="com.idr.pluswork.wk.bkd.action.WkBkdListAction"%>
<%@ page language="java" buffer="8kb"%>
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ page session="true" autoFlush="true" isErrorPage="false"%>
<%@ taglib uri="/WEB-INF/tld/c.tld" prefix="c"%>
<%@ taglib uri="/WEB-INF/tld/struts-html.tld" prefix="html"%>
<%@ taglib uri="/WEB-INF/tld/struts-bean.tld" prefix="bean" %>
<%@ taglib tagdir="/WEB-INF/tags" prefix="pluswork" %>
<html>
<head>
<!-- 고장건수Top10 -->
<title><bean:message key='MENU.WKBKD'/></title>
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
<meta name="decorator" content="defaultPage">
<!-- 공통메뉴 -->

<script language="javascript">
<!--//

function loadPage()
{
	wkBkdListForm.elements['wkBkdCommonDTO.startDate'].value =  (getMinusDay(180));
	wkBkdListForm.elements['wkBkdCommonDTO.endDate'].value = getToday();

    initGrid();
}

var dsOption= {

    fields :[
        {name : 'row_edit'     },
        {name : 'itemNo'       },
        {name : 'itemDesc'     },
        {name : 'totalNo'      ,type:'int'},
        {name : 'totalTime'    ,type:'int'},
        {name : 'totalCost'    ,type:'int'},
        {name : 'totalBm'      ,type:'int'},
        {name : 'bmTime'       ,type:'int'},
        {name : 'bmCost'       ,type:'int'},
        {name : 'totalCm'      ,type:'int'},
        {name : 'cmTime'       ,type:'int'},
        {name : 'cmCost'       ,type:'int'},
        {name : 'totalPm'      ,type:'int'},
        {name : 'pmTime'       ,type:'int'},
        {name : 'pmCost'       ,type:'int'},
        {name : 'totalEtc'      ,type:'int'},
        {name : 'etcTime'       ,type:'int'},
        {name : 'etcCost'       ,type:'int'},
        {name : 'equipNo'      }

    ],
    recordType : 'array'
};

var colsOption = [
    {id: 'row_edit',   	hidden : true   },
    {id: 'itemNo',      header: '<bean:message key="wkBkdList.itemNo"/>',      width :80,    align :'left'},
    {id: 'itemDesc',    header: '<bean:message key="wkBkdList.itemDesc"/>',	   width :165 	  },
    {id: 'totalNo',   	header: '<bean:message key="wkBkdList.totalNo"/>',	   width :50,    align :'right'},
    {id: 'totalTime',   header: '<bean:message key="wkBkdList.totalTime"/>',   width :50,    align :'right'},
    {id: 'totalCost',   header: '<bean:message key="wkBkdList.totalCost"/>',   width :70,    align :'right'},
    {id: 'totalBm',   	header: '<bean:message key="wkBkdList.totalBm"/>',     width :50,    align :'right'},
    {id: 'bmTime',   	header: '<bean:message key="wkBkdList.bmTime"/>',      width :50,    align :'right'},
    {id: 'bmCost',   	header: '<bean:message key="wkBkdList.bmCost"/>',      width :70,    align :'right'},
    {id: 'totalCm',   	header: '<bean:message key="wkBkdList.totalCm"/>',     width :50,    align :'right'},
    {id: 'cmTime',   	header: '<bean:message key="wkBkdList.cmTime"/>',      width :50,    align :'right'},
    {id: 'cmCost',   	header: '<bean:message key="wkBkdList.cmCost"/>',      width :70,    align :'right'},
    {id: 'totalPm',   	header: '<bean:message key="wkBkdList.totalPm"/>',     width :50,    align :'right'},
    {id: 'pmTime',   	header: '<bean:message key="wkBkdList.pmTime"/>',	   width :50,    align :'right'},
    {id: 'pmCost',   	header: '<bean:message key="wkBkdList.pmCost"/>',      width :70,    align :'right'},
    {id: 'totalEtc',   	header: '<bean:message key="wkBkdList.totalCm"/>',     width :50,    align :'right'},
    {id: 'etcTime',   	header: '<bean:message key="wkBkdList.cmTime"/>',      width :50,    align :'right'},
    {id: 'etcCost',   	header: '<bean:message key="wkBkdList.cmCost"/>',      width :70,    align :'right'},

    {id: 'equipNo',     hidden : true   }
];

var gridOption={
    id : 'wkBkdListGrid',
    width: "950",
    height: "343",
    container : 'wkBkdListGrid',
    customHead : 'myHead',
    replaceContainer : true,
    dataset : dsOption ,
    columns : colsOption,
    toolbarPosition : 'bottom',

    onLoadFinish:function()
    {
    	setGridEditable(wkBkdListGrid, false);
    },

    onDblClickCell:function(value, record , cell, row, colNO, rowNO,columnObj,grid)
    {
        if (columnObj.id == "totalBm" || columnObj.id == "bmTime" || columnObj.id == "bmCost")
        {
            wkBkdListForm.elements['wkBkdCommonDTO.woType'].value = "WT01";
        }
        else if (columnObj.id == "totalPm" || columnObj.id == "pmTime" || columnObj.id == "pmCost")
        {
            wkBkdListForm.elements['wkBkdCommonDTO.woType'].value = "WT03";
        }
        else if (columnObj.id == "totalCm" || columnObj.id == "cmTime" || columnObj.id == "cmCost")
        {
            wkBkdListForm.elements['wkBkdCommonDTO.woType'].value = "WT02";
        }
        else
        {
            wkBkdListForm.elements['wkBkdCommonDTO.woType'].value = "";  // 전체
        }
        goTabPage('wkBkdDetail');
    },

    toolbarContent : setToolBarContent("readOnly"),
    autoLoad : true
};

var wkBkdListGrid;

function initGrid()
{
    wkBkdListGrid=new Sigma.Grid( gridOption );
    wkBkdListGrid.render();
}

/**
 * 현재 셋팅된 조건으로 값을 조회하여 sheet에 셋팅한다.
 */
function findGridList(_Action)
{
    var url = contextPath + "/wkBkdList.do";
    wkBkdListForm.elements['strutsAction'].value = '<%=WkBkdListAction.WK_BKD_FIND%>';
    doGridAction(_Action, wkBkdListGrid, url, FormQueryString(wkBkdListForm));
}

function goSearch()
{
	if(wkBkdListForm.elements['wkBkdCommonDTO.eqTypeDesc'].value=='' )
	{
		wkBkdListForm.elements['wkBkdCommonDTO.eqType'].value='';
	}
	findGridList('Search');
}

function goTabPage(pageId)
{
    if(pageId == 'wkBkdDetail')
    {
    	if(wkBkdListGrid.rowNum ==0)
    	{
    		alertMessage2("<bean:message key='COMMON.MSG005' />"); // 목록에서 조회, 컬럼 선택후 이동 가능합니다.
    		return;
    	}
    }

    var form = document.wkBkdListForm;
    form.strutsAction.value = '';

  	//설비번호
	wkBkdListForm.elements['wkBkdCommonDTO.equipNo'].value = wkBkdListGrid.activeRecord[wkBkdListGrid.getColumn('equipNo').fieldIndex];
    goCommonTabPage(form, <%= com.idr.pluswork.wk.bkd.action.WkBkdDetailAction.BASE_DEFAULT_INIT %>, pageId);
}

/**
 * Quck 설비
 */
function goQuickEqMstr()
{
	var equipNo = "";
	if (wkBkdListGrid.activeRecord != null) equipNo = wkBkdListGrid.activeRecord[wkBkdListGrid.getColumn('equipNo').fieldIndex];
	goQuickEqMstrDetail(equipNo);
}

//-->
</script>

</head>
<BODY style="MARGIN: 0px" marginheight="0" marginwidth="0">
<html:form action="/wkBkdList">
<html:hidden property="strutsAction"/>
<html:hidden property="wkBkdCommonDTO.equipNo"/>
<html:hidden property="wkBkdCommonDTO.woType"/>
  	<!-- searchbox 박스 Line -->
    <div>

        <!-- searchbox 박스안 내용 -->
        <div class="search_outline_m" >

            <div id="list1" class="board_list_08" >
                <div class="search_box">
                        <table cellspacing="0" cellpadding="0" border="0"  class="search_box_list">
                        <tbody>
                           <tr>
				    <!-- 설비종류 -->
                    <th class="td_title" width="150px"><bean:message key="wkBkdList.eqType"/></th>
                    <td class="td_input">
                        <html:text property="wkBkdCommonDTO.eqTypeDesc" styleClass="no_line" tabindex="10" size="31"
                        /><input name='popupImg' type="button" onfocus="this.blur();" class="btn_lov1" onmouseover="this.style.cursor='pointer'"
                        onclick="openPopupTree('wkBkdCommonDTO.eqType', 'wkBkdCommonDTO.eqTypeDesc', '<%=TreeAction.EQTYPTREE%>');"/>
                        <input type="hidden" name="wkBkdCommonDTO.eqType" />
                    </td>
					<!-- 검색일자 -->
                    <th class="td_title"><bean:message key="wkBkdList.workDate"/></th>
                    <td class="td_input">
                    	<html:text styleClass="no_line center" property="wkBkdCommonDTO.startDate" size='9' maxlength="10" tabindex="20"
		                	onkeydown="javascript:onlyNumberInput(event);" onkeyup="javascript:dateFormat(this, event);"
		                /><input name='lov' type="button" onfocus="this.blur();" class="btn_lov1" onmouseover="this.style.cursor='pointer'"
		                	onclick="openCalendar('wkBkdCommonDTO.startDate', event);"/>
				        ~
		                <html:text styleClass="no_line center" property="wkBkdCommonDTO.endDate" size='9' maxlength="10" tabindex="30"
		                	onkeydown="javascript:onlyNumberInput(event);" onkeyup="javascript:dateFormat(this, event);"
		                /><input name='lov' type="button" onfocus="this.blur();" class="btn_lov1" onmouseover="this.style.cursor='pointer'"
		                	onclick="openCalendar('wkBkdCommonDTO.endDate', event);"/>
					</td>
				</tr>
				<tr>
                    <!-- 작업부서 -->
                    <th class="td_title"><bean:message key="wkBkdList.deptNo"/></th>
                    <td class="td_input">
                        <html:text styleClass="no_line" property="wkBkdCommonDTO.deptNo" size='7' maxlength="20" tabindex="40"
                        onblur="valTable('wkBkdCommonDTO.deptNo', 'wkBkdCommonDTO.deptDesc', 'DEPT_NO', false);"
                        onkeydown="validationKeyDown('wkBkdCommonDTO.deptNo', 'wkBkdCommonDTO.deptDesc');"
                        /><input name='popupImg' type="button" onfocus="this.blur();" class="btn_lov1" onmouseover="this.style.cursor='pointer'"
                            onclick="lovDept('wkBkdCommonDTO.deptNo', 'wkBkdCommonDTO.deptDesc');" />
                        <input type="text" name="wkBkdCommonDTO.deptDesc" class="input_read" readonly='true' size='16' />
                    </td>
                    <td class="td_title" align="right" colspan="2">
				      	<pluswork:search />
				    </td>
				</tr>
			</table>
                 </div>
            </div>
        </div>
        <!-- // searchbox 박스안 내용 -->
    </div>
	<div class="border_body">
    <table width="100%" border="0" cellpadding="0" cellspacing="0">
    	                    <tr>
                        <td>
		                	<table id="myHead" style="display:none">
								<tr>
									<td columnId='itemNo' align="center" rowspan="2"><bean:message key="wkBkdList.itemNo"/></td> <!-- 구분 -->
									<td columnId='itemDesc' align="center" rowspan="2"><bean:message key="wkBkdList.itemDesc"/></td> <!-- 오더건수 -->
									<td columnId='total' align="center" colspan="3">Total</td> <!-- 오더건수 -->
									<td columnId='bm' align="center" colspan="3">BM</td> <!-- 오더건수 -->
									<td columnId='cm' align="center" colspan="3">CM</td> <!-- 오더건수 -->
									<td columnId='pm' align="center" colspan="3">PM</td> <!-- 오더건수 -->
									<td columnId='etc' align="center" colspan="3">ETC</td> <!-- 오더건수 -->
								</tr>
								<tr>
									<td columnId='count' align="center" >Count</td>
									<td columnId='time' align="center" >Time</td>
									<td columnId='time' align="center" >Cost</td>
																		<td columnId='count' align="center" >Count</td>
									<td columnId='time' align="center" >Time</td>
									<td columnId='time' align="center" >Cost</td>
																		<td columnId='count' align="center" >Count</td>
									<td columnId='time' align="center" >Time</td>
									<td columnId='time' align="center" >Cost</td>
																		<td columnId='count' align="center" >Count</td>
									<td columnId='time' align="center" >Time</td>
									<td columnId='time' align="center" >Cost</td>
																		<td columnId='count' align="center" >Count</td>
									<td columnId='time' align="center" >Time</td>
									<td columnId='time' align="center" >Cost</td>

								</tr>
							</table>
                            <pluswork:grid gridId="wkBkdListGrid" />
                        </td>
                    </tr>
    </table>
	</div>
</html:form>
<c:import charEncoding="UTF-8"  url="/common/jsp/buttonInclude.jsp"></c:import>
</body>
</html>