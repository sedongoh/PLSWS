/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author inyoung
* @since 2014-01-09
* @version 1.0
*/

/*Inventory list Dataset, InOutList Dataset */
var ds_AccessSystem = new DataSet(["dutySysCd", "dutySysNm", "accessCnt"]);
var ds_AccessMenu = new DataSet(["dutySysCd", "menuCd", "menuNm", "accessCnt"]);
var ds_AccessUser = new DataSet(["dutySysCd", "userId", "userNm", "orgCd", "orgNm", "accessCnt"]);

var v_AccessListMenuCd = "SM1002";

/*Class Dataset, Type Dataset, Spec Dataset, Unit Dataset  */

/*Selector box to be used for grid system list, a list of Local */

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author inyoung
* @since 2014-01-09
* @version 1.0
*/
$(function() {

	cf_InitParam();
	cf_SetComponents();
	cf_SetEventListener();
	cf_SetBinding();
	cf_InitForm();
	fn_MlangSet();
});

/**
* @class Parameter Init
* @author inyoung
* @since 2014-01-09
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Init
* @author inyoung
* @since 2014-01-09
* @version 1.0
*/
function cf_SetComponents()
{
	gf_SetUserComponent($("#user"), {
		id : "Id",
		name : "Nm"
	});
	gf_SetOrgComponent($("#org"), {
		id : "Cd",
		name : "Nm"
	});

	//Draft Date 검색 Date Component Initialize
	$( "input[name='fromDate']" ).datepicker({ dateFormat: "dd-M-yy" });
	$( "input[name='toDate']" ).datepicker({ dateFormat: "dd-M-yy" });

	//ConsumableCode list JQGrid
	$("#accessSystemList").jqGrid({
		datatype: "local",
	   	colNames:[gf_FindLang('Sub System Name'),gf_FindLang('Count')],
	    colModel:[
	            {name:'dutySysNm',index:'dutySysNm', width:75, align:"left", editable:false},
				{name:'accessCnt',index:'accessCnt', width:25, align:"center", editable:false}
	   	],
	   	rownumbers:true,
//	   	autowidth:true,
	   	//shrinkToFit:false,
	   	height:310,
	   	sortname: 'id',
	    viewrecords: true,
	    sortorder: "desc",
	    rowNum:10000,
	    userDataOnFooter: true,
	    footerrow : true,
	    onSelectRow: function(rowId, status, e){
	    	/*
	    	 * 1. The status of the selected Row INSERT can be modified only if the Common Code.
	    	 * */
	    	var grid = $("#accessSystemList");
	     	var rowData = grid.data(rowId);
	     	var params = $.extend($("#searchForm").serializeObject(), {dutySysCd : rowData.get("dutySysCd")});
	     	cf_RetrieveSubAccessList(params);
        }
	});
	$("#accessSystemList").jqGrid('navGrid','#accessSystemPager',{edit:false,add:false,del:false});

	//ConsumableCode list JQGrid
	$("#accessMenuList").jqGrid({
		datatype: "local",
	   	colNames:[gf_FindLang('Menu Code'),gf_FindLang('Menu Name'),gf_FindLang('Count')],
	    colModel:[
	            {name:'menuCd',index:'menuCd', width:25, align:"center", editable:false},
	            {name:'menuNm',index:'menuNm', width:60, align:"left", editable:false},
				{name:'accessCnt',index:'accessCnt', width:25, align:"center", editable:false}
	   	],
	   	rownumbers:true,
//	   	autowidth:true,
	   	//shrinkToFit:false,
	   	height:310,
	   	sortname: 'id',
	    viewrecords: true,
	    sortorder: "desc",
	    rowNum:10000,
	    userDataOnFooter: true,
	    footerrow : true,
	    ondblClickRow: function(rowId, iRow, iCol, e){
	    	var grid = $("#accessMenuList");
	     	var rowData = grid.data(rowId);
	    	parent.f_AddTab(v_AccessListMenuCd, {
	    		menuCd : rowData.get("menuCd"),
	    		fromDate : $("input[name='fromDate']").val(),
	    		toDate : $("input[name='toDate']").val()
	    	});
	    }
	});
	$("#accessMenuList").jqGrid('navGrid','#accessMenuPager',{edit:false,add:false,del:false});

	//ConsumableCode list JQGrid
	$("#accessUserList").jqGrid({
		datatype: "local",
	   	colNames:[gf_FindLang('Site/Dept.'),gf_FindLang('Site/Dept. Name'),gf_FindLang('User Name'),gf_FindLang('Count')],
	    colModel:[
	            {name:'orgCd',index:'orgCd', width:20, align:"center", editable:false},
	            {name:'orgNm',index:'orgNm', width:30, align:"left", editable:false},
	            {name:'userNm',index:'userNm', width:38, align:"left", editable:false},
				{name:'accessCnt',index:'accessCnt', width:12, align:"center", editable:false}
	   	],
	   	rownumbers:true,
//	   	autowidth:true,
	   	//shrinkToFit:false,
	   	height:310,
	   	sortname: 'id',
	    viewrecords: true,
	    sortorder: "desc",
	    rowNum:10000,
	    userDataOnFooter: true,
	    footerrow : true,
	    ondblClickRow: function(rowId, iRow, iCol, e){
	    	var grid = $("#accessUserList");
	     	var rowData = grid.data(rowId);
	    	parent.f_AddTab(v_AccessListMenuCd, {
	    		userId : rowData.get("userId"),
	    		userNm : rowData.get("userNm"),
	    		fromDate : $("input[name='fromDate']").val(),
	    		toDate : $("input[name='toDate']").val()
	    	});
	    }
	});
	$("#accessUserList").jqGrid('navGrid','#accessUserPager',{edit:false,add:false,del:false});


	/* The size of the screen included in the screen grid are changed to fit the screen, the altering. */
	$(window).bind("resize", function(){
		parentDiv = $("#accessSystemList").parents("#table");
		$("#accessSystemList").setGridWidth(parentDiv.width());

		parentDiv = $("#accessMenuList").parents("#table");
		$("#accessMenuList").setGridWidth(parentDiv.width());

		parentDiv = $("#accessUserList").parents("#table");
		$("#accessUserList").setGridWidth(parentDiv.width());
	}).trigger('resize');
}

