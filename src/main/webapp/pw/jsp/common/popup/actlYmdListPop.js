var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_actlYmdList = new DataSet(["weekCnt", "dayWeek","dayWeekDesc","actlYmd", "cmplYmd", "cmmnt", "chkSchdNo", "unchkYn", "chkNo"]);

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
	actlYmdListGrid = new ax5.ui.grid({
        target: $('#actlYmdListGrid'),
        fixedWidth: false,
        columns: [
                  {key: "weekCnt", label: "주차", width: "10%", align: "center", sortable: true , sortSeq: "" },
                  {key: "dayWeekDesc", label: "요일", width: "10%", align: "center", sortable: true , sortSeq: "" },
		          {key : "actlYmd", label : "점검계획일자", width: "20%", align : "center", editor: { type: "date", config: {  parse: "yy-mm-dd", format: "yy-mm-dd"}, disabled: function (){ return this.item.cmplYmd != '';} } , sortable: true , sortSeq: "" },
                  {key: "cmplYmd", label: "점검완료일자", width: "20%", align: "center", sortable: true , sortSeq: "" },
                  {key: "cmmnt", label: "비고", width: "40%", align: "left", sortable: true , sortSeq: "" },
        ]
	});


}

function cf_SetBinding() {
	ds_actlYmdList.bind(actlYmdListGrid);
}

function cf_SetEventListener() {
	$("#cancelBtnSave").click(function() {
		ds_actlYmdList.reset();
		if (ds_actlYmdList.size() > 0)
			ds_actlYmdList.setPosition(0);
	});

	$("#saveBtnSave").click(function(){
		cf_SaveData();
	})

    $("#btnClose").on("click", function () {
        if (!gf_IsNull(v_CallbackFunc)) {
            opener.eval(v_CallbackFunc)();
        }
        self.close();
    });

	$("#delBtnSave").on("click", function (){
    	var selectRows = ds_actlYmdList.getSelectedRows();

    	for(var i = 0; i< selectRows.length; i++){
    		var row = selectRows[i];
    		if ( ds_actlYmdList.get(row,"cmplYmd") == "" ){
    			ds_actlYmdList.removeAtSelectedRows();
    		} else {
    			gf_ToastMsg('점검완료 된 상태입니다.', 'primary', 'N') ;
    		}
    	}
	});

    $("#addBtnSave").on("click", function () {
        var row = gf_DataSetAddRow(ds_actlYmdList);
        ds_actlYmdList.set(row, "chkNo", datas.chkNo);
    });

}

function cf_InitForm() {
    cf_FindData();
}

function cf_FindData(){
    var params = {
    		chkNo : datas.chkNo,
    		companyCd : datas.companyCd,
    		actlYmdStart: datas.actlYmdStart,
    		actlYmdEnd: datas.actlYmdEnd
        };

        gf_Transaction("SELECT_DATA", "/pw/common/retrieveIN0301CmplYmdList.xpl", params, {}, f_Callback, true);
}

function cf_SaveData(){
    var dataSets = {
       ds_actlYmdList: ds_actlYmdList.getAllData("U")
    };

	if(!ds_actlYmdList.isUpdate()){
		gf_ToastMsg('bqs.err.noSaveData', 'danger', 'N') ;
		return false;
	}

    gf_Transaction("SAVE_IN0301ACTLYMD", "/pw/in/saveIN0301ListActlYmd.xpl", {}, dataSets, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_actlYmdList.setAllData(resultData.ds_PopupResult);
            break;
        case "SAVE_IN0301ACTLYMD":
    		gf_AlertMsg('bqs_suc_save') ;
        	ds_actlYmdList.apply();
        	cf_FindData();

        	break;
        default :
            break;
    }
}
