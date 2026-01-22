﻿/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_MT0101List = new DataSet([ "companyCd", "pmRevNo", "pmRevSeq", "pmRevYmd", "pmRevSts", "pmNo", "pmNm", "eqNo", "eqNm", "pmTp", "cycleDesc", "cycleCd", "cycleTp", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "actYn", "eqNo", "calCd", "woGrd", "priorCd", "workCndtCd", "useAmt", "unitCd", "unitNm", "grpYn", "dayWeek", "workDesc" ,"fstRegUserId", "cycleChangeYn", "eqGrd", "eqLineNm"]);
var ds_MT0101PrcsList = new DataSet([ "companyCd", "pmRevNo", "pmRevSeq", "pmRevYmd", "pmRevSts", "pmNo", "pmNm", "eqNo", "eqNm", "pmTp", "cycleDesc", "cycleCd", "cycleTp", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "actYn", "eqNo", "calCd", "woGrd", "priorCd", "workCndtCd", "useAmt", "unitCd", "unitNm", "grpYn", "dayWeek", "workDesc" ,"fstRegUserId", "cycleChangeYn", "eqGrd", "eqLineNm"]);
var ds_MT0101TpList = new DataSet([ "companyCd", "pmRevNo", "pmRevSeq", "pmRevYmd", "pmRevSts", "pmNo", "pmNm", "eqNo", "eqNm", "pmTp", "cycleDesc", "cycleCd", "cycleTp", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "actYn", "eqNo", "calCd", "woGrd", "priorCd", "workCndtCd", "useAmt", "unitCd", "unitNm", "grpYn", "dayWeek", "workDesc" ,"fstRegUserId", "cycleChangeYn", "eqGrd", "eqLineNm"]);
var ds_MT0101LocList = new DataSet([ "companyCd", "pmRevNo", "pmRevSeq", "pmRevYmd", "pmRevSts", "pmNo", "pmNm", "eqNo", "eqNm", "pmTp", "cycleDesc", "cycleCd", "cycleTp", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "actYn", "eqNo", "calCd", "woGrd", "priorCd", "workCndtCd", "useAmt", "unitCd", "unitNm", "grpYn", "dayWeek", "workDesc" ,"fstRegUserId", "cycleChangeYn", "eqGrd", "eqLineNm"]);
var ds_MT0101MyList = new DataSet([ "companyCd", "pmRevNo", "pmRevSeq", "pmRevYmd", "pmRevSts", "pmNo", "pmNm", "eqNo", "eqNm", "pmTp", "cycleDesc", "cycleCd", "cycleTp", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "actYn", "eqNo", "calCd", "woGrd", "priorCd", "workCndtCd", "useAmt", "unitCd", "unitNm", "grpYn", "dayWeek", "workDesc" ,"fstRegUserId", "cycleChangeYn", "eqGrd", "eqLineNm"]);

var ds_MT0101SubJobList = new DataSet([ "companyCd", "seqNo", "workNm", "cmmnt", "pmJobNo", "pmNo", "workPart", "workMethod"]);
var ds_MT0101SubCraftList = new DataSet([ "companyCd", "seqNo", "occptCd", "workHour", "pmOccptNo", "pmNo", "workUserId", "workUserNm", "userCost", "inOutDiv"]);
var ds_MT0101SubPartsList = new DataSet([ "companyCd", "partCd", "useQty", "pmPartNo", "unitCd", "partNm", "pmNo", "unitCost", "seqNo", "amount"]);
var ds_MT0101Sub01List = new DataSet([ "companyCd", "planStartYmd", "planEndYmd", "woNo", "woNm", "woSts", "woStsDesc", "startYmd", "endYmd"]);

var ds_MT0101RList = new DataSet([ "companyCd", "pmRevNo", "pmRevSeq", "pmRevYmd", "pmRevSts", "pmRevStsNm", "pmNo", "pmNm", "eqNo", "eqNm", "pmTp", "cycleDesc", "cycleCd", "cycleTp", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "actYn", "eqNo", "calCd", "woGrd", "priorCd", "workCndtCd", "useAmt", "unitCd", "unitNm", "grpYn", "dayWeek", "workDesc" ,"fstRegUserId", "fstRegDt"]);
var ds_MT0101SubJobRList = new DataSet([ "companyCd", "pmRevSeq", "seqNo", "workNm", "cmmnt", "pmJobNo", "pmNo", "workPart", "workMethod"]);
var ds_MT0101SubCraftRList = new DataSet([ "companyCd", "pmRevSeq", "seqNo", "occptCd", "workHour", "pmOccptNo", "pmNo", "workUserId", "workUserNm", "userCost", "inOutDiv"]);
var ds_MT0101SubPartsRList = new DataSet([ "companyCd", "pmRevSeq", "partCd", "useQty", "pmPartNo", "unitCd", "partNm", "pmNo", "unitCost", "seqNo", "amount"]);


var ds_MT0101CopyList = new DataSet([ "companyCd", "pmNo", "pmNm", "eqNo", "eqNm", "pmTp", "cycleDesc", "cycleCd", "cycleTp", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "actYn", "eqNo", "calCd", "woGrd", "priorCd", "workCndtCd", "useAmt", "unitCd", "unitNm", "grpYn", "dayWeek", "workDesc" ,"fstRegUserId", "cycleChangeYn", "eqGrd"]);
var ds_MT0101CopySubJobList = new DataSet([ "companyCd", "seqNo", "workNm", "cmmnt", "pmJobNo", "pmNo", "workPart", "workMethod"]);
var ds_MT0101CopySubCraftList = new DataSet([ "companyCd", "seqNo", "occptCd", "workHour", "pmOccptNo", "pmNo", "workUserId", "workUserNm", "userCost", "inOutDiv"]);
var ds_MT0101CopySubPartsList = new DataSet([ "companyCd", "partCd", "useQty", "pmPartNo", "unitCd", "partNm", "pmNo", "unitCost", "seqNo", "amount"]);



var fds_CycleTp = new DataSet(["code", "value"]);   //주기유형-검색
var fds_WoGrd = new DataSet(["code", "value"]);   //작업중요도-검색

var ds_PriorCd = new DataSet(["code", "value"]);   //우선순위
var ds_WoGrd = new DataSet(["code", "value"]);   //작업중요도
var ds_PmTp = new DataSet(["code", "value"]);   //PM구분
var ds_CycleTp = new DataSet([ "code", "value", "refCd1" ]); // 주기유형
var ds_WorkCndtCd = new DataSet(["code", "value"]);   //작업조건
var ds_Craft = new DataSet(["code", "value"]);   //직종
var ds_DayWeek = new DataSet(["code", "value"]);   //요일

var ds_CalenderCd = new DataSet(["code", "value", "refCd1"]); //캘린더

var ds_InOutDiv = new DataSet(["code", "value"]);	// 사내외

var ds_RevSts = new DataSet(["code", "value"]);	// 리비전상태

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

var gv_chkNo = "";
var newDate = new Date();

var copyYn = "";

var tmpPmno;
var tmpEqno;
var tmpOrgcd;
var tmpCycleCd;
var tmpCycleTp;
var tmpPmRevSeq;

/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var rowIndex = 0, colIndex = 0;

var CdRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var CdRowNumMy = -1 ;
var eqClsDiv = "EQ_PRCS";
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수

var v_inOutDiv = "";
var saveDiv = "U";
var v_GetPisition = 0;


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
//    cf_RetrieveEquipTree();
}

