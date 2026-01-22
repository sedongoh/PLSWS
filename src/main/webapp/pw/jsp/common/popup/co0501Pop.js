var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_SymptmList = new DataSet(["actCd", "actNm"]);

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
	symptmList = new ax5.ui.grid({
        target: $('#symptmList'),
        fixedWidth: true,
        columns: [
                  {key: "actCd", label: "현상코드", width: 100, align: "center", sortable: true , sortSeq: "" },
                  {key: "actNm", label: "현상명", width: 300, align: "left", sortable: true , sortSeq: "" }
        ]
	});
}

function cf_SetBinding() {
	ds_SymptmList.bind(symptmList);
}

function cf_SetEventListener() {
	symptmList.setEvents({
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
        if (ds_SymptmList.getPosition() == -1) {
            return;
        }

        scCommList.onDblClick({
            item: ds_SymptmList.get(ds_SymptmList.getPosition())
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
    		revNo : datas.revNo,
    		fPrntActCd : datas.prntActCd,
    		fActCd : $("#fActCd").val(),
        	fActNm: $("#fActNm").val()
        };
        gf_Transaction("SELECT_DATA", "/pw/co/retrieveCO0501PopupList.xpl", params, {}, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_SymptmList.setAllData(resultData.ds_CO0501List);
            break;
        default :
            break;
    }
}
