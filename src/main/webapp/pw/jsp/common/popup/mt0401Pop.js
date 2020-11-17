var ds_MT0401PopList = new DataSet(["maxUseYmd", "maxTotSum", "isModify"]);

var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var lastYmd = "";
var lastAmt = "";

var inputYmd = "";
var inputAmt = "";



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

	$('#useYmd').ax5picker({direction: "top", content: {type: 'date'}});
	$('#lastYmd').ax5picker({direction: "top", content: {type: 'date'}});
	$('#extYmd').ax5picker({direction: "top", content: {type: 'date'}});

}

function cf_SetBinding() {
/*	ds_UnitCdList.bind(unitCdGrid);
	ds_PrntUnitCdList.bind(prntUnitCdGrid);*/
}

function cf_SetEventListener() {
    $("#btnConfirm").on("click", function () {
        if (ds_PrntUnitCdList.getPosition() == -1) {
            return;
        }

    });
    $("#btnClose").on("click", function () {
        if (!gf_IsNull(v_CallbackFunc)) {
            opener.eval(v_CallbackFunc)(true);
        }

        self.close();
    });

    $("#btnRetrieve").on("click", function () {
    	cf_FindData();
    });

	$("input:checkbox[name=useDayModify]").click(function(event) {
		cf_CheckModifyBtn();
	});

	$("#btnSave").on("click", function () {
		if ($("#useDayModify").prop("checked")) { //최근 사용일 수정
 		   if ($("#extYmd").val() != "" && ( $("#lastYmd").val().replace("-", "") <= $("#extYmd").val().replace("-", "") )){
			   gf_AlertMsg("최근 입력일 보다 전 일자로 입력 할수 없습니다.");
			}else {
		      if ($("#lastAmt").val() === "" ){
				     gf_AlertMsg("@은 필수 입력 항목입니다", [gf_FindLang('총 사용량')]);
				  } else {
					 inutYmd = $("#lastYmd").val();
					 inputAmt = $("#lastAmt").val();
				     cf_Save(inutYmd, inputAmt);
 			  }
			}
		} else { //신규입력
			if ($("#lastYmd").val() != "" && ( $("#useYmd").val().replace("-", "") <= $("#lastYmd").val().replace("-", "") )){
				gf_AlertMsg("최근 입력일 보다 전 일자로 입력 할수 없습니다.");
			}else {
		       if ($("#useAmt").val() === "" ){
				      gf_AlertMsg("@은 필수 입력 항목입니다", [gf_FindLang('총 사용량')]);
				   } else {
				      inutYmd = $("#useYmd").val();
					  inputAmt = $("#useAmt").val();
					  cf_Save(inutYmd, inputAmt);
			   }
			}
		}
    });

}

function cf_InitForm() {
	$("#useYmd").datepicker("setDate",new Date());
	cf_RetrieveMT0401Pop();
	cf_CheckModifyBtn();
}

function cf_FindData(){
    var params = {
    		prntUnitCd: $("#prntUnitCd").val(),
    		unitNm: $("#unitNm").val(),
    		unitCd: $("#unitCd").val()
        };

        gf_Transaction("SELECT_DATA", "/pw/common/retrievePrntUnitCdList.xpl", params, {}, f_Callback, true);
}

function cf_CheckModifyBtn(){
	if ($("#useDayModify").prop("checked")) {
		$("#useYmd").prop("disabled", true);
		$("#useAmt").prop("disabled", true);
		$("#lastYmd").prop("disabled", false);
		$("#lastAmt").prop("disabled", false);
		$("#extYmd").prop("disabled", true);
		$("#extAmt").prop("disabled", true);
		$("#useYmd").val("");
		$("#useAmt").val("");
	} else {
		$("#useYmd").prop("disabled", false);
		$("#useAmt").prop("disabled", false);
		$("#lastYmd").prop("disabled", true);
		$("#lastAmt").prop("disabled", true);
		$("#extYmd").prop("disabled", true);
		$("#extAmt").prop("disabled", true);
		$("#lastYmd").val(lastYmd);
		$("#lastAmt").val(lastAmt);
		$("#useYmd").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));
		$("#useAmt").val("");

	}
}

function cf_RetrieveMT0401Pop(){
	var params = {
            eqNo   : datas.eqNo,
            unitCd : datas.unitCd,
            grpYn  : datas.grpYn,
 	        pmNo   : datas.pmNo
	};
	gf_Transaction("RETRIEVE_MT0401POP", "/pw/mt/retrieveMT0401ListPop.xpl", params, {}, f_Callback, true);
}

function cf_Save(inutYmd, inputAmt){
	var params = {
	               eqNo   : datas.eqNo,
	               unitCd : datas.unitCd,
	               grpYn  : datas.grpYn,
	    	       pmNo   : datas.pmNo,
	    	       useYmd : inutYmd,
	    	       totSum : inputAmt
	};

	if ($("#useDayModify").prop("checked")) { //최근 입력일 수정
		gf_Transaction("UPDATE_MT0401POP", "/pw/mt/updateMT0401Pop.xpl", params, {}, f_Callback, true);
	} else {  // 신규저장
		gf_Transaction("SAVE_MT0401POP", "/pw/mt/saveMT0401Pop.xpl", params, {}, f_Callback, true);
	}
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "RETRIEVE_MT0401POP":
        	ds_MT0401PopList.setAllData(resultData.ds_MT0401PopList);

        	if(ds_MT0401PopList.size() != 0){
        		if (ds_MT0401PopList.get(0,"maxUseYmd") != null ){
        			$("#lastYmd").val(ds_MT0401PopList.get(0,"maxUseYmd"));
        		}
        		if (ds_MT0401PopList.get(0,"maxTotSum") != null ){
        			$("#lastAmt").val(ds_MT0401PopList.get(0,"maxTotSum"));
        		}
        		if (ds_MT0401PopList.get(1,"maxUseYmd") != null ){
        			$("#extYmd").val(ds_MT0401PopList.get(1,"maxUseYmd"));
        		}
        		if (ds_MT0401PopList.get(1,"maxTotSum") != null ){
        			$("#extAmt").val(ds_MT0401PopList.get(1,"maxTotSum"));
        		}
        		lastYmd = ds_MT0401PopList.get(0,"maxUseYmd");
        		lastAmt = ds_MT0401PopList.get(0,"maxTotSum");
        	}
        	break;
        case "SAVE_MT0401POP":
            if (!gf_IsNull(v_CallbackFunc)) {
                opener.eval(v_CallbackFunc)(true);
            }
        	self.close();
            break;
        case "UPDATE_MT0401POP":
            if (!gf_IsNull(v_CallbackFunc)) {
                opener.eval(v_CallbackFunc)(true);
            }
        	self.close();
        	break;
        default :
            break;
    }
}
