/**
* @class Global variables can be used in the program as described below.
* @author Jason
* @since 2020-09-07
* @version 1.0
*/
var v_domain = "idr.com";
var v_IsExsit = "N";

/*Organization Dataset */
var ds_TradeList = new DataSet(["tradeCd", "tradeNm", "tradeSnm", "tradeEnm", "tradeDiv", "presidentNm", "telNo", "email", "manageNm", "manageTelNo", "manageEmail", "businessNo", "tradeStartYmd", "faxNo", "postNo", "addr", "tradeUrl", "businessType", "businessCls", "corporateNo", "useYn"]);	//Trade List DataSet

/*Select List Dataset Declaration*/
var ds_EmpPop = new DataSet();
var ds_tradeDiv = new DataSet(["code", "value"]);
var ds_UseYn = new DataSet(["code", "value"]);

var v_GetPisition ;
/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameters Init
*        2. Components Setting
*        3. Event Listener Setting
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
$(function() {
	cf_InitParam();
	cf_SetComponents();
	cf_SetEventListener();
	cf_SetBinding();
	cf_InitForm();
	fn_MlangSet();
	gf_PostSetInit();
});

/**
* @class Parameters Init
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Setting
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_SetComponents()
{

	//Trade List Grid
	tradeList = new ax5.ui.grid({
        target: $('#tradeList'),
        columns: [
		 			{key : "",	label : ""}
        ]
	});
	tradeList = eval(gf_EnvGrid(tradeList)) ;
	$("#tradeStartYmd").ax5picker({direction: "bottom", content: {type: 'date'}});
}

/**
* @class When Form Onload - DataSet Binding
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid Data Binding, editType Setting.*/
	ds_TradeList.bind(tradeList);
	ds_TradeList.bind($("#tradeForm")[0]);

	/* Condition Combo box binding*/
	ds_tradeDiv.bind($("#tradeDiv")[0], {val: "code", text: "value"});
	ds_UseYn.bind($("#useYn")[0], {val: "code", text: "value"});
}

/**
* @class When Form Onload - Element/Component Event Setting.
* @author Jason PARK
* @since 2020-09-07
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

	/* Trade Retrieve */
	$("#formRetrieve").click(function(){
		cf_RetrieveTradeList();
	});
	/* Trade Save */
	$("#formSave").click(function(){
		cf_SaveTrade();
	});

	/* Trade Add Row  */
	$("#addRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_TradeList, tradeList) ;
		ds_TradeList.set(row, "tradeDiv", 'O');
		ds_TradeList.set(row, "useYn", "Y");

	});
	/* Trade Delete Row  */
	$("#delRowSave").click(function(){
		ds_TradeList.removeAtSelectedRows();
	});
	/* Trade Undo Before Save */
	$("#cancelBtnSave").click(function(){
		gf_InitObj(tradeList) ;
		gf_DataSetCancRow(ds_TradeList) ;
	});
}

/**
* @class When Form Onload - Form Init
* @author Jason PARK
* @since 2013-12-11
* @version 1.0
*/
function cf_InitForm()
{
	gf_InitObj(tradeList) ;

	//Trade Type
	gf_GetCommCds("TRADE_DIV",  ds_tradeDiv);

	//Use Y/N
	gf_GetCommCds("SM009",  ds_UseYn);
}

/**
* @class Organization Retrieve(List).
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_RetrieveTradeList(){

	var params = {
		revNo : gv_revNo,
		tradeNmS : $("#tradeNmS").val()
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_TRADE_LIST", "/pw/co/retrieveTradeList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Organization Retrieve(Save).
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_SaveTrade(){
	if(!ds_TradeList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	if (!gf_ValChk('tradeList')) {
		return false ;
	}

	var params = {
	};
	var dataSets = {
			ds_TradeList : ds_TradeList.getAllData("U")
	};
	v_GetPisition = ds_TradeList.getPosition() ;
	gf_Transaction("SAVE_TRADE", "/pw/co/saveTrade.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	// Transaction Result Value
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_TRADE_LIST" :
	  		ds_TradeList.setAllData(resultData.ds_TradeList);
	  		if(ds_TradeList.size() > 0 ) {
	  			ds_TradeList.setPosition(0);
	  			$('#tradeForm :input').attr('disabled',false) ;
	  		} else $('#tradeForm :input').attr('disabled',true) ;
			break;
	  	case "SAVE_TRADE" :
	  		ds_OrgTree.setAllData(resultData.ds_OrgTree);
	  		ds_TradeList.apply();
			gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
	  		if(ds_TradeList.size()) ds_TradeList.setPosition(v_GetPisition);
			break;
	  	default :
	  		break;
	  }
}

/**
* @class Input Data Check
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function f_dataCheck(){
//	for(var i=0 ; i < ds_TradeList.size(); i++){
//		if(ds_TradeList.getStatus(i) == 'NORMAL'||ds_TradeList.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_TradeList.get(i, "tradeId"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Trade ID')]);
//			return false;
//			break;
//		}
//		if(ds_TradeList.get(i, "tradeDiv") == "02") {
//			if(ds_TradeList.get(i, "tradeId").length == 6){  // 6자리는 입력 안됌.
//				var tradeId = ds_TradeList.get(i, "tradeId");
//				var num_check=/^[0-9]*$/;
//				if(num_check.test(tradeId))
//				{
//					gf_AlertMsg("bqs.err.length.tradeid");
//					return false;
//					break;
//				}
//			}
//		}
//
//		if(!gf_Validate("maxlength", ds_TradeList.get(i, "tradeId"), "20")) {
//			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('Trade ID'), "20"]);
//			return false;
//			break;
//		}
//
//		if(!gf_Validate("required", ds_TradeList.get(i, "tradeNm"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Trade Name')]);
//			return false;
//			break;
//		}
//
//		if(!gf_Validate("required", ds_TradeList.get(i, "pwd"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Password')]);
//			return false;
//			break;
//		}
//
//		if(!gf_Validate("required", ds_TradeList.get(i, "orgCd"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Organization Code')]);
//			return false;
//			break;
//		}
//	}

	return true;
}

//Grid환경설정후 Call Back
function cf_GridReSet(obj) {
	obj = eval(gf_EnvGrid(obj)) ;
}

/**
* @class Close Check
* @author
* @since 2020-09-07
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_TradeList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
