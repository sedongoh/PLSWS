/**
* @class Write global variables used in then program.
* @author Jason
* @since 2013-12-18
* @version 1.0
*/

/*User Dataset, Authority By User Dataset */
var ds_PrivList = new DataSet(["privCd", "privNm"]);
var ds_AuthByUserList = new DataSet(["sysCd", "userId", "userNm","privCd","privStYmd","privEdYmd","rem"]);
var ds_AuthByPrivList = new DataSet(["sysCd", "userId", "userNm","privCd","privNm","privStYmd","privEdYmd","rem"]);

/*Dataset : System , Authority Code */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_PrivCd = new DataSet(["code", "value"]);

/*Variable : System Code, Authority Code, Date Formmater */
var v_SysSelect;
var v_PrivCdSelect;

var v_YmdPicker = $("<input>");

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameters Init
*        2. Components Setting
*        3. Event Listener Setting
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason PARK
* @since 2013-12-18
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
* @class Parameters Init
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Setting
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
function cf_SetComponents()
{
	/* Variable declaration of Select : System Code, Authority Code, Date Formmater */
	v_SysSelect = $("<select>");
	v_PrivCdSelect = $("<select>");

	v_privEdYmdPicker = $("<input>");

	//User list JQGrid
	$("#privList").jqGrid({
		datatype: "local",
	   	colNames:[gf_FindLang('Authority Code'),gf_FindLang('Authority Name')],
	    colModel:[
				{name:'privCd',index:'privCd', width:80, align:"left", editable:false},
				{name:'privNm',index:'privNm', width:100, align:"left", editable:false}
	   	],
	   	shrinkToFit:true,
	   	height:332,
	   	sortname: 'id',
	    viewrecords: true,
	    sortorder: "desc",
	    rowNum:10000,
	    onSelectRow: function(rowId, status, e){
	    	var grid = $("#privList");
	     	var rowData = grid.data(rowId);

	    	cf_RetrieveAuthByUserList({
	            privCd: rowData.get("privCd")
	     	});
        },
//        beforeSelectRow: function(rowId, e){
//	    	var grid = $("#privList");
//	    	var curRowId = grid.jqGrid('getGridParam', 'selrow');
//
//        	if(ds_AuthByUserList.isUpdate() && rowId != curRowId){
//        		if(!gf_ConfirmMsg("bqs.cfm.noSaveContinue")){
//        			return true;
//        		}
//        		return false;
//        	}
//        	return true;
//        }
	});
	//Authorized By The User list JQGrid
	$("#authList").jqGrid({
		datatype: "local",
	   	colNames:[gf_FindLang('User ID'),gf_FindLang('User Name'),gf_FindLang('Auth. Start Date'), gf_FindLang('Auth. End Date'), gf_FindLang('Remarks')],
	    colModel:[
				{name:'userId',index:'userId', width:80, align:"left", editable:false},
				{name:'userNm',index:'userNm', width:150, align:"left", editable:false},
				{name:'privStYmd',index:'privStYmd', width:130, align:"center",
	  		   			editable:false, edittype:'custom',
	  	  	   			editoptions:{
	  	  	   				custom_element: function(curVal,opt){
	  	  	   					var result = v_YmdPicker.clone();
	  	  	   					result.val(curVal).datepicker({ dateFormat: 'dd-M-yy' });
	  	  	   				    return $("<span>").append(result);
	  	  	   				},
	  	  	   				custom_value: function(elem, oper, value){

	  		  	   				return $(elem).find("input").val();
	  	  	   				}
	  	  	   			},
	  	  	   			formatter:function(val, gOpt, row){
	  	  	   				return val;
	  	  	   			}
	  	   		},
				{name:'privEdYmd',index:'privEdYmd', width:130, align:"center",
  		   			editable:false, edittype:'custom',
  	  	   			editoptions:{
  	  	   				custom_element: function(curVal,opt){
  	  	   					var result = v_YmdPicker.clone();
  	  	   					result.val(curVal).datepicker({ dateFormat: 'dd-M-yy' });
  	  	   				    return $("<span>").append(result);
  	  	   				},
  	  	   				custom_value: function(elem, oper, value){

  		  	   				return $(elem).find("input").val();
  	  	   				}
  	  	   			},
  	  	   			formatter:function(val, gOpt, row){
  	  	   				return val;
  	  	   			}

	  	   		},
				{name:'rem',index:'rem', width:200, align:"left", editable:false}
	   	],
	   	rownumbers:true,
	   	shrinkToFit:true,
	   	height:135,
	   	sortname: 'id',
	    viewrecords: true,
	    sortorder: "desc",
	    rowNum:10000,
	    onSelectRow: function(rowId, status, e){
	    	var grid = $("#authList");
	     	var rowData = grid.data(rowId);

	    	cf_RetrieveAuthByPrivList({
	            userId: rowData.get("userId")
	     	});
        }
	});
	//Authorized By The User list JQGrid
	$("#authPrivList").jqGrid({
		datatype: "local",
	   	colNames:[gf_FindLang('Authority Code'),gf_FindLang('Authority Name'),gf_FindLang('Auth. Start Date'), gf_FindLang('Auth. End Date'), gf_FindLang('Remarks')],
	    colModel:[
				{name:'privCd',index:'privCd', width:120, align:"left", editable:false},
				{name:'privNm',index:'privNm', width:200, align:"left", editable:false},
				{name:'privStYmd',index:'privStYmd', width:100, align:"center",
	  		   			editable:false, edittype:'custom',
	  	  	   			editoptions:{
	  	  	   				custom_element: function(curVal,opt){
	  	  	   					var result = v_YmdPicker.clone();
	  	  	   					result.val(curVal).datepicker({ dateFormat: 'dd-M-yy' });
	  	  	   				    return $("<span>").append(result);
	  	  	   				},
	  	  	   				custom_value: function(elem, oper, value){

	  		  	   				return $(elem).find("input").val();
	  	  	   				}
	  	  	   			},
	  	  	   			formatter:function(val, gOpt, row){
	  	  	   				return val;
	  	  	   			}
	  	   		},
				{name:'privEdYmd',index:'privEdYmd', width:100, align:"center",
  		   			editable:false, edittype:'custom',
  	  	   			editoptions:{
  	  	   				custom_element: function(curVal,opt){
  	  	   					var result = v_YmdPicker.clone();
  	  	   					result.val(curVal).datepicker({ dateFormat: 'dd-M-yy' });
  	  	   				    return $("<span>").append(result);
  	  	   				},
  	  	   				custom_value: function(elem, oper, value){

  		  	   				return $(elem).find("input").val();
  	  	   				}
  	  	   			},
  	  	   			formatter:function(val, gOpt, row){
  	  	   				return val;
  	  	   			}

	  	   		},
				{name:'rem',index:'rem', width:200, align:"left", editable:false}
	   	],
	   	rownumbers:true,
	   	shrinkToFit:true,
	   	height:122,
	   	sortname: 'id',
	    viewrecords: true,
	    sortorder: "desc",
	    rowNum:10000
	});
//	$("#authList").jqGrid('navGrid','#authPager',{edit:false,add:false,del:false});

	/* Grid Cell Common Style */
	gf_GridStyle([$("#privList"), $("#authList"), $("#authPrivList")]);

	/* The size of the screen included in the screen grid are changed to fit the screen, the altering. */
	$(window).bind("resize", function(){
//		$("#privList").setGridWidth($("#container").width()-34);
//		$("#authList").setGridWidth($("#container").width()-34);
		parentDiv = $("#privList").parents("#table");
		$("#privList").setGridWidth(parentDiv.width());


		parentDiv = $("#authList").parents("#table");
		$("#authList").setGridWidth(parentDiv.width());

		parentDiv = $("#authPrivList").parents("#table");
		$("#authPrivList").setGridWidth(parentDiv.width());
	}).trigger('resize');

}

