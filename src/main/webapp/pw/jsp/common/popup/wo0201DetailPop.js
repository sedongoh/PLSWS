var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;


var ds_WO0201Detail = new DataSet(["eqLine", "woNo", "eqNo", "woTp", "woSts", "reqNo", "reqUserId","planUserId", "planOrgCd", "reqTp", "reqDt", "receiptDt", "woDiv"
, "planTerm", "workUserId", "orgCd", "brokenDt", "workDesc", "cmmnt"]);

var ds_reqTp     = new DataSet(["code", "value"]);
var ds_WoDiv     = new DataSet(["code", "value"]);
var ds_woSts     = new DataSet(["code", "value"]);
var ds_WoTp      = new DataSet(["code", "value"]);


var v_SelectedEqTp;
var v_SelectedLeaf;
var v_CallbackFunc;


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
	ds_WO0201Detail.bind(wo0201Form);

	ds_reqTp.bind($("#reqTp")[0], {val: "code", text: "value"});
	ds_WoDiv.bind($("#woDiv")[0], {val: "code", text: "value"});
	ds_woSts.bind($("#woSts")[0], {val: "code", text: "value"});
	ds_WoTp.bind($("#woTp")[0], {val: "code", text: "value"});
}

function cf_SetEventListener() {
    $("#btnClose").on("click", function () {
        self.close();
    });
}

function cf_InitForm() {
   cf_RetrieveWO0201Detail();

   gf_GetCommCds("REQ_TP",  ds_reqTp);
   gf_GetCommCds("WO_DIV",  ds_WoDiv);
   gf_GetCommCds("WO_STS",  ds_woSts);
   gf_GetCommCds("WO_TP",  ds_WoTp);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
    	case "RETRIEVE_WO0201DETAIL":
    		ds_WO0201Detail.setAllData(resultData.ds_WO0201Detail);

    		break;
        default :
            break;
    }
}

function cf_RetrieveWO0201Detail(){
	var params = {
			woNo : datas.dutyNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WO0201DETAIL", "/pw/wo/retrieveWO0201Detail.xpl", params, dataSets, "f_Callback", true);
}



