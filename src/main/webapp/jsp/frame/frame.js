/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/

var tabletLayout;
var east, west, north ;
var tabMain, contentMain, $menuScreen, $fullScreen;
var tabTemplate = "<li><a href='#{href}'>#{label}</a><a href=\"#\" class=\"close\" style=\"\"><i style=\"margin-top: 3px;\" class=\"fa fa-window-close\"></i></a></li>";
var hideBtnTemplate = "<span style=\"float:right;margin-top: 8px;margin-right: 13px;\"><img src=\"/images/common/arrow_left.png\"></span>";
var showBtnTemplate = "<span style=\"float:right;margin-top: -7px;margin-right: 5px;\"><img src=\"/images/common/arrow_right.png\"></span>";

var v_TopMenuURL = gv_ContextPath + "/jsp/frame/topMenu.jsp?timeline="+(new Date().getTime());
var v_LeftMenuURL = gv_ContextPath + "/jsp/frame/leftMenu.jsp?timeline="+(new Date().getTime());
var v_menuCd ;
var myMenuCnt = 0;

// 설비요약팝업 관련 전역변수선언
var ds_EQList = new DataSet([]);
var ds_EQPrcsList = new DataSet([]);
var ds_EQTpList = new DataSet([]);
var ds_EQLocList = new DataSet([]);
var ds_EQMyList = new DataSet([]);
var ds_EQTechDocList = new DataSet([]);
// tab-2
var ds_ModalSpecList = new DataSet([]);
var ds_ModalLoHist = new DataSet([]);
// tab-4
var ds_ModalInspHistList = new DataSet([]);

var ds_ModalBomList = new DataSet([]);

var ds_WoReqList = new DataSet([]) ;
var ds_ModalSymList = new DataSet([]) ;

var ds_WoPlanList = new DataSet([]) ;
var ds_ModalJobList = new DataSet([]) ;
var ds_ModalCraftList = new DataSet([]) ;
var ds_ModalMaterialList = new DataSet([]) ;

var ds_WoResultList = new DataSet([]) ;
var ds_ResultJobList = new DataSet([]) ;
var ds_ResultCraftList = new DataSet([]) ;
var ds_ResultMaterialList = new DataSet([]) ;

var ds_ResultSymList = new DataSet([]) ;
var ds_ResultList = new DataSet([]) ;

var ds_PrevMaintList = new DataSet([]) ;
var ds_PrevMaintJobList = new DataSet([]) ;
var ds_PrevMaintCraftList = new DataSet([]) ;
var ds_PrevMaintMaterialList = new DataSet([]) ;
var ds_PrevMaintSubList = new DataSet([]) ;

var ds_PrevChkList = new DataSet([]) ;
var ds_PrevChkSubList = new DataSet([]) ;
var ds_PrevChkScheduleList = new DataSet([]) ;

// var ds_ThingList = new DataSet([]) ;
// var ds_ThingSub01List = new DataSet([]) ;
// var ds_ThingSub02List = new DataSet([]) ;

var v_ChkNo = "";

var ds_PrcsTree = new DataSet([]);
var ds_TpTree = new DataSet([]);
var ds_LocTree = new DataSet([]);
var ds_MyTree = new DataSet([]);
var ds_MdTpTree = new DataSet([]);
var ds_JtTpTree = new DataSet([]);


var CdRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var CdRowNumMy = -1 ;
var eqClsDiv = "EQ_PRCS";	// 화면 시작 시 먼저 열리는 탭 종류
var treeName = "prcsPopTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수

var newDate = new Date();
var picker = new ax5.ui.picker();

var tabDiv ;

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
$(function() {

//	if(gv_menuSysDiv == "TMS") {
//		$('#frameLogo').attr("src", gv_ContextPath+"/images/login/frameLogoTms.jpg");
//		$("#loginInfoTxt").css("color","red");
//		if(gv_stageDiv == 'L') {
//			document.title = "CTR-TMS(Local)" ;
//		$("#loginInfoTxt").css("color","blue");
//		} else if(gv_stageDiv == 'D') {
//			document.title = "CTR-TMS(개발)" ;
//		} else if(gv_stageDiv == 'Q') {
//			document.title = "CTR-TMS(QA)" ;
//		} else if(gv_stageDiv == 'P') {
//			document.title = "CTR-TMS" ;
//			$("#loginInfoTxt").css("color","white");
//		}
//	} else {
//		$('#frameLogo').attr("src", gv_ContextPath+"/images/login/frameLogoEms.jpg");
//		$("#loginInfoTxt").css("color","red");
//		if(gv_stageDiv == 'L') {
//			document.title = "CTR-EMS(Local)" ;
//		$("#loginInfoTxt").css("color","blue");
//		} else if(gv_stageDiv == 'D') {
//			document.title = "CTR-EMS(개발)" ;
//		} else if(gv_stageDiv == 'Q') {
//			document.title = "CTR-EMS(QA)" ;
//		} else if(gv_stageDiv == 'P') {
//			document.title = "CTR-EMS" ;
//			$("#loginInfoTxt").css("color","white");
//		}
//	}
	cf_InitParam();
	f_GetTreeData() ;
	cf_SetComponents();
	cf_SetEventListener();
	cf_SetBinding();
	cf_InitForm();
	//fn_MlangSet();
});

