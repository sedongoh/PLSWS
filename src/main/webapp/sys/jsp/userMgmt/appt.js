/**
* @class Global variables can be used in the program as described below.
* @author Jason
* @since 2013-12-18
* @version 1.0
*/

/*User Dataset, Additional Position Dataset */
var ds_UserList = new DataSet(["userId", "userNm", "orgNm"]);
var ds_ApptList = new DataSet(["userId", "apptSeq","apptCls","orgCd","orgNm","userPositCd", "userRpswrkCd","userJobspCd","userDutyCd","apptStYmd","apptEdYmd","inputCls"]);

/*System Dataset, Dataset subsystem */
var ds_apptCls = new DataSet(["code", "value"]);
var ds_inputCls = new DataSet(["code", "value"]);
var ds_JobspCd   = new DataSet(["code", "value"]);
var ds_PositCd   = new DataSet(["code", "value"]);
var ds_DutyCd    = new DataSet(["code", "value"]);

/*Selector box to be used for grid system list, a list of Authority List */
var v_ApptClsSelect;
var v_InputClsSelect;
var v_JobspCdSelect;
var v_PositCdSelect;
var v_DutyCdSelect;
var v_YmdPicker;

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
	/*Selector box to be used for grid generation User list, a list of Appt */
	v_ApptClsSelect = $("<select>");
	v_InputClsSelect = $("<select>");
	v_JobspCdSelect = $("<select>");
	v_PositCdSelect = $("<select>");
	v_DutyCdSelect = $("<select>");
	v_YmdPicker = $("<input>");

	//User list JQGrid
	$("#userList").jqGrid({
		datatype: "local",
	   	colNames:[gf_FindLang('User ID'),gf_FindLang('User Name'), gf_FindLang('Org. Name')],
	    colModel:[
				{name:'userId',index:'userId', width:80, align:"left", editable:true},
				{name:'userNm',index:'userNm', width:100, align:"left", editable:true},
		   		{name:'orgNm',index:'orgNm', width:120, align:"left", editable:true}
	   	],
	   	//autowidth:true,
	   	shrinkToFit:true,
	   	height:333,
	   	sortname: 'id',
	    viewrecords: true,
	    sortorder: "desc",
	    rowNum:10000,
	    onSelectRow: function(rowId, status, e){
	    	var grid = $("#userList");
	     	var rowData = grid.data(rowId);

	    	cf_RetrieveApptList({
	            userId: rowData.get("userId")
	     	});
        },
        beforeSelectRow: function(rowId, e){
	    	/*
	    	 * 1. Included in that group when the common code list has been modified to clear the previous work was whether to move the line to determine whether to continue working as.
	    	 * */
	    	var grid = $("#userList");
	    	var curRowId = grid.jqGrid('getGridParam', 'selrow');

        	if(ds_ApptList.isUpdate() && rowId != curRowId){
        		if(!gf_ConfirmMsg("bqs.cfm.noSaveContinue")){
        			return false;
        		}
        	}
        	return true;
        }
	});
	$("#userList").jqGrid('navGrid','#userPager',{edit:false,add:false,del:false});

	v_OrgInput = $("<span style='position: relative;display:block;width:100%;'><input type='text' id='orgNmInput' style='width: 100%' readonly><img id='imgOrgImg' class='ui-icon ui-icon-search' style='position: absolute; right: 0px; top: 0;'></span>");
	//Authorized By The User list JQGrid
	$("#apptList").jqGrid({
		datatype: "local",
	   	colNames:['<span class="button head-chk">√</span>', gf_FindLang('Appt.Type'),gf_FindLang('Org.Name'), gf_FindLang('Grade'), gf_FindLang('Position'), gf_FindLang('Job Title')
	   	        , gf_FindLang('Appt. Start Date'), gf_FindLang('Appt. End Date'), gf_FindLang('Input Type')],
	    colModel:[
				{name:'chk',index:'chk', width:20, align:"center", formatter:'checkbox', sortable:false,
					formatoptions:{disabled:false}, editoptions: { value:"Y:N" }
				},
              {name:'apptClsNm',index:'apptClsNm', width:75, align:"left",
	   			editable:false, edittype:'custom',
  	   			editoptions:{
  	   				custom_element: function(curVal,opt){
  	   					var result = gf_BindInnerSelect(curVal,opt, v_ApptClsSelect.clone()[0]);
  	   				    return result;
  	   				},
  	   				custom_value: function(elem, oper, value){
	  	   				var result = gf_BindValue(elem, oper, value);
	  	   				result = typeof(result) == "undefined"? "" : result;
	  	   				return result;
  	   				}
  	   			},
  	   			formatter:function(val, gOpt, row){
  	   				var result = gf_BindView(val, row, gOpt, {dataSet:ds_apptCls, curVal:"apptCls", val: "code", text:"value"});
  	   				return result;
  	   			}},
		  	   	{name:'orgNm',index:'orgNm', width:120, align:"left",
	            	editable:true, edittype:'custom',
	  	   			editoptions:{
	  	   				custom_element: function(curVal,opt){
	  	   					var result = v_OrgInput.clone();
	  	   					result.find("#orgNmInput").val(curVal);
	  	   					result.find("#imgOrgImg").bind("click",function(){
		  	   					var param = {
			  	   					orgCd : result.find("#orgNmInput").val()
			  	   				   ,orgNm : ""
		  	   					};
		  	   					gf_CommOrgPop(true, true, param, "f_gridSOrgPopCallback");
	  	   					});
	  	   				    return result;
	  	   				},
	  	   				custom_value: function(elem, oper, value){
		  	   				return $(elem).find("#orgNmInput").val();
	  	   				}
	  	   			},
	  	   			formatter:function(val, gOpt, row){
	  	   				return val;
	  	   			}
	            },
				{name:'userPositCdNm',index:'userPositCdNm', width:80, align:"left",
		   			editable:true, edittype:'custom',
	  	   			editoptions:{
	  	   				custom_element: function(curVal,opt){
	  	   					var result = gf_BindInnerSelect(curVal,opt, v_PositCdSelect.clone()[0]);
	  	   				    return result;
	  	   				},
	  	   				custom_value: function(elem, oper, value){
		  	   				var result = gf_BindValue(elem, oper, value);
		  	   				result = typeof(result) == "undefined"? "" : result;
		  	   				return result;
	  	   				}
	  	   			},
	  	   			formatter:function(val, gOpt, row){
	  	   				var result = gf_BindView(val, row, gOpt, {dataSet:ds_PositCd, curVal:"userPositCd", val: "code", text:"value"});
	  	   				return result;
	  	   			}
			  	},
//				{name:'userRpswrkCd',index:'userRpswrkCd', width:90, align:"left", editable:true},
				{name:'userRpswrkCdNm',index:'userRpswrkCdNm', width:80, align:"left",
		   			editable:true, edittype:'custom',
	  	   			editoptions:{
	  	   				custom_element: function(curVal,opt){
	  	   					var result = gf_BindInnerSelect(curVal,opt, v_DutyCdSelect.clone()[0]);
	  	   				    return result;
	  	   				},
	  	   				custom_value: function(elem, oper, value){
		  	   				var result = gf_BindValue(elem, oper, value);
		  	   				result = typeof(result) == "undefined"? "" : result;
		  	   				return result;
	  	   				}
	  	   			},
	  	   			formatter:function(val, gOpt, row){
	  	   				var result = gf_BindView(val, row, gOpt, {dataSet:ds_DutyCd, curVal:"userRpswrkCd", val: "code", text:"value"});
	  	   				return result;
	  	   			}
			  	},

//				{name:'userJobspCd',index:'userJobspCd', width:90, align:"left", editable:true},
				{name:'userJobspCdNm',index:'userJobspCdNm', width:80, align:"left",
		   			editable:true, edittype:'custom',
	  	   			editoptions:{
	  	   				custom_element: function(curVal,opt){
	  	   					var result = gf_BindInnerSelect(curVal,opt, v_JobspCdSelect.clone()[0]);
	  	   				    return result;
	  	   				},
	  	   				custom_value: function(elem, oper, value){
		  	   				var result = gf_BindValue(elem, oper, value);
		  	   				result = typeof(result) == "undefined"? "" : result;
		  	   				return result;
	  	   				}
	  	   			},
	  	   			formatter:function(val, gOpt, row){
	  	   				var result = gf_BindView(val, row, gOpt, {dataSet:ds_JobspCd, curVal:"userJobspCd", val: "code", text:"value"});
	  	   				return result;
	  	   			}
			  	},
				{name:'apptStYmd',index:'apptStYmd', width:100, align:"center",
		   			editable:true, edittype:'custom',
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
				{name:'apptEdYmd',index:'apptEdYmd', width:100, align:"center",
		   			editable:true, edittype:'custom',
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
				{name:'inputClsNm',index:'inputClsNm', width:120, align:"left",
		   			editable:false, edittype:'custom',
//		  	   			editoptions:{
//		  	   				custom_element: function(curVal,opt){
//		  	   					var result = gf_BindInnerSelect(curVal,opt, v_InputClsSelect.clone()[0]);
//		  	   				    return result;
//		  	   				},
//		  	   				custom_value: function(elem, oper, value){
//			  	   				var result = gf_BindValue(elem, oper, value);
//			  	   				result = typeof(result) == "undefined"? "" : result;
//			  	   				return result;
//		  	   				}
//		  	   			},
	  	   			formatter:function(val, gOpt, row){
	  	   				var result = gf_BindView(val, row, gOpt, {dataSet:ds_inputCls, curVal:"inputCls", val: "code", text:"value"});
	  	   				return result;
  	   			}}
	   	],
	   	rownumbers:true,
	   	//autowidth:true,
	   	shrinkToFit:false,
	   	height:333,
	   	sortname: 'id',
	    viewrecords: true,
	    sortorder: "desc",
	    rowNum:10000,
	    afterEditCell : function (rowid, cellname, value, iRow, iCol){
	   		if(cellname == "apptStYmd"||cellname == "apptEdYmd"){
	   			$("#apptList").find("#" + rowid + " input").trigger("focus");
	   		}
	   	},
	    onSelectRow: function(rowId, status, e){
	    	/*
	    	 * 1. The status of the selected Row INSERT can be modified only if the Authority Code.
	    	 * */
	    	var grid = $("#apptList");
	     	var rowData = grid.data(rowId);
     		var apptClsCol = grid.jqGrid('getColProp','apptClsNm');
     		var orgCol = grid.jqGrid('getColProp','orgCd');

	     	if(rowData.getStatus() == "INSERT"){
//	     		apptClsCol.editable = true;
	     		orgCol.editable = true;
	     	}else{
//	     		apptClsCol.editable = false;
	     		orgCol.editable = false;
	     	}
        }
	});
	$("#apptList").jqGrid('navGrid','#apptPager',{edit:false,add:false,del:false});

	/* Grid Cell Common Style */
	gf_GridStyle([$("#userList"), $("#apptList")]);

	/* Resize Form. */
	$(window).bind("resize", function(){
		$("#userList").setGridWidth($("#userList").parents("#table").width());
		$("#apptList").setGridWidth($("#apptList").parents("#table").width());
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
	ds_UserList.bind($("#userList"), {editType : ""});
	ds_ApptList.bind($("#apptList"), {editType : "cellClick"});

//	/* Condition Combo box binding*/
//	ds_SysCd.bind($("#sysCd")[0], {val: "code", text: "value"});

	/*Grid Combo Box Binding */
	ds_apptCls.bind(v_ApptClsSelect[0], {val: "code", text: "value"});
	ds_inputCls.bind(v_InputClsSelect[0], {val: "code", text: "value"});
	ds_JobspCd.bind(v_JobspCdSelect[0], {val: "code", text: "value"});		//Job Title JobspCd
	ds_PositCd.bind(v_PositCdSelect[0], {val: "code", text: "value"});		//Position Code PositCd
	ds_DutyCd.bind(v_DutyCdSelect[0], {val: "code", text: "value"});		//Duty RpswrkCd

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
    		$("#apptRetrieve").trigger("click");
	});

	/* User Retrieve */
	$("#apptRetrieve").click(function(){
		cf_RetrieveUserList();
	});
	/* Additional Position Save */
	$("#apptSave").click(function(){
		ds_ApptList._binder.saveRows();
		cf_SaveAppt();
	});

	/* Additional Position Add */
	$("#addRowSave").click(function(){
		ds_ApptList.saveRow();
		ds_ApptList.insert(ds_ApptList.getPosition()+1,{
			userId : ds_UserList.get(ds_UserList.getPosition(), "userId")
		  , apptCls : '02'
		  , inputCls : 'M'
		  , apptEdYmd : "31-Dec-2999"
		});
	});

	/* Add a row to the code as a group. */
	$("#grpAddRow").click(function(){
		ds_CommGrpCdList.insert(ds_CommGrpCdList.getPosition()+1,{
			sysCd: $("#sysCd").val()
			, dutySysCd : $("#dutySysCd").val()
			, useYn : "Y"
		});
	});
	/* Additional Position Delete */
	$("#delRowSave").click(function(){
		ds_ApptList.saveRow();
		 var $grid = $("#apptList");
		 var rowIds = $grid.jqGrid("getDataIDs");
		 var delCnt = 0;

		 for (var i = rowIds.length-1; i >= 0 ; i--) {
			 var chk = $grid.jqGrid("getRowData", rowIds[i]).chk;
			 var pos = ds_ApptList.dataSetRowTofind( $grid.data(rowIds[i]) );
			 if(chk == "Y"){
				 ds_ApptList.remove(pos);
			 delCnt++;
			 }
		 }
		 if(delCnt < 1){
			 gf_AlertMsg("bqs.inf.noSelectData");
		 }
	});
	/* Undo the Job */
	$("#cancelBtnSave").click(function(){
		ds_ApptList.reset();
		if(ds_ApptList.size() > 0) ds_ApptList.setPosition(0);
	});
	//Check All
	(function(){
		var v_Chk ="C";
		$("#apptList_chk").click(function(){
			var $this = $(this);
			var gridIds = $("#apptList").jqGrid('getDataIDs');
			if(v_Chk =="C") {
				for (var i=0; i < gridIds.length; i++) {
					$("#apptList").jqGrid("setCell", gridIds[i], "chk", "Y");
				}
				v_Chk ="U";
			}else{
				for (var i=0; i < gridIds.length; i++) {
					$("#apptList").jqGrid("setCell", gridIds[i], "chk", "N");
				}
				v_Chk ="C";
			}
		});
	})();
}

/**
* @class When Form Onload - Form Init
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
function cf_InitForm()
{
	//Appointment Type Common Code
	gf_GetCommCds("SM006",  ds_apptCls);
	//Input Type Common Code
	gf_GetCommCds("SM007",  ds_inputCls);
	gf_GetCommCds("HR003",  ds_JobspCd, function(){		//Job Title
		ds_JobspCd.insert(0, {code: "",value:""});
	});
	gf_GetCommCds("HR005",  ds_PositCd, function(){		//Position
		ds_PositCd.insert(0, {code: "",value:""});
	});
	gf_GetCommCds("HR025",  ds_DutyCd, function(){		//Duty
		ds_DutyCd.insert(0, {code: "",value:""});
	});
}


/**
* @class User Retrieve.
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
function cf_RetrieveUserList(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_USER_LIST", "/sys/userMgmt/appt/retrieveUserList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Additional Position Retrieve.
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
function cf_RetrieveApptList(params){
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_APPT_LIST", "/sys/userMgmt/appt/retrieveApptList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Additional Position Save.
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
function cf_SaveAppt(){
	var params = {};
	var dataSets = {
			ds_ApptList : ds_ApptList.getAllData("U")
	};

	if(!ds_ApptList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	gf_Transaction("SAVE_APPT", "/sys/userMgmt/appt/saveAppt.xpl", params, dataSets, "f_Callback", true);
}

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
	  	case "RETRIEVE_USER_LIST" :
	  		ds_UserList.setAllData(resultData.ds_UserList);
	  		ds_ApptList.clear();
	  		if(ds_UserList.size()) ds_UserList.setPosition(0);
	  		$("#listCnt1").text("["+ds_UserList.size()+"]");
			break;
	  	case "RETRIEVE_APPT_LIST" :
	  		ds_ApptList.setAllData(resultData.ds_ApptList);
	  		$("#listCnt2").text("["+ds_ApptList.size()+"]");
			break;
	  	case "SAVE_APPT" :
	  		ds_UserList.apply();
	  		ds_ApptList.apply();
	  		gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}
/**
* @class Grid OrgCd Popup Callback
* @author Jason PARK
* @since 2014-01-16
* @version 1.0 visitorList
*/
function f_gridSOrgPopCallback(ds_SelOrgList){
	var pos = ds_ApptList.getPosition();
	var grid = $("#apptList");
	var gridParam = grid.jqGrid("getGridParam");
	var iCol = gridParam.iCol;
	var iRow = gridParam.iRow;

	grid.jqGrid("restoreCell", iRow, iCol);

	ds_ApptList.set(pos, "orgCd", ds_SelOrgList.orgCd);
	ds_ApptList.set(pos, "orgNm", ds_SelOrgList.orgNm);
	$("#imgOrgImg").val(ds_SelOrgList.orgNm);
}

/**
* @class Close Check
* @author
* @since 2014-02-21
* @version 1.0
*/
function cf_IsClosed(){
	ds_ApptList.saveRow();
    if(ds_ApptList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