/**
 * @class When Form Onload - Component Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_SetComponents() {
	//예방정비마스터 작성
	mt0101List = new ax5.ui.grid({
		target : $('#mt0101List'),
		fixedWidth: false,
		columns : [{}]
	});
	mt0101List = eval(gf_EnvGrid(mt0101List)) ;

	//점비마스터작성 조회 - 작업
	mt0101SubJobList = new ax5.ui.grid({
		target : $('#mt0101SubJobList'),
		fixedWidth: false,
		columns : [{}]
	});
	mt0101SubJobList = eval(gf_EnvGrid(mt0101SubJobList)) ;

	//점비마스터작성 조회 - 인력

	mt0101SubCraftList = new ax5.ui.grid({
		target : $('#mt0101SubCraftList'),
		fixedWidth: false,
		columns : [{}]
	});
	mt0101SubCraftList = eval(gf_EnvGrid(mt0101SubCraftList)) ;

	//점비마스터작성 조회 - 자재
	mt0101SubPartsList = new ax5.ui.grid({
		target : $('#mt0101SubPartsList'),
		fixedWidth: false,
		columns : [{}]
	});
	mt0101SubPartsList = eval(gf_EnvGrid(mt0101SubPartsList)) ;

	//점검일정
	mt0101Sub01List = new ax5.ui.grid({
		target : $('#mt0101Sub01List'),
		fixedWidth: false,
		columns : [{}]
	});
	mt0101Sub01List = eval(gf_EnvGrid(mt0101Sub01List)) ;

	//예방정비마스터 작성
	mt0101RList = new ax5.ui.grid({
		target : $('#mt0101RList'),
		fixedWidth: false,
		columns : [{}]
	});
	mt0101RList = eval(gf_EnvGrid(mt0101RList)) ;

	//예방정비마스터 작성
	mt0101SubJobRList = new ax5.ui.grid({
		target : $('#mt0101SubJobRList'),
		fixedWidth: false,
		columns : [{}]
	});
	mt0101SubJobRList = eval(gf_EnvGrid(mt0101SubJobRList)) ;

	//예방정비마스터 작성
	mt0101SubCraftRList = new ax5.ui.grid({
		target : $('#mt0101SubCraftRList'),
		fixedWidth: false,
		columns : [{}]
	});
	mt0101SubCraftRList = eval(gf_EnvGrid(mt0101SubCraftRList)) ;

	//예방정비마스터 작성
	mt0101SubPartsRList = new ax5.ui.grid({
		target : $('#mt0101SubPartsRList'),
		fixedWidth: false,
		columns : [{}]
	});
	mt0101SubPartsRList = eval(gf_EnvGrid(mt0101SubPartsRList)) ;

	$("#lastPmYmd").ax5picker({direction: "bottom", content: {type: 'date'}});
	$("#prevPmYmd").ax5picker({direction: "bottom", content: {type: 'date'}});

	$("#tabs").tabs({
		active : 0
	});

	$("#treeTabs").tabs({
		active : 0
	});

	$("#revTabs").tabs({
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

	ds_MT0101List.bind(mt0101List);
	ds_MT0101RList.bind(mt0101RList);

	ds_MT0101SubJobList.bind(mt0101SubJobList);
	ds_MT0101SubCraftList.bind(mt0101SubCraftList);
	ds_MT0101SubPartsList.bind(mt0101SubPartsList);

	ds_MT0101SubJobRList.bind(mt0101SubJobRList);
	ds_MT0101SubCraftRList.bind(mt0101SubCraftRList);
	ds_MT0101SubPartsRList.bind(mt0101SubPartsRList);

	ds_MT0101Sub01List.bind(mt0101Sub01List);

	//상세화면
	ds_MT0101List.bind($("#mt0101Form")[0]);
	ds_MT0101Sub01List.bind($("#mt0101FormTab")[0]);

	ds_MT0101RList.bind($("#mt0101RForm")[0]);

	fds_CycleTp.bind($("#fcycleTp")[0], {val: "code", text: "value"});
	ds_CycleTp.bind($("select[name=cycleTp]")[0], {val: "code", text: "value"});
	ds_CycleTp.bind($("select[name=cycleTp]")[1], {val: "code", text: "value"});

	fds_WoGrd.bind($("#fwoGrd")[0], {val: "code", text: "value"});
	ds_WoGrd.bind($("select[name=woGrd]")[0], {val: "code", text: "value"});
	ds_WoGrd.bind($("select[name=woGrd]")[1], {val: "code", text: "value"});

	ds_WorkCndtCd.bind($("select[name=workCndtCd]")[0], {val: "code", text: "value"});
	ds_WorkCndtCd.bind($("select[name=workCndtCd]")[1], {val: "code", text: "value"});

	ds_PriorCd.bind($("select[name=priorCd]")[0], {val: "code", text: "value"});
	ds_PriorCd.bind($("select[name=priorCd]")[1], {val: "code", text: "value"});

	ds_DayWeek.bind($("select[name=dayWeek]")[0], {val: "code", text: "value"});
	ds_DayWeek.bind($("select[name=dayWeek]")[1], {val: "code", text: "value"});

	ds_CalenderCd.bind($("select[name=calCd]")[0], {val: "code", text: "value"});
	ds_CalenderCd.bind($("select[name=calCd]")[1], {val: "code", text: "value"});

}

/**
 * @class When Form Onload - Element/Component Event Init.
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetEventListener() {

	$("#toggleBtn0, #toggleBtn1, #toggleBtn2, #toggleBtn3, #toggleBtn4, #toggleBtn5").click(function(){
		if( $(this).attr("aria-expanded") == "true" ) {
			 $(this).find('svg').attr('class','svg-inline--fa fa-angle-down fa-w-10');
		}

		if( $(this).attr("aria-expanded") == "false" ) {
			$(this).find('svg').attr('class','svg-inline--fa fa-angle-up fa-w-10');
		}

	});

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

		mt0101List.repaint();
	});


	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		mt0101List.repaint();
	});

	//정비마스터 그리드 이벤트
	mt0101List.setEvents({
		body: {
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				if ( obj.dindex > -1) {
					CdRowNum = obj.dindex ;
					tmpPmno = obj.item.pmNo;
					tmpEqno = obj.item.eqNo;
					tmpOrgcd = obj.item.planOrgCd;
					tmpCycleCd = obj.item.cycleCd;
					tmpCycleTp = obj.item.cycleTp;

					if ( copyYn == "" ) {
						//if(ds_MT0101SubJobList.isUpdate() || ds_MT0101SubCraftList.isUpdate() || ds_MT0101SubPartsList.isUpdate()){
        					//if (!gf_ConfirmMsg("수정된 내용이 있습니다. 다른 Row 이동시 저장되지 않은 부분은 저장이 되지 않습니다. 진행하시겠습니까?")) {
                				//return false;
        					//} else {
        						cf_RetrieveMT0101ListSubJob(tmpPmno);
								cf_RetrieveMT0101ListSubCraft(tmpPmno);
								cf_RetrieveMT0101ListSubParts(tmpPmno);
        					//}
        				//} else {
//        						cf_RetrieveMT0101ListSubJob(tmpPmno);
//								cf_RetrieveMT0101ListSubCraft(tmpPmno);
//								cf_RetrieveMT0101ListSubParts(tmpPmno);
        				//}
					} else if ( copyYn == "Y"){
						copyYn = "";
					}


					if(obj.item.fstRegUserId == gv_userId || obj.item.fstRegUserId == "") {
						$(".editInput").removeAttr('disabled');
						$(".editBtn").removeAttr('disabled');
						$("#eqNoBtn, #planOrgCdBtn, #unitCdBtn").show();

						cf_pmTpCheck(obj.dindex);

					} else {
						$(".editInput").attr('disabled',true);
						$(".editBtn").attr('disabled',true);
						$("#eqNoBtn, #planOrgCdBtn, #unitCdBtn").hide();
					}

					if(obj.item.pmRevNo != "") {
						saveDiv = "U";
					} else {
						saveDiv = "C";
					}

					cf_RetrieveMT0101ListSub2(tmpPmno);
					retrieveMT0101RList(tmpPmno);

					if(obj.item.cycleChangeYn == "N") {
						gf_ToastMsg('bqs.warn.scheduleRegeneration', 'danger', 'N');
	        			return false;
					}

				} else {
					CdRowNum = -1;
				}
			},
	    	onClick: function(obj){
                colIndex = obj.colIndex ;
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
				if(eqClsDiv == "EQ_PRCS") {
					CdRowNumPrcs = CdRowNum ;
				} else if(eqClsDiv == "EQ_TP") {
					CdRowNumTp = CdRowNum ;
				} else if(eqClsDiv == "EQ_LOC") {
					CdRowNumLoc = CdRowNum ;
				} else if(eqClsDiv == "EQ_MY") {
					CdRowNumMy = CdRowNum ;
				}
             }
		}
	});

	//자재비 그리드 이벤트
	mt0101SubPartsList.setEvents({
		body: {
			onExtendClick : function(obj){
				if(obj.key == "partCd") {	//설비 팝업
					var orginData = [] ;
					var cnt = ds_MT0101SubPartsList.size() ;

					for( var i = 0; i < cnt - 1; i++ ) {
						orginData.push(ds_MT0101SubPartsList.getAllData()[i].partCd) ;
					}

					var datas = {
						  orginData : orginData
						, companyCd : gv_companyCd
					};

					var newWin = gf_PostOpen("/pw/jsp/common/popup/materialPop.jsp", "materialPop", "toolbar=no,scrollbars=no,width=1400,height=660", datas, false, true, function(data){

						var sindex = obj.dindex ;
						var rowLength = data.length ;

						for( var i = 0 ; i < rowLength; i++ ) {
							ds_MT0101SubPartsList.set(sindex, "companyCd", gv_companyCd);
							ds_MT0101SubPartsList.set(sindex, "partCd", data[i].partCd);
							ds_MT0101SubPartsList.set(sindex, "partNm", data[i].partNm);
							ds_MT0101SubPartsList.set(sindex, "unitCd", data[i].unitCd);
							ds_MT0101SubPartsList.set(sindex, "unitCost", data[i].unitCost);
							ds_MT0101SubPartsList.set(sindex, "amount", ds_MT0101SubPartsList.getAllData()[obj.dindex].useQty * data[i].unitCost);

							if(i < rowLength - 1) {
								var row = gf_DataSetInsRow(ds_MT0101SubPartsList) ;
								ds_MT0101SubPartsList.set(row, "pmNo", ds_MT0101List.get(CdRowNum, "pmNo"));
								ds_MT0101SubPartsList.set(row, "useQty", 1);

								sindex = sindex + 1 ;
							}
						}
					});
				}
			},
			onDataChanged: function(obj){
				if(obj.key == "useQty" || obj.key == "unitCost") {
					ds_MT0101SubPartsList.set(obj.dindex, "amount", ds_MT0101SubPartsList.getAllData()[obj.dindex].useQty * ds_MT0101SubPartsList.getAllData()[obj.dindex].unitCost);
				}
			}
		}
	});

	//인건비 그리드 이벤트
	mt0101SubCraftList.setEvents({
		body: {
			onExtendClick : function(obj){
				if(obj.key == "workUserId") {	// 인력,업체 코드
					var datas = {
						companyCd : gv_companyCd
					};
					if(v_inOutDiv == "IN") {
						var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
							ds_MT0101SubCraftList.set(obj.dindex, "workUserId", data.userId);
							ds_MT0101SubCraftList.set(obj.dindex, "workUserNm", data.userNm);
						});
					} else if(v_inOutDiv == "OUT") {
						var newWin = gf_PostOpen("/pw/jsp/common/popup/tradePop.jsp", "tradePop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
							ds_MT0101SubCraftList.set(obj.dindex, "workUserId", data.tradeCd);
							ds_MT0101SubCraftList.set(obj.dindex, "workUserNm", data.tradeNm);
						});
					} else {
						gf_AlertMsg("bqs.err.inoutselect");
					}
				}
			},
			onDataChanged : function (obj) {
				if(obj.key == "inOutDiv") {
					if(obj.value == "1") {	// 사내인경우
						v_inOutDiv = "IN" ;
					} else if(obj.value == "2") {	// 사외인경우
						v_inOutDiv = "OUT" ;
					} else v_inOutDiv = "" ;

					ds_MT0101SubCraftList.set(obj.dindex, "workUserId", null);
					ds_MT0101SubCraftList.set(obj.dindex, "workUserNm", null);
				}
			},
			onRowChanged: function(obj){
				if(obj.list[obj.dindex].inOutDiv == "1") {	// 사내인경우
					v_inOutDiv = "IN" ;
				} else if(obj.list[obj.dindex].inOutDiv == "2") {	// 사외인경우
					v_inOutDiv = "OUT" ;
				} else v_inOutDiv = "" ;
			}
		}
	});

	// Revision 예방정비마스터 그리드 이벤트
	mt0101RList.setEvents({
		body: {
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				if ( obj.dindex > -1) {
					tmpPmRevSeq = obj.item.pmRevSeq;

					cf_RetrieveMT0101SubJobRList(tmpPmRevSeq);
					cf_RetrieveMT0101SubCraftRList(tmpPmRevSeq);
					cf_RetrieveMT0101SubPartsRList(tmpPmRevSeq);
				}

			}
		}
	});

	//상세정보 설비 버튼 이벤트
	$("#eqNoBtn").on("click",function(event){
		if(ds_MT0101List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_MT0101List.getPosition();
		var datas = {
			eqNo : ds_MT0101List.get(position,"eqNo")
		  , revNo : gv_revNo
		  , treeOrgCd : gv_treeOrgCd
		  , companyCd : gv_companyCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			ds_MT0101List.set(position, "eqNo", data["eqNo"]);
        	ds_MT0101List.set(position, "eqNm", data["eqNm"]);
        	ds_MT0101List.set(position, "eqGrd", data["eqGrd"]);
        	ds_MT0101List.set(position, "eqLineNm", data["eqLineNm"]);

			if(ds_MT0101List.get(position, "pmTp") == "T") {
	        	if(data["eqGrd"] == "A") {
	        		ds_MT0101List.set(position, "cycleCd", "3");
	        		ds_MT0101List.set(position, "cycleTp", "M");
	        	} else if(data["eqGrd"] == "B") {
	        		ds_MT0101List.set(position, "cycleCd", "4");
	        		ds_MT0101List.set(position, "cycleTp", "M");
	        	} else if(data["eqGrd"] == "C") {
	        		ds_MT0101List.set(position, "cycleCd", "6");
	        		ds_MT0101List.set(position, "cycleTp", "M");
	        	} else if(data["eqGrd"] == "D") {
	        		ds_MT0101List.set(position, "cycleCd", "12");
	        		ds_MT0101List.set(position, "cycleTp", "M");
	        	}
			}
		});
	});

	$("#eqNo").on("keyup", function(){
        if ($("#eqNo").val() === "") {
            $("#eqNm").val("");
        }
	});


	//검색 부서 버튼이벤트
	$("#fplanOrgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			orgCd : $("#fplanOrgCd").val(),
			orgNm : $("#fplanOrgNm").val(),
			companyCd : gv_companyCd
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#fplanOrgCd").val(data["orgCd"]);
        	$("#fplanOrgNm").val(data["orgNm"]);
		});
	});

	//검색코드 keyup이벤트
	$("#fplanOrgCd").on("keyup", function(){
        if ($("#fplanOrgCd").val() === "") {
            $("#fplanOrgNm").val("");
        }
	});

	$("#planOrgCdBtn").on("click",function(event){
		if(ds_MT0101List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		if(ds_MT0101List.size() === 0){
	        gf_AlertMsg("추가를 선택하여야합니다.");
	        return false;
		}

		var position = ds_MT0101List.getPosition();
		var datas = {
			orgCd : ds_MT0101List.get(position,"planOrgCd"),
			orgNm : ds_MT0101List.get(position,"planOrgCdDesc"),
			companyCd : gv_companyCd
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			ds_MT0101List.set(position, "planOrgCd", data["orgCd"]);
        	ds_MT0101List.set(position, "planOrgCdDesc", data["orgNm"]);
		});
	});

	$("#planOrgCd").on("keyup", function(){
        if ($("#planOrgCd").val() === "") {
            $("#planOrgCdDesc").val("");
        }
	});

	$("#feqNoBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			eqNo : $("#feqNo").val()
		  , revNo : gv_revNo
		  , treeOrgCd : gv_treeOrgCd
		  , companyCd : gv_companyCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
        	$("#feqNm").val(data["eqNm"]);
		});
	});

	$("#feqNo").on("keyup", function(){
        if ($("#feqNo").val() === "") {
            $("#feqNm").val("");
        }
	});

	$("#unitCdBtn").on("click",function(event){
		if(ds_MT0101List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_MT0101List.getPosition();
		var datas = {

		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/unitCdPop.jsp", "unitCdPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
			ds_MT0101List.set(position, "unitCd", data["unitCd"]);
        	ds_MT0101List.set(position, "unitNm", data["unitNm"]);
        	$("#unitCd").val(data["unitCd"]);
        	$("#unitNm").val(data["unitNm"]);
		});
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveMT0101List();
	});
	/* Save WorkBaseList. */
	$("#formSave").click(function() {
		cf_Save();
	});

	$("#formPrint").click(function() {
		cf_MT0101Print();
	});

	//점검목록 버튼이벤트
	/* Add Row  */
	$("#addRowSave").click(function() {
		var fv_GvSingleData = gf_GetDBSequence("SQMT_PMNO_01");

		var row = gf_DataSetAddRow(ds_MT0101List) ;

		tmpPmno = fv_GvSingleData ;

		ds_MT0101List.set(row, "pmNo", tmpPmno);
		ds_MT0101List.set(row, "companyCd", gv_companyCd);
		ds_MT0101List.set(row, "lastPmYmd", $.datepicker.formatDate("yy-mm-dd", new Date()) );  // 최근PM일자 오늘일짜로 세팅
		ds_MT0101List.set(row, "pmHour", "0" );  // 정비시간 6시간으로 세팅
		ds_MT0101List.set(row, "pmTp", "T" );  // TBM으로 기본세팅
		ds_MT0101List.set(row, "actYn", "Y" );  // 사용여부 사용으로 기본세팅
		ds_MT0101List.set(row, "woGrd", "B");  //일반으로 세팅
		ds_MT0101List.set(row, "priorCd", "P02"); //우선순위 일반으로 세팅
		ds_MT0101List.set(row, "planOrgCd", gv_orgCd);     //계획부서 세팅
		ds_MT0101List.set(row, "planOrgCdDesc", gv_orgNm); //계획부서 세팅
		ds_MT0101List.set(row, "pmRevSts", '30'); //계획부서 세팅

		$(".editInput").removeAttr('disabled');
		$(".editBtn").removeAttr('disabled');
		$("#eqNoBtn, #planOrgCdBtn, #unitCdBtn").show();
		$("#useAmt").attr('disabled',true);

		cf_pmTpCheck(row);

		saveDiv = "C";

	});

	/* Delete Row  */
	$("#delRowSave").click(function() {
		gf_DataSetChkDel(ds_MT0101List);
	});
	/* Cancel  */
	$("#cancelBtnSave").click(function() {
		ds_MT0101List.reset();
		if (ds_MT0101List.size() > 0)
			ds_MT0101List.setPosition(0);
	});

	//점검항목 버튼이벤트
	/* Add Row  */
	$("#addRowSaveJob").click(function() {
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn0").attr("aria-expanded") == "false" ) {
				$("#toggleBtn0").trigger("click") ;
			}
			var row = gf_DataSetAddRow(ds_MT0101SubJobList) ;
			ds_MT0101SubJobList.set(row, "companyCd", ds_MT0101List.get(CdRowNum, "companyCd"));
			ds_MT0101SubJobList.set(row, "pmNo", ds_MT0101List.get(CdRowNum, "pmNo"));
			ds_MT0101SubJobList.set(row, "seqNo", (row+1)*10);
		}
	});

	/* Delete Row  */
	$("#delRowSaveJob").click(function() {
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			gf_DataSetChkDel(ds_MT0101SubJobList);
		}
	});

	/* Cancel  */
	$("#cancelBtnSaveJob").click(function() {
		ds_MT0101SubJobList.reset();
		if (ds_MT0101SubJobList.size() > 0)
			ds_MT0101SubJobList.setPosition(0);
	});

	//점검항목 버튼이벤트
	/* Add Row  */
	$("#addRowSaveCraft").click(function() {
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn1").attr("aria-expanded") == "false" ) {
				$("#toggleBtn1").trigger("click") ;
			}

			var row = gf_DataSetAddRow(ds_MT0101SubCraftList) ;
			ds_MT0101SubCraftList.set(row, "companyCd", ds_MT0101List.get(CdRowNum, "companyCd"));
			ds_MT0101SubCraftList.set(row, "pmNo", ds_MT0101List.get(CdRowNum, "pmNo"));
			ds_MT0101SubCraftList.set(row, "seqNo", (row+1)*10);
		}
	});

	/* Delete Row  */
	$("#delRowSaveCraft").click(function() {
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			gf_DataSetChkDel(ds_MT0101SubCraftList);
		}
	});

	/* Cancel  */
	$("#cancelBtnSaveCraft").click(function() {
		ds_MT0101SubCraftList.reset();
		if (ds_MT0101SubCraftList.size() > 0)
			ds_MT0101SubCraftList.setPosition(0);
	});

	/* Add Row  */
	$("#addRowSavePart").click(function() {
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn2").attr("aria-expanded") == "false" ) {
				$("#toggleBtn2").trigger("click") ;
			}
			var rowlist = ds_MT0101List.getPosition();
			var row = gf_DataSetInsRow(ds_MT0101SubPartsList) ;
			ds_MT0101SubPartsList.set(row, "companyCd", ds_MT0101List.get(rowlist, "companyCd"));
			ds_MT0101SubPartsList.set(row, "pmNo", ds_MT0101List.get(rowlist, "pmNo"));
			ds_MT0101SubPartsList.set(row, "useQty", 1);
		}
	});

	/* Delete Row  */
	$("#delRowSavePart").click(function() {
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			gf_DataSetChkDel(ds_MT0101SubPartsList);
		}
	});

	/* Cancel  */
	$("#cancelBtnSavePart").click(function() {
		ds_MT0101SubPartsList.reset();
		if (ds_MT0101SubPartsList.size() > 0)
			ds_MT0101SubPartsList.setPosition(0);
	});


	/* 자재비  */
	$("#materialAddRowSave").click(function(){
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			/*
			if( $("#toggleBtn2").attr("aria-expanded") == "false" ) {
				$("#toggleBtn2").trigger("click") ;
			}
			*/
			var row = gf_DataSetAddRow(ds_MT0101SubPartsList) ;
			ds_MT0101SubPartsList.set(row, "companyCd", ds_MT0101List.get(CdRowNum, "companyCd"));
			ds_MT0101SubPartsList.set(row, "pmNo", ds_MT0101List.get(CdRowNum, "pmNo"));
			ds_MT0101SubPartsList.set(row, "useQty", 1);
		}
	});

	/* Delete Row Item. */
	$("#materialDelRowSave").click(function(){
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			ds_MT0101SubPartsList.removeAtSelectedRows();
		}
	});
	/* Cancel Item. */
	$("#materialCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_MT0101SubPartsList) ;
	});



	//PM구분 버튼 이벤트
	$("input:radio[name=pmTp]").click(function(event) {
		var row = ds_MT0101List.getPosition();
		cf_pmTpCheck(row);
	});

	//엑셀 다운로드
	gf_ContextMenu(mt0101List, "예방정비마스터") ;
	//gf_ContextMenu(mt0101ListSubGrid, "점검항목") ;
	gf_ContextMenu(mt0101Sub01List, "예방정비일정") ;

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});


	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {
			eqClsDiv = "EQ_PRCS";
			ds_MT0101List.setAllData(ds_MT0101PrcsList.getAllData());
			ds_MT0101List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_MT0101List.setAllData(ds_MT0101TpList.getAllData());
			ds_MT0101List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_MT0101List.setAllData(ds_MT0101LocList.getAllData());
			ds_MT0101List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_MT0101List.setAllData(ds_MT0101MyList.getAllData());
			ds_MT0101List.setPosition(CdRowNumMy);
			treeName = 'myTree' ;
		} else if($(this).attr("href") == "#tabs-3") {
			if($("input:radio[name=pmTp]:checked").val() == "T"){
				$("#createReSchedule").show();
			} else {
				$("#createReSchedule").hide();
			}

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

	$("#createReSchedule").click(function(){
		var today = new Date();
    	var date1 = ds_MT0101List.get(CdRowNum,"lastPmYmd");
    	var date2 = new Date(today.setFullYear(today.getFullYear(),12,0));
    	var startDate = ax5.util.date(date1,{ return:'yyyy-MM-dd'}) ;
    	var endDate = ax5.util.date(date2,{ return:'yyyy-MM-dd'}) ;

    	var result = confirm(startDate + ' 부터 ' + endDate + '사이의 일정을 재생성 하시겠습니까?');
		if(result) {
			var params = {
			    revNo : gv_revNo,
			    companyCd : gv_companyCd,
				fStartDate : startDate,
				fEndDate   : endDate,
				fpmNo      : tmpPmno,
				feqNo      : tmpEqno,
				forgCd     : tmpOrgcd,
				fcycleCd   : tmpCycleCd,
				fcycleTp   : tmpCycleTp,
				pmNoS      : "",
				fchildYn   : "",
				cycleChangeYn : "Y"
			}

			gf_Transaction("CREATE_RESCHEDULE_PM", "/pw/mt/createMT0201List.xpl", params, {}, "f_Callback", true);
		}
	});

	// Revision 결재
	$("#mt0101RAppr").click(function(){
		event.preventDefault();
		var ds_ReqList = new DataSet(["companyCd", "apprNo", "apprSts", "title", "appYmd", "appUser", "apprTp", "dutyNo", "cmmnt", "userId", "orgCd"]);
		ds_ReqList.clearData() ;
		var row = ds_MT0101RList.getPosition();

    	if( ds_MT0101RList.getAllData().length === 0  ){
    		gf_ToastMsg('결재할 리비전이 없습니다.') ;
    	} else {
    		var msg = "";
			if(ds_MT0101RList.get(row,"pmRevSts") == "20" || ds_MT0101RList.get(row,"pmRevSts") == "30") {
				msg = msg + '[결재요청불가 - '  + ds_MT0101RList.get(row,"pmRevStsNm") + ' 입니다.] \n' ;
				gf_AlertMsg(msg);
	    		return false ;
			}

			dutyNo = ds_MT0101RList.get(row,"pmRevSeq") ;
			apprTp = "PM0101" ;
			title =  ds_MT0101RList.get(row,"pmNo") + "[" + ds_MT0101RList.get(row,"pmNm") + "] 예방정비 리비전 결재입니다."
			cmmnt = ''

			var apprRow = gf_DataSetAddRow(ds_ReqList) ;

			ds_ReqList.set(apprRow, "apprNo", "");			//결재번호
			ds_ReqList.set(apprRow, "companyCd", gv_companyCd);	//회사코드
			ds_ReqList.set(apprRow, "apprSts", "APP01");	//결재상태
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


	$("#mt0101Copy").click(function(){
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			copyYn = "";
			return false;
		} else {
			copyYn = "Y";
			ds_MT0101CopyList = ds_MT0101List.getAllData()[ds_MT0101List.getPosition()] ;
			ds_MT0101CopySubJobList.setAllData(ds_MT0101SubJobList.getAllData());
			ds_MT0101CopySubCraftList.setAllData(ds_MT0101SubCraftList.getAllData());
			ds_MT0101CopySubPartsList.setAllData(ds_MT0101SubPartsList.getAllData());

			var fv_GvSingleData = gf_GetDBSequence("SQMT_PMNO_01");

			var row = gf_DataSetAddRow(ds_MT0101List) ;
			ds_MT0101List.set(row, "pmNo", fv_GvSingleData);
			ds_MT0101List.set(row, "companyCd", ds_MT0101CopyList.companyCd);
			ds_MT0101List.set(row, "actYn", ds_MT0101CopyList.actYn);
			ds_MT0101List.set(row, "planOrgCd", ds_MT0101CopyList.planOrgCd);
			ds_MT0101List.set(row, "planOrgCdDesc", ds_MT0101CopyList.planOrgCdDesc);
			ds_MT0101List.set(row, "pmRevSts", '30');

			ds_MT0101SubJobList.clear();
			ds_MT0101SubCraftList.clear();
			ds_MT0101SubPartsList.clear();

			for ( var i =0 ; i < ds_MT0101CopySubJobList.size(); i++){
				var rowJob = gf_DataSetAddRow(ds_MT0101SubJobList) ;
				ds_MT0101SubJobList.set(rowJob, "seqNo", ds_MT0101CopySubJobList.get(i, "seqNo"));
				ds_MT0101SubJobList.set(rowJob, "companyCd", ds_MT0101CopySubJobList.get(i, "companyCd"));
				ds_MT0101SubJobList.set(rowJob, "workNm", ds_MT0101CopySubJobList.get(i, "workNm"));
				ds_MT0101SubJobList.set(rowJob, "cmmnt", ds_MT0101CopySubJobList.get(i, "cmmnt"));
				ds_MT0101SubJobList.set(rowJob, "pmJobNo", ds_MT0101CopySubJobList.get(i, "pmJobNo"));
				ds_MT0101SubJobList.set(rowJob, "pmNo", fv_GvSingleData);
				ds_MT0101SubJobList.set(rowJob, "workPart", ds_MT0101CopySubJobList.get(i, "workPart"));
				ds_MT0101SubJobList.set(rowJob, "workMethod", ds_MT0101CopySubJobList.get(i, "workMethod"));
			}

			for ( var i =0 ; i < ds_MT0101CopySubCraftList.size(); i++){
				var rowCraft = gf_DataSetAddRow(ds_MT0101SubCraftList) ;
				ds_MT0101SubCraftList.set(rowCraft, "seqNo", ds_MT0101CopySubCraftList.get(i, "seqNo"));
				ds_MT0101SubCraftList.set(rowCraft, "companyCd", ds_MT0101CopySubCraftList.get(i, "companyCd"));
				ds_MT0101SubCraftList.set(rowCraft, "occptCd", ds_MT0101CopySubCraftList.get(i, "occptCd"));
				ds_MT0101SubCraftList.set(rowCraft, "workHour", ds_MT0101CopySubCraftList.get(i, "workHour"));
				ds_MT0101SubCraftList.set(rowCraft, "pmOccptNo", ds_MT0101CopySubCraftList.get(i, "pmOccptNo"));
				ds_MT0101SubCraftList.set(rowCraft, "pmNo", fv_GvSingleData);
				ds_MT0101SubCraftList.set(rowCraft, "workUserId", ds_MT0101CopySubCraftList.get(i, "workUserId"));
				ds_MT0101SubCraftList.set(rowCraft, "workUserNm", ds_MT0101CopySubCraftList.get(i, "workUserNm"));
				ds_MT0101SubCraftList.set(rowCraft, "userCost", ds_MT0101CopySubCraftList.get(i, "userCost"));
				ds_MT0101SubCraftList.set(rowCraft, "inOutDiv", ds_MT0101CopySubCraftList.get(i, "inOutDiv"));
			}

			for ( var i =0 ; i < ds_MT0101CopySubPartsList.size(); i++){
				var rowPart = gf_DataSetAddRow(ds_MT0101SubPartsList) ;
				ds_MT0101SubPartsList.set(rowPart, "companyCd", ds_MT0101CopySubPartsList.get(i, "companyCd"));
				ds_MT0101SubPartsList.set(rowPart, "partCd", ds_MT0101CopySubPartsList.get(i, "partCd"));
				ds_MT0101SubPartsList.set(rowPart, "useQty", ds_MT0101CopySubPartsList.get(i, "useQty"));
				ds_MT0101SubPartsList.set(rowPart, "pmPartNo", ds_MT0101CopySubPartsList.get(i, "pmPartNo"));
				ds_MT0101SubPartsList.set(rowPart, "unitCd", ds_MT0101CopySubPartsList.get(i, "unitCd"));
				ds_MT0101SubPartsList.set(rowPart, "partNm", ds_MT0101CopySubPartsList.get(i, "partNm"));
				ds_MT0101SubPartsList.set(rowPart, "pmNo", fv_GvSingleData);
				ds_MT0101SubPartsList.set(rowPart, "unitCost", ds_MT0101CopySubPartsList.get(i, "unitCost"));
				ds_MT0101SubPartsList.set(rowPart, "seqNo", ds_MT0101CopySubPartsList.get(i, "seqNo"));
				ds_MT0101SubPartsList.set(rowPart, "amount", ds_MT0101CopySubPartsList.get(i, "amount"));
			}

			$(".editInput").removeAttr('disabled');
			$(".editBtn").removeAttr('disabled');
			$("#eqNoBtn, #planOrgCdBtn, #unitCdBtn").show();
			$("#useAmt").attr('disabled',true);

			cf_pmTpCheck(row);

		}


	});


	// 휴일지정달력 Select box Event
	var prev_val ;
	$('#calCd').focus(function(){ prev_val = $(this).val(); }).change(function(){
		//초기생성인지 행 변경인지 구분
		if(ds_MT0101List._rows[ds_MT0101List._pos]._rowStatus == "INSERT") {	// 신규생성인 경우
			// 조회 후 신규생성 하여 달력 지정하는 경우(휴일지정달력코드가 있었다가 신규생성버튼 클릭)
			// 행병견시에도 해당 로직 한번 타고 달력 선택할때 다시 한번 탐
			$(this).blur();
			if(ds_CalenderCd.get(this.selectedIndex, "refCd1") == "N"){
				$(this).val(prev_val);
				gf_AlertMsg("사용할수 없는 캘린더 입니다.");
			}
		} else {	// 행변경인 경우
			// 수정이력이 없는 데이터인지 수정한 이력이 있는 데이터인지 구분
			if(ds_MT0101List._rows[ds_MT0101List._pos]._orgData == undefined) {	// 수정이력이 없는 데이터인 경우
				if (ds_MT0101List._rows[ds_MT0101List._pos]._data.calCd != '') {	// 휴일지정코드가 있는 경우
					// 휴일지정코드를 변경 한 경우
					if(ds_MT0101List._rows[ds_MT0101List._pos]._data.calCd != $("#calCd").val()) {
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
				if (ds_MT0101List._rows[ds_MT0101List._pos]._data.calCd == ds_MT0101List._rows[ds_MT0101List._pos]._orgData.calCd) {	// 휴일지정코드 변경되지 않은 데이터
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
	var CONST_FILTER_FIRST_OPTION = {code: "", value: ""};
    var CONST_FILTER_EMPTY = {code: "", value: ""};

    gf_GetCommCds("CYCLE_TP", fds_CycleTp);

    gf_GetCommCds("CYCLE_TP",  ds_CycleTp, function(){
		ds_CycleTp.filter("refCd1=='MT'") ;
		ds_CycleTp.insert(0, CONST_FILTER_EMPTY);
	});

//    gf_GetCommCds("WO_GRD", fds_WoGrd, function () {
//    	fds_WoGrd.insert(0, CONST_FILTER_FIRST_OPTION);
//    });

    gf_GetCommCds("WO_GRD", ds_WoGrd, function () {
    	ds_WoGrd.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("WO_GRD", fds_WoGrd);
    gf_GetCommCds("IN_OUT", ds_InOutDiv);

    gf_GetCommCds("REV_STS", ds_RevSts);

    gf_GetCommCds("PRIOR_CD", ds_PriorCd, function () {
    	ds_PriorCd.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("WORK_CNDT_CD", ds_WorkCndtCd, function () {
    	ds_WorkCndtCd.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("OCCPT_CD", ds_Craft, function () {
    	ds_Craft.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("PM_TP", ds_PmTp, function () {
    	ds_PmTp.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("WEEK_CD", ds_DayWeek, function () {
    	ds_DayWeek.insert(0, CONST_FILTER_EMPTY);
    });

    ajax(CONST.CALENDER, {}, function (_data) {
        var _dataResult = _data["ds_Calender"];
        _dataResult.forEach(function (obj) {
        	ds_CalenderCd.add(obj);
        });
        ds_CalenderCd.setPosition(0);
    });

    ds_CalenderCd.insert(0, CONST_FILTER_EMPTY);

	$('#fwoGrd').multipleSelect({width: 200});
	$('#fcycleTp').multipleSelect({width: 200});

	$('#lastPmYmd').ax5picker("setValue", 0, newDate.format('YYYY-MM-DD'));

	$('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');
	$('#tabs-3').attr('class','tab-pane');
	$('#tabs-4').attr('class','tab-pane');

	$('a[href="#revTabs-1"]').tab('show');
	$('#revTabs-2').attr('class','tab-pane');

	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	cf_RetrieveMT0101Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

	cf_RetrieveMT0101List();
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveMT0101Tree(){
	ds_MT0101List.clear();

	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_MT0101List
	                , funcName : cf_RetrieveMT0101ListToTree
	                , root : ""
	                  }
	cf_treeRender(treeParams);


	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_MT0101List
	                , funcName : cf_RetrieveMT0101ListToTree
	                , root : ""
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);
}

function cf_RetrieveMT0101List() {

	var fwoGrd = gf_MultiSelectParam($("#fwoGrd").val());
	var fcycleTp = gf_MultiSelectParam($("#fcycleTp").val());

	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{revNo : gv_revNo},
			{fwoGrd :fwoGrd},
			{companyCd :gv_companyCd},
			{fcycleTp : fcycleTp}
	);

	gf_Transaction("RETRIEVE_MT0101", "/pw/mt/retrieveMT0101.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveMT0101ListToTree() {

	if (clsCd == 'N') return ;

	var params =  $.extend(
			{revNo : gv_revNo},
			{eqNo : clsCd},
			{eqClsDiv : eqClsDiv},
			{clsCdOne : clsCdOne},
			{companyCd : gv_companyCd},
			{userId : gv_userId}
	);

	gf_Transaction("RETRIEVE_MT0101", "/pw/mt/retrieveMT0101ToTree.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveMT0101ListSubJob(pmNo){
	var params = {
	        revNo : gv_revNo,
	        companyCd : gv_companyCd,
			pmNo : pmNo
		};
		gf_Transaction("RETRIEVE_MT0101SUBJOB", "/pw/mt/retrieveMT0101SubJob.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveMT0101ListSubCraft(pmNo){
	var params = {
	        revNo : gv_revNo,
	        companyCd : gv_companyCd,
			pmNo : pmNo
		};
		gf_Transaction("RETRIEVE_MT0101SUBCRAFT", "/pw/mt/retrieveMT0101SubCraft.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveMT0101ListSubParts(pmNo){
	var params = {
	        revNo : gv_revNo,
	        companyCd : gv_companyCd,
			pmNo : pmNo
		};
		gf_Transaction("RETRIEVE_MT0101SUBPARTS", "/pw/mt/retrieveMT0101SubParts.xpl", params, {}, "f_Callback", true);
}


function cf_RetrieveMT0101ListSub2(pmNo){
	var params = {
	    revNo : gv_revNo,
	    companyCd : gv_companyCd,
		pmNo : pmNo
	};
	gf_Transaction("RETRIEVE_MT0101SUB2", "/pw/mt/retrieveMT0101Sub2.xpl", params, {}, "f_Callback", true);
}

function retrieveMT0101RList(pmNo){
	var params = {
	    revNo : gv_revNo,
	    companyCd : gv_companyCd,
		pmNo : pmNo
	};
	gf_Transaction("RETRIEVE_MT0101R_LIST", "/pw/mt/retrieveMT0101RList.xpl", params, {}, "f_Callback", true);
}

/**
 * @class 예방정비마스터 기본정보 Save.
 * @author
 * @since
 * @version 1.0
 */
function cf_Save() {
	var params = {};
	var dataSets = null;

	if (!ds_MT0101List.isUpdate() && !ds_MT0101SubJobList.isUpdate() && !ds_MT0101SubCraftList.isUpdate()) {
		gf_ToastMsg('저장할 데이터가 없습니다', 'danger', 'N') ;
		return;
	}

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('mt0101List, mt0101SubJobList, mt0101SubCraftList, mt0101SubPartsList, mt0101Sub01List')) {
		return false ;
	}

	var params = {
		saveDiv : saveDiv
	};

    dataSets = {
		ds_MT0101List : ds_MT0101List.getAllData('U'),
		ds_MT0101SubJobList : ds_MT0101SubJobList.getAllData(),
		ds_MT0101SubCraftList : ds_MT0101SubCraftList.getAllData(),
		ds_MT0101SubPartsList : ds_MT0101SubPartsList.getAllData()
	};

	if(saveDiv == "C") {
		v_GetPisition = 0;
		saveDiv = "U";
	} else {
		v_GetPisition = ds_MT0101List.getPosition() ;
	}

	gf_Transaction("SAVE_MT0101LIST", "/pw/mt/saveMT0101List.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveEquipTree(){
	var params = {};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_MENU_FORM_EQUIP_TREE", "/pw/eq/retrieveEQ0101Tree.xpl", params, dataSets, "f_Callback", true);
}


//TBM UBM 라디오버튼 이벤트
function cf_pmTpCheck(row){
	if($("input:radio[name=pmTp]:checked").val() == "T"){
    	$("#cycleCd, #cycleTp, #dayWeek").attr("disabled", false);
    	$("#useAmt, #unitNm").attr("disabled", true);
    	ds_MT0101List.set(CdRowNum, "useAmt", "");
    	ds_MT0101List.set(CdRowNum, "unitCd", "");
    	ds_MT0101List.set(CdRowNum, "unitNm", "");
    	$("#createReSchedule").show();
    	$("#unitCdBtn").hide();
    	$("#cycleCd").css("background", "#dcf0f8");
    	$("#cycleTp").css("background", "#dcf0f8");
    	$("#useAmt").css("background", "#fff");
    	$("#unitNm").css("background", "#fff");
	} else{
    	$("#cycleCd, #cycleTp, #dayWeek").attr("disabled", true);
    	$("#useAmt, #unitNm").attr("disabled", false);
    	ds_MT0101List.set(CdRowNum, "cycleCd", "");
    	ds_MT0101List.set(CdRowNum, "cycleTp", "");
    	ds_MT0101List.set(CdRowNum, "dayWeek", "");
    	$("#createReSchedule").hide();
    	$("#unitCdBtn").show();
    	$("#cycleCd").css("background", "#fff");
    	$("#cycleTp").css("background", "#fff");
    	$("#useAmt").css("background", "#dcf0f8");
    	$("#unitNm").css("background", "#dcf0f8");
	}
}

function cf_MT0101Print(){
	var selectRows = ds_MT0101List.getSelectedRows();
	var param1 = "";
	var param2 = "";

	if(ds_MT0101List.getSelectedRows().length === 0){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		return;
	} else {
		for(var i = 0; i < selectRows.length; i++){
			param1 = param1 + ds_MT0101List.get(selectRows[i],"pmNo") + ',';
		}
	}

	var url = gv_ContextPath + "/pw/jsp/common/report/mt/mt0101Print.jsp" + "?&pmNo=" + param1 + "&revNo=" + gv_revNo + "&stageDiv=" + gv_stageDiv;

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
	if (!gf_ChkTransaction(strSvcId, resultData, true)) {
		return;
	}

	switch (strSvcId) {
	case "RETRIEVE_MT0101":
		ds_MT0101List.setAllData(resultData.ds_MT0101List);
		if(eqClsDiv == "EQ_PRCS") {
  			ds_MT0101PrcsList.setAllData(resultData.ds_MT0101List);
  		} else if(eqClsDiv == "EQ_TP") {
  			ds_MT0101TpList.setAllData(resultData.ds_MT0101List);
  		} else if(eqClsDiv == "EQ_LOC") {
  			ds_MT0101LocList.setAllData(resultData.ds_MT0101List);
  		} else if(eqClsDiv == "EQ_MY") {
  			ds_MT0101MyList.setAllData(resultData.ds_MT0101List);
  		}
  		gf_SetSort(mt0101List) ;
        if (ds_MT0101List.size() > 0) {
        	ds_MT0101List.setPosition(v_GetPisition);
        } else {
        	ds_MT0101SubJobList.clear();
        	ds_MT0101SubCraftList.clear();
        	ds_MT0101SubPartsList.clear();
        	ds_MT0101RList.clear();

        	ds_MT0101Sub01List.clear();
        }

		break;
	case "RETRIEVE_MT0101SUBJOB":
		ds_MT0101SubJobList.setAllData(resultData.ds_MT0101SubJobList);
  		gf_SetSort(mt0101SubJobList) ;
		if ( ds_MT0101SubJobList.size() > 0){
			ds_MT0101SubJobList.setPosition(0);
		}
		break;
	case "RETRIEVE_MT0101SUBCRAFT":
		ds_MT0101SubCraftList.setAllData(resultData.ds_MT0101SubCraftList);
  		gf_SetSort(mt0101SubCraftList) ;
		if ( ds_MT0101SubCraftList.size() > 0){
			ds_MT0101SubCraftList.setPosition(0);
		}
		break;
	case "RETRIEVE_MT0101SUBPARTS":
		ds_MT0101SubPartsList.setAllData(resultData.ds_MT0101SubPartsList);
  		gf_SetSort(mt0101SubPartsList) ;
		if ( ds_MT0101SubPartsList.size() > 0){
			ds_MT0101SubPartsList.setPosition(0);
		}
		break;
	case "RETRIEVE_MT0101SUBJOB_R":
		ds_MT0101SubJobRList.setAllData(resultData.ds_MT0101SubJobRList);
  		gf_SetSort(mt0101SubJobList) ;
		if ( ds_MT0101SubJobRList.size() > 0){
			ds_MT0101SubJobRList.setPosition(0);
		}
		break;
	case "RETRIEVE_MT0101SUBCRAFT_R":
		ds_MT0101SubCraftRList.setAllData(resultData.ds_MT0101SubCraftRList);
  		gf_SetSort(mt0101SubCraftList) ;
		if ( ds_MT0101SubCraftRList.size() > 0){
			ds_MT0101SubCraftRList.setPosition(0);
		}
		break;
	case "RETRIEVE_MT0101SUBPARTS_R":
		ds_MT0101SubPartsRList.setAllData(resultData.ds_MT0101SubPartsRList);
  		gf_SetSort(mt0101SubPartsList) ;
		if ( ds_MT0101SubPartsRList.size() > 0){
			ds_MT0101SubPartsRList.setPosition(0);
		}
		break;
	case "RETRIEVE_MT0101SUB2":
		ds_MT0101Sub01List.setAllData(resultData.ds_MT0101Sub01List);
  		gf_SetSort(mt0101Sub01List) ;
		var mt0101ListSubSize2 = ds_MT0101Sub01List.size();
		if ( mt0101ListSubSize2 > 0){
		   ds_MT0101Sub01List.setPosition(0);
		}
		break;
	case "RETRIEVE_MT0101R_LIST":
		ds_MT0101RList.setAllData(resultData.ds_MT0101RList);
  		gf_SetSort(mt0101RList) ;
		if ( ds_MT0101RList.size() > 0){
		   ds_MT0101RList.setPosition(0);
		} else {
			ds_MT0101SubJobRList.clear();
			ds_MT0101SubCraftRList.clear();
			ds_MT0101SubPartsRList.clear();
		}
		break;
	case "RETRIEVE_MENU_FORM_EQUIP_TREE":
  		ds_EQ0101Tree.setAllData(resultData.ds_EQ0101Tree);
  		ds_MT0101List.clear();
  		cf_treeRender(treeId, treeDataset, null, ds_MT0101List, cf_RetrieveMT0101List);
		break;
	case "SAVE_MT0101LIST":
		ds_MT0101List.apply();
		ds_MT0101SubJobList.apply();
		ds_MT0101SubCraftList.apply();
		ds_MT0101SubPartsList.apply();
		if(saveDiv == "C" ) {
			gf_ToastMsg('bqs.suc.successCreate', 'primary', 'N');
		} else {
			gf_ToastMsg('bqs.suc.saveAndRevisionAppr', 'primary', 'N');
		}
		cf_RetrieveMT0101List() ;
		break;
	case "SELECT_STDNO_DATA2":
		ds_MT0101SubJobList.setAllData(resultData.ds_StNoListGrid2);
		for (var i = 0, length = ds_MT0101SubJobList.size(); i < length; i++) {
			ds_MT0101SubJobList.set(i, "pmNo", tmpPmno);
			ds_MT0101SubJobList.set(i, "companyCd", gv_companyCd);

			ds_MT0101SubJobList.view()[i].setStatus("INSERT");
		}
		var mt0101ListSubJobSize = ds_MT0101SubJobList.size();
		if ( mt0101ListSubJobSize > 0){
			ds_MT0101SubJobList.setPosition(0);
		}
		break;
	case "SELECT_STDNO_DATA3":
		ds_MT0101SubCraftList.setAllData(resultData.ds_StNoListGrid3);
		for (var i = 0, length = ds_MT0101SubCraftList.size(); i < length; i++) {
			ds_MT0101SubCraftList.set(i, "pmNo", tmpPmno);
			ds_MT0101SubCraftList.set(i, "companyCd", gv_companyCd);

			ds_MT0101SubCraftList.view()[i].setStatus("INSERT");
		}
		var mt0101ListSubCraftSize = ds_MT0101SubCraftList.size();
		//$("#mt0101CntCraft2").text("[" + mt0101ListSubCraftSize + "]")
		if ( mt0101ListSubCraftSize > 0){
			ds_MT0101SubCraftList.setPosition(0);
		}
		break;
	case "SELECT_STDNO_DATA4":
		ds_MT0101SubPartsList.setAllData(resultData.ds_StNoListGrid4);
		for (var i = 0, length = ds_MT0101SubPartsList.size(); i < length; i++) {
			ds_MT0101SubPartsList.set(i, "pmNo", tmpPmno);
			ds_MT0101SubPartsList.set(i, "companyCd", gv_companyCd);

			ds_MT0101SubPartsList.view()[i].setStatus("INSERT");
		}
		var mt0101ListSubCraftSize = ds_MT0101SubPartsList.size();
		if ( mt0101ListSubCraftSize > 0){
			ds_MT0101SubPartsList.setPosition(0);
		}
		break;
	case "CREATE_RESCHEDULE_PM":
		cf_RetrieveMT0101ListSub2(tmpPmno) ;

		break;
	default:
		break;
	}
}

function cf_PasteData() {
	   // 변수 : DataSet, onClick : rowIndex, colIndex
	   gf_PasteData(ds_MT0101List, rowIndex, colIndex) ;
}

//Grid환경설정후 Call Back
function cf_GridReSet() {
	location.reload();		// 적용후 프레임 새로고침
}

/**
* @class Input Data Check gf_ValChk() 함수에서 호출함 / 필수및 길이 이외의 Valildation만 체크함
* @author
* @since
* @version 1.0
*/
function cf_dataCheck(){
	var msg = [] ;
	var grdNm = [] ;
	var k = 0 ;
	var row = 0 ;
	for(var i=0 ; i < ds_MT0101List.size(); i++){
		row = i + 1 ;
		if(ds_MT0101List.getStatus(i) == 'NORMAL'||ds_MT0101List.getStatus(i) == 'DELETE') continue ;
		if(ds_MT0101List.get(i, "pmTp") == 'T'){	//TBM인경우
			if(ds_MT0101List.get(i, "cycleCd") == "0") {
				msg[k] = '[정비마스터작성] TBM인경우 주기는 필수 항목입니다．[행 : ' + row + ']';
				k++ ;
			}
	        if (!gf_Validate("required", ds_MT0101List.get(i, "cycleCd"), "")) {
				msg[k] = '[정비마스터작성] TBM인경우 주기는 필수 항목입니다．[행 : ' + row + ']';
				k++ ;
	        }
	        if (!gf_Validate("required", ds_MT0101List.get(i, "cycleTp"), "")) {
				msg[k] = '[정비마스터작성] TBM인경우 주기유형은 필수 항목입니다．[행 : ' + row + ']';
				k++ ;
	        }
		}else{
			if (ds_MT0101List.get(i, "useAmt") == "0") {
				msg[k] = '[정비마스터작성] UBM인 경우 단위수량은 필수 항목입니다．[행 : ' + row + ']';
				k++ ;
			}
	        if (!gf_Validate("required", ds_MT0101List.get(i, "useAmt"), "")) {
				msg[k] = '[정비마스터작성] UBM인 경우 단위수량은 필수 항목입니다．[행 : ' + row + ']';
				k++ ;
	        }
	        if (!gf_Validate("required", ds_MT0101List.get(i, "unitCd"), "")) {
				msg[k] = '[정비마스터작성] UBM인 경우 단위은 필수 항목입니다．[행 : ' + row + ']';
				k++ ;
	        }
		}

		k = k + i ;
	}
	return msg ;
}


function cf_RetrieveMT0101SubJobRList(pmRevSeq){
	var params = {
        revNo : gv_revNo,
        companyCd : gv_companyCd,
		pmRevSeq : pmRevSeq
	};
	gf_Transaction("RETRIEVE_MT0101SUBJOB_R", "/pw/mt/retrieveMT0101SubJobRList.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveMT0101SubCraftRList(pmRevSeq){
	var params = {
        revNo : gv_revNo,
        companyCd : gv_companyCd,
		pmRevSeq : pmRevSeq
	};
	gf_Transaction("RETRIEVE_MT0101SUBCRAFT_R", "/pw/mt/retrieveMT0101SubCraftRList.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveMT0101SubPartsRList(pmRevSeq){
	var params = {
        revNo : gv_revNo,
        companyCd : gv_companyCd,
		pmRevSeq : pmRevSeq
	};
	gf_Transaction("RETRIEVE_MT0101SUBPARTS_R", "/pw/mt/retrieveMT0101SubPartsRList.xpl", params, {}, "f_Callback", true);
}


/**
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	ds_MT0101List.saveRow();
	ds_MT0101SubJobList.saveRow();
	ds_MT0101SubCraftList.saveRow();
	ds_MT0101SubPartsList.saveRow();
	ds_MT0101Sub01List.saveRow();
	if (ds_MT0101List.isUpdate() || ds_MT0101SubJobList.isUpdate() || ds_MT0101SubCraftList.isUpdate() || ds_MT0101SubPartsList.isUpdate() || ds_MT0101Sub01List.isUpdate()){
		return gf_ConfirmMsg("bqs.cfm.tabClosed");
	}
}


function f_apprCallBack(){
	cf_RetrieveMT0101List();
	gf_ToastMsg("결재요청이 완료되었습니다.", 'primary', 'N');
}