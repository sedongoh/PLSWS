/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_IN0101List = new DataSet([ "chkNo", "chkNm", "eqNo", "eqNm", "chkTp",
		"cycleDesc", "cycleCd", "cycleTp", "orgCd", "orgCdDesc", "eqNo",
		"calCd", "actYn", "dayYn", "lastChkYmd", "dayWeek", "chkDiv",
		"chkDivDesc" ]);
var ds_IN0101PrcsList = new DataSet([ "chkNo", "chkNm", "eqNo", "eqNm", "chkTp",
		"cycleDesc", "cycleCd", "cycleTp", "orgCd", "orgCdDesc", "eqNo",
		"calCd", "actYn", "dayYn", "lastChkYmd", "dayWeek", "chkDiv",
		"chkDivDesc" ]);
var ds_IN0101TpList = new DataSet([ "chkNo", "chkNm", "eqNo", "eqNm", "chkTp",
		"cycleDesc", "cycleCd", "cycleTp", "orgCd", "orgCdDesc", "eqNo",
		"calCd", "actYn", "dayYn", "lastChkYmd", "dayWeek", "chkDiv",
		"chkDivDesc" ]);
var ds_IN0101LocList = new DataSet([ "chkNo", "chkNm", "eqNo", "eqNm", "chkTp",
		"cycleDesc", "cycleCd", "cycleTp", "orgCd", "orgCdDesc", "eqNo",
		"calCd", "actYn", "dayYn", "lastChkYmd", "dayWeek", "chkDiv",
		"chkDivDesc" ]);
var ds_IN0101MyList = new DataSet([ "chkNo", "chkNm", "eqNo", "eqNm", "chkTp",
		"cycleDesc", "cycleCd", "cycleTp", "orgCd", "orgCdDesc", "eqNo",
		"calCd", "actYn", "dayYn", "lastChkYmd", "dayWeek", "chkDiv",
		"chkDivDesc" ]);

var ds_IN0101Sub01List = new DataSet([ "seqNo", "chkDtlNm", "chkPartDesc",
		"inputTp", "chkMinVal", "chkMaxVal", "warnMinVal", "warnMaxVal", "chkStdVal", "unitCd", "unitNm",
		"cmmnt", "chkDtlNo", "chkNo" ]);
var ds_IN0101Sub02List = new DataSet([ "actlYmd", "chkYmd", "chkUserId",
		"chkUserNm", "chkSts", "chkStsDesc" ]);

var fds_ChkTp = new DataSet([ "code", "value" ]); // 점검구분-검색조건

var ds_ChkTp = new DataSet([ "code", "value" ]); // 점검구분
var ds_CycleTp = new DataSet([ "code", "value" ]); // 주기유형
var ds_InputTp = new DataSet([ "code", "value" ]); // 입력형태
var ds_WeekCd = new DataSet([ "code", "value" ]); // 입력형태
var ds_CalenderCd = new DataSet(["code", "value"]); //캘린더

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

