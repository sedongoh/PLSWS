/**
* @class Global variables can be used in the program as described below.
* @author Jason
* @since 2020-09-07
* @version 1.0
*/

/*Organization Dataset */
var ds_PT0101MList = new DataSet(["partCd", "partNm", "ptGroup", "unitCost", "unitCd", "ptVndrCd", "modelNo", "vndrPartCd", "partSpecNm", "partLoc", "substtCycle", "dlvrHour", "useYn", "cmmnt"]);	//자재  List DataSet

/*Select List Dataset Declaration*/
var ds_PtGroup = new DataSet(["code", "value"]);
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

	//자재 List Grid
	pt0101mList = new ax5.ui.grid({
        target: $('#pt0101mList'),
        columns: [
		 			{key : "",	label : ""}
        ]
	});
	pt0101mList = eval(gf_EnvGrid(pt0101mList)) ;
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
	ds_PT0101MList.bind(pt0101mList);
	ds_PT0101MList.bind($("#pt0101mForm")[0]);

	/* Condition Combo box binding*/
	ds_PtGroup.bind($("#ptGroup")[0], {val: "code", text: "value"});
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

	/* Wrhs Retrieve */
	$("#formRetrieve").click(function(){
		cf_RetrievePT0101MList();
	});
	/* Wrhs Save */
	$("#formSave").click(function(){
		cf_SavePT0101MList();
	});

	/* Wrhs Add Row  */
	$("#addRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_PT0101MList, pt0101mList) ;
		ds_PT0101MList.set(row, "useYn", "Y");

	});
	/* Wrhs Delete Row  */
	$("#delRowSave").click(function(){
		ds_PT0101MList.removeAtSelectedRows();
	});
	/* Wrhs Undo Before Save */
	$("#cancelBtnSave").click(function(){
		gf_InitObj(pt0101mList) ;
		gf_DataSetCancRow(ds_PT0101MList) ;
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
	gf_InitObj(pt0101mList) ;
/*
	gf_GetCommCds("PT_GROUP",  ds_PtGroup, function(){
		ds_PtGroup.insert(0, {
			code: "",
			value : ""
		});
	});
*/
	//Use Y/N
	gf_GetCommCds("PT_GROUP",  ds_PtGroup);
	gf_GetCommCds("SM009",  ds_UseYn);
}

/**
* @class Organization Retrieve(List).
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_RetrievePT0101MList(){

	var params = {
			pt0101mNmS : $("#pt0101mNmS").val()
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PT0101M_LIST", "/pw/pt/retrievePT0101MList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Organization Retrieve(Save).
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_SavePT0101MList(){
	if(!ds_PT0101MList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	if (!gf_ValChk('pt0101mList')) {
		return false ;
	}

	var params = {
	};
	var dataSets = {
			ds_PT0101MList : ds_PT0101MList.getAllData("U")
	};
	v_GetPisition = ds_PT0101MList.getPosition() ;
	gf_Transaction("SAVE_PT0101M", "/pw/pt/savePT0101M.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_PT0101M_LIST" :
	  		ds_PT0101MList.setAllData(resultData.ds_PT0101MList);
	  		if(ds_PT0101MList.size() > 0 ) {
	  			ds_PT0101MList.setPosition(0);
	  		} 
			break;
	  	case "SAVE_PT0101M" :
	  		ds_PT0101MList.apply();
	  		if(ds_PT0101MList.size()) ds_PT0101MList.setPosition(v_GetPisition);
			gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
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
//	for(var i=0 ; i < ds_PT0101MList.size(); i++){
//		if(ds_PT0101MList.getStatus(i) == 'NORMAL'||ds_PT0101MList.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_PT0101MList.get(i, "pt0101mId"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Wrhs ID')]);
//			return false;
//			break;
//		}
//		if(!gf_Validate("maxlength", ds_PT0101MList.get(i, "pt0101mId"), "20")) {
//			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('Wrhs ID'), "20"]);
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
    if(ds_PT0101MList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
