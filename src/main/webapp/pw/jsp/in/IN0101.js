/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/
/*Menu Dataset */
var ds_IN0101List = new DataSet(["companyCd", "chkRevNo", "chkRevSeq", "chkRevYmd", "chkRevSts", "chkNo", "chkNm", "eqNo", "eqNm", "chkTp",
		"cycleDesc", "cycleCd", "cycleTp", "orgCd", "orgCdDesc", "eqNo",
		"calCd", "actYn", "dayYn", "lastChkYmd", "chkStdMd", "dayWeek", "chkDiv", "unitNm",
		"chkDivDesc", "pmTp", "grpYn", "unitCd", "useAmt", "chkGrpNo", "chkGrpNm", "chkGrpYn", "fstRegUserId", "chkRevNo", "eqGrd", "fnlEditUserId"]);
var ds_IN0101PrcsList = new DataSet(["companyCd", "chkRevNo", "chkRevSeq", "chkRevYmd", "chkRevSts", "chkNo", "chkNm", "eqNo", "eqNm", "chkTp",
		"cycleDesc", "cycleCd", "cycleTp", "orgCd", "orgCdDesc", "eqNo",
		"calCd", "actYn", "dayYn", "lastChkYmd", "chkStdMd", "dayWeek", "chkDiv", "unitNm",
		"chkDivDesc", "pmTp", "grpYn", "unitCd", "useAmt", "chkGrpNo", "chkGrpNm", "chkGrpYn", "fstRegUserId","chkRevNo", "eqGrd", "fnlEditUserId"]);
var ds_IN0101TpList = new DataSet(["companyCd", "chkRevNo", "chkRevSeq", "chkRevYmd", "chkRevSts", "chkNo", "chkNm", "eqNo", "eqNm", "chkTp",
		"cycleDesc", "cycleCd", "cycleTp", "orgCd", "orgCdDesc", "eqNo",
		"calCd", "actYn", "dayYn", "lastChkYmd", "chkStdMd", "dayWeek", "chkDiv", "unitNm",
		"chkDivDesc", "pmTp", "grpYn", "unitCd", "useAmt", "chkGrpNo", "chkGrpNm", "chkGrpYn", "fstRegUserId", "chkRevNo", "eqGrd", "fnlEditUserId"]);
var ds_IN0101LocList = new DataSet(["companyCd", "chkRevNo", "chkRevSeq", "chkRevYmd", "chkRevSts", "chkNo", "chkNm", "eqNo", "eqNm", "chkTp",
		"cycleDesc", "cycleCd", "cycleTp", "orgCd", "orgCdDesc", "eqNo",
		"calCd", "actYn", "dayYn", "lastChkYmd", "chkStdMd", "dayWeek", "chkDiv", "unitNm",
		"chkDivDesc", "pmTp", "grpYn", "unitCd", "useAmt", "chkGrpNo", "chkGrpNm", "chkGrpYn", "fstRegUserId", "chkRevNo", "eqGrd", "fnlEditUserId"]);
var ds_IN0101MyList = new DataSet(["companyCd", "chkRevNo", "chkRevSeq", "chkRevYmd", "chkRevSts", "chkNo", "chkNm", "eqNo", "eqNm", "chkTp",
		"cycleDesc", "cycleCd", "cycleTp", "orgCd", "orgCdDesc", "eqNo",
		"calCd", "actYn", "dayYn", "lastChkYmd", "chkStdMd", "dayWeek", "chkDiv", "unitNm",
		"chkDivDesc", "pmTp", "grpYn", "unitCd", "useAmt", "chkGrpNo", "chkGrpNm", "chkGrpYn", "fstRegUserId", "chkRevNo", "eqGrd", "fnlEditUserId"]);

var ds_IN0201DList = new DataSet(["companyCd", "seqNo", "chkDtlNm", "chkPartDesc", "inputTp", "chkMinVal", "chkMaxVal", "warnMinVal", "warnMaxVal"
        , "chkStdVal", "unitCd", "unitNm", "cmmnt", "chkDtlNo", "chkNo", "chkMethod", "autoChk", "chkCon", "workTp" ]);
var ds_IN0201PList = new DataSet(["companyCd", "userSeq", "chkNo", "userId", "userNm" ]);
var ds_IN0101Sub02List = new DataSet(["companyCd", "actlYmd", "chkUserNm", "chkStsDesc", "cmpltYn", "cmplYmd"]);

var ds_IN0101RList = new DataSet(["companyCd", "chkRevNo", "chkRevSeq", "chkRevYmd", "chkRevSts", "chkNo", "chkNm", "eqNo", "eqNm", "chkTp",
		"cycleDesc", "cycleCd", "cycleTp", "orgCd", "orgCdDesc", "eqNo",
		"calCd", "actYn", "dayYn", "lastChkYmd", "chkStdMd", "dayWeek", "chkDiv", "unitNm",
		"chkDivDesc", "pmTp", "grpYn", "unitCd", "useAmt", "chkGrpNo", "chkGrpNm", "chkGrpYn", "fstRegUserId", "fstRegDt", "chkRevStsNm", "cmmnt" ]);

var ds_IN0201DRList = new DataSet(["companyCd", "chkRevSeq", "seqNo", "chkDtlNm", "chkPartDesc",
		"inputTp", "chkMinVal", "chkMaxVal", "warnMinVal", "warnMaxVal", "chkStdVal", "unitCd", "unitNm",
		"cmmnt", "chkDtlNo", "chkNo", "chkMethod", "autoChk", "chkCon", "workTp" ]);

var ds_IN0101CopyList = new DataSet(["companyCd", "chkRevNo", "chkRevSeq", "chkRevYmd", "chkRevSts", "chkNo", "chkNm", "eqNo", "eqNm", "chkTp",
		"cycleDesc", "cycleCd", "cycleTp", "orgCd", "orgCdDesc", "eqNo",
		"calCd", "actYn", "dayYn", "lastChkYmd", "chkStdMd", "dayWeek", "chkDiv", "unitNm",
		"chkDivDesc", "pmTp", "grpYn", "unitCd", "useAmt", "chkGrpNo", "chkGrpNm", "chkGrpYn", "fstRegUserId", "chkRevNo", "eqGrd", "fnlEditUserId"]);

var ds_IN0201DCopyList = new DataSet(["companyCd", "seqNo", "chkDtlNm", "chkPartDesc", "inputTp", "chkMinVal", "chkMaxVal", "warnMinVal", "warnMaxVal"
        , "chkStdVal", "unitCd", "unitNm", "cmmnt", "chkDtlNo", "chkNo", "chkMethod", "autoChk", "chkCon" ]);

var ds_IN0101ListCnt = new DataSet(["eqGrd", "grdCnt" ]);

var fds_ChkTp = new DataSet([ "code", "value" ]); // 점검구분-검색조건

