﻿var ds_IN0401List = new DataSet(["companyCd", "orgCd", "orgCdDesc", "eqNo", "itemNo", "eqNm", "chkNm", "actlYmd", "cycleCd", "cycleTp", "cycleDesc", "chkNo", "chkSchdNo", "cmpltYn", "cmplYmd", "resultCount", "cmmnt"]);
var ds_IN0401Sub01List = new DataSet(["companyCd", "actlYmd", "cycleCd", "cycleTp", "cycleDesc", "chkNo", "chkNm", "eqNo", "chkDtlNm", "chkPartDesc","cmmnt", "inputTp", "chkVal", "unitCd", "unitNm", "chkSts","chkStdVal", "chkMinVal","warnStdVal", "warnMinVal", "warnMaxVal", "chkMaxVal", "fileAtchId", "resultCmmnt", "chkYmd", "chkUserId", "chkUserDesc", "orgCd", "orgCdDesc", "chkRsltNo", "chkDtlNo", "chkSchdNo", "seqNo"]);

var ds_InputTp = new DataSet(["code", "value"]);   //입력형태
var ds_UnitCd = new DataSet(["code", "value"]);   //단위

var ds_CheckStatusSts = new DataSet(["code", "value"]);   //점검결과

var newDate = new Date();
var picker = new ax5.ui.picker();

var g_eqNo ;
var g_orgCd ;
var chkStsDiv = "";
var v_chkSchdNo = "";
var v_chkNo = "";

