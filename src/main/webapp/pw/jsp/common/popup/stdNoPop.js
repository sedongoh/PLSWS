var v_CallbackName; // callback Function
var v_FstLvlPop = true; // Popup Level
var v_IsModal = false; // Modal Popup

var ds_StNoListGrid1 = new DataSet(["eqTp", "eqTpDesc", "stdNo", "stdNm", "cmmnt"]);
var ds_StNoListGrid2 = new DataSet(["seqNo", "workNm", "cmmnt", "stdJobNo", "stdNo"]);
var ds_StNoListGrid3 = new DataSet([]);
var ds_StNoListGrid4 = new DataSet([]);

var ds_Craft = new DataSet(["code", "value"]);   //직종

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
	stNoListGrid1 = new ax5.ui.grid({
        target: $('#stNoListGrid1'),
        fixedWidth: true,
        columns: [
                  {key: "eqTpDesc", label: "설비종류", width: 150, align: "left"},
                  {key: "stdNo", label: "작업표준번호", width: 80, align: "center"},
                  {key: "stdNm", label: "작업표준명", width: 200, align: "left"},
                  {key: "cmmnt", label: "비고", width: 150, align: "left"}
        ]
	});

	stNoListGrid2 = new ax5.ui.grid({
        target: $('#stNoListGrid2'),
        fixedWidth: true,
        columns: [
                  {key: "seqNo", label: "순번", width: 100, align: "center"},
                  {key: "workNm", label: "작업명", width: 200, align: "left"},
                  {key: "cmmnt", label: "비고", width: 200, align: "left"}
        ]
	});

	stNoListGrid3 = new ax5.ui.grid({
        target: $('#stNoListGrid3'),
        fixedWidth: true,
        columns: [
                  {key: "seqNo", label: "순번", width: "20%", align: "center"},
		          {key: "workUserId", label: "업체코드", width: 80, align: "center", hidden: true},
		          {key: "workUserNm", label: "업체명", width: "35%", align: "left"},
                  {key: "workHour", label: "작업시간", width: "20%", align: "right"},
		          {key: "userCost", label: "금액", width: "25%", align: "right"}
        ]
	});

	stNoListGrid4 = new ax5.ui.grid({
        target: $('#stNoListGrid4'),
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
	ds_StNoListGrid1.bind(stNoListGrid1);
	ds_StNoListGrid2.bind(stNoListGrid2);
	ds_StNoListGrid3.bind(stNoListGrid3);
	ds_StNoListGrid4.bind(stNoListGrid4);
}

function cf_SetEventListener() {

	stNoListGrid1.setEvents({
        body: {
            onDblClick: function (obj) {
                if (!gf_IsNull(v_CallbackFunc)) {
                    opener.eval(v_CallbackFunc)(obj.item);
                }
                self.close();
            },
			onRowChanged: function(obj){
				   if ( obj.dindex > -1) {
					   cf_RetrieveStNo2(obj.item.stdNo);
					   cf_RetrieveStNo3(obj.item.stdNo);
					   cf_RetrieveStNo4(obj.item.stdNo);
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
        if (ds_StNoListGrid1.getPosition() == -1) {
            return;
        }

        stNoListGrid1.onDblClick({
        	item: ds_StNoListGrid1.get(ds_StNoListGrid1.getPosition())
        });

    });
    $("#btnClose").on("click", function () {
        self.close();
    });

    $("#btnRetrieve").on("click", function () {
    	cf_FindData();
    });

    $("#feqNoBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
				eqNo : ds_WO0101List.get(position,"eqNo")
			  , revNo : datas.revNo
			  , companyCd : datas.companyCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["itemNo"]);
        	$("#feqNoDesc").val(data["eqNm"]);
		});
	});

    //상세정보 설비종류 버튼 이벤트
	$("#feqTpBtn").on("click",function(event){

			event.preventDefault();
	    	var params = {
	    			fEqTpNm : $("#fEqTpNm").val()
				  , companyCd : datas.companyCd
			};

			var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
        			$("#fEqTp").val(data.clsCd);
        			$("#fEqTpNm").val(data.clsNm);
        		});

	});
}

function cf_InitForm() {

	if(datas.stdNo != '') {
		$("#fstdNo").val(datas.stdNo);
	} else {
		$("#fEqTp").val(datas.fEqTp);
		$("#fEqTpNm").val(datas.fEqTpNm);
	}

    gf_GetCommCds("OCCPT_CD", ds_Craft, function () {
    	ds_Craft.insert(0, CONST_FILTER_EMPTY);
    });

    cf_FindData();
}

function cf_FindData(){
	var params = {
	   fstdNo : $("#fstdNo").val(),
	   companyCd : datas.companyCd,
	   fitemNo : $("#feqNo").val(),
	   fstdNm : $("#fstdNm").val(),
	   fEqTp : $("#fEqTp").val()
	};

    gf_Transaction("SELECT_DATA", "/pw/mt/retrieveStNo1.xpl", params, {}, f_Callback, true);
}

function cf_RetrieveStNo2(stdNo){
	var params = {
		companyCd : datas.companyCd,
		stdNo : stdNo
	};
	gf_Transaction("SELECT_DATA2", "/pw/mt/retrieveStNo2.xpl", params, {}, f_Callback, true);
}

function cf_RetrieveStNo3(stdNo){
	var params = {
		companyCd : datas.companyCd,
		stdNo : stdNo
	};
	gf_Transaction("SELECT_DATA3", "/pw/mt/retrieveStNo3.xpl", params, {}, f_Callback, true);
}

function cf_RetrieveStNo4(stdNo){
	var params = {
		companyCd : datas.companyCd,
		stdNo : stdNo
	};
	gf_Transaction("SELECT_DATA4", "/pw/mt/retrieveStNo4.xpl", params, {}, f_Callback, true);
}


function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_StNoListGrid1.setAllData(resultData.ds_StNoListGrid1);
        	ds_StNoListGrid2.clear();
            if (ds_StNoListGrid1.size() > 0) {
            	ds_StNoListGrid1.setPosition(0);
            }
            break;
        case "SELECT_DATA2":
        	ds_StNoListGrid2.setAllData(resultData.ds_StNoListGrid2);
            break;
        case "SELECT_DATA3":
        	ds_StNoListGrid3.setAllData(resultData.ds_StNoListGrid3);
            break;
        case "SELECT_DATA4":
        	ds_StNoListGrid4.setAllData(resultData.ds_StNoListGrid4);
            break;
        default :
            break;
    }
}