/**
* @class When Form Onload - DataSet Binding
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid Data Binding, editType Setting.*/
	ds_PrivList.bind($("#privList"), {editType : ""});
//	ds_PrivList.bind($("#privList"));
	ds_AuthByUserList.bind($("#authList"), {editType : "cellClick"});
	ds_AuthByPrivList.bind($("#authPrivList"), {editType : "cellClick"});

	/* Condition Combo box binding*/
	ds_SysCd.bind($("#sysCd")[0], {val: "code", text: "value"});

	/*Grid Combo Box Binding */
	ds_PrivCd.bind(v_PrivCdSelect[0], {val: "code", text: "value"});

}

/**
* @class When Form Onload - Element/Component Event Setting.
* @author Jason PARK
* @since 2013-12-18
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
    		$("#authUserRetrieve").trigger("click");
	});

	/* User Retrieve */
	$("#authUserRetrieve").click(function(){
		cf_RetrievePrivList();
	});
	/* Authority By User Save */
//	$("#authUserSave").click(function(){
//		ds_AuthByUserList._binder.saveRows();
//		cf_SaveAuthByUser();
//	});

	/* Authority By User Add */
//	$("#addRowSave").click(function(){
//		ds_AuthByUserList.saveRow();
//		ds_AuthByUserList.insert(ds_AuthByUserList.getPosition()+1,{
//			sysCd: $("#sysCd").val()
//		  , userId : ds_UserList.get(ds_UserList.getPosition(), "userId")
//		});
//	});
	/* Authority By User Delete */