var v_GetPisition = 0; ;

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
	//점검마스터 작성
	in0401List = new ax5.ui.grid({
		target : $('#in0401List'),
		fixedWidth: false,
		body:{
			mergeCells: ["orgCdDesc", "eqNo", "eqNm", "chkNm"]
		},
		columns : [ {key : "orgCdDesc", label : "점검부서", width: 80, align : "center" },
		            {key : "eqNo", label : "설비번호", width: 65, align : "center" },
		            {key : "eqNm", label : "설비명", width: 140, align : "left" },
		            {key : "chkNm", label : "점검명", width: 300, align : "left" },
		            {key : "actlYmd", label : "계획일자", width: 80, align : "center" },
		            {key : "cycleDesc", label : "주기", width: 50, align : "center"},
		            {key : "chkNo", label : "점검번호", width: 55, align : "center" },
		            {key : "cmpltYn", label : "완료여부", width: 40, align : "center", editor : {
		    			type : "checkbox",
		    			config : {
		    				trueValue : "Y",
		    				falseValue : "N"
		    			}
		            }},
		            {key : "cmplYmd", label : "완료일", width: 70, align : "center"},
		            {key : "resultCount", label : "항목수", width: 50, align : "center"}
		          ]});

	in0401List = eval(gf_EnvGrid(in0401List)) ;
	//설비별 점검마스터 상세내역
	in0401Sub01List = new ax5.ui.grid({
		target : $('#in0401Sub01List'),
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

	in0401Sub01List = eval(gf_EnvGrid(in0401Sub01List)) ;

//	$('#fStartActlDate').ax5picker({direction: "top", content: {type: 'date'}});
//	$('#fEndActlDate').ax5picker({direction: "top", content: {type: 'date'}});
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

	ds_IN0401List.bind(in0401List);
	ds_IN0401Sub01List.bind(in0401Sub01List);

	/*
	fds_ChkTp.bind($("#fchkTp")[0], {val: "code", text: "value"});
	ds_ChkTp.bind($("#chkTp")[0], {val: "code", text: "value"});
	ds_CycleTp.bind($("#cycleTp")[0], {val: "code", text: "value"});
	*/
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
		      revNo : gv_revNo,
		      companyCd : gv_companyCd,
			  eqNo : $("#feqNo").val()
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
		cf_RetrieveIN0401();
	});

	$("#formPrint").click(function() {
		cf_IN0401Print();
	});

	//설비별 점검마스터  그리드 이벤트
	in0401List.setEvents({
		body: {
			//Row 변경시 이벤트
			onRowChanged: function(obj){
			   if ( obj.dindex > -1) {
					parent.gv_eqNo = obj.list[obj.dindex].eqNo ;	//전역변수에 설비번호 넣기
					g_eqNo = obj.item.eqNo;
					g_orgCd = obj.item.orgCd;
					v_chkSchdNo = obj.item.chkSchdNo;
					v_chkNo = obj.item.chkNo;
					var v_actlYmd = obj.item.actlYmd;
			        cf_RetrieveIN0401ListSub(obj.item.eqNo, obj.item.orgCd, v_actlYmd);
			   }
		       //$("#in0401Cnt2").text("[" + ds_IN0401Sub01List.size() + "]")
	    	}
		}
	});

	//설비별 점검마스터 상세내역 그리드 이벤트
	in0401Sub01List.setEvents({
		body: {
			onExtendClick : function(obj){
				if(obj.key == "chkUserId"){ // 점검자 팝업
			     	var datas = {
			     		companyCd : gv_companyCd
					};
					var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
						ds_IN0401Sub01List.set(obj.dindex, "chkUserId", data["userId"]);
						ds_IN0401Sub01List.set(obj.dindex, "chkUserDesc", data["userNm"]);
						in0401Sub01List.repaint();
					});
				}else if (obj.key == "fileAtchId") { // 첨부파일
					var param = {
						  fileAttach : obj.item.fileAtchId
						, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
					};
					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
					in0401Sub01List.repaint();
				}
			},
			onDataChanged: function (obj) {
				if(obj.key == "chkVal"){
					var chkMinVal = obj.item.chkMinVal;
					var chkMaxVal = obj.item.chkMaxVal;
					var chkVal = obj.item.chkVal;

					if(chkVal > chkMaxVal || chkVal < chkMinVal){
						ds_IN0401Sub01List.set(obj.dindex, "chkSts", "X");
					} else {
						ds_IN0401Sub01List.set(obj.dindex, "chkSts", "O");
					}

					if(obj.value != "") {
						if(!/[0-9|.]/g.test(obj.value)) {
							ds_IN0401Sub01List.set(obj.dindex,obj.key,0);
						} else if( /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/g.test(obj.value)) {
							ds_IN0401Sub01List.set(obj.dindex,obj.key,0);
						} else if( /[a-z|A-Z]/g.test(obj.value)) {
							ds_IN0401Sub01List.set(obj.dindex,obj.key,0);
						}
			     	} else {
						ds_IN0401Sub01List.set(obj.dindex,obj.key,'');
					}
				}
	    	}
		}
	});

	//엑셀 다운로드
	gf_ContextMenu(in0401List, "점검결과 작성") ;
	gf_ContextMenu(in0401Sub01List, "점검결과 작성_상세화면") ;

	$("#cancelBtnSave").click(function() {
		ds_IN0401Sub01List.reset();
		if (ds_IN0401Sub01List.size() > 0){
			ds_IN0401Sub01List.setPosition(0);
		}
	});

	// 점검결과 상태점검에 대해 일괄 입력 기능추가(2021/12/14)
	$("#allRegBtnSave").click(function() {
		if(gf_ConfirmMsg('수치입력항목은 수기입력입니다.\n상태점검항목에 대하여 일괄입력 하시겠습니까?')){
			for(var i=0; i<ds_IN0401Sub01List.getAllData().length; i++) {
				if(ds_IN0401Sub01List.get(i,"chkUserId") == "") {
					ds_IN0401Sub01List.set(i,"chkUserId", gv_userId);
					ds_IN0401Sub01List.set(i,"chkUserDesc", gv_userNm);
				}
				if(ds_IN0401Sub01List.get(i, "inputTp") != "STS") {
					continue;
				}
				if(ds_IN0401Sub01List.get(i, "chkSts") == "") {
					ds_IN0401Sub01List.set(i, "chkSts", "O");
				}
			}
		}

	});

	$("#formSave").click(function() {
		cf_SaveIN0401Sub();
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

	if(v_date != '' && v_orgCd != '') {
		$("#fStartActlDate").val(ax5.util.date(v_date,{ return:'yyyy-MM-dd'}));
		$("#fEndActlDate").val(ax5.util.date(v_date,{ return:'yyyy-MM-dd'}));
		$("#fcmpltYn3").attr("checked", true);

	} else {
		$("#fStartActlDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));
		$("#fEndActlDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));
	}

	if(v_actlYmd != '') {
		$("#fStartActlDate").val(ax5.util.date(v_actlYmd,{ return:'yyyy-MM-dd'}));
		$("#fEndActlDate").val(ax5.util.date(v_actlYmd,{ return:'yyyy-MM-dd'}));
		if(v_cmpltYn == 'Y') {
			$("#fcmpltYn2").attr("checked", true);
		}
	}

	if(v_cmplYmd != '') {
		$("#fStartCmplDate").val(ax5.util.date(v_cmplYmd,{ return:'yyyy-MM-dd'}));
		$("#fEndCmplDate").val(ax5.util.date(v_cmplYmd,{ return:'yyyy-MM-dd'}));
		$("#fStartActlDate").val('');
		$("#fEndActlDate").val('');
		if(v_cmpltYn == 'Y') {
			$("#fcmpltYn2").attr("checked", true);
		}
	}

	cf_RetrieveIN0401() ;


}

function cf_RetrieveIN0401() {
	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{revNo : gv_revNo},
			{companyCd : gv_companyCd}
	);
	gf_Transaction("RETRIEVE_IN0401", "/pw/in/retrieveIN0401.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveIN0401ListSub(eqNo, orgCd, actlYmd){
	var params = {
	    revNo : gv_revNo,
	    companyCd : gv_companyCd,
		eqNo : eqNo,
		orgCd : orgCd,
		actlYmd : actlYmd,
		chkNo : v_chkNo,
		fStartActlDate : $("#fStartActlDate").val(),
		fEndActlDate : $("#fEndActlDate").val(),
		fStartCmplDate : $("#fStartCmplDate").val(),
		fEndCmplDate : $("#fEndCmplDate").val()
	};

	gf_Transaction("RETRIEVE_IN0401SUB", "/pw/in/retrieveIN0401Sub.xpl", params, {}, "f_Callback", true);
}

function cf_SaveIN0401Sub(){
	if(!ds_IN0401Sub01List.isUpdate()){
		gf_ToastMsg('bqs.err.noSaveData', 'danger', 'N') ;
		return false;
	}
	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('in0401Sub01List')) {
		return false ;
	}

	/*
	미완료 점검결과인 경우 완료여부 변경 조건
	점검결과상세의 chkSts 컬럼에 빈값이 아닌 경우 마스터 테이블의 완료여부를 점검완료로 변경
	*/
	if(ds_IN0401List.get(ds_IN0401List.getPosition(),"cmpltYn") == "N") {
		for(var i = 0; i < ds_IN0401Sub01List.getAllData().length; i++ ) {
			if(ds_IN0401Sub01List.getAllData()[i].chkSts == "") {
				chkStsDiv = "N";
				break;
			} else {
				chkStsDiv = "Y";
			}
		}
	}

	var params = {
		chkStsDiv : chkStsDiv,
		companyCd : gv_companyCd,
		chkSchdNo : v_chkSchdNo,
		chkNo : v_chkNo
	}


    var dataSets = {
    		ds_IN0401Sub01List: ds_IN0401Sub01List.getAllData("U")
    };

    v_GetPisition = ds_IN0401List.getPosition();

    gf_Transaction("SAVE_IN0401LISTSUB", "/pw/in/saveIN0401ListSub.xpl", params, dataSets, f_Callback, true);
}

function cf_IN0401Print(){
	var selectRows = ds_IN0401List.getSelectedRows();
	var param1 = "";
	var param2 = "";

	if(ds_IN0401List.getSelectedRows().length === 0){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		return;
	} else {
		for(var i = 0; i < selectRows.length; i++){
			param1 = param1 + ds_IN0401List.get(selectRows[i],"chkNo") + ',';

			// 같은 점검번호일경우에 한번에 보여주기 위해서 처리
        	var _length = ds_IN0401List.size();
        	for (var j = 0; j < _length; j++) {
        	    var allChkNoList = ds_IN0401List.get(j,"chkNo");
        	    var selChkNoList = ds_IN0401List.get(selectRows[i],"chkNo");


        		if ( allChkNoList === selChkNoList ){
        			param2 = param2 + ds_IN0401List.get(j,"chkSchdNo") + ',';
        		}
        	}

			//var row = ds_IN0401List.find("chkNo", ds_IN0401List.get(selectRows[i],"chkNo"));

			//param2 = param2 + ds_IN0401List.get(selectRows[i],"chkSchdNo") + ',';
		}


	}

	var url = gv_ContextPath + "/pw/jsp/common/report/in/in0401Print.jsp" + "?&chkNo=" + param1 + "&chkSchdNo=" + param2 + "&revNo=" + gv_revNo + "&stageDiv=" + gv_stageDiv;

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
	case "RETRIEVE_IN0401":
		ds_IN0401List.setAllData(resultData.ds_IN0401List);
  		gf_SetSort(in0401List) ;
        if (ds_IN0401List.size() > 0) {
        	ds_IN0401List.setPosition(v_GetPisition);
        } else {
        	ds_IN0401Sub01List.clear();
        }

		break;
	case "RETRIEVE_IN0401SUB":
		ds_IN0401Sub01List.setAllData(resultData.ds_IN0401Sub01List);
  		gf_SetSort(in0401Sub01List) ;
		var in0401ListSubSize = ds_IN0401Sub01List.size();
		break;
	case "SAVE_IN0401LISTSUB":
		chkStsDiv = "";
		cf_RetrieveIN0401() ;

//		cf_RetrieveIN0401ListSub(g_eqNo, g_orgCd);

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
	ds_IN0401List.saveRow();
	ds_IN0401Sub01List.saveRow();
	if (ds_IN0401List.isUpdate() || ds_IN0401Sub01List.isUpdate()){
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}

function f_gridFilePopCallback(ds_FileAttach){
	ds_IN0401Sub01List.set(ds_IN0401Sub01List.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
}

