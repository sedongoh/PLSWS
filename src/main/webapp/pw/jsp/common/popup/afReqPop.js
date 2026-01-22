var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;
var v_msg;
var v_confirmFinish = "N" ;

var ds_ApprGridList = new DataSet(["companyCd", "seqNo", "flowNo", "apprDiv", "userId", "flowUserInfo"]);
// var ds_ApprGridList = new DataSet(["seqNo", "apprDiv", "flowUserInfo", "userId"]);
var ds_ReqList = new DataSet(["companyCd", "apprNo", "apprSts", "title", "appYmd", "appUser", "apprTp", "dutyNo", "cmmnt", "reqNo", "compTime", "actionDetail", "userId"]);
var ds_AF0401Flow = new DataSet(["companyCd", "flowNo","title","flowTp", "userId", "orgCd"]);

var ds_ApprSts = new DataSet(["code", "value"]); //결재상태
var ds_ApprTp = new DataSet(["code", "value"]); //결재유형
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
    v_CallbackFunc = "f_apprCallBack" ; //gf_IsNull(datas.callbackFunc) ? "" : datas.callbackFunc;
    v_FstLvlPop = gf_IsNull(datas.fstLvlPop) ? v_FstLvlPop : eval(datas.fstLvlPop);
    v_IsModal = gf_IsNull(datas.isModal) ? v_IsModal : eval(datas.isModal);
}

function cf_SetComponents() {
	reqGrid = new ax5.ui.grid({
        target: $('#reqGrid'),
//        fixedWidth: true,
        columns: [
//                  {key: "apprNo", label: "결재번호", width: 100, align: "center"},
//                  {key: "apprSts", label: "결재상태", width: 100, align: "center"},
                  {key: "dutyNo", label: "문서번호", width: 80, align: "center", sortable: true , sortSeq: "" },
                  {key: "title", label: "제목", width: 200, align: "left", sortable: true , sortSeq: "" },
//                  {key: "appYmd", label: "기안일자", width: 100, align: "center"},
//                  {key: "appUser", label: "기안자", width: 100, align: "center"},
//                  {key: "apprTp", label: "결재종류", width: 100, align: "center"},
                  {key: "cmmnt", label: "내용", width: 300, align: "left", editor: { type:"text"}, sortable: true , sortSeq: "" }
        ]
	});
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
	ds_ReqList.bind(reqGrid);

	ds_ReqList.bind($("#reqForm")[0]);

	ds_ApprSts.bind($("#apprSts")[0], {val: "code", text: "value"});
	ds_ApprTp.bind($("#apprTp")[0], {val: "code", text: "value"});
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

	//점검자
	$("#apprUser").on("click",function(event){
		event.preventDefault();
		var datas = {
			openDiv : "APPR",
			companyCd : datas[0].companyCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			if( ds_ApprGridList.find("userId", data["userId"]) === -1 ){
            	var row = gf_DataSetAddRow(ds_ApprGridList) ;

            	ds_ApprGridList.set(row, "seqNo", row + 1);
            	ds_ApprGridList.set(row, "companyCd", data["companyCd"]);
            	ds_ApprGridList.set(row, "apprDiv", "AP");
            	ds_ApprGridList.set(row, "userId", data["userId"]);
            	ds_ApprGridList.set(row, "flowUserInfo", data["userId"] + " / " + data["userNm"] + " / " + data["orgCdNm"]);
        	} else {
        		gf_ToastMsg('이미 결재라인에 포함되어 있습니다.', 'danger', 'N') ;
        		return false;
        	}
		});
	});

	$("#apprLine").on("click",function(event){

		event.preventDefault();

    	var params = {
		};

		var newWin = gf_PostOpen("/pw/jsp/common/popup/afApprPop.jsp", "afApprPop", "toolbar=no,scrollbars=no,width=500,height=600", '', false     , true  , function(data){

			var params = {
        		  flowNo : data
        		, companyCd : datas[0].companyCd
        	};

        	var dataSets = {

        	};

			gf_Transaction("RETRIEVE_AF_LINE", "/pw/af/retrieveAF0401Line.xpl", params, dataSets, "f_Callback", true);
		});

	});




	//결재요청
	$("#btnConfirm").on("click",function(event){
		cf_ApprConfirm();
	});

	//전결처리요청
	$("#btnSelfConfirm").on("click",function(event){
		cf_ApprSelfConfirm();
	});

	//결재선 삭제
	$("#apprDel").on("click",function(event){
		ds_ApprGridList.removeAtSelectedRows();
	});

	//결재선 초기화
	$("#apprInit").on("click",function(event){
		gf_DataSetCancRow(ds_ApprGridList) ;
		$("#titleDiv").hide();
	});

	/* Add a row to the code as a group. */
	$("#apprMoveUp").click(function(){
		ds_ApprGridList.move(rowNum, rowNum-1);
	});

	/* Add a row to the code as a group. */
	$("#apprMoveDown").click(function(){
		ds_ApprGridList.move(rowNum, rowNum+1);
	});

	// 결재라인저장
	$("#apprLineSave").click(function(){
		if( ds_ApprGridList.size() > 0  ){
			var row = gf_DataSetAddRow(ds_AF0401Flow) ;

			fv_GvSingleData = gf_GetDBSequence("SQFLOW_NO_01");

			ds_AF0401Flow.set(row, "flowNo", fv_GvSingleData);
			ds_AF0401Flow.set(row, "flowTp", "U");
			ds_AF0401Flow.set(row, "userId", datas[0].userId );
			ds_AF0401Flow.set(row, "orgCd", datas[0].orgCd );

			$("#titleDiv").show();
    	} else {
    		gf_ToastMsg('지정된 결재선이 없습니다.', 'danger', 'N') ;
    		return false;
    	}

	});

	$("#lineBtnSave").click(function(){
		cf_SaveApprLine();
	});


}

