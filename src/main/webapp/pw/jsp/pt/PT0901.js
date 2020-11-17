/**
* @class Global variables can be used in the program as described below.
* @author Jason
* @since 2020-09-07
* @version 1.0
*/

/*Organization Dataset */
var ds_PT0901MList = new DataSet(["wrhsCd", "wrhsNm", "locDesc", "userId", "useYn", "cmmnt"]);	//Warehouse List DataSet

/*Select List Dataset Declaration*/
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

	//Wrhs List Grid
	wrhsList = new ax5.ui.grid({
        target: $('#wrhsList'),
        columns: [
		 			{key : "",	label : ""}
        ]
	});
	wrhsList = eval(gf_EnvGrid(wrhsList)) ;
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
	ds_PT0901MList.bind(wrhsList);
	ds_PT0901MList.bind($("#wrhsForm")[0]);

	/* Condition Combo box binding*/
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
		cf_RetrievePT0901MList();
	});
	/* Wrhs Save */
	$("#formSave").click(function(){
		cf_SaveWrhs();
	});

	/* Wrhs Add Row  */
	$("#addRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_PT0901MList, wrhsList) ;
		ds_PT0901MList.set(row, "useYn", "Y");

	});
	/* Wrhs Delete Row  */
	$("#delRowSave").click(function(){
		ds_PT0901MList.removeAtSelectedRows();
	});
	/* Wrhs Undo Before Save */
	$("#cancelBtnSave").click(function(){
		gf_InitObj(wrhsList) ;
		gf_DataSetCancRow(ds_PT0901MList) ;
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
	gf_InitObj(wrhsList) ;

	//Use Y/N
	gf_GetCommCds("SM009",  ds_UseYn);
}

/**
* @class Organization Retrieve(List).
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_RetrievePT0901MList(){

	var params = {
			wrhsNmS : $("#wrhsNmS").val()
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WRHS_LIST", "/pw/pt/retrievePT0901MList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Organization Retrieve(Save).
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_SaveWrhs(){
	if(!ds_PT0901MList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	if (!gf_ValChk('wrhsList')) {
		return false ;
	}

	var params = {
	};
	var dataSets = {
			ds_PT0901MList : ds_PT0901MList.getAllData("U")
	};
	v_GetPisition = ds_PT0901MList.getPosition() ;
	gf_Transaction("SAVE_WRHS", "/pw/pt/savePT0901M.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_WRHS_LIST" :
	  		ds_PT0901MList.setAllData(resultData.ds_PT0901MList);
	  		if(ds_PT0901MList.size() > 0 ) {
	  			ds_PT0901MList.setPosition(0);
	  		} 
			break;
	  	case "SAVE_WRHS" :
	  		ds_PT0901MList.apply();
	  		if(ds_PT0901MList.size()) ds_PT0901MList.setPosition(v_GetPisition);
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
//	for(var i=0 ; i < ds_PT0901MList.size(); i++){
//		if(ds_PT0901MList.getStatus(i) == 'NORMAL'||ds_PT0901MList.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_PT0901MList.get(i, "wrhsId"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Wrhs ID')]);
//			return false;
//			break;
//		}
//		if(!gf_Validate("maxlength", ds_PT0901MList.get(i, "wrhsId"), "20")) {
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
    if(ds_PT0901MList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