/**
* @class Parameter Init
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Init
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetComponents()
{

//	modalSpecList = new ax5.ui.grid({
//		target : $('#modalSpecList'),
//		fixedWidth: false,
//		columns : [ {key : "seqNo", label : "순번", align : "center", width : 100},
//		            {key : "eqSpecNm",	label : "항목", align : "left", width : 300},
//		            {key : "eqSpecVal", label : "속성값", align : "center", width : 150},
//		            {key : "cmmnt", label : "비고", align : "left", width : 300},
//	                {key: "eqSpecNo", label: "스펙번호", hidden:true},
//	                {key: "eqNo", label: "설비번호", hidden:true}
//		          ]});
//
//
//	modalLoHist = new ax5.ui.grid({
//		target : $('#modalLoHist'),
//		fixedWidth: false,
//		columns : [ {key : "fstRegDt", label : "이동일자", align : "center", width : 100},
//					{key : "oldPrntClsCdNm",	label : "이전상위명", align : "left", width : 150},
//					{key : "prntClsCdNm",	label : "변경상위명", align : "left", width : 150},
//		            {key : "oldPrntClsCd",	label : "이전상위코드", align : "left", width : 100},
//		            {key : "prntClsCd", label : "변경상위코드", align : "left", width : 100},
//		            {key : "eqCls", label : "설비분류", align : "left", width : 100},
//		            {key : "fstRegUserId", label : "변경자", align : "center", width : 100}
//        ]});
//
//	modalInspHistList = new ax5.ui.grid({
//		target : $('#modalInspHistList'),
//		fixedWidth: false,
//		columns : [ {key : "actlYmd", label : "점검계획일", align : "center", width : 150},
//					{key : "chkNo", label : "점검번호", align : "center", width : 100},
//					{key : "orgCd", label : "점검부서코드", hidden : true, width : 150},
//					{key : "orgCdDesc", label : "점검부서", align : "center", width : 100},
//					{key : "cycleDesc", label : "주기", align : "center", width : 100},
//					{key : "cmpltYn", label : "완료", align : "center", width : 100},
//					{key : "resultCount", label : "점검항목수", align : "right", width : 100}
//		          ]
//	});
//
//	modalBomList = new ax5.ui.grid({
//		target : $('#modalBomList'),
//		fixedWidth: false,
//		columns : [ {key : "bomNo", label : "BOM번호", hidden : true},
//		            {key : "eqNo",	label : "설비번호", hidden : true},
//		            {key : "partCd", label : "자재코드", width : 150, align : "center"},
//		            {key : "partNm", label : "자재명", width : 250, align : "left"},
//		            {key : "unitCost", label : "단가", width : 150, align : "right"},
//		            {key : "unitCd", label : "단위", width : 150, align: "center"}
//		          ]
//    });
//
//
//	techDocList = new ax5.ui.grid({
//		target : $('#techDocList'),
//		fixedWidth: false,
//		columns : [ {key : "techNo", label : "기술문서번호", width: 80, align : "center"},
//		            {key : "techNm",	label : "기술문서명", width : 200, align : "left"},
//		            {key : "techTpNm", label : "자료종류", width : 80, align : "center"},
//		            {key : "eqNoS", label : "관련설비", width : 200, align : "left"},
//		            {key : "fileNm", label : "첨부파일", width : 150, align : "left"},
//		            {key : "fileAtchId", label : "File", width : 80, align: "center", formatter: "attchButton", sortable: false}
//		          ]
//    });
//
//    woReqList = new ax5.ui.grid({
//		target : $('#woReqList'),
//		fixedWidth: false,
//		columns : [ {key : "reqNo", label : "요청번호", width: 80, align : "center"},
//		            {key : "reqNm", label : "요청명", width: 200, align : "left"},
//		            {key : "woReqStsNm", label : "요청상태", width: 100, align : "center"},
//		            {key : "eqNo", label : "설비번호", width: 100, align : "center"},
//		            {key : "eqNm", label : "설비명", width: 150, align : "left"},
//		            {key : "reqYmd", label : "요청일자", width: 100, align : "center"},
//		            {key : "reqUserNm", label : "요청자", width: 100, align : "center"},
//		          ]
//    });
//
//    modalSymList = new ax5.ui.grid({
//		target : $('#modalSymList'),
//		fixedWidth: true,
//		columns : [ {key : "symptmDesc", label : "현상", width: 50, align : "center"},
//		            {key : "cmmnt",	label : "비고", width : 150, align : "left"}
//
//		          ]
//    });
//
//    woPlanList = new ax5.ui.grid({
//		target : $('#woPlanList'),
//		fixedWidth: true,
//		columns : [ {key : "woNo", label : "W/O No", width: 80, align : "center"},
//					{key : "woNm", label : "작업명", width : 200, align : "left"},
//					{key : "eqNo", label : "설비번호", width : 150, align : "center"},
//		            {key : "eqNm", label : "설비명", width : 100, align : "left"},
//		            {key : "reqOrgCdDesc", label : "작업요청부서", width : 100, align : "left"},
//		            {key : "reqYmd", label : "작업요청일자", width : 100, align : "center"},
//		            {key : "planOrgCdDesc", label : "계획부서", width : 70, align : "left"},
//		            {key : "reqUserId", label : "요청자", width : 100, align : "left"},
//		            {key : "planUserDesc", label : "계획자", width : 100, align : "left"},
//		            {key : "planStartYmd", label : "계획시작일자", width : 100, align : "center"},
//		            {key : "planEndYmd", label : "계획종료일자", width : 100, align : "center"},
//		            {key : "planStartTime", label : "계획시작시간", width : 100, align : "center"},
//		            {key : "planEndTime", label : "계획종료시간", width : 100, align : "center"},
//		            {key : "cmmnt", label : "작업주요지시사항", width : 100, align : "left"},
//		            {key : "woStsNm", label : "작업상태", width : 100, align : "center"},
//		            {key : "woDivNm", label : "W/O 생성구분", width : 100, align : "center"},
//		            {key : "fileAtchId", label : "첨부파일", width : 80, align: "center", formatter: "attchButton", sortable: false},
//		          ]
//    });
//
//    modalJobList = new ax5.ui.grid({
//		target : $('#modalJobList'),
//		fixedWidth: true,
//		columns : [ {key : "seqNo", label : "순번", width: 80, align : "center"},
//		            {key : "workDesc",	label : "작업", width : 200, align : "left"},
//		            {key : "cmmnt",	label : "비고", width : 200, align : "left"},
//		            {key : "woNo",	label : "W/O No", hidden : true},
//		            {key : "planJobNo",	label : "작업번호", hidden : true}
//		          ]
//    });
//
//    modalCraftList = new ax5.ui.grid({
//		target : $('#modalCraftList'),
//		fixedWidth: true,
//		columns : [ {key : "seqNo", label : "순번", width: 80, align : "center"},
//		            {key : "workUserId",	label : "업체코드", width : 100, align : "left"},
//		            {key : "workUserNm",	label : "업체명", width : 100, align : "left"},
//		            {key : "workHour",	label : "작업시간", width : 100, align : "left"},
//		            {key : "userCost",	label : "금액", width : 100, align : "right"},
//		            {key : "woNo",	label : "W/O No", hidden : true}
//		          ]
//    });
//
//    modalMaterialList = new ax5.ui.grid({
//		target : $('#modalMaterialList'),
//		fixedWidth: true,
//		columns : [ {key : "woNo", label : "순번", width: 80, align : "center"},
//		            {key : "partCd",	label : "자재코드", width : 150, align : "center"},
//		            {key : "partNm",	label : "자재명", width : 100, align : "left"},
//		            {key : "useQty",	label : "수량", width : 100, align : "right"},
//		            {key : "unitCd",	label : "단위", width : 100, align : "center"},
//		            {key : "unitCost",	label : "단가", width : 100, align : "right"},
//		            {key : "amount",	label : "금액", width : 100, align : "right"}
//		          ]
//    });
//
//
//    woResultList = new ax5.ui.grid({
//		target : $('#woResultList'),
//		fixedWidth: false,
//		columns : [ {key : "woNo", label : "W/O No", width: 80, align : "center"},
//					{key : "woNm", label : "작업명", width: 200, align : "left"},
//					{key : "woStsNm", label : "작업상태", width : 100, align : "center"},
//					{key : "eqNo", label : "설비번호", width : 100, align : "center"},
//		            {key : "eqNm", label : "설비명", width : 150, align : "left"},
//		            {key : "woTpNm", label : "작업구분", width : 100, align : "center"},
//		            {key : "woGrdNm", label : "작업등급", width : 100, align : "center"},
//		            {key : "workCndtCd", label : "작업조건코드", width : 100, align : "center"},
//		            {key : "workCndtHour", label : "작업조건시간", width : 100, align : "center"},
//		            {key : "woKindNm", label : "작업종류", width : 100, align : "center"},
//		            {key : "priorNm", label : "우선순위코드", width : 100, align : "left"},
//					{key : "reqOrgCdDesc", label : "작업요청부서", width : 200, align : "center"},
//		            {key : "reqYmd", label : "작업요청일자", width : 100, align : "center"},
//		            {key : "planOrgCdDesc", label : "계획부서", width : 100, align : "center"},
//		            {key : "fileAtchId", label : "첨부파일", width : 80, align: "center", formatter: "attchButton", sortable: false},
//		            {key : "reqUserId", label : "요청자", width : 100, align : "left"},
//		            {key : "planUserDesc", label : "계획자", width : 100, align : "left"},
//		            {key : "planStartYmd", label : "계획시작일자", width : 100, align : "center"},
//		            {key : "planEndYmd", label : "계획종료일자", width : 100, align : "center"},
//		            {key : "woDivNm", label : "W/O 생성구분", width : 100, align : "center"}
//
//		          ]
//   });
//
//   resultJobList = new ax5.ui.grid({
//		target : $('#resultJobList'),
//		fixedWidth: true,
//		columns : [ {key : "seqNo", label : "순번", width: 80, align : "center"},
//		            {key : "workDesc",	label : "작업", width : 200, align : "left"},
//		            {key : "cmmnt",	label : "비고", width : 200, align : "left"},
//		            {key : "woNo",	label : "W/O No", hidden : true},
//		            {key : "planJobNo",	label : "작업번호", hidden : true}
//		          ]
//   });
//
//   resultCraftList = new ax5.ui.grid({
//		target : $('#resultCraftList'),
//		fixedWidth: true,
//		columns : [ {key : "seqNo", label : "순번", width: 80, align : "center"},
//		            {key : "workUserId",	label : "업체코드", width : 100, align : "left"},
//		            {key : "workUserNm",	label : "업체명", width : 100, align : "left"},
//		            {key : "workHour",	label : "작업시간", width : 100, align : "left"},
//		            {key : "userCost",	label : "금액", width : 100, align : "right"},
//		            {key : "woNo",	label : "W/O No", hidden : true}
//		          ]
//   });
//
//   resultMaterialList = new ax5.ui.grid({
//		target : $('#resultMaterialList'),
//		fixedWidth: true,
//		columns : [ {key : "woNo", label : "순번", width: 80, align : "center"},
//		            {key : "partCd",	label : "자재코드", width : 150, align : "center"},
//		            {key : "partNm",	label : "자재명", width : 100, align : "left"},
//		            {key : "useQty",	label : "수량", width : 100, align : "right"},
//		            {key : "unitCd",	label : "단위", width : 100, align : "center"},
//		            {key : "unitCost",	label : "단가", width : 100, align : "right"},
//		            {key : "amount",	label : "금액", width : 100, align : "right"}
//		          ]
//   });
//
//   resultSymList = new ax5.ui.grid({
//		target : $('#resultSymList'),
//		fixedWidth: true,
//		columns : [ {key : "symptmDesc", label : "현상", width: 50, align : "center"},
//		            {key : "cmmnt",	label : "비고", width : 150, align : "left"}
//
//		          ]
//   });
//
//   resultList = new ax5.ui.grid({
//		target : $('#resultList'),
//		fixedWidth: true,
//		columns : [ {key : "workRegionCd", label : "작업부위", width: 100, align : "left"},
//		            {key : "failDesc",	label : "원인", width : 200, align : "left"},
//		            {key : "reprDesc",	label : "조치", width : 200, align : "left"},
//		            {key : "cmmnt",	label : "비고", width : 200, align : "left"},
//
//		          ]
//   });
//
//   prevMaintList = new ax5.ui.grid({
//		target : $('#prevMaintList'),
//		fixedWidth: false,
//		columns : [ {key : "pmNo", label : "PM No", width: 80, align : "center"},
//		            {key : "pmNm",	label : "정비명", width : 200, align : "left"},
//		            {key : "eqNo",	label : "설비번호", width : 100, align : "center"},
//		            {key : "eqNm",	label : "설비명", width : 150, align : "left"},
//		            {key : "cycleDesc",	label : "주기", width : 100, align : "center"},
//		            {key : "planOrgCdDesc",	label : "계획부서", width : 100, align : "center"},
//		            {key : "prevPmYmd",	label : "PM예정일자", width : 100, align : "center"},
//		          ]
//   });
//
//   prevMaintJobList = new ax5.ui.grid({
//		target : $('#prevMaintJobList'),
//		fixedWidth: true,
//		columns : [ {key : "seqNo", label : "순번", width: 80, align : "center"},
//		            {key : "workNm",	label : "작업", width : 200, align : "left"},
//		            {key : "cmmnt",	label : "비고", width : 200, align : "left"},
//		            {key : "pmJobNo",	label : "작업번호", hidden : true}
//		          ]
//   });
//
//   prevMaintCraftList = new ax5.ui.grid({
//		target : $('#prevMaintCraftList'),
//		fixedWidth: true,
//		columns : [ {key : "seqNo", label : "순번", width: 80, align : "center"},
//		            {key : "workHour",	label : "작업시간", width : 100, align : "right"},
//		            {key : "workUserId",	label : "작업시업체코드간", width : 100, align : "center"},
//		            {key : "workUserNm",	label : "업체명", width : 100, align : "left"},
//		            {key : "userCost",	label : "금액", width : 100, align : "right"},
//
//		          ]
//   });
//
//   prevMaintMaterialList = new ax5.ui.grid({
//		target : $('#prevMaintMaterialList'),
//		fixedWidth: true,
//		columns : [
//		            {key : "partCd",	label : "자재코드", width : 150, align : "center"},
//		            {key : "partNm",	label : "자재명", width : 100, align : "left"},
//		            {key : "useQty",	label : "수량", width : 100, align : "right"},
//		            {key : "unitCd",	label : "단위", width : 100, align : "center"},
//		            {key : "unitCost",	label : "단가", width : 100, align : "right"},
//		            {key : "amount",	label : "금액", width : 100, align : "right"},
//		          ]
//   });
//
//   prevMaintSubList = new ax5.ui.grid({
//		target : $('#prevMaintSubList'),
//		fixedWidth: true,
//		columns : [
//		            {key : "planStartYmd",	label : "계획시작일자", width : 80, align : "center"},
//		            {key : "planEndYmd",	label : "계획종료일자", width : 80, align : "center"},
//		            {key : "woStsDesc",	label : "작업상태", width : 100, align : "center"},
//		            {key : "woNm",	label : "작업명", width : 150, align : "left"},
//		            {key : "woNo",	label : "W/O No", width : 80, align : "center"},
//		            {key : "startYmd",	label : "종료일자", width : 80, align : "center"},
//		            {key : "endYmd",	label : "시작일자", width : 80, align : "center"},
//		          ]
//   });
//
//   prevChkList = new ax5.ui.grid({
//		target : $('#prevChkList'),
//		fixedWidth: true,
//		columns : [
//		            {key : "chkNo",	label : "점검번호", width : 80, align : "center"},
//		            {key : "chkNm",	label : "점검명", width : 100, align : "left"},
//		            {key : "eqNo",	label : "설비번호", width : 80, align : "center"},
//		            {key : "eqNm",	label : "설비명", width : 100, align : "left"},
//		            {key : "chkTpNm",	label : "점검구분", width : 80, align : "center"},
//		            {key : "cycleDesc",	label : "주기", width : 80, align : "center"},
//		            {key : "orgCdDesc",	label : "점검부서", width : 80, align : "center"},
//		          ]
//   });
//
//   prevChkSubList = new ax5.ui.grid({
//		target : $('#prevChkSubList'),
//		fixedWidth: true,
//		columns : [
//		            {key : "chkNo",	label : "순번", width : 80, align : "center"},
//		            {key : "chkDtlNm",	label : "점검항목", width : 100, align : "left"},
//		            {key : "chkPartDesc",	label : "점검부위", width : 80, align : "center"},
//		            {key : "inputTp",	label : "입력형태", width : 100, align : "left"},
//		            {key : "chkStdVal",	label : "기준값", width : 80, align : "center"},
//		            {key : "chkMinVal",	label : "허용하한값", width : 80, align : "center"},
//		            {key : "chkMaxVal",	label : "허용상한값", width : 80, align : "center"},
//		            {key : "warnMinVal",	label : "경고하한값", width : 80, align : "center"},
//		            {key : "warnMaxVal",	label : "경고상한값", width : 80, align : "center"},
//		            {key : "unitNm",	label : "단위", width : 80, align : "center"},
//		          ]
//   });
//
//   prevChkScheduleList = new ax5.ui.grid({
//		target : $('#prevChkScheduleList'),
//		fixedWidth: true,
//		columns : [
//		            {key : "actlYmd",	label : "계획일자", width : 80, align : "center"},
//		            {key : "chkYmd",	label : "점검일자", width : 100, align : "center"},
//		            {key : "chkUserNm",	label : "점검자", width : 80, align : "center"},
//		            {key : "chkStsDesc",	label : "이상여부", width : 100, align : "center"},
//		          ]
//   });
//
//    thingList = new ax5.ui.grid({
//		target : $('#thingList'),
//		fixedWidth: true,
//		columns : [
//		            {key : "thingId",	label : "THING ID", width : 100, align : "center"},
//		            {key : "thingNm",	label : "THING 명칭", width : 120, align : "left"},
//		            {key : "thingUseDivNm",	label : "사용구분", width : 80, align : "center"},
//		            {key : "eqNo",	label : "설비번호", width : 100, align : "center"},
//		            {key : "eqNm",	label : "설비명", width : 100, align : "left"},
//		            {key : "thingStsNm",	label : "상태", width : 100, align : "center"},
//		            {key : "dataCycle",	label : "자료전송주기", width : 100, align : "center"}
//
//		          ]
//    });

//    thingSub01List = new ax5.ui.grid({
//		target : $('#thingSub01List'),
//		fixedWidth: true,
//		columns : [
//		            {key : "eqNo",	label : "설비번호", width : 100, align : "center"},
//		            {key : "eqNm",	label : "설비명", width : 100, align : "left"},
//		            {key : "thingId",	label : "THING ID", width : 120, align : "center"},
//		            {key : "thingNm",	label : "THING 명칭", width : 100, align : "left"},
//		            {key : "thingUseDivNm",	label : "THING 구분", width : 80, align : "center"},
//		            {key : "thingStsNm",	label : "THING 상태", width : 80, align : "center"},
//		            {key : "thingValue",	label : "전송값", width : 80, align : "center"},
//		            {key : "dataCycle",	label : "전송주기", width : 80, align : "center"},
//		            {key : "eventTime",	label : "전송일시", width : 150, align : "center"}
//
//		          ]
//    });

//    thingSub02List = new ax5.ui.grid({
//		target : $('#thingSub02List'),
//		fixedWidth: true,
//		columns : [
//		            {key : "eqNo",	label : "설비번호", width : 100, align : "center"},
//		            {key : "eqNm",	label : "설비명", width : 100, align : "left"},
//		            {key : "thingId",	label : "THING ID", width : 120, align : "center"},
//		            {key : "thingNm",	label : "THING 명칭", width :100, align : "left"},
//		            {key : "eventClsNm",	label : "전송분류", width : 80, align : "center"},
//		            {key : "eventDivNm",	label : "전송구분", width : 80, align : "center"},
//		            {key : "thingValue",	label : "전송값", width : 80, align : "center"},
//		            {key : "dataCycle",	label : "전송주기", width : 80, align : "center"},
//		            {key : "eventTime",	label : "전송일시", width : 150, align : "center"}
//
//		          ]
//    });

	tabMain = $("#tabMain").tabs({
		heightStyle: "fill"
	});
	tabMain.show();

	$("#menus").tabs({
		active : 0
	});

//	$("#popTreeTabs").tabs({
//		active : 0
//	});
//
//	$("#popTabs").tabs({
//		active : 0
//	});
//
//	$("#woReqTabs").tabs({
//		active : 0
//	});
//
//	$("#woPlanTabs").tabs({
//		active : 0
//	});
//
//	$("#woResultTabs").tabs({
//		active : 0
//	});
//
//	$("#prevMaintTabs").tabs({
//		active : 0
//	});

	//picker.bind({target: $('[data-ax5picker="basic"]'), direction: "bottom", content: {type: 'date'}}); // Multi date
	//$(".ax5-ui-dialog").draggable();		//dialog 움직일수 있도록

}

/**
* @class When Form Onload - DataSet Binding
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetBinding()
{
//	ds_EQList.bind($("#eqForm")[0]);
//	ds_ModalSpecList.bind(modalSpecList);
//
//	ds_ModalLoHist.bind(modalLoHist);
//
//	ds_ModalInspHistList.bind(modalInspHistList);
//
//	ds_ModalBomList.bind(modalBomList);
//
//	ds_EQTechDocList.bind(techDocList);
//
//	ds_WoReqList.bind(woReqList) ;
//	ds_WoReqList.bind($("#woReqForm")[0]);
//
//	ds_ModalSymList.bind(modalSymList) ;
//
//	ds_WoPlanList.bind(woPlanList) ;
//	ds_WoPlanList.bind($("#woPlanForm")[0]);
//
//	ds_ModalJobList.bind(modalJobList) ;
//	ds_ModalCraftList.bind(modalCraftList) ;
//	ds_ModalMaterialList.bind(modalMaterialList) ;
//
//	ds_WoResultList.bind(woResultList) ;
//	ds_WoResultList.bind($("#woResultForm")[0]);
//
//	ds_ResultJobList.bind(resultJobList) ;
//	ds_ResultCraftList.bind(resultCraftList) ;
//	ds_ResultMaterialList.bind(resultMaterialList) ;
//
//	ds_ResultSymList.bind(resultSymList) ;
//	ds_ResultList.bind(resultList) ;
//
//	ds_PrevMaintList.bind(prevMaintList) ;
//	ds_PrevMaintList.bind($("#prevMaintForm")[0]);
//
//	ds_PrevMaintJobList.bind(prevMaintJobList) ;
//	ds_PrevMaintCraftList.bind(prevMaintCraftList) ;
//	ds_PrevMaintMaterialList.bind(prevMaintMaterialList) ;
//	ds_PrevMaintSubList.bind(prevMaintSubList) ;
//
//	ds_PrevChkList.bind(prevChkList) ;
//	ds_PrevChkList.bind($("#prevChkForm")[0]);
//
//	ds_PrevChkSubList.bind(prevChkSubList) ;
//	ds_PrevChkScheduleList.bind(prevChkScheduleList) ;


//	ds_ThingList.bind(thingList) ;
//	ds_ThingList.bind($("#thingForm")[0]);

//	ds_ThingSub01List.bind(thingSub01List) ;
//	ds_ThingSub02List.bind(thingSub02List) ;



}

/**
* @class When Form Onload - Element/Component Event Init.
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetEventListener()
{
	$('#frameLogo').on("click",function(event){
		if(gv_menuSysDiv == "EMS") {
			retrieveWorkInfoCntList();
			retrieveApprInfoCntList();
			retrieveWeekInspectionChart();
			retrieveNotiList();
		}

	});

	$("#top").on("click", "header.navbar-header a", function(){
		f_TopMenu("DB");
		$('iframe').contents().find('#tempBtn1')[0].onclick();
		$('iframe').contents().find('#tempBtn2')[0].onclick();
		$('iframe').contents().find('#tempBtn3')[0].onclick();
		$('iframe').contents().find('#tempBtn4')[0].onclick();
		return false;
	});

	//Click the Logout button to logout
	$("#top").on("click", "#logout", function(e){
		e.preventDefault();
		if(!gf_ConfirmMsg("bqs.info.logout")){
			return;
		}

		$("#f").submit();
	});

	$("#top").on("click", "#environment", function(e){
		var datas = {
			userId : gv_userId
		};
		gf_PostOpen("/sys/jsp/comp/initEnvSet.jsp", "initEnvSet", "toolbar=no,scrollbars=no,width=500,height=350", datas, true, true, "f_GridReSet");
	});

	$("#top").on("click", "#drillDown", function(e){
		$("#findPopTreeName").val(parent.gv_eqNo) ;
		$("#popTreeListId").show();

		if(parent.gv_treeTabIndex == 0 ) {
			$('a[href="#popTreeTabs-Prcs"]').trigger("click");
		} else if(parent.gv_treeTabIndex == 1 ) {
			$('a[href="#popTreeTabs-Tp"]').trigger("click");
		} else if(parent.gv_treeTabIndex == 2 ) {
			$('a[href="#popTreeTabs-Loc"]').trigger("click");
		} else if(parent.gv_treeTabIndex == 3 ) {
			$('a[href="#popTreeTabs-My"]').trigger("click");
		}

		$("#popTreeNext").trigger("click");

	});

	//Click the Logout button to logout
	$("#top").on("click", "#gridSetting", function(e){
		var datas = {
		   menuCd : v_menuCd,
		   userId : gv_userId
		};
		gf_PostOpen("/sys/jsp/comp/grdEnvSet.jsp", "grdEnvSet", "toolbar=no,scrollbars=no,width=850,height=800", datas, true, true, "f_GridReSet");
//		gf_PostOpen("/sys/jsp/comp/grdEnvSet.jsp", null, "toolbar=no,scrollbars=no,width=850,height=570", datas, true, true, function(data){
//			alert("gf_PostOpen") ;
//		});
	});

	 $("#top").on("click", ".collapse .nav a", function(a,b,c){
		 var $this = $(this);
		 var menuCd = $this.attr("id");
		 menuCd = menuCd.replace("topMenu_", "");
		 f_TopMenu(menuCd);
		 $("#menu1").click();
		 if($("#tabMain").children().size() > 1 ) {
		 	$("#gridSetting").show();
		 }
		 return false;
	 });

	$("#left").on("click", "#menu a[id^='leftMenu_']", function(e){
		var $this = $(this);
		var menuCd = $this.attr("id");
		var child = $this.parents("li:first").find("ul");
		menuCd = menuCd.replace("leftMenu_", "");
		v_menuCd = menuCd ;

		if(child.size() > 0){
			menu = f_getMenuObj(menuCd);
			if(menu.menuUrl != "")
				var tab = f_AddTab(menuCd);
		}else{
			var tab = f_AddTab(menuCd);
		}

	  	  if(tabMain.find(">div").size() > 0 ){
				$("#main").hide(0, function(){
					$("#tabMain").show(0, function(){
					});
				});
	  	  }

		return false;
	});

	$("#left").on("click", "#myMenu a[id^='myMenu_']", function(e){
		var $this = $(this);
		var menuCd = $this.attr("id");
		var child = $this.parents("li:first").find("ul");
		menuCd = menuCd.replace("myMenu_", "");
		v_menuCd = menuCd ;

		if(child.size() > 0){
			menu = f_getMenuObj(menuCd);
			if(menu.menuUrl != "")
				var tab = f_AddTab(menuCd);
		}else{
			var tab = f_AddTab(menuCd);
		}

	  	  if(tabMain.find(">div").size() > 0 ){
				$("#main").hide(0, function(){
					$("#tabMain").show(0, function(){
					});
				});
	  	  }

		return false;
	});

	$("#content").delegate( "#tabMain a.close", "click", function() {
      var panelId = $( this ).closest( "li" ).attr( "aria-controls" );
      try{
    	  f_CloseTab(panelId);
    	  if(tabMain.find(">div").size() == 0 ){
			$('body').addClass("sidebar-left-hidden");
			$("#tabMain").hide(0, function(){
				$("#main").show(0, function(){
				});
			});
    	  }
      }catch(e){}
      return false;
    });


	tabMain.tabs({
		activate: function( event, ui ) {
			var active = tabMain.tabs( "option", "active");
			var $anchor = tabMain.find(">.ui-tabs-nav>.ui-tabs-active>.ui-tabs-anchor");
			var menuCd = $anchor.attr("href");
			menuCd = menuCd.substr(menuCd.lastIndexOf("#")+1);
			menuCd = menuCd.replace("tabs_", "");
			v_menuCd = menuCd ;

			var menuObj = f_getMenuObj(menuCd);
			if (typeof(menuObj) == "undefined")
				return;
			var topCd = menuObj.parentCd;
			var topObj = f_getMenuObj(topCd);

			while(!gf_IsNull(topObj.parentCd) && topObj.parentCd != "0"){
				topCd = topObj.parentCd;
				topObj = f_getMenuObj(topCd);
			}

			var tabMoveFunc = function(){
				var $nav = tabMain.find(">.ui-tabs-nav");
				var tabMainPosi = tabMain.offset().left;
				var navPosi = parseInt( $nav.css("margin-left").replace("px", "") );
				var navtabUtilLeft = $("#navtabUtil").offset().left; //max size
				var activPosi = $(".ui-state-active").offset().left;
				var activWidth = $(".ui-state-active").outerWidth();

		    	if(tabMain.find(">div").size() == 1 ){
					$nav.animate({ "margin-left": 0 + "px"}, 500);
		    	}else if(navtabUtilLeft < activPosi + activWidth){
					navPosi += navtabUtilLeft - (activPosi + activWidth);
					//$nav.css("margin-left", navPosi + "px");
					$nav.animate({ "margin-left": navPosi + "px"}, 500);
				}else if(0 > activPosi - tabMainPosi){
					navPosi -= activPosi - tabMainPosi
					//$nav.css("margin-left", navPosi + "px");
					$nav.animate({ "margin-left": navPosi + "px"}, 500);
				}
			}

			if(!gf_IsNull(topObj.parentCd)){
				var curMenuCd = west.pane.find("#accordian .title").attr("menuCd");
				if(curMenuCd !=  topCd)
					f_TopMenu(topCd, function(){
						tabMoveFunc();
					});
				else
					tabMoveFunc();
			}else{
				tabMoveFunc();
			}



		},
		scroll:function(){
			var $this = $(this);
			var $nav = $this.find(".ui-tabs-nav");
			if($nav.find("#navtabUtil").size() > 0 )
				return;
			var navtabUtil = $("<div id='navtabUtil'>").css({width: "200px", height:"30px",
								position:"absolute", top: 0, right: 0, "z-index" : 1000,
								backgroundColor: "#FFF", "text-align": "right"
							})
							.append("<span class=\"wrap prev\"><a class=\"leftScroll\" href=\"#\"><span>&nbsp;</span></a>")
							.append("<span class=\"wrap next\"><a class=\"rightScroll\" href=\"#\"><span>&nbsp;</span></a>")
							.append("<span class=\"wrap all\"><a class=\"allClose\" href=\"#\"><span>&nbsp;</span></a>");
							/*.append($("<a href='#' class='leftScroll'>").html("<img src='"+ gv_ContextPath + "/images/common/page_prev.png'>"))
							.append($("<a href='#' class='rightScroll'>").html("<img src='"+ gv_ContextPath + "/images/common/page_next.png'>"))
							.append($("<a href='#' class='allClose'>").html("<img src='"+ gv_ContextPath + "/images/common/navtab_close_off.png'>"));*/

			$nav.css({
				width: "5000px"
			});

			(function(){
				var start = false;
				var moveSize = 30;
				navtabUtil.find("a").mousedown(function(e){
					start = true;
					var $this = $(this);
					var mainLeft = tabMain.offset().left;
					var moveFunc = function(){
						if(start == false)
							return;

						if($nav.find("li:last").size() < 1)
							return;

						//var firstLeft = $nav.find("li:first").offset().left;
						var lastLeft = $nav.find("li:last").offset().left;
						var lastWidth = $nav.find("li:last").width();
						var mainWidth = tabMain.width() - tabMain.find("#navtabUtil").width();
						var pos = Number($nav.css("margin-left").replace("px", ""));

						if($this.hasClass("leftScroll")){
							if(pos >= 0){
								$nav.css("margin-left", 0);
								return;
							}
							$nav.css("margin-left", pos + moveSize);
						}else if($this.hasClass("rightScroll")){
							if(lastLeft - mainLeft + lastWidth < mainWidth)
								return;
							$nav.css("margin-left", pos - moveSize);
						}else{
							return;
						}

						setTimeout(moveFunc, 100);
					};

					moveFunc();

					return false;
				}).mouseup(function(e){
					start = false;
				}).mouseleave(function(e){
					start = false;
				}).click(function(){
					var $this = $(this);
					if(!$this.hasClass("allClose"))
						return false;

					var $panels = $nav.parent().find(".ui-tabs-panel");
					var size = $panels.size();
					for(var i = size-1 ; i >= 0 ; i-- ){
						var $panel = $panels.eq(i);
						try{
							f_CloseTab($panel.attr("id"));
						}catch(e){
							break;
						}
					}
			    	  if(tabMain.find(">div").size() == 0 ){
			  			$('body').addClass("sidebar-left-hidden");
			  			$("#tabMain").hide(0, function(){
			  				$("#main").show(0, function(){
			  				});
			  			});
			      	  }

					return false;
				});
			})();


			$nav.append(navtabUtil);

		}
	});

	//=================== Tree 찾기 기능 시작==============================//
	// 관련변수선언 : var findTreeIndx = 0;
	var findTreeIndx = 0;
	//Tree Keyenter 찾기
	$("#findPopTreeName").on("submit",function(){
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13) {
        	if (oldFindTreeName != $("#findPopTreeName").val()) {
	    		nodeList = null ;
	    		$("#popTreeNext").trigger("click");
				oldFindTreeName = $("#findPopTreeName").val();
			} else {
	    		$("#popTreeNext").trigger("click");
				oldFindTreeName = $("#findPopTreeName").val();
			}
			$('#findPopTreeName').focus();
    	}
	});

	$("#findPopTreeName").on("keypress",function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13){
        	if (oldFindTreeName != $("#findPopTreeName").val()) {
	    		nodeList = null ;
	    		$("#popTreeNext").trigger("click");
				oldFindTreeName = $("#findPopTreeName").val();
			} else {
	    		$("#popTreeNext").trigger("click");
				oldFindTreeName = $("#findPopTreeName").val();
			}
			$('#findPopTreeName').focus();
		}
	});

	$("#popTreeInit").on("click",function(event){
		$.fn.zTree.getZTreeObj(treeName).refresh();
	});

	//Tree다음찾기
	$("#popTreeNext").on("click",function(event){
		if(typeof(nodeList) == "undefined" || nodeList == null) {
			findTreeName = $("#findPopTreeName").val() ;
			var params = {
					  treeName : treeName
	                , findTreeName: findTreeName
	                , retrieveYn : "Y"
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
	$("#popTreePrev").on("click",function(event){
		if(typeof(nodeList) == "undefined" || nodeList == null) {
			findTreeName = $("#findPopTreeName").val() ;
			var params = {
					  treeName : treeName
	                , findTreeName: findTreeName
	                , retrieveYn : "Y"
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

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});

	//Tab 이동시 클릭 이벤트
	$(".nav-link").click(function(){
		if($(this).attr("href") == "#popTreeTabs-Prcs") {		//공정 Tree
			eqClsDiv = "EQ_PRCS";
			ds_EQList.setAllData(ds_EQPrcsList.getAllData());
			ds_EQList.setPosition(CdRowNumPrcs);
			treeName = 'prcsPopTree' ;

		} else if($(this).attr("href") == "#popTreeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_EQList.setAllData(ds_EQTpList.getAllData());
			ds_EQList.setPosition(CdRowNumTp);
			treeName = 'tpPopTree' ;

		} else if($(this).attr("href") == "#popTreeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_EQList.setAllData(ds_EQLocList.getAllData());
			ds_EQList.setPosition(CdRowNumLoc);
			treeName = 'locPopTree' ;
		} else if($(this).attr("href") == "#popTreeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_EQList.setAllData(ds_EQMyList.getAllData());
			ds_EQList.setPosition(CdRowNumMy);
			treeName = 'myTree' ;
		}
		oldFindTreeName = "" ;
	    nodeList = null ;
	});

	$("#modalClose").click(function(){
		$("#popTreeListId").hide();
	});

	$("#btnfileAtchPop").click(function(){
		if (ds_EQList.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}
		if(ds_EQList.getAllData().length != 0) {
			var pos = ds_EQList.getPosition();
			var param = {
						fileAttach : ds_EQList.get(pos, "fileAtchId")
						, saveYn : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
					};
					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");

		}

	});

	$("#btnWoReqfileAtchPop").click(function(){
		if (ds_WoReqList.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}
		if(ds_WoReqList.getAllData().length != 0) {
			var pos = ds_WoReqList.getPosition();
			var param = {
						fileAttach : ds_WoReqList.get(pos, "fileAtchId")
						, saveYn : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
					};
					gf_OpenFileAttachPop(true, true, param, "f_woReqFilePopCallback");

		}

	});

	$("#btnWoPlanfileAtchPop").click(function(){
		if (ds_WoPlanList.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}
		if(ds_WoPlanList.getAllData().length != 0) {
			var pos = ds_WoPlanList.getPosition();
			var param = {
						fileAttach : ds_WoPlanList.get(pos, "fileAtchId")
						, saveYn : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
					};
					gf_OpenFileAttachPop(true, true, param, "f_WoPlanFilePopCallback");

		}

	});

	$("#btnWoResultfileAtchPop").click(function(){
		if (ds_WoResultList.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}
		if(ds_WoResultList.getAllData().length != 0) {
			var pos = ds_WoResultList.getPosition();
			var param = {
						fileAttach : ds_WoResultList.get(pos, "fileAtchId")
						, saveYn : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
					};
					gf_OpenFileAttachPop(true, true, param, "f_WoResultFilePopCallback");

		}

	});

	// 기술문서 리스트 이벤트
//    techDocList.setEvents({
//        body: {
//            onExtendClick : function(obj){
//                if(obj.key == "fileAtchId") {	//첨부파일
//                    var param = {
//                          fileAttach : obj.item.fileAtchId
//                        , saveYn : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
//                    };
//                    gf_OpenFileAttachPop(true, true, param, "");
//                }
//            }
//        }
//    });
//
//    // 점검이력조회 버튼 클릭
//    $("#retrievevModalInspBtn").on("click",function(event){
//    	if (ds_PrevChkList.size() === 0) {
//			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
//			return false;
//    	} else {
//    		cf_RetrieveInspectionHistoryList();
//    	}
//
//	});
//
//	woReqList.setEvents({
//		body: {
//			onRowChanged: function(obj){
//				if (obj.dindex == -1) return ;
//				var reqNo = obj.item.reqNo;
//				cf_RetrieveSymList(reqNo);
//			}
//		}
//	});
//
//	// 작업계획서 리스트 이벤트
//    woPlanList.setEvents({
//        body: {
//        	onRowChanged: function(obj){
//				if (obj.dindex == -1) return ;
//				var woNo = obj.item.woNo;
//				cf_RetrieveModalJobList(woNo) ;
//				cf_RetrieveModalCraftList(woNo) ;
//				cf_RetrieveModalMaterialList(woNo) ;
//			},
//            onExtendClick : function(obj){
//                if(obj.key == "fileAtchId") {	//첨부파일
//                    var param = {
//                          fileAttach : obj.item.fileAtchId
//                        , saveYn : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
//                    };
//                    gf_OpenFileAttachPop(true, true, param, "f_WoPlanFilePopCallback");
//                }
//            }
//        }
//    });
//
//    // 작업결과서 리스트 이벤트
//    woResultList.setEvents({
//        body: {
//        	onRowChanged: function(obj){
//				if (obj.dindex == -1) return ;
//				var woNo = obj.item.woNo;
//				cf_RetrieveResultJobList(woNo) ;
//				cf_RetrieveResultCraftList(woNo) ;
//				cf_RetrieveResultMaterialList(woNo) ;
//				cf_RetrieveResultSymList(woNo) ;
//				cf_RetrieveResultList(woNo) ;
//			},
//            onExtendClick : function(obj){
//                if(obj.key == "fileAtchId") {	//첨부파일
//                    var param = {
//                          fileAttach : obj.item.fileAtchId
//                        , saveYn : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
//                    };
//                    gf_OpenFileAttachPop(true, true, param, "f_WoResultFilePopCallback");
//                }
//            }
//        }
//    });

//    $(".nav-link").click(function(){
//		if($(this).attr("href") == "#popTabs-eq" || $(this).attr("href") == "#popTabs-spec" || $(this).attr("href") == "#popTabs-bom") {
//			tabDiv = "EQ0101";
//			cf_RetrieveEQList() ;
//		} else if($(this).attr("href") == "#popTabs-doc") {
//			tabDiv = "EQ0301";
//			cf_RetrieveTechDocList() ;
//		} else if($(this).attr("href") == "#popTabs-woReq") {
//			tabDiv = "WO0101";
//			cf_RetrieveWOReqList() ;
//		} else if($(this).attr("href") == "#popTabs-woPlan") {
//			tabDiv = "WO0201";
//			cf_RetrieveWOPlanList() ;
//		} else if($(this).attr("href") == "#popTabs-woRes") {
//			tabDiv = "WO0301";
//			cf_RetrieveWOResultList() ;
//		} else if($(this).attr("href") == "#popTabs-maint") {
//			tabDiv = "MT0101";
//			cf_RetrievePrevMaintList() ;
//		} else if($(this).attr("href") == "#popTabs-chk") {
//			tabDiv = "IN0101";
//			cf_RetrievePrevChkList() ;
//		}
//		 else if($(this).attr("href") == "#popTabs-thing") {
//			tabDiv = "PM0101";
//			cf_RetrieveThingList() ;
//		}
//	});


//    $("#pageMove").click(function(){
//
//		var child = $("#menu a[id^='leftMenu_" + tabDiv + "']").parents("li:first").find("ul") ;
//
//		if(child.size() > 0){
//			menu = f_getMenuObj(tabDiv);
//			if(menu.menuUrl != "")
//				var tab = f_AddTab(tabDiv);
//		}else{
//			var tab = f_AddTab(tabDiv);
//		}
//
//		if(tabMain.find(">div").size() > 0 ){
//			$("#main").hide(0, function(){
//				$("#tabMain").show(0, function(){
//				});
//			});
//		}
//
//		// Left Menu 보여주기 START
//		f_TopMenu(tabDiv.substring(0,2));
//		$("#menu1").click();
//
//		$("#popTreeListId").hide();
//
//		return false;
//    });


    // 예방정비 리스트 이벤트
//    prevMaintList.setEvents({
//        body: {
//        	onRowChanged: function(obj){
//				if (obj.dindex == -1) return ;
//				var pmNo = obj.item.pmNo;
//				cf_RetrievePrevMaintJobList(pmNo) ;
//				cf_RetrievePrevMaintCraftList(pmNo) ;
//				cf_RetrievePrevMaintMaterialList(pmNo) ;
//				cf_RetrievePrevMaintSubList(pmNo) ;
//			}
//        }
//    });
//
//	// 예방점검 리스트 이벤트
//    prevChkList.setEvents({
//        body: {
//        	onRowChanged: function(obj){
//				if (obj.dindex == -1) return ;
//				var chkNo = obj.item.chkNo;
//				cf_RetrievePrevChkSubList(chkNo) ;
//				cf_RetrievePrevChkScheduleList(chkNo) ;
//			}
//        }
//    });


//    $("#retrievevSub1").click(function() {
//		if (ds_ThingList.size() == 0) {
//			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
//			return false;
//		}
//		cf_RetrieveThingListSub01List();
//	});

//	$("#retrievevSub2").click(function() {
//		if (ds_ThingList.size() == 0) {
//			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
//			return false;
//		}
//		cf_RetrieveThingListSub02List();
//	});

//	thingList.setEvents({
//		body: {
//			onRowChanged: function(obj){
//				ds_ThingSub01List.clear() ;
//	  			ds_ThingSub02List.clear() ;
//			}
//		}
//	});

}

/**
* @class When Form Onload - Form Init
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_InitForm()
{
	var $topMenu = $("#top .collapse .nav");
	var curMenus = [];
	$topMenu.empty();

	for(var i = 0 ; i < menuArr.length; i++){
		if(menuArr[i].parentCd != "BPLUS") continue;
		curMenus.push(menuArr[i]);
	}
	curMenus.sort(function(a, b){return a.menuSeq - b.menuSeq;});

	for(var i = 0 ; i < curMenus.length; i++){

		var $li =  $("<li>");
		var $a = $("<a>").attr({"id": "topMenu_" + curMenus[i].menuCd, "href" : "#!" + gv_ContextPath + curMenus[i].menuUrl})
                         .append($("<span>").text(curMenus[i].menuNm));
		if(curMenus[i].menuTp == "hiddenMain")
			$li.hide();
		$li.append($a);
		$topMenu.append($li);
	}

	f_TopMenu("DB");
	f_DrowMyMenu() ;

	$('a[href="#menus-1"]').tab('show');
	$('#menus-2').attr('class','tab-pane');

	ds_PrcsTree = parent.gds_PrcsTreeM
	ds_TpTree = parent.gds_TpTreeM
	ds_LocTree = parent.gds_LocTreeM
	ds_MyTree = parent.gds_MyPrcs
	ds_MdTpTree = parent.gds_MdTpTree
	ds_JtTpTree = parent.gds_JtTpTree

//	cf_RetrieveEQTree();

	tabDiv = "EQ0101" ;

	var date1 = new Date();

//	$("#fStartDate1").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));
//	$("#fEndDate1").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));

//	$("#fStartDate2").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));
//	$("#fEndDate2").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));

//	$("#startTimeGrp1").datetimepicker({
//        format: 'HH:mm:ss'
//    });
//	$("#endTimeGrp1").datetimepicker({
//        format: 'HH:mm:ss'
//    });

//	$("#startTimeGrp2").datetimepicker({
//        format: 'HH:mm:ss'
//    });
//	$("#endTimeGrp2").datetimepicker({
//        format: 'HH:mm:ss'
//    });
	if(v_OpenMenuCds !="") {
		$('body').addClass("sidebar-left-hidden");
		$("#main").hide(0, function(){
			$("#tabMain").show(0, function(){
			});
		});
		var openMenuCds = v_OpenMenuCds.split(",");
		for(var i = 0 ; i < openMenuCds.length ; i++){
			f_AddTab(openMenuCds[i]);
		}
	}

//	cf_WebSocktConn();
}

//function cf_RetrieveEQTree(){
//	ds_EQList.clear();
//
//	var treeId = ['prcsPopTree', 'tpPopTree', 'locPopTree', 'myTree'];
//	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree, ds_MyTree];
//
//	var treeParams = {treeIdArr : treeId
//	                , dataSetArr: treeDataset
//	                , oldNode : null
//	                , listDataSet : ds_EQList
//	                , funcName : cf_RetrieveFunc
//	                , root : ""
//	                , checkBtnBl : false
//	                  }
//	cf_treeRender(treeParams);
//}

//function cf_RetrieveFunc() {
//	if(tabDiv == "EQ0101") {
//		cf_RetrieveEQList() ;
//	} else if(tabDiv == "EQ0301") {
//		cf_RetrieveTechDocList() ;
//	} else if(tabDiv == "WO0101") {
//		cf_RetrieveWOReqList() ;
//	} else if(tabDiv == "WO0201") {
//		cf_RetrieveWOPlanList() ;
//	} else if(tabDiv == "WO0301") {
//		cf_RetrieveWOResultList() ;
//	} else if(tabDiv == "MT0101") {
//		cf_RetrievePrevMaintList() ;
//	} else if(tabDiv == "IN0101") {
//		cf_RetrievePrevChkList() ;
//	}
//	else if(tabDiv == "PM0101") {
//		cf_RetrieveThingList() ;
//	}
//}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveEQList(){

	if(clsCd == '' && clsCdOne == '') {
		ds_EQList.clearData();
		return false;
	}

	var params = {
		revNo : gv_revNo,
		eqNo : clsCd,
		eqCls : eqCls
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/sys/sysMgmt/drillDown/retrieveDrillDownEQList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveEqSpecList(){

	if( ds_EQList.size() > 0 ) {
		var eqNo="";
		if(ds_EQList.get(CdRowNum, "eqNo")!=null)
		{
			eqNo=ds_EQList.get(CdRowNum, "eqNo");
		}

		var params = {
			eqNo : eqNo
		};
		var dataSets ={
		};

		gf_Transaction("RETRIEVE_MODAL_SPEC", "/sys/sysMgmt/drillDown/retrieveSpecList.xpl", params, dataSets, "f_Callback", true);
	}

}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveLoHist(){

	if( ds_EQList.size() > 0 ) {
		var eqNo="";
		if(ds_EQList.get(CdRowNum, "eqNo")!=null)
		{
			eqNo=ds_EQList.get(CdRowNum, "eqNo");
		}

		var params = {
				eqNo : eqNo
		};
		var dataSets ={
		};

		gf_Transaction("RETRIEVE_MODAL_LOHIST", "/sys/sysMgmt/drillDown/retrieveLoHist.xpl", params, dataSets, "f_Callback", true);
	}

}

function cf_RetrieveInspectionList(){

	if( ds_EQList.size() > 0 ) {
		var eqNo="";
		if(ds_EQList.get(CdRowNum, "eqNo")!=null)
		{
			eqNo=ds_EQList.get(CdRowNum, "eqNo");
		}

		var params = {
				revNo : gv_revNo,
				eqNo : eqNo
		};

		gf_Transaction("RETRIEVE_MODAL_INSP", "/sys/sysMgmt/drillDown/retrieveInspection.xpl", params, {}, "f_Callback", true);
	}

}

function cf_RetrieveInspectionHistoryList(){
	var params = {
			userId : gv_userId,
			revNo : gv_revNo,
			chkNo : ds_PrevChkList.getAllData()[ds_PrevChkList.getPosition()].chkNo,
			fStartDate : $("#mStartDate").val(),
			fEndDate   : $("#mEndDate").val()
	};

	var dataSets ={
	};

	gf_Transaction("RETRIEVE_MODAL_INSPHIST", "/sys/sysMgmt/drillDown/retrieveInspectionHistory.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveModalBomList(){

	if( ds_EQList.size() > 0 ) {
		var eqNo="";
		if(ds_EQList.get(CdRowNum, "eqNo")!=null)
		{
			eqNo=ds_EQList.get(CdRowNum, "eqNo");
		}

		var params = {
			revNo : gv_revNo,
			eqNo : eqNo
		};
		var dataSets ={
		};

		gf_Transaction("RETRIEVE_MODAL_BOMLIST", "/sys/sysMgmt/drillDown/retrieveModalBomList.xpl", params, dataSets, "f_Callback", true);
	}
}

function cf_RetrieveTechDocList(){

	if( ds_EQList.size() > 0 ) {
		var eqNo="";
		if(ds_EQList.get(CdRowNum, "eqNo")!=null)
		{
			eqNo=ds_EQList.get(CdRowNum, "eqNo");
		}

		var params = {
			revNo : gv_revNo,
			eqNo : eqNo
		};
		var dataSets ={
		};

		gf_Transaction("RETRIEVE_TECH_DOC_LIST", "/sys/sysMgmt/drillDown/retrieveEQTechDocList.xpl", params, dataSets, "f_Callback", true);
	}
}

function cf_WebSocktConn(){
	var socket = new SockJS("http://idrenvision.iptime.org:8043/idrWebsocket");
	  stompClient = Stomp.over(socket);
	  // SockJS와 stomp client를 통해 연결을 시도.
	  stompClient.connect({}, function (frame) {
	    //console.log('Connected: ' + frame);
	    // 공지사항 저장시 제목 구독
	    stompClient.subscribe('/topic/notiPlusMsg', function (msg) {
	     	gf_WebSocketPopup(msg.body, function() {
	 		}) ;
	    });
	    // 안전속보  저장시 제목 구독
	    stompClient.subscribe('/topic/notiSafeMsg', function (msg) {
	     	gf_WebSocketPopup(msg.body, function() {
	 		}) ;
	    });
	  });
}

function cf_OffCloaeWindow(){
	window.onbeforeunload = null;
}
function cf_CloaeWindow(){
//	return "To get away from this page.";
	return "";
}

function f_Search(){
	var param = {
		empNm : $("input[name='txtSrchTxt']").val()
	} ;
	gf_OpenEmpSrchPop(true, true, param, "");
}

function f_DrowLeftMenu(menuCd, parentLeftMenu){
	var menu;
	var leftMenu;
	var curMenus = [];

	for(var i = 0 ; i < menuArr.length; i++){
		if(menuArr[i].menuCd == menuCd){
			menu = menuArr[i];
			break;
		}
	}

	if(typeof(parentLeftMenu) == "undefined"){
		//$("#menu .nav-header").text('◎ '+ menu.menuNm);
		$("#menu .nav-header").text('');
		$("#menu .nav-header").append("<i class='fas fa-tools'></i>  " + menu.menuNm );
		//west.pane.find("#accordian .title").text(menu.menuNm).append(hideBtnTemplate).attr("menuCd", menu.menuCd);
		leftMenu = $("#menu .nav-divider:first");
		var oldLeftMenu = [];

		for(;!(leftMenu = leftMenu.next()).hasClass("nav-divider");){
			oldLeftMenu.push(leftMenu);	//leftMenu.remove();
		}
		for(var i = 0 ; i < oldLeftMenu.length; i++){
			oldLeftMenu[i].remove();
		}
	}

	for(var i = 0 ; i < menuArr.length; i++){
		if(menuArr[i].parentCd != menuCd) continue;
		curMenus.push(menuArr[i]);
	}
	curMenus.sort(function(a, b){return a.menuSeq - b.menuSeq;});


	if(typeof(parentLeftMenu) != "undefined" && curMenus.length > 0){
		leftMenu = parentLeftMenu;
		leftMenu.find("a").append("<span class='fa arrow'>");
		leftMenu.append("<ul class='collapse'>");
		leftMenu = leftMenu.find("ul");
	}

	for(var i = 0 ; i < curMenus.length; i++){
		var menuObj = curMenus[i];
		var menuTp = menuObj.menuTp||"";
		var menuVar = menuObj.menuVar;

		var $li =  $("<li>");
		var $a = $("<a>").attr({"id": "leftMenu_" + menuObj.menuCd, "href" : "#!" + gv_ContextPath + menuObj.menuUrl});
		var $span = $("<span>").text(menuObj.menuNm).append("<span class=\"menu-data-count\">");

		if(menuTp == "hidden"){
				continue;
		}

		$li.append($a.append($span));
		if(leftMenu.hasClass("nav-divider"))
			leftMenu.before($li);
		else
			leftMenu.append($li);

		//$li = leftMenu.find($li);

		if(menuTp == "callback"){
			var menuVars = menuVar.substr(1).split(":");
			var params = "menuObj, $li";

			for(var j = 1 ; j < menuVars.length; j++)
				params += ", " + menuVars[j];

			eval(menuVars[0]+"(" + params + ")");

		}

		f_DrowLeftMenu(menuObj.menuCd, $li);
		if($li.find("ol").size() > 0)
			$a.addClass("de");
	}

}

function f_TopMenu(menuCd, callback){
	var menu = f_getMenuObj(menuCd);
	if(typeof(menu) == "undefined"){
		var i = 0;
		do{
			menu = menuArr[i++];
		}while(menu.menuUrl == "");
		f_AddTab(menu.menuCd);
		return;
	}

	if(menu.menuTp == "main"){
		$("#menuScreen").hide("fast", function(){
			$("#fullScreen").show("fast", function(){
				$fullScreen.resizeAll();
			});

		});

		if(content.attr("menuCd") != menuCd)
			content.attr({"src": gv_ContextPath + menu.menuUrl, "menuCd" : menuCd});

	}else if(menu.menuTp == "hiddenMain"){
		$('body').addClass("sidebar-left-hidden");
		$("#gridSetting").hide() ;
		$("#tabMain").hide(0, function(){
			$("#main").show(0, function(){
			});
		});

		if($("#main iframe").attr("menuCd") != menuCd)
			$("#main iframe").attr({"src": gv_ContextPath + menu.menuUrl, "menuCd" : menuCd});

		$("#main iframe").bind("load", function(e){
			var $this = $(this);
			$this.parent().height(10);
			var _subWindow = ( this.contentWindow || this.contentDocument );
			var loadCnt = 0;
			var loadFunc = function(){
				var curMenu = menu;
				var curFrame = $(e.target);
				if(typeof(_subWindow.$) == "undefined"){
					if(loadCnt++ < 5) setTimeout(loadFunc, 100);
					else curFrame.css("visibility", "");
					return;
				}

				_subWindow.gv_MenuObj = curMenu;
				var sub$ = _subWindow.$;
				var ds_LabelDatas = new DataSet(["progId", "sysCd", "mlangId", "loclCd", "mlangNm", "mlangExpl", "useYn"]);
				var sub$map_bar = sub$("#breadcrumb");

				f_PrivBtn(sub$, curMenu);
				sub$(_subWindow.document).keydown(function(e){
					if(e.keyCode != 8)
						return true;

					var tagName = e.target.tagName.toUpperCase();
					if(tagName == "INPUT" || tagName == "TEXTAREA")
						return true;
					return false;
				});
				sub$(_subWindow).resize(function(e){
					var dom = _subWindow.document;
					$this.parent().height(dom.body.offsetHeight > 0? dom.body.offsetHeight : dom.body.scrollHeight);	//_subWindow.$(dom.body).height());
				}).trigger("resize");
				curFrame.css("visibility", "");

				//text finder button init
				if(sub$map_bar.size() < 1)
					return;

			};
			setTimeout(loadFunc, 100);
		});

	}else{
		$('body').removeClass("sidebar-left-hidden");
	  	  if(tabMain.find(">div").size() > 0 ){
				$("#main").hide(0, function(){
					$("#tabMain").show(0, function(){
					});
				})
	  	  };

		$("#menu").metisMenu('dispose');
		f_DrowLeftMenu(menuCd);
		$('#menu').metisMenu();

	}
}

function sizeCenterPane () {
	var $Body	= $('body');
	var $Pane		= $('.ui-layout-center');
	var $Main	= $('#main');
	var outerHeight = $Pane.outerHeight();
		// use a Layout utility to calc total height of padding+borders (also handles IE6)
	var panePadding	= outerHeight - $.layout.cssHeight($Pane, outerHeight);
	;
	// update the container height - *just* tall enough to accommodate #Content without scrolling
	$Body.height( $Pane.position().top + $Main.outerHeight() + panePadding );
	// now resize panes to fit new container size
	tabletLayout.resizeAll();
}

function toggle_pane(callback){
	callback = typeof(callback) == "undefined" ? function(){}: callback;

	if(west.state.isClosed == false){
		west.toggler.click();
		tabMain.hide("fast", function(){
			$fullScreen.show("fast", callback);
		});
	}else{
		$fullScreen.hide("fast", function(){
			tabMain.show("fast", callback);
		});
		west.toggler.click();
	}
	//tabletLayout.resizeAll();
}

function f_getMenuObj(menuCd){
	var menu;
	for(var i = 0 ; i < menuArr.length; i++){
		if(menuArr[i].menuCd == menuCd){
			menu = menuArr[i];
			break;
		}
	}
	return menu;
}

function f_CloseTab(tabId){
	var tabNav = $("#tabMain .ui-tabs-nav");
	if(typeof(tabId) == "undefined"){
		tabId = tabNav.find("li.ui-tabs-active").attr("aria-controls");
	}

	var contentFrame = tabMain.find("#" + tabId + " iframe")[0];
	var _subWindow = ( contentFrame.contentWindow || contentFrame.contentDocument );
	if(typeof(_subWindow.cf_IsClosed) != "undefined" && _subWindow.cf_IsClosed() == false)
		throw "not Closed";

	tabNav.find("[aria-controls='" + tabId + "']").remove();
	tabMain.find("#" + tabId + " iframe").unbind("load");
	tabMain.find("#" + tabId + " iframe").remove();
    $( "#" + tabId ).empty();
    $( "#" + tabId ).remove();
    tabMain.tabs( "refresh" );

}

function f_AddTab(menuCd, params){
	var menu = {};
	$("#gridSetting").show() ;		//메뉴가 있으면 보이고 Dashboard면 안보이도록 설정

	if(typeof(menuCd) == "string" || typeof(menuCd) == "number" )
		menu = f_getMenuObj(menuCd);
	else
		menu = menuCd;

	var id = "tabs_" + menu.menuCd;

	//tabMain.tabs('add', '#'+id, menu.menuNm);
	//tabMain.trigger('addTab',[id,  "content " + id]);


	var $nav = tabMain.find( ".ui-tabs-nav" );
	if($nav.find("a[href$='#" + id + "']").length > 0 && typeof(params) == "undefined"){
		$nav.find("a[href$='#" + id + "']").trigger("click");
		return $nav.find("a[href$='#" + id + "']");
	}

	if($nav.find("a[href$='#" + id + "']").length < 1){

		if((menu.menuTp||"").indexOf("popup") >= 0){

		}else{
			var $li = $( tabTemplate.replace( /#\{href\}/g, "#" + id ).replace( /#\{label\}/g, menu.menuNm ) );

			$nav.append( $li );

			//tabMain.append( "<div id='" + id + "'></div>" );
			tabMain.append( "<div id='" + id + "' style='overflow:hidden; height:10px;'><iframe style='width:100%; height:100%; border:0; visibility: hidden; overflow:hidden;' frameBorder='0'></iframe></div>" );
			//tabMain.find("#" + id + " iframe").bind("load",aaa);
			tabMain.find("#" + id + " iframe").bind("load", function(e){
				var $this = $(this);
				$this.parent().height(10);
				var _subWindow = ( this.contentWindow || this.contentDocument );
				var loadCnt = 0;
				var loadFunc = function(){
					try{
					var curMenu = menu;
						var curFrame = $(e.target);
						if(typeof(_subWindow.$) == "undefined"){
							if(loadCnt++ < 5) setTimeout(loadFunc, 100);
							else curFrame.css("visibility", "");
							return;
						}

						_subWindow.gv_MenuObj = curMenu;
						var sub$ = _subWindow.$;
						var ds_LabelDatas = new DataSet(["progId", "sysCd", "mlangId", "loclCd", "mlangNm", "mlangExpl", "useYn"]);
						var sub$map_bar = sub$("#breadcrumb");

						f_PrivBtn(sub$, curMenu);
						sub$(_subWindow.document).keydown(function(e){
							if(e.keyCode != 8)
								return true;

							var tagName = e.target.tagName.toUpperCase();
							if(tagName == "INPUT" || tagName == "TEXTAREA")
								return true;
							return false;
						});
						sub$(_subWindow).resize(function(e){
							var dom = _subWindow.document;
							$this.parent().height(dom.body.offsetHeight > 0? dom.body.offsetHeight : dom.body.scrollHeight);	//_subWindow.$(dom.body).height());
						}).trigger("resize");
						curFrame.css("visibility", "");

						//text finder button init
						if(sub$map_bar.size() < 1)
							return;
					} catch(e) {
						alert("서버와 연결이 끊겼습니다. 재 로긴후 작업하시기 바랍니다.") ;
						location.reload();
						return ;
					}

				};
				setTimeout(loadFunc, 100);
			});
		}
	}

	if((menu.menuTp||"").indexOf("popup") >= 0){
		var menuUrl = menu.menuUrl;
		gf_PostOpen(menuUrl, null, "toolbar=no,scrollbars=no,width=720,height=640", {}, true, true);
	}else{
		var menuUrl = menu.menuUrl + (menu.menuTp == "" ? menu.menuVar : "");

		if(typeof(params) != "undefined"){
		    if ( menuUrl.indexOf("?") >= 0 ) {
		    	menuUrl += "&" + $.param(params);
		    } else {
		    	menuUrl += "?" + $.param(params);
		    }
		}
		if ( menuUrl == "" ){
			tabMain.find("#" + id + " iframe").attr("src", menuUrl);
		} else{
			tabMain.find("#" + id + " iframe").attr("src", gv_ContextPath + menuUrl);
		}

		tabMain.tabs( "refresh" );

		$nav.find("a[href$='#" + id + "']").trigger("click");
	}
}

function f_GridReSet(params) {

	var tabNav = $("#tabMain .ui-tabs-nav");
	tabId = tabNav.find("li.ui-tabs-active").attr("aria-controls");
	if(typeof(tabId) == "undefined"){
		tabId = tabNav.find("li.ui-tabs-active").attr("aria-controls");
	}

	var contentFrame = tabMain.find("#" + tabId + " iframe")[0];
	var _subWindow = ( contentFrame.contentWindow || contentFrame.contentDocument );
	var gridObj = eval('_subWindow.' + params.gridId) ;
	if (params.gridData != "") {
		gds_EnvGridInfo.setAllData(params.gridData)
	}

	if (params.searchData != "") {
		gds_EnvSearchInfo.setAllData(params.searchData)
	}
	if(typeof(_subWindow.cf_GridReSet) != "undefined" && _subWindow.cf_GridReSet(gridObj) == false)
		throw "not Grid Reset";
}

/*<a class="btn s1" id="formPrint"><span>Certificate of Employment Print</span></a>
 <a class="btn s1" id="formDownload"><span>Excel Download</span></a>
 <a class="btn s1" id="formUpload"><span>Excel Upload</span></a>
 <a class="btn s1" id="formRetrieve"><span>Retrieve</span></a>
 <a class="btn s1" id="formCreate"><span>Create</span></a>
 <a class="btn s1" id="formSave" ><span>Save</span></a>
 * userPriv":"R:C:U:D:P:N:W:X:Q:
 */
function f_PrivBtn($, menuObj){
	var saveBtns = $("button[id$='Save'],a[id$='Save']");
	var revisionBtns = $("button[id$='Revision'],a[id$='Revision']");
	var bacodeBtns = $("button[id$='Bacode'],a[id$='Bacode']");
	var copyBtns = $("button[id$='Copy'],a[id$='Copy']");
	var apprBtns = $("button[id$='Appr'],a[id$='Appr']");
	var revBtns = $("button[id$='Rev'],a[id$='Rev']");
	var planBtns = $("button[id$='Plan'],a[id$='Plan']");
	var reqBtns = $("button[id$='Req'],a[id$='Req']");
	var pt0602Btns = $("button[id$='Pt0602'],a[id$='Pt0602']");
	var returnBtns = $("button[id$='Return'],a[id$='Return']");
	var completeBtns = $("button[id$='Complete'],a[id$='Complete']");
	var cancelBtns = $("button[id$='Cancel'],a[id$='Cancel']");
	var culBtns = $("button[id$='Cul'],a[id$='Cul']");
	var plusBtns = $("button[id$='Plus'],a[id$='Plus']");
	var minusBtns = $("button[id$='Minus'],a[id$='Minus']");
	var repairBtns = $("button[id$='Repair'],a[id$='Repair']");
	var dispBtns = $("button[id$='Disp'],a[id$='Disp']");
	var exportBtns = $("button[id$='Export'],a[id$='Export']");
	var importBtns = $("button[id$='Import'],a[id$='Import']");
	var repairPartBtns = $("button[id$='RepairPart'],a[id$='RepairPart']");
	var apprBtnBtns = $("button[id$='apprBtn'],a[id$='apprBtn']");
	var budgetChkBtnBtns = $("button[id$='budgetChkBtn'],a[id$='budgetChkBtn']");



	var createBtns = $("button[id$='Create'],a[id$='Create']");
	var moveBtns = $("button[id$='Move'],a[id$='Move']");
	var deleteBtns = $("button[id$='Delete'],a[id$='Delete']");
	var retrieveBtns = $("button[id$='Retrieve'],a[id$='Retrieve']");
	var uploadBtns = $("button[id$='Upload'],a[id$='Upload']");
	var downloadBtns = $("button[id$='Download'],a[id$='Download']");
	var printBtns = $("button[id$='Print'],a[id$='Print']");
	var confirmBtns = $("button[id$='Confirm'],a[id$='Confirm']");
	var userPriv = (menuObj.userPriv||"").split(":");

	// board는 권한을 체크하지 않는다.
	if(menuObj.menuCd.indexOf("board") > -1 || menuObj.menuCd.indexOf("article") > -1 || menuObj.menuCd.indexOf("mail") > -1){
		return;
	}

	// Retrieve Button show/hide
	if(userPriv.indexOf("R") > -1)
		retrieveBtns.show();
	else
		retrieveBtns.hide();

	// Create Button show/hide
	if(userPriv.indexOf("C") > -1)
		createBtns.show();
	else
		createBtns.hide();

	// Update Button show/hide
	if(userPriv.indexOf("U") > -1){
		saveBtns.show();
		revisionBtns.show();
		bacodeBtns.show();
		copyBtns.show();
		apprBtns.show();
		revBtns.show();
		planBtns.show();
		reqBtns.show();
		pt0602Btns.show();
		returnBtns.show();
		completeBtns.show();
		cancelBtns.show();
		culBtns.show();
		plusBtns.show();
		minusBtns.show();
		repairBtns.show();
		dispBtns.show();
		exportBtns.show();
		importBtns.show();
		repairPartBtns.show();
		apprBtnBtns.show();
		budgetChkBtnBtns.show();

	}else{
		saveBtns.hide();
		revisionBtns.hide();
		bacodeBtns.hide();
		copyBtns.hide();
		apprBtns.hide();
		revBtns.hide();
		planBtns.hide();
		reqBtns.hide();
		pt0602Btns.hide();
		returnBtns.hide();
		completeBtns.hide();
		cancelBtns.hide();
		culBtns.hide();
		plusBtns.hide();
		minusBtns.hide();
		repairBtns.hide();
		dispBtns.hide();
		exportBtns.hide();
		importBtns.hide();
		repairPartBtns.hide();
		apprBtnBtns.hide();
		budgetChkBtnBtns.hide();
	}

	// Move Button show/hide
	if(userPriv.indexOf("N") > -1){
		moveBtns.show();
	}else{
		moveBtns.hide();
	}

	// Delete Button show/hide
	if(userPriv.indexOf("D") > -1)
		deleteBtns.show();
	else
		deleteBtns.hide();

	// Print Button show/hide
	if(userPriv.indexOf("P") > -1)
		printBtns.show();
	else
		printBtns.hide();

	// Upload Button show/hide
	if(userPriv.indexOf("W") > -1)
		uploadBtns.show();
	else
		uploadBtns.hide();

	// Download Button show/hide
	if(userPriv.indexOf("X") > -1)
		downloadBtns.show();
	else
		downloadBtns.hide();

	// Download Button show/hide
	if(userPriv.indexOf("Q") > -1)
		confirmBtns.show();
	else
		confirmBtns.hide();
}


function f_DrowMyMenu(){
	var leftMenu;
	var curMenus = [];
	menuMyArr = parent.gds_MyMenuPriv.getAllData() ;

	leftMenu = $("#myMyenu .nav-divider:first");
	var oldLeftMenu = [];

	for(var i = 0 ; i < menuMyArr.length; i++){
		curMenus.push(menuMyArr[i]);
	}

	curMenus.sort(function(a, b){return a.menuSeq - b.menuSeq;});

	for(var i = 0 ; i < curMenus.length; i++){
		var menuObj = curMenus[i];
		var menuTp = menuObj.menuTp||"";
		var menuVar = menuObj.menuVar;

		var $li =  $("<li>");
		var $a = $("<a>").attr({"id": "myMenu_" + menuObj.menuCd, "href" : "#!" + gv_ContextPath + menuObj.menuUrl});
		var $span = $("<span>").text(menuObj.menuNm).append("<span class=\"menu-data-count\">");


		$li.append($a.append($span));
		if(leftMenu.hasClass("nav-divider"))
			leftMenu.before($li);
		else
			leftMenu.append($li);

		$li = leftMenu.find($li);

		if(menuTp == "callback"){
			var menuVars = menuVar.substr(1).split(":");
			var params = "menuObj, $li";

			for(var j = 1 ; j < menuVars.length; j++)
				params += ", " + menuVars[j];

			eval(menuVars[0]+"(" + params + ")");

		}

		//f_DrowLeftMenu(menuObj.menuCd, $li);
		if($li.find("ol").size() > 0)
			$a.addClass("de");
	}

	$('#myMenu').metisMenu();

}

function f_DrowMyMenu(menuCd, parentLeftMenu){
	var menu;
	var leftMenu;
	var curMenus = [];

	menuMyArr = parent.gds_MyMenuPriv.getAllData() ;

	if(typeof(parentLeftMenu) == "undefined"){
		leftMenu = $("#myMenu .nav-divider:first");
		var oldLeftMenu = [];

		for(;!(leftMenu = leftMenu.next()).hasClass("nav-divider");){
			oldLeftMenu.push(leftMenu);	//leftMenu.remove();
		}
		for(var i = 0 ; i < oldLeftMenu.length; i++){
			oldLeftMenu[i].remove();
		}
	}

	for(var i = 0 ; i < menuMyArr.length; i++){
		curMenus.push(menuMyArr[i]);
	}
	curMenus.sort(function(a, b){return a.menuSeq - b.menuSeq;});


	if(typeof(parentLeftMenu) != "undefined" && curMenus.length > 0){
		leftMenu = parentLeftMenu;
		leftMenu.find("a").append("<span class='fa arrow'>");
		leftMenu.append("<ul class='collapse'>");
		leftMenu = leftMenu.find("ul");
	}

	for(var i = 0 ; i < curMenus.length; i++){
		var menuObj = curMenus[i];
		var menuTp = menuObj.menuTp||"";
		var menuVar = menuObj.menuVar;

		var $li =  $("<li style='position: relative; display: block;'>");
		var $a = $("<a style='position: relative; display: block; color: #f4f4f4; border-top: 1px solid rgba(0, 0, 0, 0.1); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);text-shadow: 0 1px 0 rgba(0, 0, 0, 0.5);padding: 10px 0 10px 15px;'>").attr({"id": "myMenu_" + menuObj.menuCd, "href" : "#!" + gv_ContextPath + menuObj.menuUrl});
		var $span = $("<span>").text(menuObj.menuNm).append("<span class=\"menu-data-count\">");

		if(menuTp == "hidden"){
				continue;
		}

		$li.append($a.append($span));
		if(leftMenu.hasClass("nav-divider"))
			leftMenu.before($li);
		else
			leftMenu.append($li);

		//$li = leftMenu.find($li);

		if(menuTp == "callback"){
			var menuVars = menuVar.substr(1).split(":");
			var params = "menuObj, $li";

			for(var j = 1 ; j < menuVars.length; j++)
				params += ", " + menuVars[j];

			eval(menuVars[0]+"(" + params + ")");

		}

		//f_DrowMyMenu(menuObj.menuCd, $li);
		if($li.find("ol").size() > 0)
			$a.addClass("de");
	}

}

function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_EQ_LIST" :
	  		ds_EQList.setAllData(resultData.ds_EQList);

	  		if(eqClsDiv == "EQ_PRCS") {
	  			ds_EQPrcsList.setAllData(resultData.ds_EQList);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_EQTpList.setAllData(resultData.ds_EQList);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_EQLocList.setAllData(resultData.ds_EQList);
	  		} else if(eqClsDiv == "EQ_MY") {
	  			ds_EQMyList.setAllData(resultData.ds_EQList);
	  		}

	  		if (ds_EQList.size() > 0) {
	  			ds_EQList.setPosition(0);
	        }

	        cf_RetrieveEqSpecList() ;
	        cf_RetrieveLoHist() ;
	        cf_RetrieveInspectionList() ;
	        cf_RetrieveModalBomList() ;

	        $("#mStartDate").val(ax5.util.date(new Date(),{ add:{y:-1}, return:'yyyy-MM-dd'}));
	  		$("#mEndDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

			break;
		case "RETRIEVE_MODAL_SPEC" :
	  		ds_ModalSpecList.setAllData(resultData.ds_SpecList);
			break;
	  	case "RETRIEVE_MODAL_LOHIST" :
	  		ds_ModalLoHist.setAllData(resultData.ds_LoHist);
			break;
		case "RETRIEVE_MODAL_INSPHIST" :
	  		ds_ModalInspHistList.setAllData(resultData.ds_InspHistList);
			break;
		case "RETRIEVE_MODAL_BOMLIST" :
	  		ds_ModalBomList.setAllData(resultData.ds_ModalBomList);
			break;
		case "RETRIEVE_TECH_DOC_LIST" :
	  		ds_EQTechDocList.setAllData(resultData.ds_EQTechDocList);
			break;
		case "RETRIEVE_WO_REQ_LIST" :
	  		ds_WoReqList.setAllData(resultData.ds_WoReqList);
	  		if (ds_WoReqList.size() > 0){
	  			ds_WoReqList.setPosition(0);
	  		} else {
	  			ds_ModalSymList.clear() ;
	  		}
			break;
		case "RETRIEVE_SYMPTM" :
	  		ds_ModalSymList.setAllData(resultData.ds_ModalSymList);
			break;
		case "RETRIEVE_WO_PLAN_LIST" :
	  		ds_WoPlanList.setAllData(resultData.ds_WoPlanList);
	  		if (ds_WoPlanList.size() > 0){
	  			ds_WoPlanList.setPosition(0);
	  		} else {
	  			ds_ModalJobList.clear() ;
	  			ds_ModalCraftList.clear() ;
	  			ds_ModalMaterialList.clear() ;
	  		}
			break;
		case "RETRIEVE_WOJOB" :
	  		ds_ModalJobList.setAllData(resultData.ds_ModalJobList);
			break;
		case "RETRIEVE_WOCRAFT" :
	  		ds_ModalCraftList.setAllData(resultData.ds_ModalCraftList);
			break;
		case "RETRIEVE_WOMATERIAL" :
	  		ds_ModalMaterialList.setAllData(resultData.ds_ModalMaterialList);
			break;
		case "RETRIEVE_WO_RESULT_LIST" :
	  		ds_WoResultList.setAllData(resultData.ds_WoResultList);
	  		if (ds_WoResultList.size() > 0){
	  			ds_WoResultList.setPosition(0);
	  		} else {
	  			ds_ResultJobList.clear() ;
	  			ds_ResultCraftList.clear() ;
	  			ds_ResultMaterialList.clear() ;
	  			ds_ResultSymList.clear() ;
	  			ds_ResultList.clear() ;
	  		}
			break;
		case "RETRIEVE_RESULT_JOB" :
	  		ds_ResultJobList.setAllData(resultData.ds_ResultJobList);
			break;
		case "RETRIEVE_RESULT_CRAFT" :
	  		ds_ResultCraftList.setAllData(resultData.ds_ResultCraftList);
			break;
		case "RETRIEVE_RESULT_MATERIAL" :
	  		ds_ResultMaterialList.setAllData(resultData.ds_ResultMaterialList);
			break;
		case "RETRIEVE_RESULT_SYM" :
	  		ds_ResultSymList.setAllData(resultData.ds_ResultSymList);
			break;
		case "RETRIEVE_RESULT" :
	  		ds_ResultList.setAllData(resultData.ds_ResultList);
			break;
		case "RETRIEVE_PREV_MAINT_LIST" :
			ds_PrevMaintList.setAllData(resultData.ds_PrevMaintList);
	  		if (ds_PrevMaintList.size() > 0){
	  			ds_PrevMaintList.setPosition(0);
	  		} else {
	  			ds_PrevMaintJobList.clear() ;
	  			ds_PrevMaintCraftList.clear() ;
	  			ds_PrevMaintMaterialList.clear() ;
	  			ds_PrevMaintSubList.clear() ;
	  		}
			break;
		case "RETRIEVE_PREVMAINT_JOB" :
			ds_PrevMaintJobList.setAllData(resultData.ds_PrevMaintJobList);
			break;

		case "RETRIEVE_PREVMAINT_CRAFT" :
			ds_PrevMaintCraftList.setAllData(resultData.ds_PrevMaintCraftList);
			break;

		case "RETRIEVE_PREVMAINT_MATERIAL" :
			ds_PrevMaintMaterialList.setAllData(resultData.ds_PrevMaintMaterialList);
			break;

		case "RETRIEVE_PREV_MAINT_SUB_LIST" :
			ds_PrevMaintSubList.setAllData(resultData.ds_PrevMaintSubList);
			break;

		case "RETRIEVE_PREV_CHK_LIST" :
			ds_PrevChkList.setAllData(resultData.ds_PrevChkList);
	  		if (ds_PrevChkList.size() > 0){
	  			ds_PrevChkList.setPosition(0);
	  		} else {
	  			ds_PrevChkSubList.clear() ;
	  			ds_PrevChkScheduleList.clear() ;
	  		}

			break;

		case "RETRIEVE_PREVCHK_SUB" :
			ds_PrevChkSubList.setAllData(resultData.ds_PrevChkSubList);
			break;

		case "RETRIEVE_PREVCHK_SCHEDULE" :
			ds_PrevChkScheduleList.setAllData(resultData.ds_PrevChkScheduleList);
			break;

//	  	case "RETRIEVE_THING_LIST" :
//			ds_ThingList.setAllData(resultData.ds_ThingList);
//			if (ds_ThingList.size() > 0){
//	  			ds_ThingList.setPosition(0);
//	  		} else {
//	  			ds_ThingSub01List.clear() ;
//	  			ds_ThingSub02List.clear() ;
//	  		}
//			break;

//		case "RETRIEVE_THINGSUB01" :
//			ds_ThingSub01List.setAllData(resultData.ds_ThingSub01List);
//			break;

//		case "RETRIEVE_THINGSUB02" :
//			ds_ThingSub02List.setAllData(resultData.ds_ThingSub02List);
//			break;

	  	default :
	  }
}

function f_GetTreeData(eqCls) {
	ds_EqClsTree = new DataSet(["commGrpCd", "code", "value", "hgrCommCd", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);
    var params = {
    		userId: gv_userId,
    		treeOrgCd : gv_treeOrgCd,
    		companyCd : gv_companyCd
    };

    var dataSets = {};
    gf_Transaction("RETRIEVE_TREE", "/env/retrieveEqClsTree.xpl", params, dataSets, function (strSvcId, resultData) {

       //transaction determines whether the normal processing.
        if (!gf_ChkTransaction(strSvcId, resultData, true)) {
            return;
        }
        switch (strSvcId) {
            case "RETRIEVE_TREE" :
	            	ds_EqClsTree.setAllData(resultData.ds_EqClsTree);
	            	ds_EqClsTree.filter("commGrpCd == 'EQ_PRCS_M'") ;				//설비포함 공정
	            	parent.gds_PrcsTreeM.setAllData(ds_EqClsTree.getViewAll());

	            	ds_EqClsTree.filter("commGrpCd == 'EQ_TP_M'") ;					//설비포함 종류
	            	parent.gds_TpTreeM.setAllData(ds_EqClsTree.getViewAll());

					ds_EqClsTree.filter("commGrpCd == 'EQ_LOC_M'") ;				//설비포함 위치
	            	parent.gds_LocTreeM.setAllData(ds_EqClsTree.getViewAll());

	            	ds_EqClsTree.filter("commGrpCd == 'EQ_PRCS_M' && refCd3 == 'EQ_PRCS'") ;	//설비 미포함 공정
	            	parent.gds_PrcsTree.setAllData(ds_EqClsTree.getViewAll());

	            	ds_EqClsTree.filter("commGrpCd == 'EQ_TP_M' && refCd3 == 'EQ_TP'") ;		//설비 미포함 종류
	            	parent.gds_TpTree.setAllData(ds_EqClsTree.getViewAll());

	            	ds_EqClsTree.filter("commGrpCd == 'EQ_LOC_M' && refCd3 == 'EQ_LOC'") ;		//설비 미포함 위치
	            	parent.gds_LocTree.setAllData(ds_EqClsTree.getViewAll());

					ds_EqClsTree.filter("commGrpCd == 'EQ_MY'") ;
	            	parent.gds_MyPrcs.setAllData(ds_EqClsTree.getViewAll());

	            	ds_EqClsTree.filter("commGrpCd == 'JT_TP_M'") ;					//치공구포함 종류
	            	parent.gds_JtTpTree.setAllData(ds_EqClsTree.getViewAll());

	            	//ds_EqClsTree.filter("commGrpCd == 'MD_TP_M'") ;					//금형포함 종류
	            	//parent.gds_MdTpTree.setAllData(ds_EqClsTree.getViewAll());

                break;
            default :
                break;
        }

    }, false);
}

function f_gridFilePopCallback(ds_FileAttach){
	ds_EQ0List.set(ds_EQList.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
}

function f_woReqFilePopCallback(ds_FileAttach){
	ds_EQ0List.set(ds_EQList.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
}

function f_WoPlanFilePopCallback(ds_FileAttach){
	ds_WoPlanList.set(ds_WoPlanList.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
}

function f_WoResultFilePopCallback(ds_FileAttach){
	ds_WoResultList.set(ds_WoResultList.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
}

/*
function cf_RetrieveWOReqList() {
	if(clsCd == '' && clsCdOne == '') {
		ds_WoReqList.clearData();
		return false;
	}

	var params = {
		userId : gv_userId,
		revNo : gv_revNo,
		eqNo : clsCd,
		eqClsDiv : eqClsDiv
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WO_REQ_LIST", "/sys/sysMgmt/drillDown/retrieveWOReqList.xpl", params, dataSets, "f_Callback", true);

}



function cf_RetrieveSymList(reqNo){
	var params = {
			reqNo : reqNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_SYMPTM", "/sys/sysMgmt/drillDown/retrieveSymptmList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveWOPlanList(){

	if (clsCd == 'N') return ;

	var params = {
			userId : gv_userId,
			revNo : gv_revNo,
			eqNo : clsCd,
			eqClsDiv : eqClsDiv
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WO_PLAN_LIST", "/sys/sysMgmt/drillDown/retrieveWOPlanList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveModalJobList(woNo){

	var params = {
			revNo : gv_revNo,
			woNo : woNo
	};

	var dataSets ={
	};

	//console.log(params)

	gf_Transaction("RETRIEVE_WOJOB", "/sys/sysMgmt/drillDown/retrieveWoJobList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveModalCraftList(woNo){

	var params = {
			revNo : gv_revNo,
			woNo : woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WOCRAFT", "/sys/sysMgmt/drillDown/retrieveWoCraftList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveModalMaterialList(woNo){

	var params = {
			revNo : gv_revNo,
			woNo : woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WOMATERIAL", "/sys/sysMgmt/drillDown/retrieveWoMaterialList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveWOResultList(){

	if (clsCd == 'N') return ;

	var params = {
			userId : gv_userId,
			revNo : gv_revNo,
			eqNo : clsCd,
			eqClsDiv : eqClsDiv
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WO_RESULT_LIST", "/sys/sysMgmt/drillDown/retrieveWOResultList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveResultJobList(woNo){

	var params = {
			revNo : gv_revNo,
			woNo : woNo
	};

	var dataSets ={
	};


	gf_Transaction("RETRIEVE_RESULT_JOB", "/sys/sysMgmt/drillDown/retrieveResultJobList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveResultCraftList(woNo){

	var params = {
			revNo : gv_revNo,
			woNo : woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_RESULT_CRAFT", "/sys/sysMgmt/drillDown/retrieveResultCraftList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveResultMaterialList(woNo){

	var params = {
			revNo : gv_revNo,
			woNo : woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_RESULT_MATERIAL", "/sys/sysMgmt/drillDown/retrieveResultMaterialList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveResultSymList(woNo){

	var params = {
			revNo : gv_revNo,
			woNo : woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_RESULT_SYM", "/sys/sysMgmt/drillDown/retrieveResultSymList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveResultList(woNo){

	var params = {
			revNo : gv_revNo,
			woNo : woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_RESULT", "/sys/sysMgmt/drillDown/retrieveResultList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrievePrevMaintList(){

	if (clsCd == 'N') return ;

	var params = {
			userId : gv_userId,
			revNo : gv_revNo,
			eqNo : clsCd,
			eqClsDiv : eqClsDiv
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PREV_MAINT_LIST", "/sys/sysMgmt/drillDown/retrievePrevMaintList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrievePrevMaintJobList(pmNo){

	var params = {
			revNo : gv_revNo,
			pmNo : pmNo
	};

	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PREVMAINT_JOB", "/sys/sysMgmt/drillDown/retrievePrevMaintSubJob.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrievePrevMaintCraftList(pmNo){

	var params = {
			revNo : gv_revNo,
			pmNo : pmNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PREVMAINT_CRAFT", "/sys/sysMgmt/drillDown/retrievePrevMaintSubCraft.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrievePrevMaintMaterialList(pmNo){

	var params = {
			revNo : gv_revNo,
			pmNo : pmNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PREVMAINT_MATERIAL", "/sys/sysMgmt/drillDown/retrievePrevMaintSubMaterial.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrievePrevMaintSubList(pmNo){

	var params = {
			revNo : gv_revNo,
			pmNo : pmNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PREV_MAINT_SUB_LIST", "/sys/sysMgmt/drillDown/retrievePrevMaintSubList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrievePrevChkList(){

	if (clsCd == 'N') return ;

	var params = {
			userId : gv_userId,
			revNo : gv_revNo,
			eqNo : clsCd,
			eqClsDiv : eqClsDiv
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PREV_CHK_LIST", "/sys/sysMgmt/drillDown/retrievePrevChkList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrievePrevChkSubList(chkNo){

	var params = {
			revNo : gv_revNo,
			chkNo : chkNo
	};

	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PREVCHK_SUB", "/sys/sysMgmt/drillDown/retrievePrevChkSubList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrievePrevChkScheduleList(chkNo){

	var params = {
			revNo : gv_revNo,
			chkNo : chkNo
	};

	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PREVCHK_SCHEDULE", "/sys/sysMgmt/drillDown/retrievePrevChkScheduleList.xpl", params, dataSets, "f_Callback", true);
}
*/


//function cf_RetrieveThingList() {
//
//	var params = {
//			userId : gv_userId,
//			revNo : gv_revNo,
//			eqNo : clsCd,
//			eqClsDiv : eqClsDiv
//	};
//
//	var dataSets ={
//	};
//
//	gf_Transaction("RETRIEVE_THING_LIST", "/sys/sysMgmt/drillDown/retrieveThingList.xpl", params, dataSets, "f_Callback", true);
//
//}

//function cf_RetrieveThingListSub01List() {
//	var params = {
//			revNo : gv_revNo,
//			fStartDate1 : $("#fStartDate1").val() + ' ' + $("#fStartTime1").val(),
//			fEndDate1   : $("#fEndDate1").val() + ' ' + $("#fEndTime1").val(),
//			thingId     : ds_ThingList.getAllData()[ds_ThingList.getPosition()].thingId
//	}
//
//	gf_Transaction("RETRIEVE_THINGSUB01", "/sys/sysMgmt/drillDown/retrieveThingSub01List.xpl", params, {}, "f_Callback", true);
//
//}
//
//function cf_RetrieveThingListSub02List() {
//	var params = {
//			revNo : gv_revNo,
//			fStartDate2 : $("#fStartDate2").val() + ' ' + $("#fStartTime2").val(),
//			fEndDate2   : $("#fEndDate2").val() + ' ' + $("#fEndTime2").val(),
//			thingId     : ds_ThingList.getAllData()[ds_ThingList.getPosition()].thingId
//	}
//
//	gf_Transaction("RETRIEVE_THINGSUB02", "/sys/sysMgmt/drillDown/retrieveThingSub02List.xpl", params, {}, "f_Callback", true);
//
//}