function cf_InitForm() {
	ds_ReqList.setAllData(datas);		//파라메타로 받은 자료를 dataset에 넣기 (파라메터는 jsp 파일 참조 - var datas = ${param.datas};)

	if ( datas[0].apprTp == "JTR" || datas[0].apprTp == "PT2401") {
		$("#btnSelfConfirm").css('visibility', 'hidden');
	}

    gf_GetCommCds("APPR_STS", ds_ApprSts);
    gf_GetCommCds("APPR_TP", ds_ApprTp);
    gf_GetCommCds("APPR_DIV", ds_ApprDiv);

	ds_ReqList.setPosition(0);			//첫번쨰 Row 자동선택
}

function cf_ApprConfirm(){
	if( ds_ApprGridList.size() === 0){
		gf_ToastMsg('결재라인을 지정해 주시기 바랍니다.', 'danger', 'Y') ;
		return false;
	}

	for (var kk = 0, length = ds_ReqList.size(); kk < length; kk++) {
		if (ds_ReqList.get(kk, "title") == "") {
			gf_ToastMsg('제목을 입력하시기 바랍니다.', 'danger', 'Y') ;
			return false;
		}
	}

	if (!gf_ConfirmMsg("결재처리 하시겠습니까?")) {
        return false;
	}

	for (var ii = 0, length = ds_ReqList.size(); ii < length; ii++) {
    	fv_GvSingleData = gf_GetDBSequence("SQAPP_DOC_NO");
    	ds_ReqList.set(ii, "apprNo", fv_GvSingleData);			//결재번호
	}

	var params = {};

	var dataSets ={
			ds_ReqList : ds_ReqList.getAllData("U"),
			ds_ApprGridList : ds_ApprGridList.getAllData("U")
	};


	gf_Transaction("SAVE_APPR_REQ", "/sys/userMgmt/apprReq/saveApprReq.xpl", params, dataSets, "f_Callback", true);

	v_confirmFinish = "Y" ;
}