var ds_ChkTp = new DataSet([ "code", "value" ]); // 점검구분
var ds_CycleTp = new DataSet([ "code", "value", "refCd1" ]); // 주기유형
var ds_CycleCd = new DataSet([ "code", "value", "refCd1" ]); // 주기유형
var ds_InputTp = new DataSet([ "code", "value" ]); // 입력형태
var ds_WeekCd = new DataSet([ "code", "value" ]); // 요일
var ds_CalenderCd = new DataSet(["code", "value", "refCd1"]); //캘린더
var ds_RevSts = new DataSet(["code", "value"]);	// 리비전상태
var ds_ChkCon = new DataSet(["code", "value"]);	// 점검수행조건
var ds_UnitCd = new DataSet(["code", "value"]);	// 단위
var ds_EqGrdS = new DataSet([ "code", "value" ]); // 평가등급
var ds_EqGrd  = new DataSet([ "code", "value" ]); // 평가등급
var ds_RepairTp  = new DataSet([ "code", "value" ]); // 수리구분(전기/기계/합동)
var ds_DayYn  = new DataSet([ "code", "value" ]); // 점검구분(Y : 일상점검, N : 예방점검)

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


var tmpChktp   ;
var tmpChkno   ;
var tmpEqno    ;
var tmpOrgcd   ;
var tmpCycleCd ;
var tmpCycleTp ;
var tmpChkRevSeq ;

var saveDiv = "U";
var v_GetPisition = 0; ;
var fchkTp = "" ;

var v_key = "" ;		//저장 전 키 값
var retrieveDiv = "FORM"; // 조회구분(트리 or 조회버튼)
var grdCnt = "";

var detailUpdate = "N";	// 저장 시 점검항목 수정 여부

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

	// 점검마스터 List
	in0101List = new ax5.ui.grid({
		target : $('#in0101List'),
		fixedWidth : false,
		columns : [{}]
	});

	in0101List = eval(gf_EnvGrid(in0101List));

	// 점검항목 List
	in0201DList = new ax5.ui.grid({
		target : $('#in0201DList'),
		fixedWidth : false,
		columns : [{}]
	});

	in0201DList = eval(gf_EnvGrid(in0201DList));

	// 점검일정 List
	in0101Sub02List = new ax5.ui.grid({
		target : $('#in0101Sub02List'),
		fixedWidth : false,
		columns : [{}]
	});

	in0101Sub02List = eval(gf_EnvGrid(in0101Sub02List));

	// 점검마스터 리비전 List
	in0201PList = new ax5.ui.grid({
		target : $('#in0201PList'),
		fixedWidth : false,
		columns : [{}]
	});

	in0201PList = eval(gf_EnvGrid(in0201PList));

	// 점검마스터 리비전 List
	in0101RList = new ax5.ui.grid({
		target : $('#in0101RList'),
		fixedWidth : false,
		columns : [{}]
	});

	in0101RList = eval(gf_EnvGrid(in0101RList));

	// 점검항목 리비전 List
	in0201DRList = new ax5.ui.grid({
		target : $('#in0201DRList'),
		fixedWidth : false,
		columns : [{}]
	});

	in0201DRList = eval(gf_EnvGrid(in0201DRList));

	$("#lastChkYmd").ax5picker({
		direction : "bottom",
		content : {
			type : 'date'
		}
	});

	$("#tabs").tabs({
		active : 0
	});

	$("#revTabs").tabs({
		active : 0
	});

	$("#treeTabs").tabs({
		active : 0
	});

	$("#chkStdMd").ax5picker({direction: "bottom", content: {type: 'date'}});

}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_IN0101List.bind(in0101List);
	ds_IN0201DList.bind(in0201DList);
	ds_IN0101Sub02List.bind(in0101Sub02List);
	ds_IN0101RList.bind(in0101RList);
	ds_IN0201PList.bind(in0201PList);
	ds_IN0201DRList.bind(in0201DRList);

	// 상세화면
	ds_IN0101List.bind($("#in0101Form")[0]);
	ds_IN0101List.bind($("#in0101FormTab")[0]);
	ds_IN0101RList.bind($("#in0101RForm")[0]);

