<%--===========================================================================
고장건수Top10 - 상세
since   1.0
===========================================================================--%>
<%@page import="com.idr.pluswork.wk.bkd.action.WkBkdListAction"%>
<%@ page language="java" buffer="8kb"%>
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ page session="true" autoFlush="true" isErrorPage="false"%>
<%@ taglib uri="/WEB-INF/tld/struts-bean.tld" prefix="bean"%>
<%@ taglib uri="/WEB-INF/tld/struts-html.tld" prefix="html"%>
<%@ taglib uri="/WEB-INF/tld/c.tld" prefix="c"%>
<%@ taglib tagdir="/WEB-INF/tags" prefix="pluswork"%>
<%@ page import="com.idr.pluswork.wk.bkd.action.WkBkdDetailAction"%>

<html:html>
<head>
<!-- 고장건수Top10 -->
<title><bean:message key='MENU.WKBKD' />
</title>
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
<meta name="decorator" content="tabPage">

<script language="javascript">

function loadPage()
{
	initGrid();
}

var dsOption= {

    fields :[
        {name : 'row_edit'		},
        {name : 'woNo'          },
        {name : 'woDesc'        },
        {name : 'woType'        },
        {name : 'deptName'      },
        {name : 'startDate'     ,type:'date'   },
        {name : 'startTime'     ,type:'time'   },
        {name : 'endDate'       ,type:'date'   },
        {name : 'endTime'       ,type:'time'   },
        {name : 'laborCost'     ,type:'int'    },
        {name : 'etcCost'     ,type:'int'    },
        {name : 'ptCost'        ,type:'int'    },
        {name : 'totalCost'     ,type:'int'    },
        {name : 'totalTime'     ,type:'float'  }
    ],
    recordType : 'array'
};

var colsOption = [
    {id: 'row_edit',   	hidden : true   },
    {id: 'woNo',	   	header: '<bean:message key="wkBkdDetail.woNo"/>',		    width :80,	align:'center'   },   //W/O No
    {id: 'woDesc',	   	header: '<bean:message key="wkBkdDetail.woDesc"/>',		    width :200,	align:'left'     },   //작업명
    {id: 'woType',	   	header: '<bean:message key="wkBkdDetail.woType"/>',		    width :100,	align:'center'   },   //작업구분
    {id: 'deptName',	header: '<bean:message key="wkBkdDetail.deptName"/>',       width :100,	align:'left'     },   //team
    {id: 'startDate',	header: '<bean:message key="wkBkdDetail.startDate"/>',	    width :80,	align:'center'   },   //작업기간시작일
    {id: 'startTime',	header: '<bean:message key="wkBkdDetail.startTime"/>',	    width :80,	align:'center'   },   //작업기간시작시간
    {id: 'endDate',	    header: '<bean:message key="wkBkdDetail.endDate"/>',	    width :80,	align:'center'   },   //작업기간종료일
    {id: 'endTime',    	header: '<bean:message key="wkBkdDetail.endTime"/>',	    width :80,	align:'center'   },   //작업기간종료시간
    {id: 'laborCost',	header: '<bean:message key="wkBkdDetail.laborCost"/>',      width :80,	align:'right'    },   //
    {id: 'etcCost',	    header: '<bean:message key="wkBkdDetail.etc"/>',           width :80,	align:'right'    },   //
    {id: 'ptCost',      header: '<bean:message key="wkBkdDetail.partCost"/>',       width :80,	align:'right'    },
    {id: 'totalCost',   header: '<bean:message key="wkBkdDetail.totalCost"/>',	    width :90,	align:'right'    },   //
    {id: 'totalTime',   header: '<bean:message key="wkBkdDetail.totalTime"/>',	    width :80,	align:'right'    }    //

];

var gridOption={
    id : 'wkBkdDetailGrid',
    width: "945",
    height: "390",
    container : 'wkBkdDetailGrid',
    replaceContainer : true,
    dataset : dsOption ,
    columns : colsOption,
    toolbarPosition : 'bottom',

    onLoadFinish:function(){
      setGridEditable(wkBkdDetailGrid, true);
    },

    toolbarContent : setToolBarContent("readOnly"),
    autoLoad : true
};

