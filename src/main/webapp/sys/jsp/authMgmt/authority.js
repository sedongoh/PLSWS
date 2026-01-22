/**
* @class Write global variables used in program.
* @author Jason
* @since 2017-03-08
* @version 1.0
*/

/*Authority Dataset */
var ds_AuthorityList = new DataSet(["sysCd", "privCd", "privNm", "dutySysCd", "privTp", "privExpl", "useYn"]);

/*System Dataset, Sub System Dataset, Authority Type Dataset Declaration */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);
var ds_SubSysCdDs = new DataSet(["code", "value"]);
var ds_PrivTp = new DataSet(["code", "value"]);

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
	//Authority List : Grid declaration

	authorityList = new ax5.ui.grid({
        target: $('#authorityList'),
        fixedWidth: true,
        columns: [
                  {key: "dutySysCd", label: "업무명", width: 200, sortable:true, editor: { type: "select", config: {columnKeys: { optionValue: "code", optionText: "value" }, options: ds_SubSysCdDs }}},
                  {key: "privCd", label: "권한코드", width: 150, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "privNm", label: "권한명", width: 200, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "privExpl", label: "설명", width: 200, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "useYn", label: "사용유무", width: 80, sortable:true, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}}
        ]
	});

	authorityList = eval(gf_EnvGrid(authorityList)) ;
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
	ds_AuthorityList.bind(authorityList);

	/* Condition Combo box binding*/
	ds_SysCd.bind($("#sysCdS")[0], {val: "code", text: "value"});
	ds_SubSysCd.bind($("#dutySysCdS")[0], {val: "code", text: "value"});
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
    		$("#authorityRetrieve").trigger("click");
	});

	/* Authority Retrieve */
	$("#authorityRetrieve").click(function(){
		cf_RetrieveauthorityList();
	});
	/* Authority Save */
	$("#authoritySave").click(function(){
		ds_AuthorityList.saveRow();

		cf_SaveAuthority();
	});

	/* Addrow Authority. */
	$("#addRowSave").click(function(){;
		var row = gf_DataSetAddRow(ds_AuthorityList) ;
		ds_AuthorityList.set(row, "sysCd", $("#sysCdS").val());
		ds_AuthorityList.set(row, "dutySysCd", $("#dutySysCdS").val());
		ds_AuthorityList.set(row, "useYn", "Y");
	});
	/* DeleteRow Authority */
	$("#delRowSave").click(function(){
		ds_AuthorityList.removeAtSelectedRows();
	});
	/* Undo Authority. */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_AuthorityList) ;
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

	//Sub System Code
	gf_GetCommCds("bpls",  ds_SubSysCdDs);

	//Sub System Code
	gf_GetCommCds("bpls",  ds_SubSysCd, function(){
		ds_SubSysCd.insert(0, {
			code: "",
			value : "전체"
		});
	});
	cf_RetrieveauthorityList();
}


/**
* @class Authority Retrieve.
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveauthorityList(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PRIV_FORM_LIST", "/sys/authMgmt/authority/retrieveAuthorityList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Authority Save.
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveAuthority(){
	if(!ds_AuthorityList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	if (!gf_ValChk('authorityList')) {
		return false ;
	}


	var params = {};
	var dataSets = {
			ds_AuthorityList : ds_AuthorityList.getAllData("U")
	};
	gf_Transaction("SAVE_PRIV_FORM", "/sys/authMgmt/authority/saveAuthority.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_PRIV_FORM_LIST" :
	  		ds_AuthorityList.setAllData(resultData.ds_AuthorityList);
			break;
	  	case "SAVE_PRIV_FORM" :
	  		ds_AuthorityList.apply();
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
	for(var i=0 ; i < ds_AuthorityList.size(); i++){
		if(ds_AuthorityList.getStatus(i) == 'NORMAL'||ds_AuthorityList.getStatus(i) == 'DELETE') continue ;
		if(!gf_Validate("required", ds_AuthorityList.get(i, "sysCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('System Code')]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_AuthorityList.get(i, "dutySysCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('Sub System')]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_AuthorityList.get(i, "privCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('Authority Code')]);
			return false;
			break;
		}
		if(!gf_Validate("maxlength", ds_AuthorityList.get(i, "privCd"), "20")) {
			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('Authority Code'), "20"]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_AuthorityList.get(i, "privNm"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('Authority Name')]);
			return false;
			break;
		}

		if(!gf_Validate("maxlength", ds_AuthorityList.get(i, "privNm"), "100")) {
			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('Authority Name'), "100"]);
			return false;
			break;
		}

	}
	return true;
}
/**
* @class Close Check
* @author
* @since 2014-02-21
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_AuthorityList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
