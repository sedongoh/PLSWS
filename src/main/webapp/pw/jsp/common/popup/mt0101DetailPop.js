var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;


var ds_MT0101Detail = new DataSet([]);

var ds_woGrd   = new DataSet(["code", "value"]);
var ds_calCd   = new DataSet(["code", "value"]);
var ds_priorCd   = new DataSet(["code", "value"]);
var ds_pmTp   = new DataSet(["code", "value"]);
var ds_dayWeek   = new DataSet(["code", "value"]);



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
	ds_MT0101Detail.bind(mt0101Form);

	ds_woGrd.bind($("#woGrd")[0], {val: "code", text: "value"});
	ds_calCd.bind($("#calCd")[0], {val: "code", text: "value"});
	ds_priorCd.bind($("#priorCd")[0], {val: "code", text: "value"});
	ds_pmTp.bind($("#pmTp")[0], {val: "code", text: "value"});
	ds_dayWeek.bind($("#dayWeek")[0], {val: "code", text: "value"});
}

function cf_SetEventListener() {
    $("#btnClose").on("click", function () {
        self.close();
    });
}

function cf_InitForm() {
	var CONST_FILTER_EMPTY = {code: "", value: ""};

   gf_GetCommCds("WO_GRD",  ds_woGrd);
   gf_GetCommCds("PRIOR_CD",  ds_priorCd);
   gf_GetCommCds("PM_TP",  ds_pmTp);
   gf_GetCommCds("WEEK_CD",  ds_dayWeek);

   ajax(CONST.CALENDER, {}, function (_data) {
        var _dataResult = _data["ds_Calender"];
        _dataResult.forEach(function (obj) {
        	ds_calCd.add(obj);
        });
        ds_calCd.setPosition(0);
    });

    ds_calCd.insert(0, CONST_FILTER_EMPTY);

    cf_RetrieveMT0101Detail();


}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
    	case "RETRIEVE_MT0101DETAIL":
    		ds_MT0101Detail.setAllData(resultData.ds_MT0101Detail);

    		break;
        default :
            break;
    }
}

function cf_RetrieveMT0101Detail(){
	var params = {
			pmRevSeq : datas.dutyNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_MT0101DETAIL", "/pw/af/retrieveMT0101Detail.xpl", params, dataSets, "f_Callback", true);
}



