var v_CallbackFunc; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = true; 	//Modal Popup

var ds_MaterialList = new DataSet(["bizCd", "materialTp", "materialCd", "materialName", "spec", "unit"]);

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
	materialList = new ax5.ui.grid({
        target: $('#materialList'),
        fixedWidth: true,
        columns: [
                  {key: "materialCd", label: "자재코드", width: 300, align: "center"},
                  {key: "materialName", label: "자재명", width: 300, align: "left"},
                  {key: "spec", label: "규격", width: 300, align: "left"},
                  {key: "unit", label: "단위", width: 300, align: "left"}
        ]
	});
}

function cf_SetBinding() {
	ds_MaterialList.bind(materialList);
}

function cf_SetEventListener() {
	materialList.setEvents({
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
        if (ds_MaterialList.getPosition() == -1) {
            return;
        }

        materialList.onDblClick({
            item: ds_MaterialList.get(ds_MaterialList.getPosition())
        });

    });
    $("#btnClose").on("click", function () {
        self.close();
    });
    $("#btnRetrieve").on("click", function () {
        var params = {
        	bizCd: datas.bizCd,
        	materialCd: $("#materialCd").val(),
        	materialName: $("#materialName").val(),
        	materialTp:datas.materialTp
        };
        gf_Transaction("SELECT_MAT", "/wp/common/retrieveWorkMatPup.xpl", params, {}, f_Callback, true);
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
            ds_MaterialList.setAllData(resultData.ds_PopupResult);
            break;
        default :
            break;
    }
}
