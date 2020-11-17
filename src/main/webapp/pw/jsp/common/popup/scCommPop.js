var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_ScCommList = new DataSet(["commCd", "commCdNm"]);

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
	scCommGrid = new ax5.ui.grid({
        target: $('#scCommGrid'),
        fixedWidth: true,
        columns: [
                  {key: "commCd", label: "코드", width: 100, align: "center"},
                  {key: "commCdNm", label: "코드명", width: 300, align: "left"}
        ]
	});
}

function cf_SetBinding() {
	ds_ScCommList.bind(scCommGrid);
}

function cf_SetEventListener() {
	scCommGrid.setEvents({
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
        if (ds_ScCommList.getPosition() == -1) {
            return;
        }

        scCommList.onDblClick({
            item: ds_ScCommList.get(ds_ScCommList.getPosition())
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
	$("#commCdNm").val(datas.commCdNm);
    $("#btnRetrieve").trigger("click");
}

function cf_FindData(){
    var params = {
    		commGrpCd : datas.commGrpCd,
        	commCd: $("#commCd").val(),
        	commCdNm: $("#commCdNm").val()
        };
        gf_Transaction("SELECT_DATA", "/pw/common/retrieveScComm.xpl", params, {}, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_ScCommList.setAllData(resultData.ds_PopupResult);
            break;
        default :
            break;
    }
}
