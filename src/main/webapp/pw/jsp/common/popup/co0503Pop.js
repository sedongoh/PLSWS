var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_ResultList = new DataSet(["actCd", "actNm"]);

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
	resultList = new ax5.ui.grid({
        target: $('#resultList'),
        fixedWidth: true,
        columns: [
                  {key: "actCd", label: "조치코드", width: 100, align: "center", sortable: true , sortSeq: "" },
                  {key: "actNm", label: "조치명", width: 300, align: "left", sortable: true , sortSeq: "" }
        ]
	});
}

function cf_SetBinding() {
	ds_ResultList.bind(resultList);
}

function cf_SetEventListener() {
	resultList.setEvents({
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

    $("#btnConfirm").on("click", function () {
        if (ds_ResultList.getPosition() == -1) {
            return;
        }

        scCommList.onDblClick({
            item: ds_ResultList.get(ds_ResultList.getPosition())
        });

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
    		fPrntActCd : datas.prntActCd,
    		fActCd : $("#fActCd").val(),
        	fActNm: $("#fActNm").val()
        };
        gf_Transaction("SELECT_DATA", "/pw/co/retrieveCO0503PopupList.xpl", params, {}, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_ResultList.setAllData(resultData.ds_CO0503List);
            break;
        default :
            break;
    }
}
