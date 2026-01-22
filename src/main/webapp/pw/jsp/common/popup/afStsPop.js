var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;
var v_msg;
var v_confirmFinish = "N" ;

var ds_afStsList = new DataSet(["flowStsNm", "flowTranYn", "apprNo", "title", "apprSts", "apprStsNm", "apprTp", "apprTpNm", "dutyNo", "apprFlowNo","apprYmd", "apprSumitYmd", "flowTran", "apprSeqNo"]);
var ds_afStsListSub = new DataSet(["apprSeqNo", "flowSts", "apprYmd", "apprDiv", "flowUserInfo", "userId", "apprDesc", "apprFlowNo", "flowTran" ]);


$(function () {
    cf_InitParam();
    cf_SetComponents();
    cf_SetEventListener();
    cf_SetBinding();
    cf_InitForm();
    fn_MlangSet();
});

function cf_InitParam() {
    v_CallbackFunc = "f_apprCallBack" ; //gf_IsNull(datas.callbackFunc) ? "" : datas.callbackFunc;
    v_FstLvlPop = gf_IsNull(datas.fstLvlPop) ? v_FstLvlPop : eval(datas.fstLvlPop);
    v_IsModal = gf_IsNull(datas.isModal) ? v_IsModal : eval(datas.isModal);
}

function cf_SetComponents() {
	afStsList = new ax5.ui.grid({
        target: $('#afStsList'),
        columns: [
        	{key: "flowStsNm", label: "처리상태", width: 80, align: "center", sortable: true , sortSeq: "" },
            {key: "flowTranYn", label: "확인여부", width: 80, align: "center", sortable: true , sortSeq: "" , hidden:true},
            {key: "apprNo", label: "결재번호", width: 80, align: "center", sortable: true , sortSeq: "" },
            {key: "title", label: "제목", width: 200, align: "left",  sortable: true , sortSeq: ""},
            {key: "apprStsNm", label: "결재상태", width: 80, align: "center",  sortable: true , sortSeq: ""},
            {key: "apprTpNm", label: "결재종류", width: 100, align: "center",  sortable: true , sortSeq: ""},
            {key: "dutyNo", label: "W/O No", width: 100, align: "center",  sortable: true , sortSeq: ""},
            {key: "apprSumitYmd", label: "확인일자", width: 150, align: "center",  sortable: true , sortSeq: ""},
            {key: "apprYmd", label: "기안일자", width: 150, align: "center",  sortable: true , sortSeq: ""}
        ]
	});


	afStsListSub = new ax5.ui.grid({
		target : $('#afStsListSub'),
		columns : [ {key : "apprSeqNo", label : "순번",width: 80, align : "center", hidden:true },
			        {key : "flowSts", label : "처리상태",width: 100, align : "center" },
			        {key : "apprYmd", label : "결재일시",width: 150, align : "center" },
			        {key : "apprDiv", label : "결재구분",width: 100, align : "center" },
			        {key : "flowUserInfo", label : "결재자정보",width: 150, align : "center" },
			        {key : "apprDesc", label : "결재의견",width: 150, align : "center" }
		          ]});

}

function cf_SetBinding() {
	ds_afStsList.bind(afStsList);
	ds_afStsListSub.bind(afStsListSub);

}

function cf_SetEventListener() {

	afStsList.setEvents({
        body: {
			onRowChanged: function(obj){
				if ( obj.dindex > -1) {
				   cf_RetrieveafStsListSub(obj.item.apprNo);
				}
	    	}
        }
    });

    //문서 그리드 이벤트
	afStsList.setEvents({
		body: {
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				if ( obj.dindex > -1) {
				   cf_RetrieveafStsListSub(obj.item.apprNo);
				}
	    	}
		}
	});


    $("#btnClose").on("click", function () {
        self.close();
    });
}

function cf_InitForm() {
	cf_RetrieveAFStsList();
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "RETRIEVE_AFSTS_LIST":
	  		ds_afStsList.setAllData(resultData.ds_AF0301List);
	  		if (ds_afStsList.size() > 0) {
	  			ds_afStsList.setPosition(0);
	        } else {
	        	ds_afStsListSub.clear();
	        }
            break;
        case "RETRIEVE_AFSTS_LIST_SUB":
        	ds_afStsListSub.setAllData(resultData.ds_AF0301ListSub);
//	  		gf_SetSort(ds_afStsListSub) ;
            break;
        default :
            break;
    }
}

function cf_RetrieveAFStsList(){

	var dutyNo = datas.dutyNo;
	var userId = datas.userId;
	var apprTp = datas.apprTp;
	var companyCd = datas.companyCd;

	var params =  {
		fDutyNo   : dutyNo,
		companyCd   : companyCd,
		apprTp    : apprTp
	}

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_AFSTS_LIST", "/pw/af/retrieveAF0301List.xpl", params, dataSets, "f_Callback", true);
}


function cf_RetrieveafStsListSub(apprNo){

	var params = {
		  apprNo : apprNo
		, companyCd   : datas.companyCd
	};

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_AFSTS_LIST_SUB", "/pw/af/retrieveAF0301SubList.xpl", params, dataSets, "f_Callback", true);

}