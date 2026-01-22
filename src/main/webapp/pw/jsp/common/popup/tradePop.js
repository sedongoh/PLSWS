var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_TradePoupList = new DataSet(["tradeDiv", "tradeDivNm", "tradeCd", "tradeNm", "presidentNm", "businessNo"]);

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
	tradePopupGrid = new ax5.ui.grid({
        target: $('#tradePopupGrid'),
        fixedWidth: true,
        columns: [
                  {key: "tradeDivNm", label: "업체구분", width: 150, align: "center"},
                  {key: "tradeCd", label: "업체코드", width: 150, align: "center"},
                  {key: "tradeNm", label: "업체명", width: 300, align: "left"},
                  {key: "presidentNm", label: "대표자명", width: 200, align: "left"},
                  {key: "businessNo", label: "사업자번호", width: 300, align: "left"}
        ]
	});
}

function cf_SetBinding() {
	ds_TradePoupList.bind(tradePopupGrid);
}

function cf_SetEventListener() {
	tradePopupGrid.setEvents({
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
    	  , tradeDivS : datas.tradeDivS
        };
        gf_Transaction("SELECT_DATA", "/pw/co/retrieveTradeListPopup.xpl", params, {}, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_TradePoupList.setAllData(resultData.ds_TradePoupList);
            break;
        default :
            break;
    }
}