//	$("#delRowSave").click(function(){
//		ds_AuthByUserList.saveRow();
//		 var $grid = $("#authList");
//		 var rowIds = $grid.jqGrid("getDataIDs");
//		 var delCnt = 0;
//
//		 for (var i = rowIds.length-1; i >= 0 ; i--) {
//			 var chk = $grid.jqGrid("getRowData", rowIds[i]).chk;
//			 var pos = ds_AuthByUserList.dataSetRowTofind( $grid.data(rowIds[i]) );
//			 if(chk == "Y"){
//				 ds_AuthByUserList.remove(pos);
//			 delCnt++;
//			 }
//		 }
//		 if(delCnt < 1){
//			 gf_AlertMsg("bqs.inf.noSelectData");
//		 }
//	});
	/* Undo the Job */
//	$("#cancelBtnSave").click(function(){
//		ds_AuthByUserList.reset();
//		if(ds_AuthByUserList.size() > 0) ds_AuthByUserList.setPosition(0);
//	});
//	//Check All
//	(function(){
//		var v_Chk ="C";
//		$("#authList_chk").click(function(){
//			var $this = $(this);
//			var gridIds = $("#authList").jqGrid('getDataIDs');
//			if(v_Chk =="C") {
//				for (var i=0; i < gridIds.length; i++) {
//					$("#authList").jqGrid("setCell", gridIds[i], "chk", "Y");
//				}
//				v_Chk ="U";
//			}else{
//				for (var i=0; i < gridIds.length; i++) {
//					$("#authList").jqGrid("setCell", gridIds[i], "chk", "N");
//				}
//				v_Chk ="C";
//			}
//		});
//	})();
}

