var v_CallbackName; // callback Function
var v_FstLvlPop = true; // Popup Level
var v_IsModal = false; // Modal Popup

var ds_WoListGrid = new DataSet([]);
var ds_JobListGrid = new DataSet([]);
var ds_CraftListGrid = new DataSet([]);
var ds_MaterialListGrid = new DataSet([]);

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
	woListGrid = new ax5.ui.grid({
        target: $('#woListGrid'),
        fixedWidth: false,
        columns: [
                  {key: "woNo", label: "W/O No", width: 100, align: "center"},
                  {key: "woNm", label: "작업명", width: 150, align: "left"},
                  {key: "woStsNm", label: "작업상태", width: 100, align: "center"},
                  {key: "eqNo", label: "설비번호", width: 100, align: "center"},
                  {key: "woTpNm", label: "작업구분", width: 100, align: "center"},
                  {key: "woGrdNm", label: "작업등급", width: 100, align: "center"},
                  {key: "workCndtNm", label: "작업조건", width: 100, align: "left"},
                  {key: "woKindNm", label: "작업종류", width: 100, align: "center"},
                  {key: "priorNm", label: "우선순위", width: 100, align: "center"},
                  {key: "reqUserId", label: "요청자", width: 100, align: "center"},
                  {key: "planUserDesc", label: "계업자", width: 100, align: "center"},
                  {key: "workUserNm", label: "작업자", width: 100, align: "center"}

        ]
	});

	jobListGrid = new ax5.ui.grid({
        target: $('#jobListGrid'),
        fixedWidth: true,
        columns: [
                  {key: "seqNo", label: "순번", width: 100, align: "center"},
                  {key: "workNm", label: "작업명", width: 200, align: "left"},
                  {key: "cmmnt", label: "비고", width: 200, align: "left"}
        ]
	});

	craftListGrid = new ax5.ui.grid({
        target: $('#craftListGrid'),
        fixedWidth: true,
        columns: [
                  {key: "seqNo", label: "순번", width: "20%", align: "center"},
		          {key: "workUserId", label: "업체코드", width: 80, align: "center", hidden: true},
		          {key: "workUserNm", label: "업체명", width: "35%", align: "left"},
                  {key: "workHour", label: "작업시간", width: "20%", align: "right"},
		          {key: "userCost", label: "금액", width: "25%", align: "right"}
        ]
	});

	materialListGrid = new ax5.ui.grid({
        target: $('#materialListGrid'),
        fixedWidth: true,
        columns: [
                  {key: "seqNo", label: "순번", width: "10%", align: "center"},
                  {key: "partCd", label: "자재코드", width: "15%", align: "center"},
                  {key: "partNm", label: "자재", width: "35%", align: "left"},
                  {key: "unitCd", label: "단위", width: "10%", align: "center"},
                  {key: "useQty", label: "수량", width: "10%", align: "right"},
                  {key: "unitCost", label: "단가", width: "20%", align: "right"}
        ]
	});

}

function cf_SetBinding() {
	ds_WoListGrid.bind(woListGrid);
	ds_JobListGrid.bind(jobListGrid);
	ds_CraftListGrid.bind(craftListGrid);
	ds_MaterialListGrid.bind(materialListGrid);
}

function cf_SetEventListener() {

	woListGrid.setEvents({
        body: {
            onDblClick: function (obj) {
                if (!gf_IsNull(v_CallbackFunc)) {
                    opener.eval(v_CallbackFunc)(obj.item);
                }
                self.close();
            },
			onRowChanged: function(obj){
				   if ( obj.dindex > -1) {
					   cf_RetrieveJobList(obj.item.woNo);
					   cf_RetrieveCraftList(obj.item.woNo);
					   cf_RetrieveMaterialList(obj.item.woNo);
				   }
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
        if (ds_WoListGrid.getPosition() == -1) {
            return;
        }

        woListGrid.onDblClick({
        	item: ds_WoListGrid.get(ds_WoListGrid.getPosition())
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

	if(datas.stdNo != '') {

	} else {

	}

    cf_FindData();
}

function cf_FindData(){
	var fWoSts = gf_MultiSelectParam('YZ');

	var params = {
		 revNo : datas.revNo
		,companyCd : datas.companyCd
		,fwoNo : $("#fwoNo").val()
		,fwoNm : $("#fwoNm").val()
		,fWoSts : fWoSts
	};

    gf_Transaction("SELECT_DATA", "/pw/co/retrieveWoStdPopList.xpl", params, {}, f_Callback, true);
}

function cf_RetrieveJobList(woNo){
	var params = {
		  woNo : woNo
		, companyCd : datas.companyCd
	};
	gf_Transaction("SELECT_DATA2", "/pw/co/retrieveWoJobList.xpl", params, {}, f_Callback, true);
}

function cf_RetrieveCraftList(woNo){
	var params = {
		  woNo : woNo
		, companyCd : datas.companyCd
	};
	gf_Transaction("SELECT_DATA3", "/pw/co/retrieveWoCraftList.xpl", params, {}, f_Callback, true);
}

function cf_RetrieveMaterialList(woNo){
	var params = {
		  woNo : woNo
		, companyCd : datas.companyCd
	};
	gf_Transaction("SELECT_DATA4", "/pw/co/retrieveWoMaterialList.xpl", params, {}, f_Callback, true);
}


function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_WoListGrid.setAllData(resultData.ds_WOStdPopList);
        	ds_JobListGrid.clear();
        	ds_CraftListGrid.clear();
        	ds_MaterialListGrid.clear();
            if (ds_WoListGrid.size() > 0) {
            	ds_WoListGrid.setPosition(0);
            }
            break;
        case "SELECT_DATA2":
        	ds_JobListGrid.setAllData(resultData.ds_JobList);
            break;
        case "SELECT_DATA3":
        	ds_CraftListGrid.setAllData(resultData.ds_CraftList);
            break;
        case "SELECT_DATA4":
        	ds_MaterialListGrid.setAllData(resultData.ds_MaterialList);
            break;
        default :
            break;
    }
}