function cf_ApprSelfConfirm(){

	for (var kk = 0, length = ds_ReqList.size(); kk < length; kk++) {
		if (ds_ReqList.get(kk, "title") == "") {
			gf_ToastMsg('제목을 입력하시기 바랍니다.', 'danger', 'Y') ;
			return false;
		}
	}

	if (!gf_ConfirmMsg("전결처리 하시겠습니까?")) {
        return false;
	}

	for (var ii = 0, length = ds_ReqList.size(); ii < length; ii++) {
	    fv_GvSingleData = gf_GetDBSequence("SQAPP_DOC_NO");
	    ds_ReqList.set(ii, "apprNo", fv_GvSingleData);			//결재번호
	}
	var params = {
//			apprNo  : fv_GvSingleData,						//결재번호
//			apprSts : 'APP03',								//결재상태
//			title   : ds_ReqList.get(ii, "title"),			//제목
//			dutyNo  : ds_ReqList.get(ii, "dutyNo"),			//문서번호
//			apprTp  : ds_ReqList.get(ii, "apprTp"),			//문서종류
//			cmmnt   : ds_ReqList.get(ii, "cmmnt")			//내용
	};
	var dataSets ={
		ds_ReqList : ds_ReqList.getAllData("U")
	};

	gf_Transaction("SAVE_SELF_APPR_REQ", "/sys/userMgmt/apprReq/saveSelfApprReq.xpl", params, dataSets, "f_Callback", true);

	v_confirmFinish = "Y" ;
}


function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_ApprGridList.setAllData(resultData.ds_PopupResult);
            break;
        case "SAVE_APPR_REQ":
        	if(v_confirmFinish == "Y") {
		        if (!gf_IsNull(v_CallbackFunc)) {
		            opener.eval(v_CallbackFunc)();
		        }
	        	self.close();
	        }
			break;
        case "SAVE_SELF_APPR_REQ":
        	var tmpMsg = "SELF";
        	if(v_confirmFinish == "Y") {
		        if (!gf_IsNull(v_CallbackFunc)) {
		            opener.eval(v_CallbackFunc)(tmpMsg);
		        }
	        	self.close();
	        }
			break;
        case "RETRIEVE_AF_LINE" :
        	var _dataResult = resultData["ds_AF0401Line"];
        	var chkStr = '';

    		if (_dataResult) {
 		       _dataResult.forEach(function(obj) {

 		          if( ds_ApprGridList.find("userId", obj.userId) === -1 ){
 		        	 ds_ApprGridList.add(obj);
 		          } else {
 		        	 gf_ToastMsg('이미 결재라인에 포함되어 있는 결재자가 있습니다. 해당결재자를 제외하고 추가하였습니다.', 'danger', 'N') ;
 		        	 chkStr = 'Y';
 		        	 return false;
 		          }
 		       })
 		    }
			break;
		case "SAVE_AF_FORM":
			ds_AF0401Flow.clear();
			$("#titleDiv").hide();
			$("#apprLinetitle").val("");
            gf_ToastMsg('저장 되었습니다.','primary','N');
			break;
        default :
            break;
    }
}

function cf_SaveApprLine() {

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if ( $("#apprLinetitle").val() == "") {
		gf_ToastMsg('결재라인명을 입력하시기 바랍니다.', 'danger', 'N') ;
		return false ;
	}

	ds_AF0401Flow.set(0,"title",$("#apprLinetitle").val()) ;
	for(var i = 0; i < ds_ApprGridList.size(); i++ ) {
		ds_ApprGridList.set(i,"flowNo",ds_AF0401Flow.get(0).flowNo) ;
	}

	f_SetSeq() ;

	var params = {
	};
	var dataSets = {
			ds_AF0401Flow : ds_AF0401Flow.getAllData("U"),
			ds_AF0401Line : ds_ApprGridList.getAllData("U")
	};

	gf_Transaction("SAVE_AF_FORM", "/pw/af/saveAF0401.xpl", params, dataSets, "f_Callback", true);
}

function f_SetSeq(){
	for(var i=0 ; i < ds_ApprGridList.size(); i++){
		row = i + 1 ;
		ds_ApprGridList.set(i, "seqNo", row);

		if (ds_ApprGridList.getStatus(i) == "NOMAL" ){
			ds_ApprGridList.setStatus(i, "UPDATE") ;
		}


	}
	return true;
}