/**
* @class When Form Onload - Form Init
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
function cf_InitForm()
{
	//System Code Common Code
	gf_GetCommCds("SYSCD",  ds_SysCd);

	//Authority Combo List Retrieve
	cf_RetrieveAuthComboList() ;

	cf_RetrievePrivList();
}


/**
* @class User Retrieve.
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
function cf_RetrievePrivList(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_PRIV_LIST", "/sys/authMgmt/authByUser/retrievePrivList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Authority By User Retrieve.
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
function cf_RetrieveAuthByUserList(params){
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_AUTHBYUSER_LIST", "/sys/authMgmt/authByUser/retrieveAuthByUserList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Authority By User Retrieve.
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
function cf_RetrieveAuthByPrivList(params){
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_AUTHBYPRIV_LIST", "/sys/authMgmt/authByUser/retrieveAuthByPrivList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Authority Combo List Retrieve.
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
function cf_RetrieveAuthComboList(params){
	params  = typeof(params) != "undefined"? params: {};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_AUTH_COMBO", "/sys/authMgmt/authByUser/retrieveAuthComboList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Authority By User Save.
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
//function cf_SaveAuthByUser(){
//	if(!ds_AuthByUserList.isUpdate()){
//		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
//		return;
//	}
//
//	if(!f_dataCheck()){	//Mandatory Column Digit Check
//		return false;
//	}
//	var params = {};
//	var dataSets = {
//			ds_AuthByUserList : ds_AuthByUserList.getAllData("U")
//	};
//
//
//	gf_Transaction("SAVE_AUTHBYUSER_CD", "/sys/authMgmt/authByUser/saveAuthByUser.xpl", params, dataSets, "f_Callback", true);
//}

/**
* @class Transaction Callback Function
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

		// Transaction Result Value
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_PRIV_LIST" :
	  		ds_PrivList.setAllData(resultData.ds_PrivList);
	  		ds_AuthByUserList.clear();
	  		ds_AuthByPrivList.clear();
	  		if(ds_PrivList.size()) ds_PrivList.setPosition(0);
	  		$("#listCnt1").text("["+ds_PrivList.size()+"]");
			break;
	  	case "RETRIEVE_AUTHBYUSER_LIST" :
	  		ds_AuthByUserList.setAllData(resultData.ds_AuthByUserList);
	  		if(ds_AuthByUserList.size()) ds_AuthByUserList.setPosition(0);
	  		$("#listCnt2").text("["+ds_AuthByUserList.size()+"]");
			break;
	  	case "RETRIEVE_AUTHBYPRIV_LIST" :
	  		ds_AuthByPrivList.setAllData(resultData.ds_AuthByPrivList);
	  		$("#listCnt3").text("["+ds_AuthByPrivList.size()+"]");
			break;
	  	case "RETRIEVE_AUTH_COMBO" :
	  		ds_PrivCd.setAllData(resultData.ds_PrivCd);
			break;
	  	default :
	  		break;
	  }
}
/**
* @class Input Data Check
* @author sj.lee
* @since 2014-01-10
* @version 1.0
* ["sysCd", "userId","privCd","privStYmd","privEdYmd","rem"]);
*/
//function f_dataCheck(){
//	for(var i=0 ; i < ds_AuthByUserList.size(); i++){
//		if(ds_AuthByUserList.getStatus(i) == 'NORMAL'||ds_AuthByUserList.getStatus(i) == 'DELETE') continue ;
//			if(!gf_Validate("required", ds_AuthByUserList.get(i, "userId"), "")){
//				gf_AlertMsg("bqs.err.required", [gf_FindLang('User ID')]);
//				return false;
//				break;
//			}
//
//			if(!gf_Validate("required", ds_AuthByUserList.get(i, "privCd"), "")){
//				gf_AlertMsg("bqs.err.required", [gf_FindLang('Authority')]);
//				return false;
//				break;
//			}
//
//			if(!gf_Validate("required", ds_AuthByUserList.get(i, "privStYmd"), "")){
//				gf_AlertMsg("bqs.err.required", [gf_FindLang('Auth. Start Date')]);
//				return false;
//				break;
//			}
//			if(!gf_Validate("required", ds_AuthByUserList.get(i, "privEdYmd"), "")){
//				gf_AlertMsg("bqs.err.required", [gf_FindLang('Auth. End Date')]);
//				return false;
//				break;
//			}
//		 }
//	return true;
//}
/**
* @class Close Check
* @author
* @since 2014-02-21
* @version 1.0
*/
//function cf_IsClosed(){
//	ds_AuthByUserList.saveRow();
//    if(ds_AuthByUserList.isUpdate()){
//    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
//    }
//}
