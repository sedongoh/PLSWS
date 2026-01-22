var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;
var callbackData = [];

var ds_PartSetPopList = new DataSet([ "plantCode", "plantCodeNm", "factoryCode", "factoryCodeNm", "partCd", "partNm", "serialYn", "mngDiv", "unitCost"]);

var ds_PlantCode = new DataSet([ "code", "value" ]); // 사업부코드
var ds_FactoryCode  = new DataSet(["code", "value", "refCd1"]); // 사업장코드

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
	partSetPopupGrid = new ax5.ui.grid({
        target: $('#partSetPopupGrid'),
        fixedWidth: true,
        columns: [
                  {key: "plantCodeNm", label: "사업부명", width: 100, align: "left"},
                  {key: "factoryCodeNm", label: "사업장명", width: 100, align: "left"},
                  {key: "partCd", label: "공구코드", width: 100, align: "left"},
                  {key: "partNm", label: "공구명", width: 200, align: "left"},
                  {key: "serialYn", label: "시리얼유무", width: 100, align: "center"}
        ]
	});
}

function cf_SetBinding() {
	ds_PartSetPopList.bind(partSetPopupGrid);

	ds_PlantCode.bind($("#plantCodeS")[0], {val: "code", text: "value"});
	ds_FactoryCode.bind($("#factoryCodeS")[0], {val: "code", text: "value"});

}

function cf_SetEventListener() {
	partSetPopupGrid.setEvents({
        body: {
            onDblClick: function (obj) {
                if (!gf_IsNull(v_CallbackFunc)) {

                	callbackData.push(obj.item) ;
                	opener.eval(v_CallbackFunc)(callbackData);

                }
                self.close();
            }
        }
    });

    $("#searchForm").on("submit", function () {
        return false;
    }).delegate("input", "keypress", function (e) {
        var code = e.keyCode ? e.keyCode : e.which;
        if (code.toString() === '13')
        	cf_FindData();
    });

    $("#btnClose").on("click", function () {
        self.close();
    });

    $("#btnRetrieve").on("click", function () {
    	cf_FindData();
    });

}

function cf_InitForm() {

    $("#plantCodeS").val(datas.plantCd);
    $('#plantCodeS').multipleSelect({width: 200});

    $("#factoryCodeS").val(datas.factoryCd);
    $('#factoryCodeS').multipleSelect({width: 200});

    gf_GetCommCds("PLANT_CODE",  ds_PlantCode, function(){
		ds_WorkPlace.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("FACTORY_CODE",  ds_FactoryCode, function(){
		ds_InstBusiness.insert(0, {
			code: "",
			value : ""
		});
	});

	$("#plantCodeS").multipleSelect({width: 350});
	$("#factoryCodeS").multipleSelect({width: 350});

	$('.ms-parent').width('100%');
    //$("#btnRetrieve").trigger("click");
}

function cf_FindData(){
	var plantCodeS = gf_MultiSelectParam($("#plantCodeS").val());
	var factoryCodeS = gf_MultiSelectParam($("#factoryCodeS").val());
    var params = {
    		  plantCodeS   : plantCodeS
    		, factoryCodeS : factoryCodeS
    		, partCdS      : $("#partCdS").val()
        };
        gf_Transaction("SELECT_DATA", "/pw/pt/retrievePartSetListPopup.xpl", params, {}, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_PartSetPopList.setAllData(resultData.ds_PartSetPopList);
            break;
        default :
            break;
    }
}
