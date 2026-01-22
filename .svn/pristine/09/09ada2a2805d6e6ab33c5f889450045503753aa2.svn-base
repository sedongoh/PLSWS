var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_IN0101Info = new DataSet(["companyCd", "chkNo", "cycleTp","cycleCd", "dayWeek", "chkStdMd", "chkRevNo", "loginId"]);
var ds_UserList = new DataSet(["companyCd", "chkNo","userSeq", "userId", "userNm"]);
var ds_CycleTp = new DataSet([ "code", "value", "refCd1" ]); // 주기유형

var ds_CycleCd = new DataSet([ "code", "value", "refCd1" ]); // 주기유형
var ds_WeekCd = new DataSet([ "code", "value" ]); // 요일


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
	userList = new ax5.ui.grid({
        target: $('#userList'),
        fixedWidth: true,
        columns: [
                  {key: "userId", label: "담당자사번", width: 150, align: "center", formatter: "textButton", sortable: true , sortSeq: "" }
                 ,{key: "userNm", label: "담당자명", width: 300, align: "left", sortable: true, sortSeq: "" },
        ]
	});

	$("#chkStdMd").ax5picker({direction: "top", content: {type: 'date'}});
}

function cf_SetBinding() {

	ds_IN0101Info.bind($("#infoForm")[0]);
	ds_UserList.bind(userList);
	ds_CycleTp.bind($("select[name=cycleTp]")[0], {val: "code", text: "value"});
	ds_CycleCd.bind($("select[name=cycleCd]")[0], {val: "code", text: "value"});
	ds_WeekCd.bind($("select[name=dayWeek]")[0], {val: "code", text: "value"});
}

function cf_SetEventListener() {
	$("#saveBtnSave").click(function(){
		cf_SaveData();
	})

    $("#btnClose").on("click", function () {
        if (!gf_IsNull(v_CallbackFunc)) {
            opener.eval(v_CallbackFunc)();
        }
        self.close();
    });

    $("#userAddRowSave").click(function() {
		if (ds_IN0101Info.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		} else {
			var chkNo = ds_IN0101Info.get(ds_IN0101Info.getPosition(), "chkNo");
		}

		fv_GvSingleData = gf_GetDBSequence("IN0201P_SEQ");

		var row = gf_DataSetAddRow(ds_UserList);

		ds_UserList.set(row, "userSeq", fv_GvSingleData);
		ds_UserList.set(row, "companyCd", datas.companyCd);
		ds_UserList.set(row, "chkNo", chkNo);
	});

	/* Delete Row */
	$("#userDelRowSave").click(function() {
		if (ds_IN0101Info.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		} else {
			gf_DataSetChkDel(ds_UserList);
		}
	});

	/* Cancel */
	$("#userCancelBtnSave").click(function() {
		ds_UserList.reset();
		if (ds_UserList.size() > 0) {
			ds_UserList.setPosition(0);
		}
	});

	userList.setEvents({
		body : {
			onExtendClick : function(obj) {
				if (obj.key == "userId") { // 점검자 팝업

					var datas = {
						userId : ds_IN0101Info.get(0, "loginId")
					};
					var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
						if(ds_UserList.size() > 0) {
							for(var i = 0 ; i < ds_UserList.size(); i++ ) {
								if(ds_UserList.get(i,"userId") == data["userId"]) {
									gf_AlertMsg("bqs.err.dupRegister");
									return false;
								}

							}
						}

						ds_UserList.set(obj.dindex, "userId", data["userId"]);
						ds_UserList.set(obj.dindex, "userNm", data["userNm"]);
					});
				}
			}
		}
	});
}

function cf_InitForm() {
	gf_GetCommCds("CYCLE_TP",  ds_CycleTp, function(){
		ds_CycleTp.filter("refCd1=='EMS'") ;
		ds_CycleTp.insert(0, CONST_FILTER_EMPTY);
	});

	gf_GetCommCds("WEEK_DEGREE", ds_CycleCd, function() {
		ds_CycleCd.insert(0, CONST_FILTER_EMPTY);
	});

	gf_GetCommCds("DAYWEEK", ds_WeekCd, function() {
		ds_WeekCd.insert(0, CONST_FILTER_EMPTY);
	});

	var row = gf_DataSetAddRow(ds_IN0101Info);
	ds_IN0101Info.set(row, "chkNo", datas.chkNo);
	ds_IN0101Info.set(row, "cycleCd", datas.cycleCd);
	ds_IN0101Info.set(row, "cycleTp", datas.cycleTp);
	ds_IN0101Info.set(row, "dayWeek", datas.dayWeek);
	ds_IN0101Info.set(row, "chkStdMd", datas.chkStdMd);
	ds_IN0101Info.set(row, "loginId", datas.loginId);
	ds_IN0101Info.set(row, "companyCd", datas.companyCd);

	cf_RetrieveUserList();


}

function cf_FindData(){
}

function cf_RetrieveUserList(){
	var params = {
		  chkNo : datas.chkNo
		, companyCd : datas.companyCd
	};

    gf_Transaction("SELECT_USER_LIST", "/pw/in/retrieveIN0201PList.xpl", params, {}, f_Callback, true);
}

function cf_SaveData(){
	var dataSets = {
		ds_IN0101Info : ds_IN0101Info.getAllData()
		, ds_UserList   : ds_UserList.getAllData("U")
	};

    gf_Transaction("SAVE_IN0101_CYCLE", "/pw/in/saveIN0101Cycle.xpl", {}, dataSets, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_USER_LIST":
        	ds_UserList.setAllData(resultData.ds_IN0201PList);
        	break;
        case "SAVE_IN0101_CYCLE":
        	ds_IN0101Info.apply();
        	if (!gf_IsNull(v_CallbackFunc)) {
	            opener.eval(v_CallbackFunc)();
	        }
	        self.close();
        	break;
        default :
            break;
    }
}
