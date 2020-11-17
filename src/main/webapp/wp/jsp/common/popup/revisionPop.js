var v_CallbackFunc; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = true; 	//Modal Popup

var ds_RevisionList = new DataSet(["bizCd", "revisionCd", "revisionName", "processTp", "processTpName", "rem"]);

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
	revisionList = new ax5.ui.grid({
        target: $('#revisionList'),
        fixedWidth: true,
        columns: [
                  {key: "revisionCd", label: "리비전코드", width: 300, align: "center"},
                  {key: "revisionName", label: "리비전명", width: 300, align: "left"},
                  {key: "processTpName", label: "공정유형", width: 300, align: "left"},
                  {key: "rem", label: "비고", width: 300, align: "left"}
        ]
	});
}

function cf_SetBinding() {
	ds_RevisionList.bind(revisionList);
}

function cf_SetEventListener() {
	revisionList.setEvents({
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
        if (ds_RevisionList.getPosition() == -1) {
            return;
        }

        revisionList.onDblClick({
            item: ds_RevisionList.get(ds_RevisionList.getPosition())
        });

    });
    $("#btnClose").on("click", function () {
        self.close();
    });
    $("#btnRetrieve").on("click", function () {
        var params = {
        	bizCd: datas.bizCd,
        	revisionCd: $("#revisionCd").val(),
        	revisionName: $("#revisionName").val()
        };
        gf_Transaction("SELECT_MAT", "/wp/common/retrieveRevisionMstrPup.xpl", params, {}, f_Callback, true);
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
        case "SELECT_MAT":
            ds_RevisionList.setAllData(resultData.ds_PopupResult);
            break;
        default :
            break;
    }
}
