var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_MaterialPoupList = new DataSet([]);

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
	materialPopupList = new ax5.ui.grid({
        target: $('#materialPopupList'),
        fixedWidth: true,
        columns: [
                  {key: "partCd", label: "자재코드", width: 150, align: "center"},
                  {key: "partNm", label: "자재명", width: 300, align: "left"},
                  {key: "ptGroup", label: "자재그룹", width: 200, align: "left"},
                  {key: "unitCost", label: "단가", width: 200, align: "left"},
                  {key: "unitCd", label: "단위", width: 200, align: "left"},
                  {key: "stockQty", label: "재고수량", width: 200, align: "left"},
                  {key: "resvQty", label: "예약수량", width: 300, align: "left"}
        ]
	});
}

function cf_SetBinding() {
	ds_MaterialPoupList.bind(materialPopupList);
}

function cf_SetEventListener() {
	materialPopupList.setEvents({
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
    		materialNmS: $("#materialNmS").val()
        };
        gf_Transaction("SELECT_DATA", "/pw/pt/retrieveMaterialListPopup.xpl", params, {}, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_MaterialPoupList.setAllData(resultData.ds_MaterialPoupList);
            break;
        default :
            break;
    }
}
