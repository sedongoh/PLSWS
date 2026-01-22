var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_planYmdList = new DataSet(["companyCd", "planStartYmd", "planEndYmd","pmNo", "woSts","woNo", "startYmd", "endYmd", "pmSchdlNo"]);

var ds_WoSts = new DataSet(["code", "value"]);   //작업상태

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
	planYmdListGrid = new ax5.ui.grid({
        target: $('#planYmdListGrid'),
        fixedWidth: false,
        columns: [
                  {key: "planStartYmd", label: "계획시작일자", width: 100, align: "center", editor: {type:"date"},
	                    config: {
	                        parse: "yy-mm-dd",
	                        format: "yy-mm-dd"
	                    }
                  },
                  {key: "planEndYmd", label: "계획종료일자", width: 100, align: "center", editor: {type:"date"},
	                    config: {
	                        parse: "yy-mm-dd",
	                        format: "yy-mm-dd"
	                    }
                  },
                  {key: "woNo", label: " W/O No", width: 80, align: "center"},
                  {key: "woSts", label: "작업상태", width: 100, align: "center", formatter:{type:"select"},
                	  config:{
                		  columnKeys:{
                			  optionValue:"code",
                			  optionText:"value"
                		  },
                		  options: ds_WoSts
                	  }
                  },
                  {key: "startYmd", label: "작업시작일자", width: 100, align: "center"},
                  {key: "endYmd", label: "작업종료일자", width: 100, align: "center"}
        ]
	});
}

function cf_SetBinding() {
	ds_planYmdList.bind(planYmdListGrid);
}

function cf_SetEventListener() {
	$("#cancelBtnSave").click(function() {
		ds_planYmdList.reset();
		if (ds_planYmdList.size() > 0)
			ds_planYmdList.setPosition(0);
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
    	var selectRows = ds_planYmdList.getSelectedRows();
    	var delYn = "Y";

    	for(var i = 0; i< selectRows.length; i++){
    		var row = selectRows[i];
    		if ( ds_planYmdList.get(row,"woNo") != "" ){
    		   gf_AlertMsg('발행된 W/O 일정은 삭제 할 수 없습니다.') ;
    		   delYn = "N";
    		   break;
    		}
    	}

    	if(delYn == "Y") {
    		ds_planYmdList.removeAtSelectedRows();
    	}
	});

    $("#addBtnSave").on("click", function () {
        var row = gf_DataSetAddRow(ds_planYmdList);
        ds_planYmdList.set(row, "pmNo", datas.pmNo);
    });

    $("#createBtnSave").on("click", function(){
    	var selectRows = ds_planYmdList.getSelectedRows();

    	if( ds_planYmdList.getSelectedRows().length === 0  ){
    		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
    	} else {
    	   for(var i = 0; i< selectRows.length; i++){
    		   var row = selectRows[i];
    		   if ( ds_planYmdList.get(row,"woNo") == "" ){
    			   var startPlanDate = ds_planYmdList.get(row,"planStartYmd");
    			   var endPlanDate   = ds_planYmdList.get(row,"planEndYmd");
    			   var pmSchdlNo     = ds_planYmdList.get(row,"pmSchdlNo");
    			   cf_createWoNo(startPlanDate, endPlanDate, pmSchdlNo);
    		   } else {
    			   gf_ToastMsg('W/O가 존재합니다.', 'primary', 'N') ;
    		   }
    	   }
    	}
    });

}

function cf_InitForm() {
    gf_GetCommCds("WO_STS", ds_WoSts);

    cf_FindData();
}

function cf_FindData(){
    var params = {
    		pmNo : datas.pmNo,
    		companyCd: datas.companyCd,
    		fStartDate: datas.planYmdStart,
    		fEndDate: datas.planYmdEnd
        };

        gf_Transaction("SELECT_DATA", "/pw/mt/retrieveMT0201ListPlan.xpl", params, {}, "f_Callback", true);
}

function cf_createWoNo(startPlanDate, endPlanDate, pmSchdlNo){
    var params = {
    		pmNo : datas.pmNo,
    		companyCd: datas.companyCd,
    		fStartDate: datas.planYmdStart,
    		fEndDate: datas.planYmdEnd,
    		pmSchdlNo: pmSchdlNo
        };

        gf_Transaction("CREATE_MT0201_WONO", "/pw/mt/createMT0201WoNo.xpl", params, {}, "f_Callback", true);
}

function cf_SaveData(){
	if(!ds_planYmdList.isUpdate()){
		gf_ToastMsg('bqs.err.noSaveData', 'danger', 'N') ;
		return false;
	}

	if(!f_dataCheck()){
	   return false;
	}

    var dataSets = {
       ds_planYmdList: ds_planYmdList.getAllData("U")
    };

    gf_Transaction("SAVE_MT0201PLANYMD", "/pw/mt/saveMT0201ListPlanYmd.xpl", {}, dataSets, f_Callback, true);
}

function f_dataCheck(){
	for (var i = 0, length = ds_planYmdList.size(); i < length; i++) {
        if (ds_planYmdList.getStatus(i) === 'NORMAL' || ds_planYmdList.getStatus(i) === 'DELETE'){
            continue;
        }

        if( ds_planYmdList.get(i, "planStartYmd") == "" || ds_planYmdList.get(i, "planEndYmd") == ""){
        	gf_ToastMsg("계획시작일자 및 종료일자를 확인해 주십시오.", 'danger', 'Y') ;
            return false;
        }

        if ( ds_planYmdList.get(i, "planStartYmd") > ds_planYmdList.get(i, "planEndYmd") ){
        	gf_ToastMsg("계획시작일자 및 종료일자를 확인해 주십시오.", 'danger', 'Y') ;
            return false;
        }
	}

	return true;
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_planYmdList.setAllData(resultData.ds_MT0201ListPlan);
            break;
        case "SAVE_MT0201PLANYMD":
        	ds_planYmdList.apply();
        	cf_FindData();
    		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
        	break;
        case "CREATE_MT0201_WONO":
        	ds_planYmdList.setAllData(resultData.ds_MT0201ListWoNo);
        	break;
        default :
            break;
    }
}
