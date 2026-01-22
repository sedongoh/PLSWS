/**
* @class Global variables can be used in the program as described below.
* @author Jason
* @since 2017-03-08
* @version 1.0
*/

/*Multi Language Dataset */
var ds_MlangCdList = new DataSet(["sysCd", "mlangId", "loclCd", "mlangNm", "mlangExpl", "useYn"]);

/*Dataset : System, Locale Code */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_LoclCd = new DataSet(["code", "value"]);
var ds_LoclCdDs = new DataSet(["code", "value"]);

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameters Init
*        2. Components Setting
*        3. Event Listener Setting
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
$(function() {
	cf_InitParam();				//Parameters Init.
	cf_SetComponents();			//Components Setting.
	cf_SetEventListener();		//Event Listener Setting.
	cf_SetBinding();			//Binding Setting.
	cf_InitForm();				//Form Init.
	fn_MlangSet();				//MultiLanguage.
	gf_PostSetInit();
});

/**
* @class Parameters Init
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Setting
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{
	//Multi Language list Grid
	mlangCdList = new ax5.ui.grid({
        target: $('#mlangCdList'),
        fixedWidth: true,
        columns: [
                  {key: "loclCd", label: "언어", width: 200, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_LoclCdDs }}},
                  {key: "mlangId", label: "다국어ID", width: 70, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "mlangNm", label: "다국어명", width: 200, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "mlangExpl", label: "설명", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "useYn", label: "사용유무", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}}
        ]
	});

	mlangCdList = eval(gf_EnvGrid(mlangCdList)) ;

}

/**
* @class When Form Onload - DataSet Binding
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid Data Binding, editType Setting.*/
	ds_MlangCdList.bind(mlangCdList);

	/* Condition Combo box binding*/
	ds_SysCd.bind($("#sysCdS")[0], {val: "code", text: "value"});
	ds_LoclCd.bind($("#loclCdS")[0], {val: "code", text: "value"});
}

/**
* @class When Form Onload - Element/Component Event Setting.
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetEventListener()
{
	/* The all objects of condition-area are able to enter a query.	 */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#mlangCdRetrieve").trigger("click");
	});

	/* Multi Language Retrieve */
	$("#mlangCdRetrieve").click(function(){
		cf_RetrievemlangCdList();
	});
	/* Multi Language Save */
	$("#mlangCdSave").click(function(){
		ds_MlangCdList.saveRow();
		cf_SaveMlangCd();
	});
	/* Multi Language Refresh */
	$("#mlangCdRefresh").click(function(){
		cf_RefreshMlangCd();
	});


	/* Addrow Multi Language. */
	$("#addRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_MlangCdList) ;
		ds_MlangCdList.set(row, "loclCd", "");
		ds_MlangCdList.set(row, "sysCd", $("#sysCdS").val());
		ds_MlangCdList.set(row, "useYn", "Y");
	});

	/* DeleteRow Multi Language */
	$("#delRowSave").click(function(){
		ds_MlangCdList.removeAtSelectedRows();
	});
	/* Undo Multi Language. */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_MlangCdList) ;
	});
}

/**
* @class When Form Onload - Form Init
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
	//System Code
	gf_GetCommCds("SYSCD",  ds_SysCd);

	//Locale Code
	gf_GetCommCds("SM001",  ds_LoclCdDs);

	//Locale Code
	gf_GetCommCds("SM001",  ds_LoclCd, function(){
		ds_LoclCd.insert(0, {
			code: "",
			value : "전체"
		});
	});
}


/**
* @class Multi Language Retrieve.
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrievemlangCdList(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_MSG_FORM_LIST", "/sys/sysMgmt/mlangCd/retrieveMlangCdList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Multi Language Save.
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveMlangCd(){
	if(!ds_MlangCdList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	if (!gf_ValChk('mlangCdList')) {
		return false ;
	}

	var params = {};
	var dataSets = {
			ds_MlangCdList : ds_MlangCdList.getAllData("U")
	};

	gf_Transaction("SAVE_MSG_FORM", "/sys/sysMgmt/mlangCd/saveMlangCd.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Multi Language Refresh.
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RefreshMlangCd(){

	gf_Transaction("REFRESH_MSG_FORM", "/sys/sysMgmt/mlangCd/refreshMlangCd.xpl", {}, {}, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // Transaction Result Value
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_MSG_FORM_LIST" :
	  		ds_MlangCdList.setAllData(resultData.ds_MlangCdList);
			break;
	  	case "SAVE_MSG_FORM" :
	  		ds_MlangCdList.apply();
	  		gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}
/**
* @class Input Data Check
* @author Jason PARK
* @since 2013-01-06
* @version 1.0
*/
function f_dataCheck(){
	for(var i=0 ; i < ds_MlangCdList.size(); i++){
		if(ds_MlangCdList.getStatus(i) == 'NORMAL'||ds_MlangCdList.getStatus(i) == 'DELETE') continue ;
		if(!gf_Validate("required", ds_MlangCdList.get(i, "sysCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('System Code')]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_MlangCdList.get(i, "loclCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('언어')]);
			return false;
			break;
		}
		if(!gf_Validate("required", ds_MlangCdList.get(i, "mlangId"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('다국어 ID')]);
			return false;
			break;
		}
		if(!gf_Validate("maxlength", ds_MlangCdList.get(i, "mlangId"), "300")) {
			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('다국어 ID'), "300"]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_MlangCdList.get(i, "mlangNm"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('다국어명')]);
			return false;
			break;
		}
		if(!gf_Validate("maxlength", ds_MlangCdList.get(i, "mlangNm"), "2000")) {
			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('다국어명'), "2000"]);
			return false;
			break;
		}
	}
	return true;
}
/**
* @class Close Check
* @author sj.lee
* @since 2013-12-26
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_MlangCdList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
