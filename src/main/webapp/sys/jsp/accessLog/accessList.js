/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author inyoung
* @since 2014-01-09
* @version 1.0
*/

/*Inventory list Dataset, InOutList Dataset */
var ds_AccessList = new DataSet(["dutySysCd", "dutySysNm", "userId", "userNm", "orgCd", "orgNm", "menuCd", "menuNm", "accessIp", "accessDt"]);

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

	//Draft Date 검색 Date Component Initialize
	$( "input[name='fromDate']" ).datepicker({ dateFormat: "dd-M-yy" });
	$( "input[name='toDate']" ).datepicker({ dateFormat: "dd-M-yy" });

	//ConsumableCode list JQGrid
	$("#accessList").jqGrid({
		datatype: "local",
	   	colNames:[gf_FindLang('Sub System Name'),gf_FindLang('Site/Dept.'),gf_FindLang('Site/Dept. Name'),gf_FindLang('User Name'),
	   	          gf_FindLang('Menu Code'),gf_FindLang('Menu Name'),gf_FindLang('Client IP'),gf_FindLang('Access Date')],
	    colModel:[
		        {name:'dutySysNm',index:'dutySysNm', width:45, align:"left", editable:false},
	            {name:'orgCd',index:'orgCd', width:20, align:"center", editable:false},
	            {name:'orgNm',index:'orgNm', width:30, align:"left", editable:false},
	            {name:'userNm',index:'userNm', width:38, align:"left", editable:false},
	            {name:'menuCd',index:'menuCd', width:25, align:"center", editable:false},
	            {name:'menuNm',index:'menuNm', width:40, align:"left", editable:false},
	            {name:'accessIp',index:'accessIp', width:40, align:"center", editable:false},
	            {name:'accessDt',index:'accessDt', width:40, align:"center", editable:false}
	   	],
	   	rownumbers:true,
//	   	autowidth:true,
	   	//shrinkToFit:false,
	   	height:328,
	   	sortname: 'id',
	    viewrecords: true,
	    sortorder: "desc",
	    rowNum:10000
	});
	$("#accessList").jqGrid('navGrid','#accessMenuPager',{edit:false,add:false,del:false});


	/* The size of the screen included in the screen grid are changed to fit the screen, the altering. */
	$(window).bind("resize", function(){
		parentDiv = $("#accessList").parents("#table");
		$("#accessList").setGridWidth(parentDiv.width());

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
	ds_AccessList.bind($("#accessList"), {editType : "cellClick"});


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

	/* Inventory Status Retrieve */
	$("#formRetrieve").click(function(){
		cf_RetrieveAccessList();
	});
	(function(){
		var newWin = null;
		$("#formDownload").click(function(){
			var datas = {
				reportData : [
			        {
			        	dataName : "XMLDS1",
			        	cols : $("#accessList").jqGrid('getGridParam','colModel').map(function(e) {return e.name}),
			        	datas : $("#accessList").jqGrid("getRowData"),
			        	rptname : "sm/accessList"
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
	if(v_fromDate != "" || v_toDate != ""){
		$("input[name='fromDate']").val(v_fromDate);
		$("input[name='toDate']").val(v_toDate);
	}else{
		$("input[name='toDate']").val($.datepicker.formatDate("dd-M-yy", toDate));
		toDate.addDate(-1) ; // before 1 week
		$("input[name='fromDate']").val($.datepicker.formatDate("dd-M-yy", toDate));
	}

	$("#menuCd").val(v_menuCd);
	$("#userId").val(v_userId);
	$("#userNm").val(v_userNm);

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

	gf_Transaction("RETRIEVE_ACCESS_LIST", "/sys/accessMgmt/accessLog/retrieveAccessList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class InOut List Retrieve.
* @author inyoung
* @since 2014-01-09
* @version 1.0
*/
function cf_RetrieveAccessMenuList(params){
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_ACCESS_MENU_LIST", "/sys/accessMgmt/accessLog/retrieveAccessMenuList.xpl", params, dataSets, "f_Callback", true);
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
	  		ds_AccessList.setAllData(resultData.ds_AccessList);
	  		$("#listCnt").text("["+ds_AccessList.size()+"]");

			break;
	  	default :
	  		break;
	  }
}