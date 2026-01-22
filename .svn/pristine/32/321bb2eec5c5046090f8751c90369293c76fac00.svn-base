var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_BudgetAccountList = new DataSet(["plantCode", "moveTp", "moveTpNm", "materialTp", "materialTpNm", "glAccountNo", "glAccountNm", "useYn"]);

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
	budgetAccountList = new ax5.ui.grid({
        target: $('#budgetAccountList'),
        fixedWidth: true,
        columns: [
                  {key: "glAccountNo", label: "계정번호", width: 150, align: "center"},
                  {key: "glAccountNm", label: "계정명", width: 300, align: "left"},
                  {key: "materialTp", label: "자재유형", width: 100, align: "center"},
                  {key: "materialTpNm", label: "자재유형명", width: 300, align: "left"},
                  {key: "moveTp", label: "이동유형", width: 100, align: "center"},
                  {key: "moveTpNm", label: "이동유형명", width: 300, align: "left"},
                  {key: "plantCode", label: "사업부코드", hidden : true}
        ]
	});
}

function cf_SetBinding() {
	ds_BudgetAccountList.bind(budgetAccountList);
}

function cf_SetEventListener() {
	budgetAccountList.setEvents({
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

    $("#btnClose").on("click", function () {
        self.close();
    });

    $("#btnRetrieve").on("click", function () {
    	cf_FindData();
    });
}

function cf_InitForm() {
    $("#fmaterialTp").val(datas.materialTp);
    $("#fmaterialTpNm").val(datas.materialTpNm);

    $("#btnRetrieve").trigger("click");


}

function cf_FindData(){
    var params = {
    		 fmaterialTp: $("#fmaterialTp").val()
    	   , fmaterialTpNm: $("#fmaterialTpNm").val()
        };
        gf_Transaction("SELECT_DATA", "/pw/pt/retrieveBudgetAccountList.xpl", params, {}, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_BudgetAccountList.setAllData(resultData.ds_BudgetAccountList);

            break;
        default :
            break;
    }
}