var newDate = new Date();
/* Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;

var CdRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var CdRowNumMy = -1 ;
var eqClsDiv = "EQ_PRCS";
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수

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
//	cf_RetrieveEquipTree();
}

/**
 * @class When Form Onload - Component Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_SetComponents() {
	// 점검마스터 작성
	in0101List = new ax5.ui.grid({
		target : $('#in0101List'),
		fixedWidth : false,
		columns : [ {
			key : "chkNo",
			label : "점검번호",
			width : 70,
			align : "center"
		}, {
			key : "chkNm",
			label : "점검명",
			width : 150,
			align : "left",
			editor : {
				type : "text"
			}
		}, {
			key : "eqNo",
			label : "설비번호",
			width : 70,
			align : "center"
		}, {
			key : "eqNm",
			label : "설비명",
			width : 150,
			align : "left"
		}, {
			key : "chkTp",
			label : "점검구분",
			width : 130,
			align : "left",
			editor : {
				type : "select"
			},
			config : {
				columnKeys : {
					optionValue : "code",
					optionText : "value"
				},
				options : ds_ChkTp
			}
		}, {
			key : "cycleDesc",
			label : "주기",
			width : 70,
			align : "center"
		}, {
			key : "orgCdDesc",
			label : "점검부서",
			width : 110,
			align : "left"
		} ]
	});

	in0101List = eval(gf_EnvGrid(in0101List));
	// 점검항목작성
	in0101Sub01List = new ax5.ui.grid({
		target : $('#in0101Sub01List'),
		fixedWidth : false,
		columns : [ {
			key : "seqNo",
			label : "순번",
			width : 50,
			align : "center",
			editor : {
				type : "text"
			}
		}, {
			key : "chkDtlNm",
			label : "점검항목",
			width : 200,
			align : "left",
			editor : {
				type : "text"
			}
		}, {
			key : "chkPartDesc",
			label : "점검부위",
			width : 200,
			align : "left",
			editor : {
				type : "text"
			}
		}, {
			key : "inputTp",
			label : "입력형태",
			width : 75,
			align : "center",
			editor : {
				type : "select"
			},
			config : {
				columnKeys : {
					optionValue : "code",
					optionText : "value"
				},
				options : ds_InputTp
			}
		}, {
			key : "chkMinVal",
			label : "허용 하한값",
			width : 85,
			align : "right",
			editor : {
				type : "text"
			}
		}, {
			key : "chkMaxVal",
			label : "허용 상한값",
			width : 85,
			align : "right",
			editor : {
				type : "text"
			}
		}, {
			key : "chkStdVal",
			label : "기준값",
			width : 80,
			align : "right",
			editor : {
				type : "text"
			}
		}, {
			key : "unitNm",
			label : "단위",
			width : 50,
			align : "center",
			formatter : "textButton"
		}, {
			key : "cmmnt",
			label : "비고",
			width : 260,
			align : "left",
			editor : {
				type : "text"
			}
		} ]
	});

	in0101Sub01List = eval(gf_EnvGrid(in0101Sub01List));
	// 점검일정
	in0101Sub02List = new ax5.ui.grid({
		target : $('#in0101Sub02List'),
		fixedWidth : false,
		columns : [ {
			key : "actlYmd",
			label : "계획1일자",
			width : 200,
			align : "center",
			editor : {
				type : "date",
				config : {
					parse: "yy-mm-dd",
					format : "yy-mm-dd"
				}
			}
		}, {
			key : "actlYmd",
			label : "계획3일자",
			width : 200,
			align : "center"
		}, {
			key : "chkYmd",
			label : "점검일자",
			width : 200,
			align : "center",
			editor : {
				type : "date",
				config : {
					parse: "yy-mm-dd",
					format : "yy-mm-dd"
				}
			}
		}, {
			key : "chkUserNm",
			label : "점검자",
			width : 200,
			align : "left"
		}, {
			key : "chkStsDesc",
			label : "이상여부",
			width : 100,
			align : "center",
			editor : {
				type : "checkbox",
				config : {
					trueValue : "Y",
					falseValue : "N"
				}
			}
		} ]
	});

	in0101Sub02List = eval(gf_EnvGrid(in0101Sub02List));

	$("#lastChkYmd").ax5picker({
		direction : "bottom",
		content : {
			type : 'date'
		}
	});

	$("#tabs").tabs({
		active : 0
	});

	$("#treeTabs").tabs({
		active : 0
	});

}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_IN0101List.bind(in0101List);
	ds_IN0101Sub01List.bind(in0101Sub01List);
	ds_IN0101Sub02List.bind(in0101Sub02List);

	// 상세화면
	ds_IN0101List.bind($("#in0101Form")[0]);
	ds_IN0101List.bind($("#in0101FormTab")[0]);

	fds_ChkTp.bind($("#fchkTp")[0], {
		val : "code",
		text : "value"
	});
	ds_ChkTp.bind($("#chkTp")[0], {
		val : "code",
		text : "value"
	});
	ds_CycleTp.bind($("#cycleTp")[0], {
		val : "code",
		text : "value"
	});
	ds_WeekCd.bind($("#dayWeek")[0], {
		val : "code",
		text : "value"
	});

	ds_CalenderCd.bind($("#calCd")[0], {val: "code", text: "value"});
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

	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		in0101List.repaint();
	});


	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		in0101List.repaint();
	});

	// 점검항목작성 그리드 이벤트
	in0101List.setEvents({
		body : {
			// Row 변경시 이벤트
			onRowChanged : function(obj) {
				if(obj.dindex == -1) {
					if(eqClsDiv == "EQ_PRCS") {
						if(CdRowNumPrcs > -1) {
							obj.dindex = CdRowNumPrcs ;
						}
					} else if(eqClsDiv == "EQ_TP") {
						if(CdRowNumTp > -1) {
							obj.dindex = CdRowNumTp ;
						}
					} else if(eqClsDiv == "EQ_LOC") {
						if(CdRowNumLoc > -1) {
							obj.dindex = CdRowNumLoc ;
						}
					} else if(eqClsDiv == "EQ_MY") {
						if(CdRowNumMy > -1) {
							obj.dindex = CdRowNumMy ;
						}
					}
				}
				CdRowNum = obj.dindex ;
				parent.gv_eqNo = obj.list[obj.dindex].eqNo ;	//전역변수에 설비번호 넣기
				if(eqClsDiv == "EQ_PRCS") {
					CdRowNumPrcs = CdRowNum ;
				} else if(eqClsDiv == "EQ_TP") {
					CdRowNumTp = CdRowNum ;
				} else if(eqClsDiv == "EQ_LOC") {
					CdRowNumLoc = CdRowNum ;
				} else if(eqClsDiv == "EQ_MY") {
					CdRowNumMy = CdRowNum ;
				}

				if (obj.dindex > -1) {
					if (obj.item.dayYn === "Y") {
						$("#cycleCd").prop("disabled", true);
						$("#cycleTp").prop("disabled", true);
					} else {
						$("#cycleCd").prop("disabled", false);
						$("#cycleTp").prop("disabled", false);
					}

					cf_RetrieveIN0101ListSub(obj.item.chkNo);
					cf_RetrieveIN0101ListSub2(obj.item.chkNo);
				}
				//$("#in0101Cnt2").text("[" + ds_IN0101Sub01List.size() + "]")
				//$("#in0101Cnt3").text("[" + ds_IN0101Sub02List.size() + "]")
			}
		}
	});

	// 설비별 점검마스터 상세내역 그리드 이벤트
	in0101Sub01List.setEvents({
		body : {
			onExtendClick : function(obj) {
				if (obj.key == "unitNm") { // 점검자 팝업

					var datas = {
					};
					var newWin = gf_PostOpen("/pw/jsp/common/popup/unitCdPop.jsp", "unitCdPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
						ds_IN0101Sub01List.set(obj.dindex, "unitCd",
								data["unitCd"]);
						ds_IN0101Sub01List.set(obj.dindex, "unitNm",
								data["unitNm"]);
						in0101Sub01List.repaint();
					});
				}
			}
		}
	});

	// 점검종류
	$("#chkDivBtn").on("click", function(event) {
		event.preventDefault();

		if (ds_IN0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}

		var position = ds_IN0101List.getPosition();
		var datas = {
			commGrpCd : "CHK_DIV"
//			commCdNm : $("#chkDivDesc").val()
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/scCommPop.jsp", "stdNoPop", "toolbar=no,scrollbars=no,width=600,height=600", datas, false, true, function(data){
			ds_IN0101List.set(position, "chkDiv", data["commCd"]);
			ds_IN0101List.set(position, "chkDivDesc", data["commCdNm"]);
		});
	});

	// 상세정보 설비 버튼 이벤트
	$("#eqNoBtn").on("click", function(event) {
		event.preventDefault();

		if (ds_IN0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}

		var position = ds_IN0101List.getPosition();

		var datas = {
			 eqNo : ds_IN0101List.get(position, "eqNo")
		   , revNo : gv_revNo
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			ds_IN0101List.set(position, "eqNo", data["eqNo"]);
			ds_IN0101List.set(position, "eqNm", data["eqNm"]);
		});
	});

	$("#eqNo").on("keyup", function() {
		if ($("#eqNo").val() === "") {
			$("#eqNm").val("");
		}
	});

	// 검색 부서 버튼이벤트
	$("#forgCdBtn").on("click", function(event) {
		event.preventDefault();
		var datas = {
			orgCd : $("#forgCd").val(),
			orgNm : $("#forgCdDesc").val()
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#forgCd").val(data["orgCd"]);
			$("#forgCdDesc").val(data["orgNm"]);
		});
	});

	// 검색코드 keyup이벤트
	$("#forgCd").on("keyup", function() {
		if ($("#forgCd").val() === "") {
			$("#forgCdDesc").val("");
		}
	});

	$("#orgCdBtn").on("click", function(event) {

		if (ds_IN0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}

		var position = ds_IN0101List.getPosition();
		var datas = {
			orgCd : ds_IN0101List.get(position, "orgCd"),
			orgNm : ds_IN0101List.get(position, "orgCdDesc")
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			ds_IN0101List.set(position, "orgCd", data["orgCd"]);
			ds_IN0101List.set(position, "orgCdDesc", data["orgNm"]);
		});
	});

	$("#orgCd").on("keyup", function() {
		if ($("#orgCd").val() === "") {
			$("#orgCdDesc").val("");
		}
	});

	$("#feqNoBtn").on("click", function(event) {
		event.preventDefault();
		var datas = {
			 eqNo : $("#feqNo").val()
		   , revNo : gv_revNo
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
			$("#feqNoDesc").val(data["eqNm"]);
		});
	});

	$("#feqNo").on("keyup", function() {
		if ($("#feqNo").val() === "") {
			$("#feqNoDesc").val("");
		}
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveIN0101List();
	});
	/* Save WorkBaseList. */
	$("#formSave").click(function() {
		cf_Save();
	});

	// 점검목록 버튼이벤트
	/* Add Row */
	$("#addRowSave").click(
			function() {
				fv_GvSingleData = gf_GetDBSequence("SQIN_CHECK_01");

				var row = gf_DataSetAddRow(ds_IN0101List);

				ds_IN0101List.set(row, "chkNo", fv_GvSingleData); // 점검번호세팅
				ds_IN0101List.set(row, "actYn", "Y"); // 점검시행 Y로 세팅
				ds_IN0101List.set(row, "lastChkYmd", $.datepicker.formatDate(
						"yy-mm-dd", new Date())); // 최종점검일 오늘일짜로 세팅

			});

	/* Delete Row */
	$("#delRowSave").click(function() {
		gf_DataSetChkDel(ds_IN0101List);
	});
	/* Cancel */
	$("#cancelBtnSave").click(function() {
		ds_IN0101List.reset();
		if (ds_IN0101List.size() > 0)
			ds_IN0101List.setPosition(0);
	});

	// 점검항목 버튼이벤트
	/* Add Row */
	$("#addRowSaveSub").click(
			function() {
				if (ds_IN0101List.size() === 0) {
					gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
					return false;
				} else {
					var chkNo = ds_IN0101List.get(ds_IN0101List.getPosition(), "chkNo");
				}

				fv_GvSingleData = gf_GetDBSequence("SQIN_CHECK_ITEM_01");

				var row = gf_DataSetAddRow(ds_IN0101Sub01List);

				ds_IN0101Sub01List.set(row, "chkDtlNo", fv_GvSingleData);

				ds_IN0101Sub01List.set(row, "chkNo", chkNo);
			});

	/* Delete Row */
	$("#delRowSaveSub").click(function() {
		if (ds_IN0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		} else {
			gf_DataSetChkDel(ds_IN0101Sub01List);
		}
	});

	/* Cancel */
	$("#cancelBtnSaveSub").click(function() {
		ds_IN0101Sub01List.reset();
		if (ds_IN0101Sub01List.size() > 0)
			ds_IN0101Sub01List.setPosition(0);
	});

	$("#dayYn").on("click", function() {
		var row = ds_IN0101List.getPosition();
		if ($("#dayYn").prop("checked")) {
			$("#cycleCd").val("1");
			ds_IN0101List.set(row, "cycleCd", "1");
			$("#cycleCd").prop("disabled", true);
			$("#cycleTp").val("D");
			ds_IN0101List.set(row, "cycleTp", "D");
			$("#cycleTp").prop("disabled", true);
		} else {
			$("#cycleCd").val("");
			ds_IN0101List.set(row, "cycleCd", "");
			$("#cycleCd").prop("disabled", false);
			$("#cycleTp").val("");
			ds_IN0101List.set(row, "cycleTp", "");
			$("#cycleTp").prop("disabled", false);
		}
	});

	// 엑셀 다운로드
	gf_ContextMenu(in0101List, "점검데이터");
	gf_ContextMenu(in0101Sub01List, "점검항목");
	gf_ContextMenu(in0101Sub02List, "점검일정");

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});


	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {
			eqClsDiv = "EQ_PRCS";
			ds_IN0101List.setAllData(ds_IN0101PrcsList.getAllData());
			ds_IN0101List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_IN0101List.setAllData(ds_IN0101TpList.getAllData());
			ds_IN0101List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_IN0101List.setAllData(ds_IN0101LocList.getAllData());
			ds_IN0101List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_IN0101List.setAllData(ds_IN0101MyList.getAllData());
			ds_IN0101List.setPosition(CdRowNumMy);
			treeName = 'myTree' ;
		}
		oldFindTreeName = "" ;
	    nodeList = null ;

	});

	//=================== Tree 찾기 기능 시작==============================//
	// 관련변수선언 : var findTreeIndx = 0;
	var findTreeIndx = 0;
	//Tree Keyenter 찾기
	$("#findTreeName").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13) {
        	if (oldFindTreeName != $("#findTreeName").val()) {
	    		nodeList = null ;
	    		$("#treeNext").trigger("click");
				oldFindTreeName = $("#findTreeName").val();
			} else {
	    		$("#treeNext").trigger("click");
				oldFindTreeName = $("#findTreeName").val();
			}
			$('#findTreeName').focus();
    	}
	});

	$("#findTreeName").on("keypress",function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13){
        	if (oldFindTreeName != $("#findTreeName").val()) {
	    		nodeList = null ;
	    		$("#treeNext").trigger("click");
				oldFindTreeName = $("#findTreeName").val();
			} else {
	    		$("#treeNext").trigger("click");
				oldFindTreeName = $("#findTreeName").val();
			}
			$('#findTreeName').focus();
		}
	});
	
	/*  Tree 초기화 */
	$("#treeInit").click(function(){
		$.fn.zTree.getZTreeObj(treeName).refresh();
	});

	//Tree다음찾기
	$("#treeNext").on("click",function(event){
		if(typeof(nodeList) == "undefined" || nodeList == null) {
			findTreeName = $("#findTreeName").val() ;
			var params = {
					  treeName : treeName
	                , findTreeName: findTreeName
			}
	
			nodeList = findTreeNode(params) ;
		} else {
			if (findTreeIndx >= nodeList.length -1)  {
				findTreeIndx = 0 ;
			} else {
				findTreeIndx = findTreeIndx + 1 ;
			}
			findTreeNodeNext(treeName, nodeList, findTreeIndx) ;
		}
	});

	//Tree이전찾기
	$("#treePrev").on("click",function(event){
		if(typeof(nodeList) == "undefined" || nodeList == null) {
			findTreeName = $("#findTreeName").val() ;
			var params = {
					  treeName : treeName
	                , findTreeName: findTreeName
			}
	
			nodeList = findTreeNode(params) ;
		} else {
			if (findTreeIndx == 0)  {
				findTreeIndx = nodeList.length -1 ;
			} else {
				findTreeIndx = findTreeIndx - 1 ;
			}
			findTreeNodeNext(treeName, nodeList, findTreeIndx) ;
		}
	});
	//=================== Tree 찾기 기능 끝==============================//
}

