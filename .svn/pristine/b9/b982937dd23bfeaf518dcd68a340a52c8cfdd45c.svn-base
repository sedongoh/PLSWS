var ds_IN1201List = new DataSet(["companyCd", "chkRsltNo", "chkDtlNo", "seqNo", "chkNo", "chkNm", "eqNo", "eqNm", "chkDtlNm", "chkPartDesc","cmmnt", "inputTp", "chkVal", "unitCd", "unitNm", "chkSts","chkStdVal", "chkMinVal","warnStdVal", "warnMinVal", "warnMaxVal", "chkMaxVal", "fileAtchId", "resultCmmnt", "chkYmd", "chkUserId", "chkUserDesc", "orgCd", "orgCdDesc", "fileCnt"]);

var ds_InputTp = new DataSet(["code", "value"]);   //입력형태
var ds_UnitCd = new DataSet(["code", "value"]);   //단위
var ds_CheckStatusSts = new DataSet(["code", "value"]);   //점검결과
var ds_ChkOrgList = new DataSet(["code", "value"]);   //점검부서
var ds_LineCd = new DataSet(["code", "value"]);

var newDate = new Date();
var picker = new ax5.ui.picker();
var chkStsDiv = "";

/**
 * @class After completion of the loading screen, perform the initial work
 *        required. 1. Parameter Init 2. Component Init 3. Event Listener Init
 *        4. Program Inside Form Object Init 5. MultiLanguage
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
$(function() {

	cf_InitParam();
	cf_SetComponents();
	cf_SetEventListener();
	cf_SetBinding();
	cf_InitForm();
	fn_MlangSet();
	gf_PostSetInit();
});

/**
 * @class Parameter Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitParam() {

}

/**
 * @class When Form Onload - Component Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_SetComponents() {
	//설비별 점검마스터 상세내역
	in1201List = new ax5.ui.grid({
		target : $('#in1201List'),
		fixedWidth: false,
		//frozenColumnIndex: 7,
		columns : [ {}]
	});

	in1201List = eval(gf_EnvGrid(in1201List)) ;

	picker.bind({target: $('[data-ax5picker="basic1"]'), direction: "top", content: {type: 'date'}}); // Multi date


}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_IN1201List.bind(in1201List);
	ds_ChkOrgList.bind($("select[name=forgCd]")[0], {val: "code", text: "value"});
	ds_LineCd.bind($("select[name=flineCd]")[0], {val: "code", text: "value"});
}

/**
 * @class When Form Onload - Element/Component Event Init.
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetEventListener() {
	$("#searchForm").on("submit", function() {
		return false;
	}).delegate("input", "keypress", function(e) {
		code = e.keyCode ? e.keyCode : e.which;
		if (code.toString() == 13)
			$("#formRetrieve").trigger("click");
	});

	$("#forgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			companyCd : gv_companyCd,
			orgCd : $("#forgCd").val(),
			orgNm : $("#forgCdDesc").val()
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#forgCd").val(data["orgCd"]);
        	$("#forgCdDesc").val(data["orgNm"]);
		});
	});

	$("#forgCd").on("keyup", function(){
        if ($("#forgCd").val() === "") {
            $("#forgCdDesc").val("");
        }
	});

	$("#feqNoBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			eqNo : $("#feqNo").val()
		  , revNo : gv_revNo
		  , companyCd : gv_companyCd
		  , treeOrgCd : gv_treeOrgCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
        	$("#feqNoDesc").val(data["eqNm"]);
		});
	});

	$("#feqNo").on("keyup", function(){
        if ($("#feqNo").val() === "") {
            $("#feqNoDesc").val("");
        }
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveIN1201();
	});

	//점검자
	$("#fchkUserIdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			userId : $("#fchkUserId").val(),
			companyCd : gv_companyCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			$("#fchkUserId").val(data["userId"]);
        	$("#fchkUserNm").val(data["userNm"]);
		});
	});

	$("#fchkUserId").on("keyup", function(){
        if ($("#fchkUserId").val() === "") {
            $("#fchkUserNm").val("");
        }
	});

	//설비별 점검마스터 상세내역 그리드 이벤트
	in1201List.setEvents({
	   body: {
	      onExtendClick : function(obj){
		     if (obj.key == "fileAtchId") { // 첨부파일
			          var param = {
  	   				                fileAttach : obj.item.fileAtchId
  	   						      , saveYn : "N"
  	   					          };
  	   				  gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
  	   				  in1201List.repaint();
		     }
		  },
		  onDataChanged: function (obj) {
		     if(obj.key == "chkVal"){
		    	 var chkMinVal = obj.item.chkMinVal;
		    	 var chkMaxVal = obj.item.chkMaxVal;
		    	 var chkVal = obj.item.chkVal;

		    	 if(chkVal > chkMaxVal || chkVal < chkMinVal){
		    		 ds_IN1201List.set(obj.dindex, "chkSts", "X");
		    	 } else {
		    		 ds_IN1201List.set(obj.dindex, "chkSts", "O");
		    	 }

		     }
		  }
	   }
	});

	//엑셀 다운로드
	gf_ContextMenu(in1201List, "일상점검결과조회") ;

}

/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {
	var CONST_FILTER_FIRST_OPTION = {code: "", value: ""};
    var CONST_FILTER_EMPTY = {code: "", value: ""};

    gf_GetCommCds("INPUT_TYPE", ds_InputTp, function () {
    	ds_InputTp.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("UNIT_CD", ds_UnitCd);

    gf_GetCommCds("CHECK_STATUS_STS", ds_CheckStatusSts );

	/*점검마스터의 점검부서들 가지고오기*/
    ajax(CONST.CHK_ORG, {}, function (_data) {
        var _dataResult = _data["ds_ChkOrgList"];
        _dataResult.forEach(function (obj) {
        	ds_ChkOrgList.add(obj);
        });
		$("#forgCd").multipleSelect({width: 350});
    });
    $("#forgCd").val("");
	$("#forgCd").multipleSelect({width: 350});

	ajax(CONST.LINE, {}, function (_data) {
        var _dataResult = _data["ds_LineCd"];
        _dataResult.forEach(function (obj) {
        	ds_LineCd.add(obj);
        });
		$("#flineCd").multipleSelect({width: 350});
    });
    $("#flineCd").val("");
	$("#flineCd").multipleSelect({width: 350});

    var date1 = new Date();
	date1.setDate(date1.getDate());

    $("#fStartChkDate").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));
	$("#fEndChkDate").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));

	cf_RetrieveIN1201() ;

}

