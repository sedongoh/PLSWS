var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_EQ0101Detail = new DataSet([]);

var ds_assetMng  = new DataSet(["code", "value"]);
var ds_plantCode     = new DataSet(["code", "value"]);
var ds_factoryCode     = new DataSet(["code", "value"]);
var ds_eqGrd     = new DataSet(["code", "value"]);
var ds_eqSts      = new DataSet(["code", "value"]);
var ds_useYn      = new DataSet(["code", "value"]);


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
	ds_EQ0101Detail.bind(eq0101Form);

	ds_assetMng.bind($("#assetMng")[0], {val: "code", text: "value"});
	ds_plantCode.bind($("#plantCode")[0], {val: "code", text: "value"});
	ds_factoryCode.bind($("#factoryCode")[0], {val: "code", text: "value"});
	ds_eqGrd.bind($("#eqGrd")[0], {val: "code", text: "value"});
	ds_eqSts.bind($("#eqSts")[0], {val: "code", text: "value"});
//	ds_useYn.bind($("#useYn")[0], {val: "code", text: "value"});

}

function cf_SetEventListener() {
    $("#btnClose").on("click", function () {
        self.close();
    });
}

function cf_InitForm() {
   cf_RetrieveEQ0101Detail();

   gf_GetCommCds("TARGET_YN",  ds_assetMng);
   gf_GetCommCds("PLANT_CODE",  ds_plantCode);
   gf_GetCommCds("FACTORY_CODE",  ds_factoryCode);
   gf_GetCommCds("EQ_GRD",  ds_eqGrd);
   gf_GetCommCds("EQ_STS",  ds_eqSts);
   gf_GetCommCds("USE_YN",  ds_useYn);

}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
    	case "RETRIEVE_EQ0101DETAIL":
    		ds_EQ0101Detail.setAllData(resultData.ds_EQ0101Detail);

    		break;
        default :
            break;
    }
}

function cf_RetrieveEQ0101Detail(){
	var params = {
			eqRevSeq : datas.dutyNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ0101DETAIL", "/pw/eq/retrieveEQ0101Detail.xpl", params, dataSets, "f_Callback", true);
}