/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {
	var CONST_FILTER_FIRST_OPTION = {
		code : "",
		value : ""
	};
	var CONST_FILTER_EMPTY = {
		code : "",
		value : ""
	};

	gf_GetCommCds("CHECK_TYPE", fds_ChkTp);
	// gf_GetCommCds("CHECK_TYPE", fds_ChkTp, function(){
	// fds_ChkTp.insert(0, CONST_FILTER_FIRST_OPTION);
	// });

	// gf_GetCommCds("CHECK_TYPE", fds_ChkTp);

	gf_GetCommCds("CHECK_TYPE", ds_ChkTp, function() {
		ds_ChkTp.insert(0, CONST_FILTER_EMPTY);
	});

	gf_GetCommCds("PERIOD_TYPE", ds_CycleTp, function() {
		ds_CycleTp.insert(0, CONST_FILTER_EMPTY);
	});

	gf_GetCommCds("INPUT_TYPE", ds_InputTp, function() {
		ds_InputTp.insert(0, CONST_FILTER_EMPTY);
	});
	gf_GetCommCds("WEEK_CD", ds_WeekCd, function() {
		ds_WeekCd.insert(0, CONST_FILTER_EMPTY);
	});

	ajax(CONST.CALENDER, {}, function (_data) {
        var _dataResult = _data["ds_Calender"];
        _dataResult.forEach(function (obj) {
        	ds_CalenderCd.add(obj);
        });
        ds_CalenderCd.setPosition(0);
    });

    ds_CalenderCd.insert(0, CONST_FILTER_EMPTY);

	$('#fchkTp').multipleSelect({
		width : 200
	});

	$('#lastChkYmd').ax5picker("setValue", 0, newDate.format('YYYY-MM-DD'));

	$('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');
	$('#tabs-3').attr('class','tab-pane');

	//설비공정 Tree값 	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값 	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);


	cf_RetrieveIN0101Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveIN0101Tree(){
	ds_IN0101List.clear();
	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_IN0101List
	                , funcName : cf_RetrieveIN0101List
	                , root : ""
	                  }
	cf_treeRender(treeParams);


	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_IN0101List
	                , funcName : cf_RetrieveIN0101List
	                , root : ""
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);
}

