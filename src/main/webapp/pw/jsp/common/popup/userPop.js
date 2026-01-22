var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;
var v_orgCd;

var ds_UserList = new DataSet(["userId", "userNm","orgCd","orgCdNm"]);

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
	userGrid = new ax5.ui.grid({
        target: $('#userGrid'),
        fixedWidth: true,
        columns: [
                  {key: "userId", label: "사용자 ID", width: 150, align: "center"},
                  {key: "userNm", label: "사용자명", width: 300, align: "left"},
                  {key: "orgCdNm", label: "부서", width: 200, align: "left"}
        ]
	});
}

function cf_SetBinding() {
	ds_UserList.bind(userGrid);
}

function cf_SetEventListener() {
	userGrid.setEvents({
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
        if (ds_UserList.getPosition() == -1) {
            return;
        }

        if (!gf_IsNull(v_CallbackFunc)) {
            opener.eval(v_CallbackFunc)(ds_UserList.get(ds_UserList.getPosition()));
        }
        self.close();

    });
    $("#btnClose").on("click", function () {
        self.close();
    });

    $("#btnRetrieve").on("click", function () {
    	cf_FindData();
    });

    $("input:radio[name=userTp]").click(function(event) {
		cf_userTpCheck();
	});
}

function cf_InitForm() {
    cf_userTpCheck();
}

function cf_FindData(){
	if(datas.openDiv == "APPR") {
		v_orgCd = gv_BqsComm.orgCd;
	}
    var params = {
		userId: $("#userId").val(),
		userNm: $("#userNm").val(),
		companyCd : datas.companyCd,
		orgCd : v_orgCd

    };
    gf_Transaction("SELECT_DATA", "/pw/common/retrieveUserList.xpl", params, {}, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_UserList.setAllData(resultData.ds_PopupResult);
            break;
        default :
            break;
    }
}


function cf_userTpCheck(row){
	if($("input:radio[name=userTp]:checked").val() == "T"){
		v_orgCd = gv_BqsComm.orgCd;
	} else{
		v_orgCd = "";
	}

    var params = {
		userId: $("#userId").val(),
		userNm: $("#userNm").val(),
		orgCd : v_orgCd

    };
    gf_Transaction("SELECT_DATA", "/pw/common/retrieveUserList.xpl", params, {}, f_Callback, true);
}