function cf_RetrieveIN1201(){
	var forgCd = gf_MultiSelectParam($("#forgCd").val());
	var flineCd = gf_MultiSelectParam($("#flineCd").val());

	var params =  $.extend(
			$("#searchForm").serializeObject()
			, {forgCd  : forgCd}
			, {flineCd  : flineCd}
			, {companyCd : gv_companyCd}
	);

	gf_Transaction("RETRIEVE_IN1201", "/pw/in/retrieveIN1201.xpl", params, {}, "f_Callback", true);
}

/**
 * @class Transaction Callback Function
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function f_Callback(strSvcId,  resultData) {

	// transaction determines whether the normal processing.
	if (!gf_ChkTransaction(strSvcId, resultData, true)) {
		return;
	}

	switch (strSvcId) {
	case "RETRIEVE_IN1201":
		ds_IN1201List.setAllData(resultData.ds_IN1201List);
  		gf_SetSort(in1201List) ;
		var in1201ListSize = ds_IN1201List.size();
		if ( in1201ListSize > 0){
			ds_IN1201List.setPosition(0);
		}
		break;
	default:
		break;
	}
}

/**
* @class Input Data Check gf_ValChk() 함수에서 호출함 / 필수및 길이 이외의 Valildation만 체크함
* @author
* @since
* @version 1.0
*/
function cf_dataCheck(){
	var msg = [] ;
	return msg ;
}

//Grid환경설정후 Call Back
function cf_GridReSet() {
	location.reload();		// 적용후 프레임 새로고침
}

/**
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	ds_IN1201List.saveRow();
	if (ds_IN1201List.isUpdate()){
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}

function f_gridFilePopCallback(ds_FileAttach){
	var rowPos = ds_IN1201List.getPosition() ;
	if(ds_FileAttach.get(0,"fileCount") == 0) {		//파일수가 없을경우 fileAtchId 초기화
		$("#atchIcon").attr('class', 'fab fa-sistrix') ;
		ds_IN1201List.set(rowPos, "fileAtchId", "");
	} else {
		$("#atchIcon").attr('class', 'fas fa-save') ;
		ds_IN1201List.set(rowPos, "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
	}
	if(ds_FileAttach.get(0,"fileModify") == "Y") {		//파일을 수정했을 경우
		if(ds_IN1201List._rows[rowPos]._rowStatus == "NORMAL") {
			ds_IN1201List._rows[rowPos]._rowStatus = "UPDATE" ;
		}
	}
}