function cf_RetrieveIN0101List() {
	if (clsCd == 'N') return ;

//	if(clsCd == '' && clsCdOne == '') {
//		ds_IN0101List.clearData();
//		return false;
//	}
	var fchkTp = gf_MultiSelectParam($("#fchkTp").val());

	var params = $.extend($("#searchForm").serializeObject(),
	        {revNo : gv_revNo},
			{eqNo : clsCd},
			{eqClsDiv : eqClsDiv},
			{clsCdOne : clsCdOne},
			{userId : gv_userId},
			{fchkTp : fchkTp}
	);

	gf_Transaction("RETRIEVE_IN0101", "/pw/in/retrieveIN0101.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveIN0101ListSub(chkNo) {
	var params = {
	    revNo : gv_revNo,
		chkNo : chkNo
	};
	gf_Transaction("RETRIEVE_IN0101SUB", "/pw/in/retrieveIN0101Sub.xpl",
			params, {}, "f_Callback", true);
}

function cf_RetrieveIN0101ListSub2(chkNo) {
	var params = {
	    revNo : gv_revNo,
		chkNo : chkNo
	};
	gf_Transaction("RETRIEVE_IN0101SUB2", "/pw/in/retrieveIN0101Sub2.xpl",
			params, {}, "f_Callback", true);
}

/**
 * @class 점검데이터 기본정보 Save.
 * @author
 * @since
 * @version 1.0
 */
function cf_Save() {
	var params = {};
	var dataSets = null;

	if (!ds_IN0101List.isUpdate() && !ds_IN0101Sub01List.isUpdate()) {
		gf_ToastMsg("bqs.err.noSaveData", 'danger', 'N');
		return;
	}

	// 필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('in0101List, in0101Sub01List')) {
		return false;
	}

	dataSets = {
		ds_IN0101List : ds_IN0101List.getAllData("U"),
		ds_IN0101Sub01List : ds_IN0101Sub01List.getAllData("U")
	};

	gf_Transaction("SAVE_IN0101LIST", "/pw/in/saveIN0101List.xpl", params,
			dataSets, "f_Callback", true);
}

