var ds_MT0401PopList = new DataSet(["maxUseYmd", "maxTotSum", "isModify"]);

var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;
var tmpStartYmd ;

var ds_RevisionCd = new DataSet(["code", "value", "revYmd"]);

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

	$("#startYmd").ax5picker({direction: "top", content: {type: 'date'}});

}

function cf_SetBinding() {
	ds_RevisionCd.bind($("#oldRevNo")[0], {val: "code", text: "value"});
}

function cf_SetEventListener() {
    $("#btnClose").on("click", function () {
        if (!gf_IsNull(v_CallbackFunc)) {
            opener.eval(v_CallbackFunc)(true);
        }

        self.close();
    });

	$("#btnSave").on("click", function () {
		if ( $("#newRevNm").val() === ""){
			gf_AlertMsg("@은 필수 입력 항목입니다", [gf_FindLang('신규리비전명')]);
		}else{
			cf_save();
		}
    });

	$("#oldRevNo").change(function(){
		var oldRevNo = $("#oldRevNo option:selected").val();
		var row = ds_RevisionCd.find("code", oldRevNo);
		//var selRevYmd = ds_RevisionCd.get(row, "revYmd");
		$("#oldStartYmd").val(ds_RevisionCd.get(row, "revYmd"));

		var oldStartYmd = $("#oldStartYmd").val().replaceAll("-", "");
		var today = ax5.util.date(new Date(),{ return:'yyyyMMdd'});

		if ( today >= oldStartYmd ){
			$("#startYmd").val(ax5.util.date(new Date(),{ add:{d:+1}, return:'yyyy-MM-dd'}));
		} else {
			$("#startYmd").val(ax5.util.date(oldStartYmd,{ add:{d:+1}, return:'yyyy-MM-dd'}));
		}
	});

	$("#startYmd").change(function(){
		var startYmd = $("#startYmd").val().replaceAll("-", "");
		var oldStartYmd = $("#oldStartYmd").val().replaceAll("-", "");

		var row = ds_RevisionCd.find("revYmd", $("#startYmd").val()) ;

		if ( row != -1 ){
			gf_ToastMsg('해당 시작일로 시작되는 리비전이 존재합니다. 다른 시작일로 선택해 주십시오.', 'danger', 'Y');
			$("#startYmd").val(tmpStartYmd);
		} else {
			if ( oldStartYmd >= startYmd ) {
				gf_ToastMsg('신규리비전시작일은 기존리비전시작일보다 같거나 늦을수 없습니다', 'danger', 'Y');
				$("#startYmd").val(tmpStartYmd);

			} else {
				tmpStartYmd = $("#startYmd").val();
			}
		}

	});

}

function cf_InitForm() {
	ajax(CONST.REVISION, {}, function(_data){
		var dataResult = _data["ds_RevisionList"];
		dataResult.forEach(function (obj) {
			ds_RevisionCd.add(obj)
		});
		ds_RevisionCd.setPosition(0);
		$("#oldStartYmd").val(ds_RevisionCd.get(0, "revYmd"));

		var oldStartYmd = $("#oldStartYmd").val().replaceAll("-", "");

		var today = ax5.util.date(new Date(),{ return:'yyyyMMdd'});

		if ( today >= oldStartYmd ){
			$("#startYmd").val(ax5.util.date(new Date(),{ add:{d:+1}, return:'yyyy-MM-dd'}));
		} else {
			$("#startYmd").val(ax5.util.date(oldStartYmd,{ add:{d:+1}, return:'yyyy-MM-dd'}));
		}

		tmpStartYmd = $("#startYmd").val();

		console.log(ds_RevisionCd.getAllData());

	});
}

function cf_save(){
	var params = {
			revNm       : $("#newRevNm").val(),
			revStartYmd : $("#startYmd").val(),
			oldrevNo    : $("#oldRevNo option:selected").val()
	}

	gf_Transaction("SAVE_EQ_REVISON", "/pw/eq/saveRevision.xpl", params, {}, "f_Callback", true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SAVE_EQ_REVISON":
            if (!gf_IsNull(v_CallbackFunc)) {
                opener.eval(v_CallbackFunc)(true);
            }
        	self.close();
            break;
        default :
            break;
    }
}
