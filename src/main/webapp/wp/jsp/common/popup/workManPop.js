var v_CallbackFunc; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = true; 	//Modal Popup

var ds_WorkManList = new DataSet(["bizCd", "partnerCd", "partnerName", "businessName", "dutyCd", "dutyName", "gradeCd", "gradeName"]);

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
	workManList = new ax5.ui.grid({
        target: $('#workManList'),
        fixedWidth: true,
        columns: [
                  {key: "partnerCd", label: "코드", width: 150, align: "center"},
                  {key: "partnerName", label: "성명명", width: 150, align: "left"},
                  {key: "dutyName", label: "기술분야", width: 300, align: "left"},
                  {key: "gradeName", label: "기술등급", width: 300, align: "left"},
                  {key: "businessName", label: "업체", width: 300, align: "left"}
        ]
	});
}

function cf_SetBinding() {
	ds_WorkManList.bind(workManList);
}

function cf_SetEventListener() {
	workManList.setEvents({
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
        if (ds_WorkManList.getPosition() == -1) {
            return;
        }

        workManList.onDblClick({
            item: ds_WorkManList.get(ds_WorkManList.getPosition())
        });

    });
    $("#btnClose").on("click", function () {
        self.close();
    });
    $("#btnRetrieve").on("click", function () {
        var params = {
        	bizCd: datas.bizCd,
        	partnerCd: $("#partnerCd").val(),
        	partnerName: $("#partnerName").val(),
        	businessName: $("#businessName").val()
        };
        gf_Transaction("SELECT_MAN", "/wp/common/retrieveWorkManPup.xpl", params, {}, f_Callback, true);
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
        case "SELECT_MAN":
            ds_WorkManList.setAllData(resultData.ds_PopupResult);
            break;
        default :
            break;
    }
}
