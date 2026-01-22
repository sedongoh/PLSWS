var ds_IN0801List = new DataSet(["companyCd", "actlYmd", "cycleCd", "cycleTp", "cycleDesc", "chkNo", "chkNm", "eqNo", "eqNm", "chkDtlNm", "chkPartDesc","cmmnt", "inputTp", "chkVal", "unitCd", "unitNm", "chkSts","chkStdVal", "chkMinVal","warnStdVal", "warnMinVal", "warnMaxVal", "chkMaxVal", "fileAtchId", "resultCmmnt", "chkYmd", "chkUserId", "chkUserDesc", "orgCd", "orgCdDesc", "chkRsltNo", "chkDtlNo", "chkSchdNo", "seqNo", "fileCnt", "unchkCmmnt"]);

var ds_InputTp = new DataSet(["code", "value"]);   //입력형태
var ds_UnitCd = new DataSet(["code", "value"]);   //단위

var ds_CheckStatusSts = new DataSet(["code", "value"]);   //점검결과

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
	in0801List = new ax5.ui.grid({
		target : $('#in0801List'),
		fixedWidth: false,
		//frozenColumnIndex: 7,
		columns : [ {key : "actlYmd", label : "계획일자", width: 75, align : "center" },
			        {key : "cycleDesc", label : "주기", width: 50, align : "center" },
		            {key : "chkNo", label : "점검번호", width: 60, align : "center" },
		            {key : "chkNm", label : "점검명", width: 200, align : "center" },
		            {key : "seqNo", label : "순번", width: 40, align : "center" },
		            {key : "chkDtlNm", label : "점검항목", width: 150, align : "left" },
		            {key : "chkPartDesc", label : "점검부위", width: 60, align : "left" },
		            {key : "cmmnt", label : "참고", width: 50, align : "left" },
		            {key : "inputTp", label : "입력형태", width: 60, align : "center",  editor:{type:"select"},
		            	config: {
		                    columnKeys: {
		                       optionValue: "code",
		                       optionText: "value"
		                    },
		                    options: ds_InputTp
		                }
		            },
		            {key : "chkVal", label : "점검값", width: 60, align : "center" , editor:{type:"text", disabled: function (){ return this.item.inputTp != 'NUM';}}},   // 입력형태가 수치입력(NUM)이 아닐경우 disabled 처리
		            {key : "unitNm", label : "단위", width: 40, align : "center" },
		            {key : "chkSts", label : "점검결과", width: 80, align : "center", editor:{ type:"select"},
		            	config: {
		                    columnKeys: {
		                       optionValue: "code",
		                       optionText: "value"
		                    },
		                    options: ds_CheckStatusSts
		                }
		            },
		            {key: "fileAtchId", label: "첨부", width: 50, align: "center", formatter: "attchButton", sortable: false},
		            {key : "resultCmmnt", label : "비고", width: 120, align : "left", editor:{type:"text"}},
		            {key : "chkYmd", label : "점검일자", width: 75, align : "center", editor: {type:"date"},
	                    config: {
	                        parse: "yy-mm-dd",
	                        format: "yy-mm-dd"
	                    }
                    },
		            {key : "chkUserId", label : "점검자", width: 60, align : "center", formatter: "textButton"},
		            {key : "chkUserDesc", label : "점검자명", width: 100, align : "center"},
		            {key : "chkStdVal", label : "기준값", width: 70, align : "right"},
		            {key : "chkMinVal", label : "허용 하한값", width: 75, align : "right"},
		            {key : "chkMaxVal", label : "허용 상한값", width: 75, align : "right"}

		          ]});

	in0801List = eval(gf_EnvGrid(in0801List)) ;

	picker.bind({target: $('[data-ax5picker="basic1"]'), direction: "top", content: {type: 'date'}}); // Multi date
	picker.bind({target: $('[data-ax5picker="basic2"]'), direction: "top", content: {type: 'date'}}); // Multi date

}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_IN0801List.bind(in0801List);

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
		cf_RetrieveIN0801();
	});

	$("#formPrint").click(function() {
		//cf_IN0801Print();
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
	in0801List.setEvents({
	   body: {
	      onExtendClick : function(obj){
		     if(obj.key == "chkUserId"){ // 점검자 팝업
		     	var datas = {
		     		companyCd : gv_companyCd
				};
				var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
					ds_IN0801List.set(obj.dindex, "chkUserId", data["userId"]);
					ds_IN0801List.set(obj.dindex, "chkUserDesc", data["userNm"]);
					in0801List.repaint();
				});
		     }else if (obj.key == "fileAtchId") { // 첨부파일
			          var param = {
  	   				                fileAttach : obj.item.fileAtchId
  	   						      , saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
  	   					          };
  	   				  gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
  	   				  in0801List.repaint();
		     }
		  },
		  onDataChanged: function (obj) {
		     if(obj.key == "chkVal"){
				var chkMinVal = obj.item.chkMinVal;
				var chkMaxVal = obj.item.chkMaxVal;
				var chkVal = obj.item.chkVal;

				if(Number(chkVal) > chkMaxVal || Number(chkVal) < chkMinVal){
					ds_IN0801List.set(obj.dindex, "chkSts", "X");
				} else {
					ds_IN0801List.set(obj.dindex, "chkSts", "O");
				}
				if(obj.value != "") {
					if(!/[0-9|.]/g.test(obj.value)) {
						ds_IN0801List.set(obj.dindex,obj.key,0);
					} else if( /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/g.test(obj.value)) {
						ds_IN0801List.set(obj.dindex,obj.key,0);
					} else if( /[a-z|A-Z]/g.test(obj.value)) {
						ds_IN0801List.set(obj.dindex,obj.key,0);
					}
		     	} else {
		     		ds_IN0801List.set(obj.dindex,obj.key,'');
		     	}


		     }
		  }
	   }
	});

	//엑셀 다운로드
	gf_ContextMenu(in0801List, "일일예방점검결과") ;

	$("#cancelBtnSave").click(function() {
		ds_IN0801List.reset();
		if (ds_IN0801List.size() > 0){
			ds_IN0801List.setPosition(0);
		}
	});

	$("#saveBtnSave").click(function() {
		cf_SaveIN0801();
	});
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

    var date1 = new Date();
	date1.setDate(date1.getDate() - 7);

	$("#fStartActlDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));
	$("#fEndActlDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

	if(v_actlYmd != '') {
		$("#fStartActlDate").val(ax5.util.date(v_actlYmd,{ return:'yyyy-MM-dd'}));
		$("#fEndActlDate").val(ax5.util.date(v_actlYmd,{ return:'yyyy-MM-dd'}));
		if(v_cmpltYn == 'Y') {
			$("#fcmpltYn2").attr("checked", true);
		}
	}
	cf_RetrieveIN0801() ;

}

function cf_RetrieveIN0801(){
//	var params = $("#searchForm").serializeObject();
	var params = $.extend($("#searchForm").serializeObject(),
			{companyCd : gv_companyCd},
	);

	gf_Transaction("RETRIEVE_IN0801", "/pw/in/retrieveIN0801.xpl", params, {}, "f_Callback", true);
}

function cf_SaveIN0801(){
	if(!ds_IN0801List.isUpdate()){
		gf_ToastMsg('bqs.err.noSaveData', 'danger', 'N') ;
		return false;
	}
	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('in0801List')) {
		return false ;
	}

    var dataSets = {
    		ds_IN0801List: ds_IN0801List.getAllData("U")
    };

    gf_Transaction("SAVE_IN0801LIST", "/pw/in/saveIN0801List.xpl", {}, dataSets, f_Callback, true);
}

