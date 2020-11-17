var v_CallbackFunc; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = true; 	//Modal Popup

var ds_ProcessMstrList = new DataSet(["bizCd", "processCd", "processName", "highProcessCd", "processDiv", "processLvl"]);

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
	//중공정 리스트
	processMstrList = new ax5.ui.grid({
        target: $('#processMstrList'),
        fixedWidth: true,
        columns: [
                  {key: "processCd", label: "공정코드", width: 150, align: "center"},
                  {key: "processName", label: "공정명", width: 300, align: "left"}
        ]
	});
}

function cf_SetBinding() {
	ds_ProcessMstrList.bind(processMstrList);
}

function cf_SetEventListener() {
	processMstrList.setEvents({
        body: {
            onDblClick: function (obj) {
                if (!gf_IsNull(v_CallbackFunc)) {
                    opener.eval(v_CallbackFunc)(obj.item);
                }
                self.close();
            }
        }
    });

    $("#btnConfirm").on("click", function () {
        if (ds_ProcessMstrList.getPosition() == -1) {
            return;
        }

        processMstrList.onDblClick({
            item: ds_ProcessMstrList.get(ds_ProcessMstrList.getPosition())
        });

    });
    $("#btnClose").on("click", function () {
        self.close();
    });
    $("#btnRetrieve").on("click", function () {
        var params = {
        	bizCd: datas.bizCd,
        	processCd: $("#processCd").val(),
        	processName: $("#processName").val(),
        	processDiv:datas.processDiv
        };
        gf_Transaction("SELECT_PROCESS", "/wp/common/retrieveProcessMstrPup.xpl", params, {}, f_Callback, true);
    });
}

function cf_InitForm() {
    $("#btnRetrieve").trigger("click");
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_PROCESS":
            ds_ProcessMstrList.setAllData(resultData.ds_PopupResult);
            break;
        default :
            break;
    }
}
