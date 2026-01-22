var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup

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
}

function cf_SetBinding() {
}

function cf_SetEventListener() {
    $("#btnClose").on("click", function () {
        self.close();
    });

	$("#btnSave").on("click", function () {
		var desc = $("#cancelDesc").val() ;
		desc = desc.trim();
		desc = desc.replace(/\n/g, "");

		if(desc.length > 3) {
			if (!gf_IsNull(v_CallbackFunc)) {
	            opener.eval(v_CallbackFunc)($("#cancelDesc").val());
	        }

	        self.close();

		} else {
			gf_AlertMsg("4자리 이상의 취소사유를 입력하세요.");

		}





    });

}

function cf_InitForm() {

	$("#cancelUserId").val(datas.cancelUserId) ;

}

function cf_Save(){
	var params = {
	};

	gf_Transaction("SAVE_MT0401POP", "/pw/mt/saveMT0401Pop.xpl", params, {}, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SAVE_MT0401POP":
            if (!gf_IsNull(v_CallbackFunc)) {
                opener.eval(v_CallbackFunc)(true);
            }
        	self.close();
            break;
        default :
            break;
    }
}