function cf_RetrieveEquipTree() {
	var params = {};
	var dataSets = {};

	gf_Transaction("RETRIEVE_MENU_FORM_EQUIP_TREE",
			"/pw/eq/retrieveEQ0101Tree.xpl", params, dataSets, "f_Callback",
			true);
}

/**
 * @class Input Data Check gf_ValChk() 함수에서 호출함 / 필수및 길이 이외의 Valildation만 체크함
 * @author
 * @since
 * @version 1.0
 */
function cf_dataCheck() {
	var msg = [];
	var grdNm = [];
	var k = 0;
	var row = 0;
	for (var i = 0, length = ds_IN0101List.size(); i < length; i++) {
		row = i + 1;
		if (ds_IN0101List.getStatus(i) === 'NORMAL'
				|| ds_IN0101List.getStatus(i) === 'DELETE')
			continue;

		if (ds_IN0101List.get(i, "dayYn") != 'Y') {
			if (!gf_Validate("required", ds_IN0101List.get(i, "cycleCd"), "")) {
				msg[k] = '[점검항목작성] 일상점검이 아닌경우 주기는 필수 항목입니다．[행 : ' + row + ']';
				k++;
			}

			if (ds_IN0101List.get(i, "cycleCd") === '1'
					&& ds_IN0101List.get(i, "cycleTp") === 'D') {
				msg[k] = '[점검항목작성] 일상점검이 아닌경우 주기가 [1일]이면 일상점검을 체크 하시기 바랍니다．[행 : '
						+ row + ']';
				k++;
			}
		}

		if (ds_IN0101Sub01List.size() === 0){
			msg[k] = '[점검항목] 점검항목tab의 점검항목은 필수 입력사항입니다. [행 : ' + row + ']';
			k++;
		}

		k = k + i;
	}



	// return true;
	return msg;
}

