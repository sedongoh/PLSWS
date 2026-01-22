var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_UserEnvSet = new DataSet(["userId", "loclCd","interval","pwd"]);
var ds_MainFactory = new DataSet(["userId","mainYn","plantCode", "factoryCode", "factoryName"]);
var ds_LoclCd = new DataSet(["code", "value"]);
//var ds_Interval = new DataSet(["code", "value"]);

$(function () {
    cf_InitParam();
    cf_SetComponents();
    cf_SetEventListener();
    cf_SetBinding();
    cf_InitForm();
    fn_MlangSet();
});

function cf_InitParam() {
    v_CallbackFunc = gf_IsNull(datas.callbackFunc) ? "" : datas.callbackFunc;
    v_FstLvlPop = gf_IsNull(datas.fstLvlPop) ? v_FstLvlPop : eval(datas.fstLvlPop);
    v_IsModal = gf_IsNull(datas.isModal) ? v_IsModal : eval(datas.isModal);
}

function cf_SetComponents() {

}

function cf_SetBinding() {
	ds_UserEnvSet.bind(userForm);
	ds_LoclCd.bind($("#loclCd")[0], {val: "code", text: "value"});
	ds_MainFactory.bind($("#factoryCode")[0], {val: "factoryCode", text: "factoryName"});
//	ds_Interval.bind($("#interval")[0], {val: "code", text: "value"});
}

function cf_SetEventListener() {
    $("#btnSave").on("click", function () {
    	cf_Save();
    });

    $("#btnClose").on("click", function () {
    	self.close();
    });

	$("#factoryCode").on("change", function() {
		var v_factoryCode = $("#factoryCode").val() ;
		var findRow = ds_MainFactory.findExpr("factoryCode =='" + v_factoryCode + "'") ;
		ds_MainFactory._rows[findRow]._rowStatus = "UPDATE" ;
	});
}

function cf_InitForm() {
	gf_GetCommCds("SM001",  ds_LoclCd, function(){});
//	gf_GetCommCds("INTERVAL",  ds_Interval, function(){});

	cf_Retrieve();
	cf_RetrieveMainFactory();
}

function cf_Retrieve(){
    var params = {
    		userId: datas.userId
        };
	var dataSets ={};

	gf_Transaction("RETRIEVE_LIST", "/sys/authmgmt/envMng/retrieveInitEnvMng.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveMainFactory(){
    var params = {
    		userId: datas.userId
        };
	var dataSets ={};

	gf_Transaction("RETRIEVE_MAIN_FACTORY_LIST", "/sys/authmgmt/envMng/retrieveMainFactory.xpl", params, dataSets, "f_Callback", true);
}

function cf_Save(){
	var params = {};
	var dataSets = null;

	if(!ds_UserEnvSet.isUpdate() && !ds_MainFactory.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	if(!f_dataCheck()){	//Mandatory Column, Digit Check
		return false;
	}

	dataSets = {
			ds_UserEnvSet : ds_UserEnvSet.getAllData("U")
		  , ds_MainFactory : ds_MainFactory.getAllData("U")
	};
	gf_Transaction("SAVE_INIT_ENV", "/sys/authmgmt/envMng/saveInitEnvMng.xpl", params, dataSets, "f_Callback", true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
	    case "RETRIEVE_LIST":
	    	ds_UserEnvSet.setAllData(resultData.ds_UserEnvSet);
	    	ds_UserEnvSet.setPosition(0);
	        break;

	    case "RETRIEVE_MAIN_FACTORY_LIST":
	    	ds_MainFactory.setAllData(resultData.ds_MainFactory);
	    	ds_MainFactory.setPosition(0);
	        break;

        case "SAVE_INIT_ENV":
        	gf_AlertMsg('재 로그인시 반영됩니다.') ;
        	gf_SetCookie('loclCd', ds_UserEnvSet.get(0,"loclCd"));
	    	self.close();
			break;
        default :
            break;
    }
}

function f_dataCheck(){
	return true ;
}