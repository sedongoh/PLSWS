/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/

/*Message Dataset */
var ds_MsgFormList = new DataSet(["sysCd", "msgId", "loclCd", "msgNm", "msgExpl", "useYn"]);		//문서함 공통 코드

/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_LoclCd = new DataSet(["code", "value"]);
var ds_LoclCdDs = new DataSet(["code", "value"]);

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason Park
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
* @class Parameter Init
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Init
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{
	//Message List Grid
	msgFormList = new ax5.ui.grid({
        target: $('#msgFormList'),
        fixedWidth: true,
        columns: [
                  {key: "loclCd", label: "언어", width: 200, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_LoclCdDs }}},
                  {key: "msgId", label: "메시지ID", width: 150, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "msgNm", label: "메시지명", width: 300, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "msgExpl", label: "설명", width: 300, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "useYn", label: "사용유무", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}}
        ],
	});


	msgFormList = eval(gf_EnvGrid(msgFormList)) ;
}

/**
* @class When Form Onload - DataSet Binding
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid (the message) in the data set (message) to bind to.*/
	ds_MsgFormList.bind(msgFormList);

	/*Selector box (System) to the data set (the system) and to bind. Selector box (Local) in the data set (Local) to bind to.*/
	ds_SysCd.bind($("#sysCdS")[0], {val: "code", text: "value"});
	ds_LoclCd.bind($("#loclCdS")[0], {val: "code", text: "value"});
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author Jason Park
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
    		$("#msgFormRetrieve").trigger("click");
	});

	/* Message to be viewed. */
	$("#msgFormRetrieve").click(function(){
		cf_RetrieveMsgFormList();
	});
	/* Message for storing. */
	$("#msgFormSave").click(function(){
		cf_SaveMsgForm();
	});
	/* Message for Refresh. */
	$("#msgFormRefresh").click(function(){
		cf_RefreshMsgForm();
	});

	/* Add a row to the Message. */
	$("#addRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_MsgFormList) ;
//		ds_MsgFormList.set(row, "loclCd", $("#loclCdS").val() ? $("#loclCdS").val() : "ko_KR");
		ds_MsgFormList.set(row, "loclCd", "");
		ds_MsgFormList.set(row, "sysCd", $("#sysCdS").val());
		ds_MsgFormList.set(row, "useYn", "Y");
	});
	/* Message row has been deleted. */
	$("#delRowSave").click(function(){
		ds_MsgFormList.removeAtSelectedRows();
	});
	/* To undo the work of the Message. */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_MsgFormList) ;
	});
	//번역
	$("#transBtnSave").click(function(){
		var rowId = ds_MsgFormList.getPosition() ;
		if (rowId < 0) return ;
		// 팝업으로 뛰우기
		gf_TranslationPopup(ds_MsgFormList.get(rowId, "msgExpl"), function(tranText) {
			ds_MsgFormList.set(rowId, "msgNm", tranText);
		}) ;
		//바로 번역하기
//		gf_Translation("kr", "en", ds_MsgFormList.get(rowId, "msgExpl"), function(tranText) {
//			ds_MsgFormList.set(rowId, "msgNm", tranText);
//		}) ;
	});
}

/**
* @class When Form Onload - Form Init
* @author Jason Park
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
			value : ""
		});
	});

	cf_RetrieveMsgFormList();
}


/**
* @class Viewed as a Message to meet the criteria.
* @author BEQUS
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveMsgFormList(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_MSG_FORM_LIST", "/sys/sysMgmt/msgForm/retrieveMsgFormList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Message for storing.
* @author BEQUS
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveMsgForm(){
	if(!ds_MsgFormList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	if (!gf_ValChk('msgFormList')) {
		return false ;
	}

	var params = {};
	var dataSets = {
			ds_MsgFormList : ds_MsgFormList.getAllData("U")
	};

	gf_Transaction("SAVE_MSG_FORM", "/sys/sysMgmt/msgForm/saveMsgForm.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Message for Refresh.
* @author BEQUS
* @since 2017-03-08
* @version 1.0
*/
function cf_RefreshMsgForm(){

	gf_Transaction("REFRESH_MSG_FORM", "/sys/sysMgmt/msgForm/refreshMsgForm.xpl", {}, {}, "f_Callback", true);
}



/**
* @class Transaction Callback Function
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_MSG_FORM_LIST" :
	  		ds_MsgFormList.setAllData(resultData.ds_MsgFormList);
	  		if(ds_MsgFormList.size()) ds_MsgFormList.setPosition(0);

			break;
	  	case "SAVE_MSG_FORM" :
	  		ds_MsgFormList.apply();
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
//	for(var i=0 ; i < ds_MsgFormList.size(); i++){
//		if(ds_MsgFormList.getStatus(i) == 'NORMAL'||ds_MsgFormList.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_MsgFormList.get(i, "loclCd"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('언어')]);
//			return false;
//			break;
//		}
//
//		if(!gf_Validate("required", ds_MsgFormList.get(i, "sysCd"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('시스템코드')]);
//			return false;
//			break;
//		}
//
//		if(!gf_Validate("required", ds_MsgFormList.get(i, "msgId"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('메시지 ID')]);
//			return false;
//			break;
//		}
//		if(!gf_Validate("maxlength", ds_MsgFormList.get(i, "msgId"), "200")) {
//			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('메시지 ID'), "200"]);
//			return false;
//			break;
//		}
//
//		if(!gf_Validate("required", ds_MsgFormList.get(i, "msgNm"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('메시지명')]);
//			return false;
//			break;
//		}
//	}
	return true;
}

//Grid환경설정후 Call Back
function cf_GridReSet(obj) {
	location.reload();		// 적용후 프레임 새로고침
}
/**
* @class Close Check
* @author sj.lee
* @since 2013-12-26
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_MsgFormList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
