var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;
var v_msg;

var ds_ApprGridList = new DataSet(["seqNo", "flowNo", "flowDtlNo", "apprDiv", "userId", "flowUserInfo"]);

var ds_ApprLine = new DataSet(["flowNo", "title", "flowTp"]); //결재라인
var ds_ApprDiv = new DataSet(["code", "value"]); //결재구분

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

    cf_FlowTp();
}

function cf_SetComponents() {
	apprGrid = new ax5.ui.grid({
        target: $('#apprGrid'),
        fixedWidth: true,
        columns: [
                  {key: "seqNo", label: "순번", width: 100, align: "center"},
                  {key: "apprDiv", label: "결재구분", width: 100, align: "left", editor: { type:"select"},
		            	config: {
		                    columnKeys: {
		                    optionValue: "code",
		                    optionText: "value"
		                },
		                options: ds_ApprDiv}
                  },
                  {key: "flowUserInfo", label: "결재자정보", width: 300, align: "left"}
        ]
	});
}

function cf_SetBinding() {
	ds_ApprGridList.bind(apprGrid);

	ds_ApprLine.bind($("#apprLine")[0], {val: "flowNo", text: "title"});
}

function cf_SetEventListener() {
	apprGrid.setEvents({
        body: {
			onRowChanged: function(rowId, status, e){
				rowNum = rowId.dindex ;
	    	}
        }
    });

    $("#btnClose").on("click", function () {
        self.close();
    });

	$("input:radio[name=flowTp]").click(function(event) {
	   cf_FlowTp();
	});

	$("#apprLine").change(function(){
		cf_ApprLineSelect();
    });

	$("#btnConfirm").on("click", function () {
        if (!gf_IsNull(v_CallbackFunc)) {
            opener.eval(v_CallbackFunc)($("#apprLine").val());
        }
    	self.close();
	});
}

function cf_InitForm() {
	v_CallbackFunc = gf_IsNull(datas.callbackFunc) ? "" : datas.callbackFunc;

	ds_ApprLine.insert(0, {
		flowNo: "",
		title : ""
	});

    gf_GetCommCds("APPR_DIV", ds_ApprDiv);

}

function cf_FlowTp(){
	ds_ApprGridList.clear();
	if ($("input:radio[name=flowTp]:checked").val() == "U") {
		cf_RetrieveApprList("U");
	} else if($("input:radio[name=flowTp]:checked").val() == "D") {
		cf_RetrieveApprList("D");
	}
}

function cf_RetrieveApprList(flowTp){

	var params = {
			flowTp : flowTp,
			flowTp : datas.companyCd,
			orgCd  : gv_orgCd,
			userId : gv_userId
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_AF_FLOW", "/pw/af/retrieveAF0401Flow.xpl", params, dataSets, "f_Callback", true);
}

function cf_ApprLineSelect(){
	var params = {
		flowNo : $("#apprLine").val()
	};

	var dataSets = {

	};

	gf_Transaction("RETRIEVE_AF_LINE", "/pw/af/retrieveAF0401Line.xpl", params, dataSets, "f_Callback", true);
}

function cf_ApprConfirm(){
	if(!gf_Validate("required", $("#title").val(), "")){
		gf_ToastMsg("bqs.err.required", 'danger', 'Y', [gf_FindLang('제목')]) ;
    }

	if( ds_ApprGridList.size() === 0){
		gf_ToastMsg('결재라인을 지정해 주시기 바랍니다.', 'danger', 'Y') ;
	}

	if (!gf_ConfirmMsg("결재처리 하시겠습니까?")) {
        return false;
	}

	var params = {
			apprNo  : $("#apprNo").val(),
	        title   : $("#title").val(),
	        apprTp  : $("#apprTp").val(),
	        apprSts : $("#apprSts").val(),
			dutyNo  : $("#docNo").val(),
			cmmnt   : $("#cmmnt").val(),
			dutyNo  : $("#dutyNo").val()
	};
	var dataSets ={
			ds_ApprGridList : ds_ApprGridList.getAllData("U")
	};

	gf_Transaction("SAVE_APPR_REQ", "/sys/userMgmt/apprReq/saveApprReq.xpl", params, dataSets, "f_Callback", true);
}


function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "RETRIEVE_AF_FLOW":
        	ds_ApprLine.clear();
        	var _dataResult = resultData["ds_AF0401Flow"];
    		if (_dataResult) {
    		       _dataResult.forEach(function(obj) {
    		    	   ds_ApprLine.add(obj);
    		       })
    		}

    		ds_ApprLine.insert(0, { flowNo: "" ,title : "" });

    		ds_ApprLine.setPosition(0);


        	break;
        case "RETRIEVE_AF_LINE":
        	ds_ApprGridList.clear();
        	ds_ApprGridList.setAllData(resultData.ds_AF0401Line);
	  		//gf_SetSort(ds_ApprGridList) ;
	  		if (ds_ApprGridList.size() > 0) {
	  			ds_ApprGridList.setPosition(0);
	        }
			break;
        case "SAVE_APPR_REQ":
        	if (resultData.success) {
        		gf_ToastMsg(resultData.success, 'danger', 'Y') ;
        	} else {
    	        if (!gf_IsNull(v_CallbackFunc)) {
    	            opener.eval(v_CallbackFunc)($("#apprNo").val());
    	        }
    	    	self.close();
    			break;
        	}
        	break;
        default :
            break;
    }
}