/**
 * @class Transaction Callback Function
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function f_Callback(strSvcId, resultData) {
	if (!gf_ChkTransaction(strSvcId, resultData, true)) {
		return;
	}

	switch (strSvcId) {
	case "RETRIEVE_IN0101":
		ds_IN0101List.setAllData(resultData.ds_IN0101List);
		if(eqClsDiv == "EQ_PRCS") {
  			ds_IN0101PrcsList.setAllData(resultData.ds_IN0101List);
  		} else if(eqClsDiv == "EQ_TP") {
  			ds_IN0101TpList.setAllData(resultData.ds_IN0101List);
  		} else if(eqClsDiv == "EQ_LOC") {
  			ds_IN0101LocList.setAllData(resultData.ds_IN0101List);
  		} else if(eqClsDiv == "EQ_MY") {
  			ds_IN0101MyList.setAllData(resultData.ds_IN0101List);
  		}
		gf_SetSort(in0101List);
		if (ds_IN0101List.size() > 0) {
			ds_IN0101List.setPosition(0);
		} else {
			ds_IN0101Sub01List.clear();
			ds_IN0101Sub02List.clear();
		}

		break;
	case "RETRIEVE_IN0101SUB":
		ds_IN0101Sub01List.setAllData(resultData.ds_IN0101Sub01List);
		gf_SetSort(in0101Sub01List);
		var in0101ListSubSize = ds_IN0101Sub01List.size();
		//$("#in0101Cnt2").text("[" + in0101ListSubSize + "]")
		if (in0101ListSubSize > 0) {
			ds_IN0101Sub01List.setPosition(0);
		}
		break;
	case "RETRIEVE_IN0101SUB2":
		ds_IN0101Sub02List.setAllData(resultData.ds_IN0101Sub02List);
		gf_SetSort(in0101Sub02List);
		var in0101ListSubSize2 = ds_IN0101Sub02List.size();
		//$("#in0101Cnt3").text("[" + in0101ListSubSize2 + "]")
		if (in0101ListSubSize2 > 0) {
			ds_IN0101Sub02List.setPosition(0);
		}
		break;
	case "RETRIEVE_MENU_FORM_EQUIP_TREE":
		ds_PrcsTree.setAllData(resultData.ds_PrcsTree);
		ds_IN0101List.clear();
		cf_treeRender(treeId, treeDataset, null, ds_IN0101List, cf_RetrieveIN0101List);
		break;
	case "SAVE_IN0101LIST":
		ds_IN0101List.apply();
		ds_IN0101Sub01List.apply();
		gf_ToastMsg('저장 되었습니다', 'primary', 'N');
		break;
	default:
		break;
	}
}

// Grid환경설정후 Call Back
function cf_GridReSet() {
	location.reload(); // 적용후 프레임 새로고침
}

/**
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	ds_IN0101List.saveRow();
	ds_IN0101Sub01List.saveRow();
	ds_IN0101Sub02List.saveRow();
	if (ds_IN0101List.isUpdate() || ds_IN0101Sub01List.isUpdate()
			|| ds_IN0101Sub02List.isUpdate()) {
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}
