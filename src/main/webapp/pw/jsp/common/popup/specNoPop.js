var v_CallbackName; // callback Function
var v_FstLvlPop = true; // Popup Level
var v_IsModal = false; // Modal Popup

/*Code Group Dataset, Dataset common code */
var ds_StdSpecList = new DataSet(["specNo", "specNm", "eqTp", "eqTpNm"]);
var ds_SpecItemList = new DataSet(["seqNo","specDesc", "specNo", "specDtlNo"]);

var v_specNo = "";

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
	if ( datas.specDivS == 'JI') {
		tmpEqTpNm = "치공구종류";
		tmpEqTp   = "치공구종류코드";
	}else if ( datas.specDivS != 'JI'){
		tmpEqTpNm = "설비종류";
		tmpEqTp   = "설비종류코드";
	}


	//Code group list Grid
	stdSpecList = new ax5.ui.grid({
        target: $('#stdSpecList'),
        fixedWidth: true,

        columns: [
                {key: "specNo", label: "스펙번호", width: 100, align: "center", sortable:true},
        		{key: "specNm", label: "스펙명", width: 150, align: "center", sortable:true},
        		{key: "eqTpNm", label: tmpEqTpNm, width: 150, align: "center", sortable:true},
        		{key: "eqTp", label: tmpEqTp, hidden:true}
        ]
	});

    //Code list Grid
	specItemList = new ax5.ui.grid({
        target: $('#specItemList'),
        columns: [
                {key: "seqNo", label: "순번", width: 100, align: "center", sortable:true},
                {key: "specNo", label: "스펙번호", width: 100, align: "center", sortable:true},
                {key: "specDtlNo", label: "스펙상세번호", width: 100, align: "center", sortable:true},
                {key: "specDesc", label: "항목", width: 300, align: "left", sortable:true}
        ]
	});
}

function cf_SetBinding() {
	ds_StdSpecList.bind(stdSpecList);
	ds_SpecItemList.bind(specItemList);
}

function cf_SetEventListener() {

	stdSpecList.setEvents({
        body: {
			onDblClick: function (obj) {
				if (!gf_IsNull(v_CallbackFunc)) {
					opener.eval(v_CallbackFunc)(obj.item);
                }
				self.close();
            },
			onRowChanged: function(obj){
				ds_SpecItemList.clear() ;
				if ( obj.dindex > -1) {
					v_specNo = obj.item.specNo ;
					cf_RetrieveSpecItemList(v_specNo);
				}
		    }
        }
    });

    $("#searchForm").on("submit", function () {
		return false;
    }).delegate("input", "keypress", function (e) {
        var code = e.keyCode ? e.keyCode : e.which;
        if (code.toString() === '13')
			cf_RetrieveStdSpecList();
    });

    $("#btnClose").on("click", function () {
        self.close();
    });

    $("#btnRetrieve").on("click", function () {
    	cf_RetrieveStdSpecList();
    });

}

function cf_InitForm() {
    cf_RetrieveStdSpecList();
}

function cf_RetrieveStdSpecList(){
	var params = {
	   revNo : datas.revNo,
	   specDivS : datas.specDivS,
	   eqTp : $("#feqTp").val(),
	   specNo : $("#fspecNo").val(),
	   specNm : $("#fspecNm").val()
	};

    gf_Transaction("RETRIEVE_STD_SPEC", "/pw/co/retrieveStdSpecList.xpl", params, {}, f_Callback, true);
}

function cf_RetrieveSpecItemList(){
	var params = {
			specNo : v_specNo
	};
	gf_Transaction("RETRIEVE_SPEC_ITEM", "/pw/co/retrieveSpecItemList.xpl", params, {}, f_Callback, true);
}


function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "RETRIEVE_STD_SPEC":
        	ds_StdSpecList.clear();
        	ds_StdSpecList.setAllData(resultData.ds_StdSpecList);
            if (ds_StdSpecList.size() > 0) {
            	ds_StdSpecList.setPosition(0);
            }
            break;
        case "RETRIEVE_SPEC_ITEM":
        	ds_SpecItemList.setAllData(resultData.ds_SpecItemList);
            break;
        default :
            break;
    }
}
