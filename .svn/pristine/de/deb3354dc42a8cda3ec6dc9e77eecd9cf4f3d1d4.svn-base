var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;
var callbackData = [];

var ds_ItemPopList = new DataSet([ "plantCode", "plantCodeNm", "factoryCode", "factoryCodeNm", "itemId", "itemNm", "itemNmZh", "itemNmEn", "matGrpCd", "matTpCd", "itemSpec", "matUnitCd", "prodStepId", "validDrawNo",
                                  "primaryBandCd", "primaryPlatformCd", "primaryPgmCd", "primaryModelCd", "evalClassCd", "procurementTpCd", "matSymbolCd", "item1", "item2", "item3", "weightUnit",
                                  "oldItemId", "netWeight", "useYn", "remark" ]);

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
	itemPopupGrid = new ax5.ui.grid({
        target: $('#itemPopupGrid'),
        fixedWidth: true,
        columns: [
                  {key: "plantCodeNm", label: "사업부명", width: 150, align: "left"},
                  {key: "factoryCodeNm", label: "사업장명", width: 150, align: "left"},
                  {key: "itemId", label: "제품코드", width: 100, align: "left"},
                  {key: "itemNm", label: "제품명", width: 150, align: "left"}
        ]
	});
}

function cf_SetBinding() {
	ds_ItemPopList.bind(itemPopupGrid);

	ds_PlantCode.bind($("#plantCodeS")[0], {val: "code", text: "value"});
	ds_FactoryCode.bind($("#factoryCodeS")[0], {val: "code", text: "value"});

}

function cf_SetEventListener() {
	itemPopupGrid.setEvents({
        body: {
            onDblClick: function (obj) {
                if (!gf_IsNull(v_CallbackFunc)) {

                	callbackData.push(obj.item) ;
                	opener.eval(v_CallbackFunc)(callbackData);

                }
                self.close();
            },
            onDataChanged : function(obj) {
            	/*
		    		확인 누를 때 중복된 제품인지 체크하는 로직 추가
		    		그리드 더블클릭 할때도 체크
		    	*/
            	for( var i = 0; i < datas.orginData.length; i++ ) {
            		if(datas.orginData[i] ==  obj.item.itemId) {
            			gf_AlertMsg("bqs.err.dupRegister") ;
            			obj.self.select(obj.dindex,{selected:false}) ;
            			break ;
            		}
            	}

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

    $("#btnConfirm").on("click", function () {

    	var row = ds_ItemPopList.getSelectedRows() ;
    	var rowLength = ds_ItemPopList.getSelectedRows().length ;

    	for( var i = 0; i < ds_ItemPopList.getSelectedRows().length ; i++ ) {
    		callbackData.push(ds_ItemPopList.getAllData()[ds_ItemPopList.getSelectedRows()[i]]) ;
    	}

    	if (!gf_IsNull(v_CallbackFunc)) {
            opener.eval(v_CallbackFunc)(callbackData);
        }

        self.close();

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

    $("#btnRetrieve").trigger("click");

}

function cf_FindData(){
	var plantCodeS = gf_MultiSelectParam($("#plantCodeS").val());
	var factoryCodeS = gf_MultiSelectParam($("#factoryCodeS").val());


    var params = {
    		  plantCodeS   : plantCodeS
    		, factoryCodeS : factoryCodeS
    		, itemIdS      : $("#itemIdS").val()
    		, itemNmS      : $("#itemNmS").val()
    		, partCdS      : $("#partCdS").val()
    		, partNmS      : $("#partNmS").val()
        };
        gf_Transaction("SELECT_DATA", "/pw/pt/retrieveItemListPopup.xpl", params, {}, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_ItemPopList.setAllData(resultData.ds_ItemPopList);
            break;
        default :
            break;
    }
}