/**
* @class When Form Onload - DataSet Binding
* @author inyoung
* @since 2014-01-09
* @version 1.0
*/
function cf_SetBinding()
{

	/*Grid Data Binding, editType Setting.*/
	ds_AccessSystem.bind($("#accessSystemList"), {editType : "cellClick"});
	ds_AccessMenu.bind($("#accessMenuList"), {editType : "cellClick"});
	ds_AccessUser.bind($("#accessUserList"), {editType : "cellClick"});


}

/**
* @class When Form Onload - Element/Component Event Setting.
* @author inyoung
* @since 2014-01-09
* @version 1.0
*/
function cf_SetEventListener()
{
	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#formRetrieve").trigger("click");
	});

	/* Access Log Retrieve */
	$("#formRetrieve").click(function(){
		cf_RetrieveAccessList();
	});

	/* Access Log Cache Date Save */
	$("#formSave").click(function(){
		cf_RetrieveAccessSave();
	});
//	ds_AccessSystem.bind($("#accessSystemList"), {editType : "cellClick"});
//	ds_AccessMenu.bind($("#accessMenuList"), {editType : "cellClick"});
//	ds_AccessUser.bind($("#accessUserList"), {editType : "cellClick"});
	(function(){
		var newWin = null;
		$("#formSysDownload").click(function(){
			var datas = {
				reportData : [
			        {
			        	dataName : "XMLDS1",
			        	cols : $("#accessSystemList").jqGrid('getGridParam','colModel').map(function(e) {return e.name}),
			        	datas : $("#accessSystemList").jqGrid("getRowData"),
			        	rptname : "sm/accessSysLog"
			        }
				]
			};
			newWin = gf_PostOpen("/sys/jsp/comp/exportPreview.jsp", "previewWin", "toolbar=no,scrollbars=yes,width=920,height=615", datas, false, true);
		});
	})();

	(function(){
		var newWin = null;
		$("#formMenuDownload").click(function(){
			var datas = {
				reportData : [
			        {
			        	dataName : "XMLDS1",
			        	cols : $("#accessMenuList").jqGrid('getGridParam','colModel').map(function(e) {return e.name}),
			        	datas : $("#accessMenuList").jqGrid("getRowData"),
			        	rptname : "sm/accessMenuLog"
			        }
				]
			};
			newWin = gf_PostOpen("/sys/jsp/comp/exportPreview.jsp", "previewWin", "toolbar=no,scrollbars=yes,width=920,height=615", datas, false, true);
		});
	})();

	(function(){
		var newWin = null;
		$("#formUserDownload").click(function(){
			var datas = {
				reportData : [
			        {
			        	dataName : "XMLDS1",
			        	cols : $("#accessUserList").jqGrid('getGridParam','colModel').map(function(e) {return e.name}),
			        	datas : $("#accessUserList").jqGrid("getRowData"),
			        	rptname : "sm/accessUserLog"
			        }
				]
			};
			newWin = gf_PostOpen("/sys/jsp/comp/exportPreview.jsp", "previewWin", "toolbar=no,scrollbars=yes,width=920,height=615", datas, false, true);
		});
	})();

}