//	fds_ChkTp.bind($("#fchkTp")[0], {val : "code",text : "value"});
//	ds_ChkTp.bind($("select[name=chkTp]")[0], {val: "code", text: "value"});
//	ds_ChkTp.bind($("select[name=chkTp]")[1], {val: "code", text: "value"});

    ds_EqGrdS.bind($("#eqGrdS")[0], {val: "code", text: "value"});
    ds_EqGrd.bind($("#eqGrd")[0], {val: "code", text: "value"});

	ds_CycleTp.bind($("select[name=cycleTp]")[0], {val: "code", text: "value"});


	ds_CycleCd.bind($("select[name=cycleCd]")[0], {val: "code", text: "value"});

	ds_WeekCd.bind($("select[name=dayWeek]")[0], {val: "code", text: "value"});

	ds_CalenderCd.bind($("select[name=calCd]")[0], {val: "code", text: "value"});
	ds_CalenderCd.bind($("select[name=calCd]")[1], {val: "code", text: "value"});
	ds_DayYn.bind($("#dayYnS")[0], {val: "code", text: "value"});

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

	$("#chkStdMd").on("change",function(){
		if(gv_privs.indexOf("EMS_ADMIN") == "-1") {
			// 계획일자가 현재일자보다 작은 경우 현재일자로 세팅해줌 (현재일보다 이전일자 작업 안되도록 처리)
			if(ax5.util.date(this.value,{ return: 'yyyy-MM-dd'}) < ax5.util.date(ds_IN0101List.get(CdRowNum, "chkStdMd"),{ return: 'yyyy-MM-dd'})) {
				gf_ToastMsg('작업일자가 현재일자보다 이전일자입니다.', 'danger', 'N') ;
				$("#chkStdMd").val(ax5.util.date(ds_IN0101List.get(CdRowNum, "chkStdMd"),{ return: 'yyyy-MM-dd'}));
			}
		}
   });

	// 점검항목작성 그리드 이벤트
	in0101List.setEvents({
		body : {
			// Row 변경시 이벤트
			onRowChanged : function(obj) {
				ds_IN0201DList.clear();
				ds_IN0101Sub02List.clear();
				ds_IN0101RList.clear();
				ds_IN0201PList.clear();
				ds_IN0201DRList.clear();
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
				if(obj.dindex == -1) {
					CdRowNum = 0;
				} else {
					CdRowNum = obj.dindex ;
				}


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
					$(".editInput").removeAttr('disabled');
					$(".editBtn").removeAttr('disabled');
					$("#eqNoBtn, #orgCdBtn").show();
					cf_pmTpCheck(obj.dindex);

					if (obj.item.dayYn === "Y") {
						$("#cycleCd").attr("disabled", true);	//캘랜더코드
						$("#cycleTp").attr("disabled", true);	//주기
						$("#dayWeek").attr("disabled", true);	//요일
						$("#dayWeek").val("");	//요일
						$("#pmTp1, #pmTp2").attr("disabled", true);
					} else {
						$("#cycleCd").attr("disabled", false);
						$("#cycleTp").attr("disabled", false);
						$("#dayWeek").attr("disabled", false);
						$("#pmTp1, #pmTp2").removeAttr("disabled");
					}

					tmpChkno   = obj.list[CdRowNum].chkNo ;
					tmpEqno    = obj.list[CdRowNum].eqNo ;
					tmpOrgcd   = obj.list[CdRowNum].orgCd ;
					tmpCycleCd = obj.list[CdRowNum].cycleCd ;
					tmpCycleTp = obj.list[CdRowNum].cycleTp ;


					if(obj.list[CdRowNum].chkRevNo != "") {
						saveDiv = "U";
					} else {
						saveDiv = "C";
					}

					cf_RetrieveIN0101ListSub(tmpChkno);
					cf_RetrieveIN0101ListSub2(tmpChkno);
					cf_retrieveIN0101RList(tmpChkno);
					cf_RetrieveIN0201PList(tmpChkno);
				}
			}
		}
	});

	// 설비별 점검마스터 상세내역 그리드 이벤트
	in0201DList.setEvents({
		body : {
			onExtendClick : function(obj) {
				if (obj.key == "unitNm") { // 점검자 팝업

					var datas = {
						companyCd : gv_companyCd
					};
					var newWin = gf_PostOpen("/pw/jsp/common/popup/unitCdPop.jsp", "unitCdPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
						ds_IN0201DList.set(obj.dindex, "unitCd", data["unitCd"]);
						ds_IN0201DList.set(obj.dindex, "unitNm", data["unitNm"]);
						in0201DList.repaint();
					});
				}
			},
			onDataChanged: function (obj) {
		     if(obj.key == "chkStdVal" || obj.key == "chkMinVal" || obj.key == "chkMaxVal" || obj.key == "warnMinVal" || obj.key == "warnMaxVal"){
		     	if(obj.value != "") {
					if(!/[0-9|.]/g.test(obj.value)) {
						ds_IN0201DList.set(obj.dindex,obj.key,0);
					} else if( /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/g.test(obj.value)) {
						ds_IN0201DList.set(obj.dindex,obj.key,0);
					} else if( /[a-z|A-Z]/g.test(obj.value)) {
						ds_IN0201DList.set(obj.dindex,obj.key,0);
					}
		     	} else {
		     		ds_IN0201DList.set(obj.dindex,obj.key,'');
		     	}
		     } else if(obj.key == "inputTp") {
		     	in0201DList.repaint() ;
		     	if(obj.value == "STS") {
		     		ds_IN0201DList.set(obj.dindex,'chkStdVal','');
		     		ds_IN0201DList.set(obj.dindex,'chkMinVal','');
		     		ds_IN0201DList.set(obj.dindex,'chkMaxVal','');
		     		ds_IN0201DList.set(obj.dindex,'warnMinVal','');
		     		ds_IN0201DList.set(obj.dindex,'warnMaxVal','');
		     		ds_IN0201DList.set(obj.dindex,'unitCd','');
		     	} else if(obj.value == "NUM") {
					ds_IN0201DList.set(obj.dindex,'chkStdVal',"0");
		     		ds_IN0201DList.set(obj.dindex,'chkMinVal',"0");
		     		ds_IN0201DList.set(obj.dindex,'chkMaxVal',"0");
		     		ds_IN0201DList.set(obj.dindex,'warnMinVal',"0");
		     		ds_IN0201DList.set(obj.dindex,'warnMaxVal',"0");
		     	}
		     }
		  }
		}
	});

	in0201PList.setEvents({
		body : {
			onExtendClick : function(obj) {
				if (obj.key == "userId") { // 점검자 팝업

					var datas = {
						userId : gv_userId
					  , companyCd : gv_companyCd
					};
					var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
						if(ds_IN0201PList.size() > 0) {
							for(var i = 0 ; i < ds_IN0201PList.size(); i++ ) {
								if(ds_IN0201PList.get(i,"userId") == data["userId"]) {
									gf_AlertMsg("bqs.err.dupRegister");
									return false;
								}

							}
						}

						ds_IN0201PList.set(obj.dindex, "userId", data["userId"]);
						ds_IN0201PList.set(obj.dindex, "userNm", data["userNm"]);
					});
				}
			}
		}
	});

	// Revision 예방점검마스터 그리드 이벤트
	in0101RList.setEvents({
		body: {
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				if ( obj.dindex > -1) {
					tmpChkRevSeq = obj.item.chkRevSeq;

					cf_retrieveIN0201DRList(tmpChkRevSeq);
				}
			}
		}
	});

	// 점검종류
