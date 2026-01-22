/**
* @class Write global variables used in then program.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/

/*User Dataset, Authority By User Dataset */
var ds_UserList = new DataSet(["userId", "userNm", "orgNm"]);
var ds_AuthByUserList = new DataSet(["sysCd", "userId","privCd","privStYmd","privEdYmd","rem"]);

/*Dataset : System , Authority Code */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_PrivCd = new DataSet(["code", "value"]);

var CdRowNum = 0 ;

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameters Init
*        2. Components Setting
*        3. Event Listener Setting
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason Park PARK
* @since 2017-03-08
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
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Setting
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{
	//User list JQGrid
	userList = new ax5.ui.grid({
        target: $('#userList'),
        fixedWidth: true,
        columns: [
                  {key: "userId", label: "사용자 ID", width: 150, align: "center", sortable:true},
                  {key: "userNm", label: "사용자명", width: 150, align: "left", sortable:true},
                  {key: "orgNm", label: "조직명", width: 150, align: "left", sortable:true}
        ]
	});

	userList = eval(gf_EnvGrid(userList)) ;

	authList = new ax5.ui.grid({
        target: $('#authList'),
        fixedWidth: true,
        columns: [
                  {key: "userId", label: "사용자 ID", width: 150, align: "center", sortable:true},
                  {key: "privCd", label: "권한", width: 200, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_PrivCd }}},
                  {key: "privStYmd", label: "권한시작일", align: "center", hidden: "true"},
                  {key: "privEdYmd", label: "권한종료일", align: "center", hidden: "true"},
                  {key: "rem", label: "비고", width: 150, align: "left", editor: {type: "text"}}
        ]
	});

	authList = eval(gf_EnvGrid(authList)) ;
}

/**
* @class When Form Onload - DataSet Binding
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid Data Binding, editType Setting.*/
	ds_UserList.bind(userList);
	ds_AuthByUserList.bind(authList);

	/* Condition Combo box binding*/
	ds_SysCd.bind($("#sysCdS")[0], {val: "code", text: "value"});
}

/**
* @class When Form Onload - Element/Component Event Setting.
* @author Jason Park PARK
* @since 2017-03-08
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
		cf_RetrieveUserList();
	});
	/* Authority By User Save */
	$("#authUserSave").click(function(){
		cf_SaveAuthByUser();
	});

	/* Authority By User Add */
	$("#addRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_AuthByUserList) ;
		ds_AuthByUserList.set(row, "sysCd", $("#sysCdS").val());
		ds_AuthByUserList.set(row, "userId", ds_UserList.get(CdRowNum, "userId"));
	});
	/* Authority By User Delete */
	$("#delRowSave").click(function(){
		ds_AuthByUserList.removeAtSelectedRows();
	});
	/* Undo the Job */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_AuthByUserList) ;
	});

	//그리드 이벤트
	userList.setEvents({
		body: {
			onRowChanged: function(rowId, status, e){
				CdRowNum = rowId.dindex ;

				if (rowId.dindex == -1) return ;
				cf_RetrieveAuthByUserList();
	    	}
		}
	});
}

/**
* @class When Form Onload - Form Init
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
	//System Code Common Code
	gf_GetCommCds("SYSCD",  ds_SysCd);

	//Authority Combo List Retrieve
	cf_RetrieveAuthComboList() ;

	cf_RetrieveUserList();
}


/**
* @class User Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveUserList(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_USER_LIST", "/sys/authMgmt/authByUser/retrieveUserList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Authority By User Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveAuthByUserList(params){
	var params = {
			sysCd : $("#sysCdS").val(),
			userId : ds_UserList.get(CdRowNum, "userId")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_AUTHBYUSER_LIST", "/sys/authMgmt/authByUser/retrieveAuthByUserList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Authority Combo List Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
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
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveAuthByUser(){
	if(!ds_AuthByUserList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	if (!gf_ValChk('authList')) {
		return false ;
	}

	var params = {};
	var dataSets = {
			ds_AuthByUserList : ds_AuthByUserList.getAllData("U")
	};


	gf_Transaction("SAVE_AUTHBYUSER_CD", "/sys/authMgmt/authByUser/saveAuthByUser.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author Jason Park PARK
* @since 2017-03-08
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
	  		if(ds_UserList.size() > -1) ds_UserList.setPosition(0);
			break;
	  	case "RETRIEVE_AUTHBYUSER_LIST" :
	  		ds_AuthByUserList.setAllData(resultData.ds_AuthByUserList);
			break;
	  	case "RETRIEVE_AUTH_COMBO" :
	  		ds_PrivCd.setAllData(resultData.ds_PrivCd);
			break;
	  	case "SAVE_AUTHBYUSER_CD" :
	  		ds_UserList.apply();
	  		ds_AuthByUserList.apply();
			gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}
/**
* @class Input Data Check
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function f_dataCheck(){
	for(var i=0 ; i < ds_AuthByUserList.size(); i++){
		if(ds_AuthByUserList.getStatus(i) == 'NORMAL'||ds_AuthByUserList.getStatus(i) == 'DELETE') continue ;
			if(!gf_Validate("required", ds_AuthByUserList.get(i, "userId"), "")){
				gf_AlertMsg("bqs.err.required", [gf_FindLang('User ID')]);
				return false;
				break;
			}

			if(!gf_Validate("required", ds_AuthByUserList.get(i, "privCd"), "")){
				gf_AlertMsg("bqs.err.required", [gf_FindLang('Authority')]);
				return false;
				break;
			}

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
		 }
	return true;
}
/**
* @class Close Check
* @author
* @since 2017-03-08
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_AuthByUserList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