/**
* @class When Form Onload - Form Init
* @author inyoung
* @since 2014-01-09
* @version 1.0
*/
function cf_InitForm()
{
	var toDate = new Date();
	$("input[name='toDate']").val($.datepicker.formatDate("dd-M-yy", toDate));
	toDate.addDate(-1) ; // before 1 week
	$("input[name='fromDate']").val($.datepicker.formatDate("dd-M-yy", toDate));

	cf_RetrieveAccessList();
}


/**
* @class Viewed as a Message to meet the criteria.
* @author inyoung
* @since 2014-01-09
* @version 1.0
*/
function cf_RetrieveAccessList(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_ACCESS_LIST", "/sys/accessMgmt/accessLog/retrieveAccessSystemList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class InOut List Retrieve.
* @author inyoung
* @since 2014-01-09
* @version 1.0
*/
function cf_RetrieveSubAccessList(params){
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_SUB_ACCESS_LIST", "/sys/accessMgmt/accessLog/retrieveAccessMenuOrUserList.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Viewed as a Message to meet the criteria.
* @author inyoung
* @since 2014-01-09
* @version 1.0
*/
function cf_RetrieveAccessSave(){
	var params = {};
	var dataSets ={
	};

	gf_Transaction("SAVE_ACCESS_LOG", "/sys/accessMgmt/accessLog/retrieveAccessSave.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author inyoung
* @since 2014-01-09
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {

	  	case "RETRIEVE_ACCESS_LIST" :
	  		ds_AccessSystem.setAllData(resultData.ds_AccessSystem);
	  		$("#listCnt1").text("["+ds_AccessSystem.size()+"]");
	  		if(ds_AccessSystem.size() > 0) {
	  			ds_AccessSystem.setPosition(0);
	  		}else{
	  			ds_AccessMenu.clear();
	  			ds_AccessUser.clear();
	  		}

	  		$('#accessSystemList').jqGrid('footerData', 'set', { dutySysNm:'Total', accessCnt:$('#accessSystemList').jqGrid('getCol','accessCnt', false, 'sum')});
		    //footerData: { dutySysNm:'Total', accessCnt:$('#accessSystemList').jqGrid('getCol','accessCnt', false, 'sum')},
			break;
	  	case "RETRIEVE_SUB_ACCESS_LIST" :
	  		ds_AccessMenu.setAllData(resultData.ds_AccessMenu);
	  		ds_AccessUser.setAllData(resultData.ds_AccessUser);
	  		$('#accessMenuList').jqGrid('footerData', 'set', { menuCd:'Total', accessCnt:$('#accessMenuList').jqGrid('getCol','accessCnt', false, 'sum')});
	  		$('#accessUserList').jqGrid('footerData', 'set', { orgCd:'Total', accessCnt:$('#accessUserList').jqGrid('getCol','accessCnt', false, 'sum')});
	  		$("#listCnt2").text("["+ds_AccessMenu.size()+"]");
	  		$("#listCnt3").text("["+ds_AccessUser.size()+"]");
			break;
	  	case "SAVE_ACCESS_LOG" :
	  		cf_RetrieveAccessList();
			break;
	  	default :
	  		break;
	  }
}