var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;


var ds_WO0301Detail = new DataSet([]);
var ds_CraftList = new DataSet([]);
var ds_MaterialList = new DataSet([]);
var ds_ResultList = new DataSet([]);

var ds_repairTp  = new DataSet(["code", "value"]);
var ds_reqTp     = new DataSet(["code", "value"]);
var ds_WoDiv     = new DataSet(["code", "value"]);
var ds_ChkRsltCd = new DataSet(["code", "value"]);
var ds_woSts     = new DataSet(["code", "value"]);
var ds_WoTp      = new DataSet(["code", "value"]);
var ds_occptCdDs = new DataSet(["code", "value"]);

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
	apprCraftList = new ax5.ui.grid({
		target : $('#apprCraftList'),
		columns : [ {key : "inOutDivNm", label: "사내/외구분", width: 100, align: "center", sortable:true},
			        {key : "workUserId", label: "작업자", width:100, align: "center", sortable:true},
			        {key : "workUserNm", label : "작업자명",width: 100, align: "center", sortable:true},
			        {key : "workHour", label : "작업시간(분)",width: 100, align: "right", formatter: "money", sortable:true},
			        {key : "userCost", label : "금액",width: 100,  align: "right", formatter: "money", sortable:true},
		          ]});

	apprMaterialList = new ax5.ui.grid({
		target : $('#apprMaterialList'),
		columns : [ {key : "partCd", label : "자재코드",width: 100, align: "center", sortable:true},
			        {key : "partNm", label : "자재명",width: 100, align: "center", sortable:true},
			        {key : "useQty", label : "사용수량",width: 80, align: "right", formatter: "money", sortable:true},
			        {key : "unitCd", label : "단위",width: 70, align: "center", sortable:true},
			        {key : "unitCost", label : "구매단가",width: 80,  align: "right", formatter: "money", sortable:true},
			        {key : "amount", label : "금액",width: 80,  align: "right", formatter: "money", sortable:true},
			        {key : "dispendQty", label : "불출수량",width: 80, align: "right", formatter: "money", sortable:true},
		          ]});


}

function cf_SetBinding() {
	ds_WO0301Detail.bind(wo0301Form);
	ds_CraftList.bind(apprCraftList);
	ds_MaterialList.bind(apprMaterialList);

	ds_repairTp.bind($("#repairTp")[0], {val: "code", text: "value"});
	ds_reqTp.bind($("#reqTp")[0], {val: "code", text: "value"});
	ds_WoDiv.bind($("#woDiv")[0], {val: "code", text: "value"});
	ds_ChkRsltCd.bind($("#fstPprodChk")[0], {val: "code", text: "value"});
	ds_woSts.bind($("#woSts")[0], {val: "code", text: "value"});
	ds_WoTp.bind($("#woTp")[0], {val: "code", text: "value"});
}

function cf_SetEventListener() {
    $("#btnClose").on("click", function () {
        self.close();
    });
}

function cf_InitForm() {
	gf_GetCommCds("REPAIR_TP",  ds_repairTp);
	gf_GetCommCds("REQ_TP",  ds_reqTp);
	gf_GetCommCds("WO_DIV",  ds_WoDiv);
	gf_GetCommCds("CHK_RSLT",  ds_ChkRsltCd);
	gf_GetCommCds("WO_STS",  ds_woSts);
	gf_GetCommCds("WO_TP",  ds_WoTp);
	gf_GetCommCds("OCCPT_CD",  ds_occptCdDs);

	cf_RetrieveWO0301Detail();
	cf_RetrieveCraftList();
	cf_RetrieveMaterialList();

}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
    	case "RETRIEVE_WO0301DETAIL":
    		ds_WO0301Detail.setAllData(resultData.ds_WO0301Detail);

    		break;
    	case "RETRIEVE_WOCRAFT" :
	  		ds_CraftList.setAllData(resultData.ds_CraftList);
			break;
	  	case "RETRIEVE_WOMATERIAL" :
	  		ds_MaterialList.setAllData(resultData.ds_MaterialList);
			break;
        default :
            break;
    }
}

function cf_RetrieveWO0301Detail(){
	var params = {
			woNo : datas.dutyNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WO0301DETAIL", "/pw/wo/retrieveWO0301Detail.xpl", params, dataSets, "f_Callback", true);
}




function cf_RetrieveCraftList(){
	var params = {
			woNo : datas.dutyNo
	};

	gf_Transaction("RETRIEVE_WOCRAFT", "/pw/wo/retrieveWoRCraftList.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveMaterialList(){
	var params = {
			woNo : datas.dutyNo
	};

	gf_Transaction("RETRIEVE_WOMATERIAL", "/pw/wo/retrieveWoRMaterialList.xpl", params, {}, "f_Callback", true);
}