var wkBkdDetailGrid;
function initGrid()
{
    wkBkdDetailGrid = new Sigma.Grid( gridOption );

    wkBkdDetailGrid.render();

    findGridList();
}

/**
 * 현재 셋팅된 조건으로 값을 조회하여 sheet에 셋팅한다.
 */
function findGridList()
{
    var url = contextPath + "/wkBkdDetail.do";

    wkBkdDetailForm.elements['strutsAction'].value = '<%=WkBkdDetailAction.WK_BKD_FIND%>';

    doGridAction('Search', wkBkdDetailGrid, url, FormQueryString(wkBkdDetailForm));
}

/**
 * 탭이동
 */
function goTabPage(pageId)
{
	//==========================
	if (checkIsUpdate()) return;
	//==========================

	goCommonTabPage(wkBkdDetailForm, '<%=WkBkdListAction.BASE_DEFAULT_INIT%>', pageId);
}

/**
 * Quick 설비
 */
function goQuickEqMstr()
{
    var equipNo = wkBkdDetailForm.elements['wkBkdCommonDTO.equipNo'].value;
    goQuickEqMstrDetail(equipNo);
}

/**
 * Quick 초안설계
 */
function goQuickWoPrplan()
{
    var woNo = "";
    if (wkBkdDetailGrid.activeRecord != null) woNo = wkBkdDetailGrid.activeRecord[wkBkdDetailGrid.getColumn('woNo').fieldIndex];
    goQuickWoPrplanDetail(woNo);
}

/**
 * Quick 상세설계
 */
function goQuickWoPlan()
{
    var woNo = "";
    if (wkBkdDetailGrid.activeRecord != null) woNo = wkBkdDetailGrid.activeRecord[wkBkdDetailGrid.getColumn('woNo').fieldIndex];
    goQuickWoPlanDetail(woNo);
}

/**
 * Quick 실적
 */
function goQuickWoResult()
{
	var woNo = "";
    if (wkBkdDetailGrid.activeRecord != null) woNo = wkBkdDetailGrid.activeRecord[wkBkdDetailGrid.getColumn('woNo').fieldIndex];
    goQuickWoResultDetail(woNo);
}

//-->
</script>
</head>
<body style="MARGIN: 0px" marginheight="0" marginwidth="0">
<c:import charEncoding="UTF-8" url="/common/jsp/topButtonInclude.jsp"></c:import>
<div>
	<html:form action="/wkBkdDetail" >
	<c:import charEncoding="UTF-8" url="/wk/bkd/common/wkBkdParam.jsp"/>
    <div class="board_detail">
          <table cellspacing="0" cellpadding="0" border="0" class="board_detail_list">
          <tbody>
              <tr>
                  <!-- 설비 -->
                  <th class="td_title_d" width="130"><bean:message key="wkBkdDetail.itemNo"/></th>
                  <td class="td_input_d" width="*">
                      <html:text property="wkBkdDetailDTO.itemNo"  readonly="true" size='8' styleClass="input_read"/>
                      <html:text property="wkBkdDetailDTO.description" readonly="true" style="width:250px"  styleClass="input_read" />
                  </td>
              </tr>
          </tbody>
          </table>
    </div>
    <div class="border_body">
		<!-- 그리드 내용 -->
		<table width="100%" border="0" cellpadding="0" cellspacing="0" class="mgt8">
			<tr><td class="grid_top"></td></tr>
			<tr>
				<td valign="top">
	         	    <pluswork:grid gridId="wkBkdDetailGrid" />
				</td>
			</tr>
		</table>
		<div class="clear"></div>
		<!-- //그리드 내용 -->
	</div>
	</html:form>
</div>
<c:import charEncoding="UTF-8" url="/common/jsp/buttonInclude.jsp"></c:import>
</body>
</html:html>