//	$("#chkDivBtn").on("click", function(event) {
//		event.preventDefault();
//
//		if (ds_IN0101List.size() === 0) {
//			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
//			return false;
//		}
//
//		var position = ds_IN0101List.getPosition();
//		var datas = {
//			commGrpCd : "CHK_DIV"
//		};
//		var newWin = gf_PostOpen("/pw/jsp/common/popup/scCommPop.jsp", "stdNoPop", "toolbar=no,scrollbars=no,width=600,height=600", datas, false, true, function(data){
//			ds_IN0101List.set(position, "chkDiv", data["commCd"]);
//			ds_IN0101List.set(position, "chkDivDesc", data["commCdNm"]);
//		});
//	});

	// 상세정보 설비 버튼 이벤트
	$("#eqNoBtn").on("click", function(event) {
		event.preventDefault();

		if (ds_IN0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}

		var position = ds_IN0101List.getPosition();

		var datas = {
			 eqNo : ds_IN0101List.get(position, "eqNo")
		   , revNo : gv_revNo
		   , companyCd : gv_companyCd
		   , treeOrgCd : gv_treeOrgCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			ds_IN0101List.set(position, "eqNo", data["eqNo"]);
			ds_IN0101List.set(position, "eqNm", data["eqNm"]);
			ds_IN0101List.set(position, "eqGrd", data["eqGrd"]);


			// 일상점검이 아닌 경우
			if(ds_IN0101List.get(position, "dayYn") != "Y") {
				// PMI구분이 TBM인 경우
				if(ds_IN0101List.get(position, "pmTp") == "T") {
					/*
					EQ_GRD(설비등급)
					A(Default 연 4회)
					B(Default 연 3회)
					C(Default 연 2회)
					D(Default 연 1회)
					E(사용자 입력)
					*/
		        	if(data["eqGrd"] == "A") {
		        		ds_IN0101List.set(position, "cycleTp", "Y4");
		        	} else if(data["eqGrd"] == "B") {
		        		ds_IN0101List.set(position, "cycleTp", "Y3");
		        	} else if(data["eqGrd"] == "C") {
		        		ds_IN0101List.set(position, "cycleTp", "Y2");
		        	} else if(data["eqGrd"] == "D") {
		        		ds_IN0101List.set(position, "cycleTp", "Y1");
		        	} else {
		        		ds_IN0101List.set(position, "cycleCd", "");
		        		ds_IN0101List.set(position, "cycleTp", "");
		        	}
				}
			}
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
			companyCd : gv_companyCd,
			orgCd : $("#forgCd").val(),
			orgNm : $("#forgNm").val()
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#forgCd").val(data["orgCd"]);
			$("#forgNm").val(data["orgNm"]);
		});
	});

	// 검색코드 keyup이벤트
	$("#forgCd").on("keyup", function() {
		if ($("#forgCd").val() === "") {
			$("#forgNm").val("");
		}
	});

	$("#orgCdBtn").on("click", function(event) {

		if (ds_IN0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}

		var position = ds_IN0101List.getPosition();
		var datas = {
			companyCd : gv_companyCd,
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
		   , companyCd : gv_companyCd
		   , treeOrgCd : gv_treeOrgCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
			$("#feqNm").val(data["eqNm"]);
		});
	});

	$("#feqNo").on("keyup", function() {
		if ($("#feqNo").val() === "") {
			$("#feqNm").val("");
		}
	});

	$("#formRetrieve").click(function() {
		v_key = "";
		cf_RetrieveIN0101List();
		cf_RetrieveIN0101ListCnt();
	});
	/* Save WorkBaseList. */
	$("#formSave").click(function() {
		ds_IN0101List.saveRow();

		for(var i = 0; i < ds_IN0201DList.size(); i++ ) {
			ds_IN0201DList.set(i,"chkNo", $("#chkNo").val()) ;
		}

		cf_Save();
	});

	// 점검목록 버튼이벤트
	/* Add Row */
	$("#addRowSave").click(function() {
		fv_GvSingleData = gf_GetDBSequence("SQIN_CHECK_01");

		var row = gf_DataSetAddRow(ds_IN0101List);

		tmpChkno = fv_GvSingleData ;

		ds_IN0101List.set(row, "chkNo", fv_GvSingleData); // 점검번호세팅
		ds_IN0101List.set(row, "companyCd", gv_companyCd); // 회사코드셋팅
		ds_IN0101List.set(row, "actYn", "Y"); // 점검시행 Y로 세팅
		ds_IN0101List.set(row, "lastChkYmd", $.datepicker.formatDate("yy-mm-dd", new Date())); // 최종점검일 오늘일짜로 세팅
		ds_IN0101List.set(row, "pmTp", "T" );  // TBM으로 기본세팅
//		ds_IN0101List.set(row, "grpYn", "N" );  // Group에 Y로 세팅
		ds_IN0101List.set(row, "orgCd", gv_orgCd);     //점검부서 세팅
		ds_IN0101List.set(row, "orgCdDesc", gv_orgNm); //점검부서 세팅
		ds_IN0101List.set(row, "chkRevSts", '30');

		$(".editInput").removeAttr('disabled');
		$(".editBtn").removeAttr('disabled');
//		$("#eqNoBtn, #orgCdBtn, #unitCdBtn").show();
		$("#eqNoBtn, #orgCdBtn").show();

		cf_pmTpCheck(row);

		saveDiv = "C";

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
	$("#addRowSaveSub").click(function() {
		if (ds_IN0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		} else {
			var chkNo = ds_IN0101List.get(ds_IN0101List.getPosition(), "chkNo");
		}

		fv_GvSingleData = gf_GetDBSequence("SQIN_CHECK_ITEM_01");

		var row = gf_DataSetAddRow(ds_IN0201DList);

		ds_IN0201DList.set(row, "chkDtlNo", fv_GvSingleData);
		ds_IN0201DList.set(row, "companyCd", gv_companyCd);
		ds_IN0201DList.set(row, "chkNo", chkNo);
		ds_IN0201DList.set(row, "seqNo", row+1);
//		ds_IN0201DList.set(row, "chkMinVal",  "0");
//		ds_IN0201DList.set(row, "chkMaxVal",  "0");
//		ds_IN0201DList.set(row, "warnMinVal", "0");
//		ds_IN0201DList.set(row, "warnMaxVal", "0");
//		ds_IN0201DList.set(row, "chkStdVal",  "0");
		ds_IN0201DList.set(row, "inputTp",  "STS");
	});

	/* Delete Row */
	$("#delRowSaveSub").click(function() {
		if (ds_IN0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		} else {
			gf_DataSetChkDel(ds_IN0201DList);
		}
	});

	/* Cancel */
	$("#cancelBtnSaveSub").click(function() {
		ds_IN0201DList.reset();
		if (ds_IN0201DList.size() > 0)
			ds_IN0201DList.setPosition(0);
	});

	$("#userAddRowSave").click(function() {
		if (ds_IN0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		} else {
			var chkNo = ds_IN0101List.get(ds_IN0101List.getPosition(), "chkNo");
		}

		fv_GvSingleData = gf_GetDBSequence("IN0201P_SEQ");

		var row = gf_DataSetAddRow(ds_IN0201PList);

		ds_IN0201PList.set(row, "userSeq", fv_GvSingleData);
		ds_IN0201PList.set(row, "companyCd", gv_companyCd);
		ds_IN0201PList.set(row, "chkNo", chkNo);
	});

	/* Delete Row */
	$("#userDelRowSave").click(function() {
		if (ds_IN0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		} else {
			gf_DataSetChkDel(ds_IN0201PList);
		}
	});

	/* Cancel */
	$("#userCancelBtnSave").click(function() {
		ds_IN0201PList.reset();
		if (ds_IN0201PList.size() > 0) {
			ds_IN0201PList.setPosition(0);
		}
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
			$("#pmTp1, #pmTp2").prop("disabled", true);
			ds_IN0101List.set(row, "dayWeek", "");
			$("#dayWeek").prop("disabled", true);
			ds_IN0101List.set(row, "orgCd", "");
			ds_IN0101List.set(row, "orgCdDesc", "");

		} else {
			$("#cycleCd").val("");
			ds_IN0101List.set(row, "cycleCd", "");
			$("#cycleCd").prop("disabled", false);
			$("#cycleTp").val("");
			ds_IN0101List.set(row, "cycleTp", "");
			$("#cycleTp").prop("disabled", false);
			$("#pmTp1, #pmTp2").prop("disabled", false);
			$("#dayWeek").prop("disabled", false);
		}
	});

	// 엑셀 다운로드
	gf_ContextMenu(in0101List, "예방점검마스터");
	gf_ContextMenu(in0201DList, "점검항목");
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

	//PM구분 버튼 이벤트
	$("input:radio[name=pmTp]").click(function(event) {
		var row = ds_IN0101List.getPosition();
		cf_pmTpCheck(row);
	});

//	$("#unitCdBtn").on("click",function(event){
//		if(ds_IN0101List.size() === 0){
//			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
//	        return false;
//		}
//
//		event.preventDefault();
//
//		var position = ds_IN0101List.getPosition();
//		var datas = {
//
//		};
//		var newWin = gf_PostOpen("/pw/jsp/common/popup/unitCdPop.jsp", "unitCdPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
//			ds_IN0101List.set(position, "unitCd", data["unitCd"]);
//        	ds_IN0101List.set(position, "unitNm", data["unitNm"]);
//        	$("#unitCd").val(data["unitCd"]);
//        	$("#unitNm").val(data["unitNm"]);
//		});
//	});

//	$("#createReSchedule").click(function(){
//		if(ds_IN0101List.get(CdRowNum, "dayYn") == "Y") {
//			gf_AlertMsg("일상점검은 일정을 생성할 수 없습니다.");
//			return;
//
//		} else if(ds_IN0101List.get(CdRowNum, "chkRevNo") == "") {
//			gf_AlertMsg("저장되지 않은 예방점검입니다. 저장 후 일정을 생성해주세요.");
//			return;
//		} else {
//			var today = new Date();
//	    	var date1 = new Date(today.setFullYear(today.getFullYear(),0,1));
//	    	var date2 = new Date(today.setFullYear(today.getFullYear(),12,0));
//	    	var startDate = ax5.util.date(date1,{ return:'yyyy-MM-dd'}) ;
//	    	var endDate = ax5.util.date(date2,{ return:'yyyy-MM-dd'}) ;
//	    	var year = today.getFullYear();
//
//
//	    	var result = confirm(startDate + ' 부터 ' + endDate + '사이의 일정을 재생성 하시겠습니까?');
//			if (result) {
//				var params = {
//				    revNo : gv_revNo,
//					fStartDate : startDate,
//					fEndDate   : endDate,
//					fchkNo     : tmpChkno,
//					feqNo      : tmpEqno,
//					forgCd     : tmpOrgcd,
//					fcycleCd   : tmpCycleCd,
//					fcycleTp   : tmpCycleTp,
//					fchildYn   : "",
//					chkNoS      : "",
//					fYear      : year
//
//				}
//
//				gf_Transaction("CREATE_RESCHEDULE_CHK", "/pw/in/createIN0301List.xpl", params, {}, "f_Callback", true);
//			}
//		}
//	});

	$("#createReSchedule").click(function(){
		if(ds_IN0101List.get(CdRowNum, "dayYn") == "Y") {
			gf_AlertMsg("일상점검은 일정을 생성할 수 없습니다.");
			return;

		} else if(ds_IN0101List.get(CdRowNum, "chkRevNo") == "") {
			gf_AlertMsg("저장되지 않은 예방점검입니다. 저장 후 일정을 생성해주세요.");
			return;
		} else {
			var today = new Date();
	    	var date2 = new Date(today.setFullYear(today.getFullYear(),12,0));
	    	var endDate = ax5.util.date(date2,{ return:'yyyy-MM-dd'}) ;
	    	var result = confirm($("#chkStdMd").val() + ' 부터 ' + endDate + '사이의 일정을 재생성 하시겠습니까?');
	    	var targetYear = today.getFullYear();
			if (result) {
				var params = {
					  plantCode     : gv_plantCd
					, companyCd   : gv_companyCd
					, factoryCode   : gv_factoryCd
					, chkNo         : ds_IN0101List.get(CdRowNum, "chkNo")
					, chkStdMd      : ds_IN0101List.get(CdRowNum, "chkStdMd")
					, targetYear    : targetYear
				}
				gf_Transaction("CREATE_RESCHEDULE_CHK", "/pw/in/createSchedule.xpl", params, {}, "f_Callback", true);
			}
		}
	});


	// Revision 결재
	$("#in0101RAppr").click(function(){
		event.preventDefault();
		var ds_ReqList = new DataSet(["companyCd", "apprNo", "apprSts", "title", "appYmd", "appUser", "apprTp", "dutyNo", "cmmnt", "userId", "orgCd"]);
		ds_ReqList.clearData() ;
		var row = ds_IN0101RList.getPosition();

    	if( ds_IN0101RList.getAllData().length === 0  ){
    		gf_ToastMsg('결재할 리비전이 없습니다.') ;
    	} else {
    		var msg = "";
			if(ds_IN0101RList.get(row,"chkRevSts") == "20" || ds_IN0101RList.get(row,"chkRevSts") == "30") {
				msg = msg + '[결재요청불가 - '  + ds_IN0101RList.get(row,"chkRevStsNm") + ' 입니다.] \n' ;
				gf_AlertMsg(msg);
	    		return false ;
			}

			dutyNo = ds_IN0101RList.get(row,"chkRevSeq") ;
			apprTp = "IN0101" ;
			title =  ds_IN0101RList.get(row,"chkNo") + "[" + ds_IN0101RList.get(row,"chkNm") + "] 예방정비 리비전 결재입니다."
			cmmnt = ''

			var apprRow = gf_DataSetAddRow(ds_ReqList) ;

			v_key = ds_IN0101RList.get(row,"chkNo") ;

			ds_ReqList.set(apprRow, "apprNo", "");			//결재번호
			ds_ReqList.set(apprRow, "apprSts", "APP01");	//결재상태
			ds_ReqList.set(apprRow, "companyCd", gv_companyCd);	//회사코드
			ds_ReqList.set(apprRow, "title", title);		//제목
			ds_ReqList.set(apprRow, "appYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));		//결재일자
			ds_ReqList.set(apprRow, "apprTp", apprTp);
			ds_ReqList.set(apprRow, "appUser", gv_userNm);		//기안자
			ds_ReqList.set(apprRow, "dutyNo", dutyNo);		//문서번호
			ds_ReqList.set(apprRow, "userId", gv_userId);
			ds_ReqList.set(apprRow, "orgCd", gv_orgCd);
			ds_ReqList.set(apprRow, "cmmnt", cmmnt);

	        datas = ds_ReqList.getAllData() ;
			var newWin = gf_PostOpen("/pw/jsp/common/popup/afReqPop.jsp", "afReqPop", "toolbar=no,scrollbars=no,width=900,height=940", datas, false     , true  , function(data){
     		      gf_ToastMsg("결재요청이 완료되었습니다.", 'primary', 'N') ;
    		});
		}
	});

	// Revision 비고저장
	$("#in0101RSave").click(function(){
		var params = {};

		var dataSets = {
			ds_IN0101RList : ds_IN0101RList.getAllData("U")
		};

		gf_Transaction("SAVE_IN0101RLISTCMMT", "/pw/in/saveIN0101RListCmmnt.xpl", params, dataSets, "f_Callback", true);
	});


	$("#formCopy").click(function(){
		if (ds_IN0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		} else {
			ds_IN0101CopyList = ds_IN0101List.getAllData()[ds_IN0101List.getPosition()] ;
			ds_IN0201DCopyList.setAllData(ds_IN0201DList.getAllData());

			fv_GvSingleData = gf_GetDBSequence("SQIN_CHECK_01");

			var row = gf_DataSetAddRow(ds_IN0101List);
			tmpChkno = fv_GvSingleData ;

			ds_IN0101List.set(row, "chkNo", tmpChkno); // 점검번호세팅
			ds_IN0101List.set(row, "companyCd", ds_IN0101CopyList.companyCd);
			ds_IN0101List.set(row, "actYn", ds_IN0101CopyList.actYn);
			ds_IN0101List.set(row, "eqNo", "");
			ds_IN0101List.set(row, "eqNm", "");
			ds_IN0101List.set(row, "calCd", ds_IN0101CopyList.calCd);
			ds_IN0101List.set(row, "dayYn", ds_IN0101CopyList.dayYn);
			ds_IN0101List.set(row, "chkTp", ds_IN0101CopyList.chkTp);
			ds_IN0101List.set(row, "lastChkYmd", ds_IN0101CopyList.lastChkYmd);
			ds_IN0101List.set(row, "pmTp", ds_IN0101CopyList.pmTp );
			ds_IN0101List.set(row, "orgCd", ds_IN0101CopyList.orgCd );
			ds_IN0101List.set(row, "orgCdDesc", ds_IN0101CopyList.orgCdDesc );
			ds_IN0101List.set(row, "useAmt", ds_IN0101CopyList.useAmt );
			ds_IN0101List.set(row, "unitCd", ds_IN0101CopyList.unitCd );
			ds_IN0101List.set(row, "unitNm", ds_IN0101CopyList.unitNm );
			ds_IN0101List.set(row, "chkRevSts", '30');
			ds_IN0101List.set(row, "chkCon", ds_IN0101CopyList.chkCon);

			if(ds_IN0101CopyList.dayYn == "Y") {
				ds_IN0101List.set(row, "cycleCd", ds_IN0101CopyList.cycleCd);
				ds_IN0101List.set(row, "cycleTp", ds_IN0101CopyList.cycleTp);
			}

			ds_IN0101List.set(row, "chkCon", ds_IN0101CopyList.chkCon);
			ds_IN0101List.set(row, "chkCon", ds_IN0101CopyList.chkCon);


			$(".editInput").removeAttr('disabled');
			$(".editBtn").removeAttr('disabled');
//			$("#eqNoBtn, #orgCdBtn, #unitCdBtn").show();
			$("#eqNoBtn, #orgCdBtn").show();

			cf_pmTpCheck(row);

			saveDiv = "C";

		}

	});

	// 휴일지정달력 Select box Event
	var prev_val ;
	$('#calCd').focus(function(){ prev_val = $(this).val(); }).change(function(){
		//초기생성인지 행 변경인지 구분
		if(ds_IN0101List._rows[ds_IN0101List._pos]._rowStatus == "INSERT") {	// 신규생성인 경우
			// 조회 후 신규생성 하여 달력 지정하는 경우(휴일지정달력코드가 있었다가 신규생성버튼 클릭)
			// 행병견시에도 해당 로직 한번 타고 달력 선택할때 다시 한번 탐
			$(this).blur();
			if(ds_CalenderCd.get(this.selectedIndex, "refCd1") == "N"){
				$(this).val(prev_val);
				gf_AlertMsg("사용할수 없는 캘린더 입니다.");
			}
		} else {	// 행변경인 경우
			// 수정이력이 없는 데이터인지 수정한 이력이 있는 데이터인지 구분
			if(ds_IN0101List._rows[ds_IN0101List._pos]._orgData == undefined) {	// 수정이력이 없는 데이터인 경우
				if (ds_IN0101List._rows[ds_IN0101List._pos]._data.calCd != '') {	// 휴일지정코드가 있는 경우
					// 휴일지정코드를 변경 한 경우
					if(ds_IN0101List._rows[ds_IN0101List._pos]._data.calCd != $("#calCd").val()) {
						$(this).blur();
						if(ds_CalenderCd.get(this.selectedIndex, "refCd1") == "N"){
							$(this).val(prev_val);
							gf_AlertMsg("사용할수 없는 캘린더 입니다.");
						}
					} else {
					}

				} else {	// 휴일지정코드가없는 경우
					$(this).blur();
					if(ds_CalenderCd.get(this.selectedIndex, "refCd1") == "N"){
						$(this).val(prev_val);
						gf_AlertMsg("사용할수 없는 캘린더 입니다.");
					}
				}
			} else {	// 수정이력이 있는 데이터인 경우
				// 수정이력이 있으면 휴일지정코드가 변경된 데이터인지 변경안된 데이터인지 구분
				if (ds_IN0101List._rows[ds_IN0101List._pos]._data.calCd == ds_IN0101List._rows[ds_IN0101List._pos]._orgData.calCd) {	// 휴일지정코드 변경되지 않은 데이터
					alert("휴일지정코드 변경되지 않은 데이터");
				} else {	// 휴일지정코드 변경된 데이터
					$(this).blur();
					if(ds_CalenderCd.get(this.selectedIndex, "refCd1") == "N"){
						$(this).val(prev_val);
						gf_AlertMsg("사용할수 없는 캘린더 입니다.");
					}
				}
			}
		}
	});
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


	gf_GetCommCds("WEEK_DEGREE", ds_CycleCd, function() {
		ds_CycleCd.insert(0, CONST_FILTER_EMPTY);
	});

	gf_GetCommCds("CYCLE_TP",  ds_CycleTp, function(){
		ds_CycleTp.filter("refCd1=='EMS'") ;
		ds_CycleTp.insert(0, CONST_FILTER_EMPTY);
	});

	gf_GetCommCds("INPUT_TYPE", ds_InputTp, function() {
		ds_InputTp.insert(0, CONST_FILTER_EMPTY);
	});
	gf_GetCommCds("DAYWEEK", ds_WeekCd, function() {
		ds_WeekCd.insert(0, CONST_FILTER_EMPTY);
	});

	ajax(CONST.CALENDER, {}, function (_data) {
		if(_data.ds_Calender != null) {
			var _dataResult = _data["ds_Calender"];
	        _dataResult.forEach(function (obj) {
	        	ds_CalenderCd.add(obj);
	        });
	        ds_CalenderCd.setPosition(0);
		}

    });

    gf_GetCommCds("REV_STS", ds_RevSts);
    gf_GetCommCds("CHK_CON", ds_ChkCon);

	gf_GetCommCds("UNIT_CD",  ds_UnitCd, function(){
		ds_UnitCd.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("EQ_GRD",  ds_EqGrdS);
	gf_GetCommCds("EQ_GRD",  ds_EqGrd, function(){
		ds_EqGrd.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("DAY_YN",  ds_DayYn, function(){
		ds_DayYn.insert(0, {
			code: "",
			value : ""
		});
	});

	$("#dayYnS").val("N").prop("selected",true);

	$("#eqGrdS").multipleSelect({width: 250});

	gf_GetCommCds("REPAIR_TP",  ds_RepairTp);

    ds_CalenderCd.insert(0, CONST_FILTER_EMPTY);

//	$('#fchkTp').multipleSelect({
//		width : 200
//	});

	$('#lastChkYmd').ax5picker("setValue", 0, newDate.format('yyyy-mm-dd'));

	$('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');
	$('#tabs-3').attr('class','tab-pane');
	$('#tabs-4').attr('class','tab-pane');
	$('#tabs-5').attr('class','tab-pane');

	$('a[href="#revTabs-1"]').tab('show');
	$('#revTabs-2').attr('class','tab-pane');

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

	cf_RetrieveIN0101List();
	cf_RetrieveIN0101ListCnt();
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
	                , funcName : cf_RetrieveIN0101ListToTree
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
	                , funcName : cf_RetrieveIN0101ListToTree
	                , root : ""
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);
}

function cf_RetrieveIN0101List() {
	retrieveDiv = "FORM";

    var eqGrdS = gf_MultiSelectParam($("#eqGrdS").val());

	var params = $.extend($("#searchForm").serializeObject(),
	        {revNo : gv_revNo},
	        {companyCd : gv_companyCd},
			{eqGrdS : eqGrdS}
	);

	gf_Transaction("RETRIEVE_IN0101", "/pw/in/retrieveIN0101.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveIN0101ListCnt() {
	retrieveDiv = "FORM";

    var eqGrdS = gf_MultiSelectParam($("#eqGrdS").val());

	var params = $.extend($("#searchForm").serializeObject(),
	        {revNo : gv_revNo},
	        {companyCd : gv_companyCd},
			{eqGrdS : eqGrdS}
	);

	gf_Transaction("RETRIEVE_IN0101CNT", "/pw/in/retrieveIN0101Cnt.xpl", params, {}, "f_Callback", true);
}
function cf_RetrieveIN0101ListToTree() {
	retrieveDiv = "TREE";
	if (clsCd == 'N') return ;

	var params = $.extend(
	        {revNo : gv_revNo},
	        {companyCd : gv_companyCd},
			{eqNo : clsCd},
			{eqClsDiv : eqClsDiv},
			{clsCdOne : clsCdOne},
			{userId : gv_userId}
	);

	gf_Transaction("RETRIEVE_IN0101", "/pw/in/retrieveIN0101ToTree.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveIN0101ListSub(chkNo) {
	var params = {
	    revNo : gv_revNo,
	    companyCd : gv_companyCd,
		chkNo : chkNo
	};
	gf_Transaction("RETRIEVE_IN0101SUB", "/pw/in/retrieveIN0101Sub.xpl", params, {}, "f_Callback", true);
}
function cf_RetrieveIN0201PList(chkNo) {
	var params = {
		chkNo : chkNo,
		companyCd : gv_companyCd
	};
	gf_Transaction("RETRIEVE_IN0201P_LIST", "/pw/in/retrieveIN0201PList.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveIN0101ListSub2(chkNo) {
	var params = {
	    revNo : gv_revNo,
	    companyCd : gv_companyCd,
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
	var revisionCreate = "N";
	if (!ds_IN0101List.isUpdate() && !ds_IN0201DList.isUpdate() && !ds_IN0201PList.isUpdate()) {
		gf_ToastMsg("bqs.err.noSaveData", 'danger', 'N');
		return;
	}

	// 필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('in0101List, in0201DList, in0201PList')) {
		return false;
	}

	if (!ds_IN0101List.isUpdate() && !ds_IN0201DList.isUpdate()) {
		saveDiv = "";
	}
	if (ds_IN0201DList.isUpdate()) {
		detailUpdate = "Y";
	}

	if (ds_IN0101List.isUpdate()) {
		if(ds_IN0101List._rows[CdRowNum]._orgData != null) {
			if(ds_IN0101List._rows[CdRowNum]._orgData.chkNm != ds_IN0101List._rows[CdRowNum]._data.chkNm
			|| ds_IN0101List._rows[CdRowNum]._orgData.actYn != ds_IN0101List._rows[CdRowNum]._data.actYn
			|| ds_IN0101List._rows[CdRowNum]._orgData.eqNo != ds_IN0101List._rows[CdRowNum]._data.eqNo
			|| ds_IN0101List._rows[CdRowNum]._orgData.calCd != ds_IN0101List._rows[CdRowNum]._data.calCd
			|| ds_IN0101List._rows[CdRowNum]._orgData.dayYn != ds_IN0101List._rows[CdRowNum]._data.dayYn
			|| ds_IN0101List._rows[CdRowNum]._orgData.orgCd != ds_IN0101List._rows[CdRowNum]._data.orgCd) {
				revisionCreate = "Y";
			}
		}

	}




	var params = {
		saveDiv : saveDiv
		, detailUpdate : detailUpdate
		, revisionCreate : revisionCreate
	};

	var dataSets = {
		ds_IN0101List : ds_IN0101List.getAllData("U")
		,ds_IN0201DList : ds_IN0201DList.getAllData()
		,ds_IN0201PList : ds_IN0201PList.getAllData("U")
	};

	if(saveDiv == "C") {
		v_GetPisition = 0;
	} else {
		v_GetPisition = ds_IN0101List.getPosition() ;
	}
	v_key = ds_IN0101List.get(CdRowNum, "chkNo") ;

	gf_Transaction("SAVE_IN0101LIST", "/pw/in/saveIN0101List.xpl", params, dataSets, "f_Callback", true);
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
		if (ds_IN0101List.getStatus(i) === 'NORMAL' || ds_IN0101List.getStatus(i) === 'DELETE')
			continue;

		if($("input:radio[name=pmTp]:checked").val() == "T"){
			if (ds_IN0101List.get(i, "dayYn") != 'Y') {
				if (ds_IN0101List.get(i, "cycleCd") == "0") {
					msg[k] = '[점검항목작성] 일상점검이 아닌경우 주기는 필수 항목입니다．[행 : ' + row + ']';
					k++;
				}

				if (!gf_Validate("required", ds_IN0101List.get(i, "cycleCd"), "")) {
					msg[k] = '[점검항목작성] 일상점검이 아닌경우 주기는 필수 항목입니다．[행 : ' + row + ']';
					k++;
				}
				if (!gf_Validate("required", ds_IN0101List.get(i, "cycleTp"), "")) {
					msg[k] = '[점검항목작성] 일상점검이 아닌경우 주기유형은 필수 항목입니다．[행 : ' + row + ']';
					k++ ;
		        }

				if (ds_IN0101List.get(i, "cycleCd") === '1'
						&& ds_IN0101List.get(i, "cycleTp") === 'D') {
					msg[k] = '[점검항목작성] 일상점검이 아닌경우 주기가 [1일]이면 일상점검을 체크 하시기 바랍니다．[행 : '
							+ row + ']';
					k++;
				}
				ds_IN0101List.set(i,"dayYn", "N");
			}
		} else {
			if (ds_IN0101List.get(i, "useAmt") == "0") {
				msg[k] = '[점검항목작성] UBM인 경우 단위수량은 필수 항목입니다．[행 : ' + row + ']';
				k++;
			}
			if (!gf_Validate("required", ds_IN0101List.get(i, "useAmt"), "")) {
				msg[k] = '[점검항목작성] UBM인 경우 단위수량은 필수 항목입니다．[행 : ' + row + ']';
				k++;
			}
			if (!gf_Validate("required", ds_IN0101List.get(i, "unitCd"), "")) {
				msg[k] = '[점검항목작성] UBM인 경우 단위코드는 필수 항목입니다．[행 : ' + row + ']';
				k++ ;
	        }

		}// pmtp 구분
		k = k + i;
	}	// for문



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
			var findRow = ds_IN0101List.find("chkNo", v_key);
			if (findRow == -1) {
				ds_IN0101List.setPosition(0);
			} else {
				ds_IN0101List.setPosition(findRow);
			}
		} else {
			ds_IN0201DList.clear();
			ds_IN0101Sub02List.clear();
			ds_IN0101RList.clear();
			ds_IN0201PList.clear();
			ds_IN0201DRList.clear();
		}

		break;
	case "RETRIEVE_IN0101CNT":
		ds_IN0101ListCnt.setAllData(resultData.ds_IN0101ListCnt);
		grdCnt = "" ;
		for(var i = 0; i < ds_IN0101ListCnt.size(); i++ ) {
			if( i == ds_IN0101ListCnt.size()-1) {
				grdCnt = grdCnt + ds_IN0101ListCnt.get(i, "eqGrd") + "등급 : " + ds_IN0101ListCnt.get(i, "grdCnt") + "대 " ;
			} else {
				grdCnt = grdCnt + ds_IN0101ListCnt.get(i, "eqGrd") + "등급 : " + ds_IN0101ListCnt.get(i, "grdCnt") + "대, " ;
			}
		}
		grdCnt = "예방점검마스터 ( " + grdCnt + " )" ;
		$('#grdCntTxt').text(grdCnt);
		break;
	case "RETRIEVE_IN0101SUB":
		ds_IN0201DList.setAllData(resultData.ds_IN0201DList);
		gf_SetSort(in0201DList);

		if(ds_IN0201DCopyList.size() > 0 ) {
  			ds_IN0201DList.setAllData(ds_IN0201DCopyList.getAllData());
  			for(var i = 0; i < ds_IN0201DCopyList.size(); i++ ) {
  				ds_IN0201DList.set(i,"chkNo","") ;
  				ds_IN0201DList.set(i,"chkDtlNo","") ;
  				ds_IN0201DList._rows[i]._rowStatus = "INSERT" ;
  			}
  			ds_IN0201DCopyList.clear();
  		}

		break;
	case "RETRIEVE_IN0201P_LIST":
		ds_IN0201PList.setAllData(resultData.ds_IN0201PList);
		gf_SetSort(in0201PList);

		if(ds_IN0201PList.size() > 0 ) {
			ds_IN0201PList.setPosition(0);
  		}

		break;
	case "RETRIEVE_IN0101SUB2":
		ds_IN0101Sub02List.setAllData(resultData.ds_IN0101Sub02List);
		gf_SetSort(in0101Sub02List);
		var in0101ListSubSize2 = ds_IN0101Sub02List.size();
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
		if(saveDiv == "C" ) {
			gf_ToastMsg('bqs.suc.successCreate', 'primary', 'N');
		} else {
			gf_ToastMsg('bqs.suc.save', 'primary', 'N');
		}
		if(retrieveDiv == "FORM") {
			cf_RetrieveIN0101List();
		} else {
			cf_RetrieveIN0101ListToTree();
		}

		break;

	case "CREATE_RESCHEDULE_CHK" :
		cf_RetrieveIN0101ListSub2(tmpChkno);
	 	break;

	case "RETRIEVE_IN0101R_LIST":
		ds_IN0101RList.setAllData(resultData.ds_IN0101RList);
		ds_IN0201DRList.clear();
  		gf_SetSort(in0101RList) ;
		if ( ds_IN0101RList.size() > 0){
		   ds_IN0101RList.setPosition(0);
		}
		break;
	case "RETRIEVE_IN0201DR_LIST":
		ds_IN0201DRList.setAllData(resultData.ds_IN0201DRList);
  		gf_SetSort(in0201DRList) ;
		if ( ds_IN0201DRList.size() > 0){
		   ds_IN0201DRList.setPosition(0);
		}
		break;
	case "SAVE_IN0101RLISTCMMT":
		gf_ToastMsg('리비전 코멘트 저장이 완료되었습니다.', 'primary', 'N');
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
	ds_IN0201DList.saveRow();
	ds_IN0101Sub02List.saveRow();
	if (ds_IN0101List.isUpdate() || ds_IN0201DList.isUpdate()
			|| ds_IN0101Sub02List.isUpdate()) {
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}

//TBM UBM 라디오버튼 이벤트
function cf_pmTpCheck(row){
	if($("input:radio[name=pmTp]:checked").val() == "T"){
		if(ds_IN0101List.get(CdRowNum, "dayYn") == "Y") {
	    	$("#cycleCd, #cycleTp, #dayWeek").attr("disabled", true);
		} else {
	    	$("#cycleCd, #cycleTp, #dayWeek").attr("disabled", false);
		}
    	$("#useAmt, #unitNm").attr("disabled", true);
    	ds_IN0101List.set(CdRowNum, "useAmt", "");
    	ds_IN0101List.set(CdRowNum, "unitCd", "");
    	ds_IN0101List.set(CdRowNum, "unitNm", "");
    	$("#createReSchedule").show();
//    	$("#unitCdBtn").hide();
    	$("#cycleCd").css("background", "#dcf0f8");
    	$("#cycleTp").css("background", "#dcf0f8");
    	$("#useAmt").css("background", "#fff");
    	$("#unitNm").css("background", "#fff");

	} else{
    	$("#cycleCd, #cycleTp, #dayWeek").attr("disabled", true);
    	$("#useAmt, #unitNm").attr("disabled", false);
    	ds_IN0101List.set(CdRowNum, "cycleCd", "");
    	ds_IN0101List.set(CdRowNum, "cycleTp", "");
    	ds_IN0101List.set(CdRowNum, "dayWeek", "");

    	$("#createReSchedule").hide();
//    	$("#unitCdBtn").show();
    	$("#cycleCd").css("background", "#fff");
    	$("#cycleTp").css("background", "#fff");
    	$("#useAmt").css("background", "#dcf0f8");
    	$("#unitNm").css("background", "#dcf0f8");
	}
}

function cf_retrieveIN0101RList(chkNo){
	var params = {
	    revNo : gv_revNo,
	    companyCd : gv_companyCd,
		chkNo : chkNo
	};
	gf_Transaction("RETRIEVE_IN0101R_LIST", "/pw/in/retrieveIN0101RList.xpl", params, {}, "f_Callback", true);
}

function cf_retrieveIN0201DRList(chkRevSeq){
	var params = {
	    revNo : gv_revNo,
	    companyCd : gv_companyCd,
		chkRevSeq : chkRevSeq
	};
	gf_Transaction("RETRIEVE_IN0201DR_LIST", "/pw/in/retrieveIN0201DRList.xpl", params, {}, "f_Callback", true);
}

function f_apprCallBack(){
	if(retrieveDiv == "FORM") {
		cf_RetrieveIN0101List();
	} else {
		cf_RetrieveIN0101ListToTree();
	}
	gf_ToastMsg("결재요청이 완료되었습니다.", 'primary', 'N');
}

//Grid환경설정후 Call Back
function cf_GridReSet() {
	location.reload();		// 적용후 프레임 새로고침
}