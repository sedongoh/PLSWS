var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_VendorPoupList = new DataSet([]);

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
	vendorPopupGrid = new ax5.ui.grid({
        target: $('#vendorPopupGrid'),
        fixedWidth: true,
        columns: [
                  {key: "tradeCd", label: "업체코드", width: 150, align: "center"},
                  {key: "tradeNm", label: "업체명", width: 300, align: "left"},
                  {key: "unitCost", label: "단가", width: 100, align: "right"},
                  {key: "currencyCd", label: "통화", width: 100, align: "center"}
        ]
	});
}

function cf_SetBinding() {
	ds_VendorPoupList.bind(vendorPopupGrid);
}

function cf_SetEventListener() {
	vendorPopupGrid.setEvents({
        body: {
            onDblClick: function (obj) {
                if (!gf_IsNull(v_CallbackFunc)) {
                    opener.eval(v_CallbackFunc)(obj.item);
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
    $("#btnRetrieve").trigger("click");
}

function cf_FindData(){
    var params = {
    		tradeNmS: $("#tradeNmS").val()
    	  , partCdS : datas.partCdS
    	  , menuCd : datas.menuCd
        };
        gf_Transaction("SELECT_DATA", "/pw/pt/retrieveVendorListPopup.xpl", params, {}, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_VendorPoupList.setAllData(resultData.ds_VendorPoupList);
            break;
        default :
            break;
    }
}