function cf_IN0801Print(){
	/*
	var selectRows = ds_IN0801List.getSelectedRows();
	var param1 = "";
	var param2 = "";

	if(ds_IN0801List.getSelectedRows().length === 0){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		return;
	} else {
		for(var i = 0; i < selectRows.length; i++){
			param1 = param1 + ds_IN0801List.get(selectRows[i],"chkNo") + ',';

			// 같은 점검번호일경우에 한번에 보여주기 위해서 처리
        	var _length = ds_IN0801List.size();
        	for (var j = 0; j < _length; j++) {
        	    var allChkNoList = ds_IN0801List.get(j,"chkNo");
        	    var selChkNoList = ds_IN0801List.get(selectRows[i],"chkNo");


        		if ( allChkNoList === selChkNoList ){
        			param2 = param2 + ds_IN0801List.get(j,"chkSchdNo") + ',';
        		}
        	}

			//var row = ds_IN0801List.find("chkNo", ds_IN0801List.get(selectRows[i],"chkNo"));

			//param2 = param2 + ds_IN0801List.get(selectRows[i],"chkSchdNo") + ',';
		}


	}

	var url = gv_ContextPath + "/pw/jsp/common/report/in/in0801Print.jsp" + "?&chkNo=" + param1 + "&chkSchdNo=" + param2;

	var popWidth = 1600;
	var popHeight = 800;

	//==================================================================
	// pop up이 중앙에 위치하게 한다.
	var TopPosition  = (screen.height/2 - popHeight/2);
	var LeftPosition = (screen.width/2 - popWidth/2);

	var pos = "width=" + popWidth + ",height=" + popHeight + "" +
	",top=" + TopPosition + "px,left=" + LeftPosition + "px" +
	",toolbar=no,scrollbars=yes,resizable=no";

	window.open(url, null, pos);
	*/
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
	case "RETRIEVE_IN0801":
		ds_IN0801List.setAllData(resultData.ds_IN0801List);
  		gf_SetSort(in0801List) ;
		var in0801ListSize = ds_IN0801List.size();
		if ( in0801ListSize > 0){
			ds_IN0801List.setPosition(0);
		}
		break;
	case "SAVE_IN0801LIST":
		ds_IN0801List.apply();
		cf_RetrieveIN0801();
		gf_ToastMsg('저장 되었습니다', 'primary', 'N') ;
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
//	var grdNm = [] ;
//	var k = 0 ;
//	var row = 0 ;
//	for(var i=0 ; i < ds_EQ0101List.size(); i++){
//		row = i + 1 ;
//		if(ds_EQ0101List.getStatus(i) == 'NORMAL'||ds_EQ0101List.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_EQ0101List.get(i, "eqNo"), "")){
//			msg[k] = '[설비리스트] 설비ID1는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		if(!gf_Validate("required", ds_EQ0101List.get(i, "eqNm"), "")){
//			msg[k] = '[설비리스트] 설비ID2는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		if(!gf_Validate("required", ds_EQ0101List.get(i, "eqDiv"), "")){
//			msg[k] = '[설비리스트] 설비ID3는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		k = k + i ;
//	}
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
	ds_IN0801List.saveRow();
	if (ds_IN0801List.isUpdate()){
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}

function f_gridFilePopCallback(ds_FileAttach){
	var rowPos = ds_IN0801List.getPosition() ;
	if(ds_FileAttach.get(0,"fileCount") == 0) {		//파일수가 없을경우 fileAtchId 초기화
		$("#atchIcon").attr('class', 'fab fa-sistrix') ;
		ds_IN0801List.set(rowPos, "fileAtchId", "");
	} else {
		$("#atchIcon").attr('class', 'fas fa-save') ;
		ds_IN0801List.set(rowPos, "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
	}
	if(ds_FileAttach.get(0,"fileModify") == "Y") {		//파일을 수정했을 경우
		if(ds_IN0801List._rows[rowPos]._rowStatus == "NORMAL") {
			ds_IN0801List._rows[rowPos]._rowStatus = "UPDATE" ;
		}
	}
}

