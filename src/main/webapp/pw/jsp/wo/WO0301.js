﻿﻿﻿/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/
/*Menu Dataset */
var ds_WO0301List = new DataSet(["companyCd", "woNo", "woNm", "woSts", "woStsNm", "reqOrgCdDesc", "planOrgCd", "planOrgCdDesc", "reqUserId", "reqUserNm", "planUserId", "planUserDesc", "itemNo",
	"eqNm", "planStartYmd", "planEndYmd", "reqNo", "eqNo", "woTp", "woGrd", "priorCd", "prntWoNo", "workDesc",
	"orgCd", "orgDesc", "workUserId", "workUserNm", "planStartTime", "planEndTime", "cmmnt", "fileAtchId", "planLaborCost", "planEtcCost", "startYmd", "endYmd", "startTime", "endTime", "woDiv", "woDivNm", "eqTp", "eqTpNm", "eqSts", "fstProdChkUserId", "fstProdChkUserNm", "fstProdChk", "workDelayCmmnt", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "inOutDiv", "receiptDt", "reqYmd", "reqTime", "reqDesc", "reqDt", "fstProdRemark", "eqLineNm", "fnlEditUserId", "fnlEditUserNm", "repairTp", "minuteDiff", "reqTp", "brokenMinuteDiff", "workMinuteDiff", "eqLine", "fileCnt", "plantCode", "factoryCode", "resultCnt", "funcLoc", "workCancelDesc", "costCntr", "reqMinuteDiff"]);
var ds_WO0301PrcsList = new DataSet(["companyCd", "woNo", "woNm", "woSts", "woStsNm", "reqOrgCdDesc", "planOrgCd", "planOrgCdDesc", "reqUserId", "planUserId", "planUserDesc", "itemNo",
	"eqNm", "planStartYmd", "planEndYmd", "reqNo", "eqNo", "woTp", "woGrd", "priorCd", "prntWoNo", "workDesc",
	"orgCd", "orgDesc", "workUserId", "workUserNm", "planStartTime", "planEndTime", "cmmnt", "fileAtchId", "planLaborCost", "planEtcCost", "startYmd", "endYmd", "startTime", "endTime", "woDiv", "woDivNm", "eqTp", "eqTpNm", "eqSts", "fstProdChkUserId", "fstProdChkUserNm", "fstProdChk", "workDelayCmmnt", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "inOutDiv", "receiptDt", "reqYmd", "reqTime", "reqDesc", "reqDt", "fstProdRemark", "eqLineNm", "fnlEditUserId", "fnlEditUserNm", "repairTp", "minuteDiff", "reqTp", "fileCnt", "plantCode", "factoryCode", "resultCnt", "funcLoc", "workCancelDesc", "costCntr", "reqMinuteDiff"]);

var ds_WO0301TpList = new DataSet(["companyCd", "woNo", "woNm", "woSts", "woStsNm", "reqOrgCdDesc", "planOrgCd", "planOrgCdDesc", "reqUserId", "planUserId", "planUserDesc", "itemNo",
	"eqNm", "planStartYmd", "planEndYmd", "reqNo", "eqNo", "woTp", "woGrd", "priorCd", "prntWoNo", "workDesc",
	"orgCd", "orgDesc", "workUserId", "workUserNm", "planStartTime", "planEndTime", "cmmnt", "fileAtchId", "planLaborCost", "planEtcCost", "startYmd", "endYmd", "startTime", "endTime", "woDiv", "woDivNm", "eqTp", "eqTpNm", "eqSts", "fstProdChkUserId", "fstProdChkUserNm", "fstProdChk", "workDelayCmmnt", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "inOutDiv", "receiptDt", "reqYmd", "reqTime", "reqDesc", "reqDt", "fstProdRemark", "eqLineNm", "fnlEditUserId", "fnlEditUserNm", "repairTp", "minuteDiff", "reqTp", "fileCnt", "plantCode", "factoryCode", "resultCnt", "funcLoc", "workCancelDesc", "costCntr", "reqMinuteDiff"]);

var ds_WO0301LocList = new DataSet(["companyCd", "woNo", "woNm", "woSts", "woStsNm", "reqOrgCdDesc","planOrgCd", "planOrgCdDesc", "reqUserId", "planUserId", "planUserDesc", "itemNo",
	"eqNm", "planStartYmd", "planEndYmd", "reqNo", "eqNo", "woTp", "woGrd", "priorCd", "prntWoNo", "workDesc",
	"orgCd", "orgDesc", "workUserId", "workUserNm", "planStartTime", "planEndTime", "cmmnt", "fileAtchId", "planLaborCost", "planEtcCost", "startYmd", "endYmd", "startTime", "endTime", "woDiv", "woDivNm", "eqTp", "eqTpNm", "eqSts", "fstProdChkUserId", "fstProdChkUserNm", "fstProdChk", "workDelayCmmnt", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "inOutDiv", "receiptDt", "reqYmd", "reqTime", "reqDesc", "reqDt", "fstProdRemark", "eqLineNm", "fnlEditUserId", "fnlEditUserNm", "repairTp", "minuteDiff", "reqTp", "fileCnt", "plantCode", "factoryCode", "resultCnt", "funcLoc", "workCancelDesc", "costCntr", "reqMinuteDiff"]);

var ds_WO0301MyList = new DataSet(["companyCd", "woNo", "woNm", "woSts", "woStsNm", "reqOrgCdDesc", "planOrgCd", "planOrgCdDesc", "reqUserId", "planUserId", "planUserDesc", "itemNo",
	"eqNm", "planStartYmd", "planEndYmd", "reqNo", "eqNo", "woTp", "woGrd", "priorCd", "prntWoNo", "workDesc",
	"orgCd", "orgDesc", "workUserId", "workUserNm", "planStartTime", "planEndTime", "cmmnt", "fileAtchId", "planLaborCost", "planEtcCost", "startYmd", "endYmd", "startTime", "endTime", "woDiv", "woDivNm", "eqTp", "eqTpNm", "eqSts", "fstProdChkUserId", "fstProdChkUserNm", "fstProdChk", "workDelayCmmnt", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "inOutDiv", "receiptDt", "reqYmd", "reqTime", "reqDesc", "reqDt", "fstProdRemark", "eqLineNm", "fnlEditUserId", "fnlEditUserNm", "repairTp", "minuteDiff", "reqTp", "fileCnt", "plantCode", "factoryCode", "resultCnt", "funcLoc", "workCancelDesc", "costCntr", "reqMinuteDiff"]);
var ds_ResultCancel = new DataSet(["companyCd", "woNo", "woSts", "plantCode", "factoryCode", "returnUserId", "returnUserId", "workCancelDesc", "woNm", "reqNo", "timeStamp"]);

var ds_JobList = new DataSet(["companyCd", "seqNo", "workDesc", "cmmnt", "woNo", "woJobNo"]);
var ds_CraftList = new DataSet(["companyCd", "woOccptNo", "seqNo", "occptCd", "workUserId", "workUserNm", "workHour", "woNo", "userCost", "inOutDiv", "receiptDt", "reqYmd", "fstProdRemark", "eqLineNm"]);
var ds_MaterialList = new DataSet(["companyCd", "woNo", "partCd", "partNm", "useQty", "unitCd", "unitCost", "amount", "plantCode", "factoryCode", "spec"]);
var ds_SymList = new DataSet(["companyCd", "woSymptmNo", "symptmCd", "cmmnt", "woNo", "symptmDesc", "woDivNm"]);
var ds_ResultList = new DataSet(["companyCd", "symptmCd", "symptmDesc", "woMngNo", "workRegionCd", "failCd", "reprCd", "cmmnt", "woNo", "failDesc", "reprDesc", "symptmCmmnt", "reprCmmnt", "failCmmnt"]);
var ds_WoCancel = new DataSet(["companyCd", "woNo", "woSts"]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

var paramsArr = [];

var newDate = new Date();
var picker = new ax5.ui.picker();

var tmpWoNo = "";


/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);
var ds_WoTpCdDs = new DataSet(["code", "value"]);
var ds_fWoTpCdDs = new DataSet(["code", "value"]);
var ds_WoGrdCdDs = new DataSet(["code", "value"]);
var ds_PriorCdDs = new DataSet(["code", "value"]);
var ds_occptCdDs = new DataSet(["code", "value"]);
var ds_woStsCdDs = new DataSet(["code", "value", "refCd1"]);
var ds_fWoStsCdDs = new DataSet(["code", "value", "refCd1"]);
//var ds_WoDivCdDs = new DataSet(["code", "value"]);
var ds_ChkRsltCd = new DataSet(["code", "value"]);
var ds_InOutDiv = new DataSet(["code", "value"]);
var ds_WoDivCd = new DataSet(["code", "value"]);
var ds_repairTp = new DataSet(["code", "value"]);
var ds_fRepairTp = new DataSet(["code", "value"]);
var ds_reqTp = new DataSet(["code", "value"]);
var ds_delayReason = new DataSet(["code", "value"]);



/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var CdRowNum = 0 ;
var SymptmRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var CdRowNumMy = -1 ;
var eqClsDiv = "EQ_PRCS";
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수
var v_inOutDiv = "";
var fileAuth = "N";

var v_GetPisition = 0; ;
var v_saveDiv = "U";

var v_key = "" ;		//저장 전 키 값
var retrieveDiv = "FORM"; // 조회구분(트리 or 조회버튼)

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author pochul2423
* @since 2019-07-18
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
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Init
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{
	//Eq list Grid
	wo0301List = new ax5.ui.grid({
        target: $('#wo0301List'),
        columns: [
                  {key: "woNo", label: "W/O No", width: 100, align: "center",enableFilter: true},
                  {key: "woNm", label: "작업명", width: 200, align: "left", editor : { type : "text", disabled:function() {
                  	return (this.item.woSts === "YZ") ? true : false;	// 작업상태가 작업완료일 경우 수정 그리드 텍스트 수정 불가능
                  }}},
                  {key: "woStsNm", label: "작업상태", width: 100, align: "center", sortable:true},
                  {key: "reqOrgCdDesc", label: "작업요청부서", width: 150, align: "center", sortable:true},
                  {key: "reqYmd", label: "작업요청일자", width: 100, align: "center", sortable:true},
                  {key: "planOrgCdDesc", label: "계획부서", width: 100, align: "left", sortable:true},
                  {key: "fileAtchId", label: "첨부파일", width: 70, align: "center", formatter: "attchButton", sortable: false},
                  {key: "reqUserId", label: "요청자", width: 100, align: "left", sortable:true},
                  {key: "planUserDesc", label: "계획자", width: 100, align: "left", sortable:true},
                  {key: "itemNo", label: "설비번호", width: 100, align: "center", sortable:true},
                  {key: "eqNm", label: "설비명", width: 150, align: "left", sortable:true},
                  {key: "planStartYmd", label: "계획시작일자", width: 100, align: "center", sortable:true},
                  {key: "planEndYmd", label: "계획종료일자", width: 100, align: "center", sortable:true},
                  {key: "reqNo", label: "요청번호", width: 100, align: "center", sortable:true},
	              {key: "eqNo", label: "설비번호", width: 100, align: "left", hidden:true},
	              {key: "planOrgCd", label: "계획부서", width: 100, align: "left", hidden:true},
	              {key: "planUserId", label: "계획자", width: 100, align: "left", hidden:true},
	              {key: "woTp", label: "작업구분", width: 100, align: "left", hidden:true},
	              {key: "prntWoNo", label: "출력작업번호", width: 100, align: "left", hidden:true},
	              {key: "orgCd", label: "작업부서코드", width: 100, align: "left", hidden:true},
	              {key: "orgDesc", label: "부서비고", width: 100, align: "left", hidden:true},
	              {key: "workUserId", label: "작업자", width: 100, align: "left", hidden:true},
	              {key: "workUserNm", label: "작업자명", width: 100, align: "left", hidden:true},
	              {key: "planStartTime", label: "계획시작시간", width: 100, align: "left", hidden:true},
	              {key: "planEndTime", label: "작업종료시간", width: 100, align: "left", hidden:true},
	              {key: "cmmnt", label: "비고", width: 100, align: "left", hidden:true}
        ]
	});

	wo0301List = eval(gf_EnvGrid(wo0301List)) ;


	jobList = new ax5.ui.grid({
		target : $('#jobList'),
		columns : [ {key : "seqNo", label : "순번",width: 100,  editor : { type : "number"}},
		            {key : "workDesc",	label : "작업", align : "left",width: 200,  editor : { type : "text"}},
		            {key : "cmmnt",	label : "비고", align : "left",width: 200,  editor : { type : "text"}},
	                {key : "woNo", label: "W/O No", align: "left", hidden:true},
	                {key : "woJobNo", label: "작업번호", align: "left", hidden:true}
		          ]});

	jobList = eval(gf_EnvGrid(jobList)) ;


	craftList = new ax5.ui.grid({
		target : $('#craftList'),
		columns : [ {key : "seqNo", label : "순번",width: 100,  editor : { type : "number"}},
			        {key : "occptCd", label: "직종", width: 150, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_occptCdDs }}},
			        {key : "workUserId", label: "작업자", width:120, align: "left", formatter: "textButton", sortable:true},
			        {key : "workUserNm", label : "작업자명",width: 150},
			        {key : "workHour", label : "작업시간",width: 150,  editor : { type : "number"}},
			        {key : "userCost", label : "금액",width: 150,  editor : { type : "money"}},
	                {key : "woNo", label: "W/O No", align: "left", hidden:true},
	                {key : "OccptNo", label: "직종번호", align: "left", hidden:true}
		          ]});

	craftList = eval(gf_EnvGrid(craftList)) ;


	materialList = new ax5.ui.grid({
		target : $('#materialList'),
		columns : [ ]
		});
	materialList = eval(gf_EnvGrid(materialList)) ;



	symList = new ax5.ui.grid({
		target : $('#symList'),
		columns : [ ]
		});

	symList = eval(gf_EnvGrid(symList)) ;


	resultList = new ax5.ui.grid({
		target : $('#resultList'),
		columns : [ ]
		});

	resultList = eval(gf_EnvGrid(resultList)) ;


	$("#tabs").tabs({
		active : 0
	});

	$("#treeTabs").tabs({
		active : 0
	});

    $('#startYmd').ax5picker({direction: "bottom", content: {type: 'date'}, onStateChanged:function () {
    	var sDate = $("#startYmd").val();
    	var eDate = $("#endYmd").val();
    	sDate = new Date(sDate);
    	eDate = new Date(eDate);
    	if(sDate > eDate) {
    		gf_AlertMsg('bqs.err.stratDateGTendDate', 'danger', 'N') ;
    		ds_WO0301List.set(CdRowNum,"startYmd","");
    	}
    }});
    $('#endYmd').ax5picker({direction: "bottom", content: {type: 'date'}, onStateChanged:function () {
    	var sDate = $("#startYmd").val();
    	var eDate = $("#endYmd").val();
    	sDate = new Date(sDate);
    	eDate = new Date(eDate);
    	if(sDate > eDate) {
    		gf_AlertMsg('bqs.err.stratDateGTendDate', 'danger', 'N') ;
    		ds_WO0301List.set(CdRowNum,"endYmd","");
    	}
    }});
    $('#brokenStartYmd').ax5picker({direction: "bottom", content: {type: 'date'}, onStateChanged:function () {
    	var sDate = $("#brokenStartYmd").val();
    	var eDate = $("#brokenEndYmd").val();
    	sDate = new Date(sDate);
    	eDate = new Date(eDate);
    	if(sDate > eDate) {
    		gf_ToastMsg('bqs.err.stratDateGTendDate', 'danger', 'N') ;
    		ds_WO0301List.set(CdRowNum,"brokenStartYmd","");
    	}
    }});
    $('#brokenEndYmd').ax5picker({direction: "bottom", content: {type: 'date'}, onStateChanged:function () {
    	var sDate = $("#brokenStartYmd").val();
    	var eDate = $("#brokenEndYmd").val();
    	sDate = new Date(sDate);
    	eDate = new Date(eDate);
    	if(sDate > eDate) {
    		gf_ToastMsg('bqs.err.stratDateGTendDate', 'danger', 'N') ;
    		ds_WO0301List.set(CdRowNum,"brokenEndYmd","");
    	}
    }});
	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date
}



/**
* @class When Form Onload - DataSet Binding
* @author pochul2423
* @since 2017-03-08
*
*
*
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid (the Menu) in the data set (Menu) to bind to.*/
	ds_WO0301List.bind(wo0301List);
	ds_WO0301List.bind(wo0301Form);
	ds_JobList.bind(jobList);
	ds_CraftList.bind(craftList);
	ds_MaterialList.bind(materialList);
	ds_SymList.bind(symList);
	ds_ResultList.bind(resultList);

//	ds_WO0301List.bind($("#wo0301Form")[0]);

	/*Selector box (System) to the data set (the system) and to bind. Selector box (Local) in the data set (Local) to bind to.*/
	ds_WoTpCdDs.bind($("#woTp")[0], {val: "code", text: "value"});
	ds_fWoTpCdDs.bind($("#fWoTp")[0], {val: "code", text: "value"});
	ds_fWoStsCdDs.bind($("#fWoSts")[0], {val: "code", text: "value"});
	ds_woStsCdDs.bind($("#woSts")[0], {val: "code", text: "value"});
	ds_ChkRsltCd.bind($("#fstProdChk")[0], {val: "code", text: "value"});
	ds_WoDivCd.bind($("#woDiv")[0], {val: "code", text: "value"});
	ds_repairTp.bind($("#repairTp")[0], {val: "code", text: "value"});
	ds_fRepairTp.bind($("#fRepairTp")[0], {val: "code", text: "value"});
	ds_reqTp.bind($("#reqTp")[0], {val: "code", text: "value"});
	ds_delayReason.bind($("#workDelayCmmnt")[0], {val: "code", text: "value"});

}

/**
* @class When Form Onload - Element/Component Event Init.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SetEventListener()
{
	$("#toggleBtn0,#toggleBtn1,#toggleBtn2").click(function(){
		if( $(this).attr("aria-expanded") == "true" ) {
			 $(this).find('svg').attr('class','svg-inline--fa fa-angle-down fa-w-10');
		}

		if( $(this).attr("aria-expanded") == "false" ) {
			$(this).find('svg').attr('class','svg-inline--fa fa-angle-up fa-w-10');
		}

	});
	// ContextMenu 생성 및 엑셀 제목
   gf_ContextMenu(wo0301List, "작업결과서") ;
   // ContextMenu 생성 및 엑셀 제목
   gf_ContextMenu(jobList, "작업내역") ;
   // ContextMenu 생성 및 엑셀 제목
   gf_ContextMenu(craftList, "인건비내역") ;
   // ContextMenu 생성 및 엑셀 제목
   gf_ContextMenu(materialList, "자재내역") ;
   // ContextMenu 생성 및 엑셀 제목
   gf_ContextMenu(resultList, "조치결과내역") ;

	$("#tabs").tabs({
		activate : function(event, ui) {
			jobList.repaint();
			craftList.repaint();
			materialList.repaint();
		}
	});

	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#wo0301Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#wo0301Retrieve").click(function(){
		v_key = "";
		cf_RetrieveWO0301List();
	});
	/* Menu for storing. */
	$("#wo0301Save").click(function(){
		ds_WO0301List.saveRow();
		cf_SaveWO0301();
	});

	$("#wo0301Approval").click(function(){
		var selectRows = ds_WO0301List.getSelectedRows();

		event.preventDefault();
		if( ds_WO0301List.getSelectedRows().length === 0  ){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		} else {
			var msg = "";
			var row = 0 ;

			for(var i = 0; i < selectRows.length; i++) {
				if ( ds_WO0301List.get(selectRows[i],"minuteDiff") >= 20 && ds_WO0301List.get(selectRows[i],"reqMinuteDiff") >= 20){
					//20분 이상인 경우 수리지연사유 입력(요청-접수시간 차이 20분이상 이고 요청-작업시작시간 차이 20분 이상)
					if(ds_WO0301List.get(selectRows[i],"workDelayCmmnt") == "") {
						msg = msg + '[요청일시 대비 접수일시가 20분 이상 경과된 데이터는 수리지연사유의 입력이 필요합니다.] [W/O : ' + ds_WO0301List.get(selectRows[i],"woNo") + '] \n' ;
					}
				}
			}

			if (msg != "") {
	    		gf_AlertMsg(msg);
	    		return false ;
	    	}

	    	cf_ApprWO0301();

		}
	});


	$("#wo0301Print").click(function(){
		cf_wo0301Print();
	});


	// 작업결과취소(작업수행상태인 경우)
	$("#wo0301WorkCancel").click(function(){
		var row = ds_WO0301List.getPosition();

		if(ds_WO0301List.size() > 0 ) {
			if (ds_WO0301List.get(row, "woSts") === 'CA'){
    			if(!gf_ConfirmMsg("작업을 취소하시겠습니까?" + "\n※작업취소시 불출된 자재는 자동반납 됩니다.\n[W/O No : " + ds_WO0301List.get(row, "woNo") + "]")) {
	    			return;
	    		}
    			cf_ResultCancelWO0301();
    		} else {
    			gf_ToastMsg('bqs.warm.cantCancelData', 'danger', 'N');
    		}
		} else {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		}

	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){
		fv_GvSingleData = gf_GetDBSequence("SQWO_NO_01");

		var row = gf_DataSetAddRow(ds_WO0301List) ;
		ds_WO0301List.set(row, "woNo", fv_GvSingleData);
		ds_WO0301List.set(row, "companyCd", gv_companyCd);
		ds_WO0301List.set(row, "workUserId", gv_userId);
		ds_WO0301List.set(row, "workUserNm", gv_userNm);
		ds_WO0301List.set(row, "plantCode", gv_plantCd);
		ds_WO0301List.set(row, "factoryCode", gv_factoryCd);
		ds_WO0301List.set(row, "orgCd", gv_orgCd);
		ds_WO0301List.set(row, "orgDesc", gv_orgNm);
		ds_WO0301List.set(row, "woTp", "WT01");
		ds_WO0301List.set(row, "woSts", "YR");
		ds_WO0301List.set(row, "woDiv", "WO0301");

		ds_WO0301List.set(row, "startYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
		ds_WO0301List.set(row, "endYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
		ds_WO0301List.set(row, "startTime", "00:00");
		ds_WO0301List.set(row, "endTime", "23:59");

		ds_WO0301List.set(row, "brokenStartYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
		ds_WO0301List.set(row, "brokenEndYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
		ds_WO0301List.set(row, "brokenStartTime", "00:00");
		ds_WO0301List.set(row, "brokenEndTime", "23:59");

		$(".editInput").removeAttr('disabled');
		$(".editBtn").removeAttr('disabled');
		$("#eqNoBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn, #applyBtn").show() ;
		fileAuth = "Y";
		v_saveDiv = "I";

	});

	/* To undo the work of the Menu. */
	$("#cancelBtnSave").click(function(){
		v_saveDiv = "U";
		gf_DataSetCancRow(ds_WO0301List) ;
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});


	//검색 부서 버튼이벤트
	$("#fuserBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			userId : $("#fUserId").val(),
			userNm : $("#fUserNm").val(),
			companyCd : gv_companyCd
		};

		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			$("#fUserId").val(data["userId"]);
        	$("#fUserNm").val(data["userNm"]);
		});
	});

	/* 작업  */
	$("#jobAddRowSave").click(function(){
		if (ds_WO0301List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			var row = gf_DataSetAddRow(ds_JobList) ;
			ds_JobList.set(row, "woNo", ds_WO0301List.get(CdRowNum, "woNo"));
			ds_JobList.set(row, "companyCd", ds_WO0301List.get(CdRowNum, "companyCd"));
			ds_JobList.set(row, "seqNo", (row+1)*10);
		}
	});

	/* Delete Row Item. */
	$("#jobDelRowSave").click(function(){
		if (ds_WO0301List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			ds_JobList.removeAtSelectedRows();
		}
	});
	/* Cancel Item. */
	$("#jobCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_JobList) ;
	});

	/* 인건비  */
	$("#craftAddRowSave").click(function(){
		if (ds_WO0301List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn1").attr("aria-expanded") == "false" ) {
				$("#toggleBtn1").trigger("click") ;
			}
			var row = gf_DataSetAddRow(ds_CraftList) ;
			ds_CraftList.set(row, "woNo", ds_WO0301List.get(CdRowNum, "woNo"));
			ds_CraftList.set(row, "companyCd", ds_WO0301List.get(CdRowNum, "companyCd"));
			ds_CraftList.set(row, "seqNo", (row+1)*10);
			if (ds_CraftList.size() === 1) {
				v_inOutDiv = "IN";
				ds_CraftList.set(row, "inOutDiv", "1");
				ds_CraftList.set(row, "workUserId", gv_userId);
				ds_CraftList.set(row, "workUserNm", gv_userNm);
				ds_CraftList.set(row, "workHour", ds_WO0301List.get(CdRowNum, "workMinuteDiff"));
			} else if (ds_CraftList.size() > 1) {
				v_inOutDiv = "IN";
				ds_CraftList.set(row, "inOutDiv", "1");
				ds_CraftList.set(row, "workHour", ds_CraftList.get(0, "workHour"));
				ds_CraftList.set(row, "userCost", ds_CraftList.get(0, "userCost"));

			}

		}
	});

	/* Delete Row Item. */
	$("#craftDelRowSave").click(function(){
		if (ds_WO0301List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			ds_CraftList.removeAtSelectedRows();
		}
	});
	/* Cancel Item. */
	$("#craftCancelBtnSave").click(function(){
		if (ds_WO0301List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			gf_DataSetCancRow(ds_CraftList) ;
		}
	});

	/* 자재비  */
	$("#materialAddRowSave").click(function(){
		if (ds_WO0301List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn2").attr("aria-expanded") == "false" ) {
				$("#toggleBtn2").trigger("click") ;
			}
			var row = gf_DataSetAddRow(ds_MaterialList) ;
			ds_MaterialList.set(row, "woNo", ds_WO0301List.get(CdRowNum, "woNo"));
			ds_MaterialList.set(row, "companyCd", ds_WO0301List.get(CdRowNum, "companyCd"));
			ds_MaterialList.set(row, "useQty", 0);
		}
	});

	/* 조치  */
	$("#resultAddRowSave").click(function(){
		if (ds_WO0301List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			var row = gf_DataSetAddRow(ds_ResultList) ;
			ds_ResultList.set(row, "woNo", ds_WO0301List.get(CdRowNum, "woNo"));
			ds_ResultList.set(row, "companyCd", ds_WO0301List.get(CdRowNum, "companyCd"));
		}

	});

	/* Delete Row Item. */
	$("#resultDelRowSave").click(function(){
		if (ds_WO0301List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			ds_ResultList.removeAtSelectedRows();
		}
	});
	/* Cancel Item. */
	$("#resultCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_ResultList) ;
	});


	/* Delete Row Item. */
	$("#materialDelRowSave").click(function(){
		if (ds_WO0301List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			ds_MaterialList.removeAtSelectedRows();
		}
	});
	/* Cancel Item. */
	$("#materialCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_MaterialList) ;
	});


	$("#btnfileAtchPop").click(function(){
		if(ds_WO0301List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}
		var pos = ds_WO0301List.getPosition();
		var param = {
					fileAttach : ds_WO0301List.get(pos, "fileAtchId")
					, saveYn : fileAuth	//권한에 따라 저장과 다운로드를 못하도록 설정함
				};
				gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
	});

	//상세정보 설비 버튼 이벤트
	$("#eqNoBtn").on("click",function(event){
		if(ds_WO0301List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_WO0301List.getPosition();
		var datas = {
			eqNo : ds_WO0301List.get(position,"eqNo")
		  , revNo : gv_revNo
		  , companyCd : gv_companyCd
		  , treeOrgCd : gv_treeOrgCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
        	ds_WO0301List.set(position, "eqNm", data["eqNm"]);
        	ds_WO0301List.set(position, "eqNo", data["eqNo"]);
        	ds_WO0301List.set(position, "eqLineNm", data["eqLineNm"]);
		});
	});


	//작업자 버튼 이벤트
	$("#workUserCdBtn").on("click",function(event){
		if(ds_WO0301List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_WO0301List.getPosition();
		var datas = {
			 userId : ds_WO0301List.get(position,"workUserId"),
			 companyCd : ds_WO0301List.get(position,"companyCd")
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			ds_WO0301List.set(position, "workUserId", data["userId"]);
        	ds_WO0301List.set(position, "workUserNm", data["userNm"]);
        	ds_WO0301List.set(position, "orgCd", data["orgCd"]);
			ds_WO0301List.set(position, "orgDesc", data["orgCdNm"]);
		});
	});
	//계획자 버튼 이벤트
	$("#planUserCdBtn").on("click",function(event){
		if(ds_WO0301List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_WO0301List.getPosition();
		var datas = {
			 userId : ds_WO0301List.get(position,"planUserId"),
			 companyCd : ds_WO0301List.get(position,"companyCd")
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			ds_WO0301List.set(position, "planUserId", data["userId"]);
			ds_WO0301List.set(position, "planUserDesc", data["userNm"]);
		});
	});

	//첫생산품 확인자 버튼 이벤트
	$("#chkUserCdBtn").on("click",function(event){
		if(ds_WO0301List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}
		event.preventDefault();

		var position = ds_WO0301List.getPosition();
		if(ds_WO0301List.get(position, "woDiv") == "WO0101") {
			gf_AlertMsg('bqs.err.noUpdateWorkReqStatus');
	        return false;
		}

		var datas = {
			companyCd : ds_WO0301List.get(position,"companyCd")
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			ds_WO0301List.set(position, "fstProdChkUserId", data["userId"]);
        	ds_WO0301List.set(position, "fstProdChkUserNm", data["userNm"]);
		});
	});

	$("#orgCdBtn").click(function(){
		if(ds_WO0301List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		var pos = ds_WO0301List.getPosition();
		if(pos < 0)
			return;

		event.preventDefault();
		var datas = {
			  orgCd : ds_WO0301List.get(pos, "orgCd")
			, orgNm : ds_WO0301List.get(pos, "orgDesc")
			, companyCd : ds_WO0301List.get(pos,"companyCd")
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			ds_WO0301List.set(pos, "orgCd", data["orgCd"]);
			ds_WO0301List.set(pos, "orgDesc", data["orgNm"]);
		});
	});

	$("#PlanOrgCdBtn").click(function(){
		if(ds_WO0301List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		var pos = ds_WO0301List.getPosition();
		if(pos < 0)
			return;

		var param = {
				  orgCd : ds_WO0301List.get(pos, "planOrgCd")
				, orgNm : ds_WO0301List.get(pos, "planOrgCdDesc")
				, companyCd : ds_WO0301List.get(pos,"companyCd")
		};
		gf_CommOrgPop(true, true, param, "f_PlanorgPopCallback");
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

	$("#wo0301ApprovalStatus").click(function(){
		var dutyNo = ds_WO0301List.get(CdRowNum, "woNo") ;

        datas = {
        	dutyNo : dutyNo,
        	userId : gv_userId,
        	companyCd : gv_companyCd,
        	apprTp : 'WOC'

        };
		var newWin = gf_PostOpen("/pw/jsp/common/popup/afStsPop.jsp", "afStsPop", "toolbar=no,scrollbars=no,width=900,height=500", datas, false     , true  , function(data){});
	});


	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		wo0301List.repaint();
	});


	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		wo0301List.repaint();
	});

	//문서 그리드 이벤트
	wo0301List.setEvents({
		body: {
			onExtendClick : function(obj){
            	 if(obj.key == "fileAtchId") {	//첨부파일
	   					var param = {
	  	   						fileAttach : obj.item.fileAtchId
	  	   						, saveYn : fileAuth	//권한에 따라 저장과 다운로드를 못하도록 설정함
	  	   					};
	  	   					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
            	}
            },
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				ds_JobList.clear();
				ds_CraftList.clear();
				ds_MaterialList.clear();
				ds_SymList.clear();
				ds_ResultList.clear();
				$("#stdNo, #stdNm").val("");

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
				tmpWoNo = obj.item.woNo;

				if(eqClsDiv == "EQ_PRCS") {
					CdRowNumPrcs = CdRowNum ;
				} else if(eqClsDiv == "EQ_TP") {
					CdRowNumTp = CdRowNum ;
				} else if(eqClsDiv == "EQ_LOC") {
					CdRowNumLoc = CdRowNum ;
				} else if(eqClsDiv == "EQ_MY") {
					CdRowNumMy = CdRowNum ;
				}

				if(obj.list[obj.dindex].fileAtchId != "") {
					$('#atchIcon').attr('class','far fa-save');
				}
				if(obj.list[obj.dindex].fileAtchId == "") {
					$('#atchIcon').attr('class','fab fa-sistrix');
				}

				cf_RetrieveJobList();
				cf_RetrieveCraftList();
				cf_RetrieveMaterialList();
				cf_RetrieveSymList();
				cf_RetrieveResultList();

				if (obj.dindex == -1) return ;
				if(obj.list[obj.dindex].woSts == 'BS' || obj.list[obj.dindex].woSts == 'CS' || obj.list[obj.dindex].woSts == 'YZ' || obj.list[obj.dindex].woSts == 'CX') {	// 작업상태가 계획결재, 작업결재, 작업완료 인 경우 수정 불가능
					$(".editInput").attr('disabled',true);
					$(".editBtn").attr('disabled',true);
					$("#eqNoBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn, #applyBtn").hide() ;
					fileAuth = "N";
				} else {

					$(".editInput").removeAttr('disabled');
					$(".editBtn").removeAttr('disabled');
					$("#eqNoBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn, #applyBtn").show() ;
					fileAuth = "Y";
				}

				if(obj.list[obj.dindex].woDiv == 'WO0101' && obj.list[obj.dindex].reqTp == "20" ) {
					if(obj.list[obj.dindex].woSts != 'CA' && obj.list[obj.dindex].woSts != 'CZ' && obj.list[obj.dindex].woSts != 'YR') {
						$("#wo0301ApprovalStatus").show();
					} else {
						$("#wo0301ApprovalStatus").hide();
					}
				} else {
					if(obj.list[obj.dindex].woSts != 'CA' && obj.list[obj.dindex].woSts != 'CZ') {
						$("#wo0301ApprovalStatus").show();
					} else {
						$("#wo0301ApprovalStatus").hide();
					}
				}

				if(obj.list[obj.dindex].woSts == 'CA') {
					$("#wo0301WorkCancel").show();
				}

				$("#fstProdChk").removeAttr("disabled");
				if(obj.list[obj.dindex].woDiv == 'WO0101'){
					$("#wo0301WorkReq").text("작업요청서");
					$("#wo0301WorkReq").show();
					$("#fstProdChk").attr("disabled", true);
				}else if(obj.list[obj.dindex].woDiv == 'wo0301'){
					$("#wo0301WorkReq").text("작업계획서");
					$("#wo0301WorkReq").hide();
				}else if(obj.list[obj.dindex].woDiv == 'WO0301'){
					$("#wo0301WorkReq").text("작업결과서");
					$("#wo0301WorkReq").hide();
				}else if(obj.list[obj.dindex].woDiv == 'MT0201'){
					$("#wo0301WorkReq").text("예방정비");
					$("#wo0301WorkReq").show();
				}else if(obj.list[obj.dindex].woDiv == 'MT0401'){
					$("#wo0301WorkReq").text("UBM");
					$("#wo0301WorkReq").show();
				}else if(obj.list[obj.dindex].woDiv == 'IN0601'){
					$("#wo0301WorkReq").text("이상점검");
					$("#wo0301WorkReq").show();
				}

				if(obj.list[obj.dindex].minuteDiff >= 20) {
					$("#workDelayCmmnt").removeAttr("disabled");
					$("#workDelayCmmnt").css("background", "rgb(220, 240, 248)");
				} else {
					$("#workDelayCmmnt").attr('disabled',true);
					$("#workDelayCmmnt").css("background", "rgb(238, 238, 238)");
				}

	    	}
		}
	});

	//작업 그리드 이벤트
	jobList.setEvents({
		body: {
			onExtendClick : function(obj){
            	 if(obj.key == "eqNo") {	//설비 팝업
            		 var datas = {
		  				  revNo : gv_revNo
		  				, treeOrgCd : gv_treeOrgCd
		  				, companyCd : gv_companyCd
  	        		};
  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
  	        			ds_JobList.set(obj.dindex, "eqNm", data.eqNm);
  	        			ds_JobList.set(obj.dindex, "eqNo", data.eqNo);
  	        		});
              	}
            },
		}
	});

	//인건비 그리드 이벤트
	craftList.setEvents({
		body: {
			onExtendClick : function(obj){
				if(obj.key == "workUserNm") {	// 인력,업체 코드
					var datas = {
						companyCd : gv_companyCd
					};
					if(v_inOutDiv == "IN") {
						var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
							var dupleChk = "Y";
							for(var i = 0; i < ds_CraftList.size(); i++ ) {
								if(i != ds_CraftList.getPosition()){
									if(ds_CraftList.get(i, "workUserId") == data.userId) {
		  	        					dupleChk = "N";
		  	        					gf_AlertMsg("이미 작업자가 존재합니다.");
		  	        					break;
		  	        				}

								}
	  	        			}
							if(dupleChk == "Y") {
		  	        			ds_CraftList.set(obj.dindex, "workUserId", data.userId);
								ds_CraftList.set(obj.dindex, "workUserNm", data.userNm);
							}

						});
					} else if(v_inOutDiv == "OUT") {
						var newWin = gf_PostOpen("/pw/jsp/common/popup/tradePop.jsp", "tradePop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
							var dupleChk = "Y";
							for(var i = 0; i < ds_CraftList.size(); i++ ) {
								if(i != ds_CraftList.getPosition()){
		  	        				if(ds_CraftList.get(i, "workUserId") == data.tradeCd) {
		  	        					dupleChk = "N";
		  	        					gf_AlertMsg("이미 해당 업체가 존재합니다.");
		  	        					break;
		  	        				}
	  	        				}
	  	        			}
	  	        			if(dupleChk == "Y") {
		  	        			ds_CraftList.set(obj.dindex, "workUserId", data.tradeCd);
								ds_CraftList.set(obj.dindex, "workUserNm", data.tradeNm);
	  	        			}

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

					ds_CraftList.set(obj.dindex, "workUserId", null);
					ds_CraftList.set(obj.dindex, "workUserNm", null);
					ds_CraftList.set(obj.dindex, "userCost", 0);
					ds_CraftList.set(obj.dindex, "workHour", 0);

				}
				if(obj.key == "workHour") {
					if(obj.item.inOutDiv == "1") {	// 사내인경우
						ds_CraftList.set(obj.dindex, "userCost", Number(obj.item.workHour) * 400 );
					}
				}
			},
			onRowChanged: function(obj){
			$("#userCost").attr('disabled',true);
				if(obj.list[obj.dindex].inOutDiv == "1") {	// 사내인경우
					v_inOutDiv = "IN" ;
				} else if(obj.list[obj.dindex].inOutDiv == "2") {	// 사외인경우
					v_inOutDiv = "OUT" ;
				} else v_inOutDiv = "" ;
			}
		}
	});

	//자재비 그리드 이벤트
	materialList.setEvents({
		body: {
			onExtendClick : function(obj){
				if(obj.key == "partCd") {	//설비 팝업

					var orginData = [] ;
					var cnt = ds_MaterialList.size() ;

					for( var i = 0; i < cnt - 1; i++ ) {
						orginData.push(ds_MaterialList.getAllData()[i].partCd) ;
					}

					var datas = {
						  orginData : orginData
						, companyCd : gv_companyCd
					};
					var newWin = gf_PostOpen("/pw/jsp/common/popup/materialPop.jsp", "materialPop", "toolbar=no,scrollbars=no,width=1400,height=660", datas, false, true, function(data){

						var sindex = obj.dindex ;
						var rowLength = data.length ;

						for( var i = 0 ; i < rowLength; i++ ) {
							ds_MaterialList.set(sindex, "partCd", data[i].partCd);
							ds_MaterialList.set(sindex, "partNm", data[i].partNm);
							ds_MaterialList.set(sindex, "unitCd", data[i].unitCd);
							ds_MaterialList.set(sindex, "unitCost", data[i].unitCost);
							ds_MaterialList.set(sindex, "amount", ds_MaterialList.getAllData()[obj.dindex].useQty * data[i].unitCost);

							if(i < rowLength - 1) {
								var row = gf_DataSetAddRow(ds_MaterialList) ;
								ds_MaterialList.set(row, "woNo", ds_WO0301List.get(CdRowNum, "woNo"));
								ds_MaterialList.set(row, "companyCd", ds_WO0301List.get(CdRowNum, "companyCd"));
								ds_MaterialList.set(row, "useQty", 1);
								sindex = sindex + 1 ;
							}
						}
					});
				}
			},
			onDataChanged: function(obj){
				if(obj.key == "useQty" || obj.key == "unitCost") {
					ds_MaterialList.set(obj.dindex, "amount", ds_MaterialList.get(obj.dindex,"useQty") * ds_MaterialList.get(obj.dindex,"unitCost"));

				}
			},
			onRowChanged: function(obj){
			}
		}
	});

	//현상 그리드 이벤트
	symList.setEvents({
		body: {
			onExtendClick : function(obj){
            	 if(obj.key == "symptmDesc") {	//설비 팝업
					var datas = {
  	        		};
  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/co0501Pop.jsp", "symptmPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
  	        			ds_SymList.set(obj.dindex, "symptmCd", data.actCd);
  	        			ds_SymList.set(obj.dindex, "symptmDesc", data.actNm);
  	        		});
              	}
            },
            onRowChanged: function(obj){
            	SymptmRowNum = obj.dindex ;
            }
		}
	});

	//조치 그리드 이벤트
	resultList.setEvents({
		body: {
			onExtendClick : function(obj){
				if(obj.key == "symptmDesc") {	//설비 팝업
					var datas = {
  	        		};
  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/co0501Pop.jsp", "symptmPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
  	        			ds_ResultList.set(obj.dindex, "symptmCd", data.actCd);
  	        			ds_ResultList.set(obj.dindex, "symptmDesc", data.actNm);
  	        		});
              	}
				if(obj.key == "failDesc") {	//원인 팝업
					if(ds_ResultList.get(obj.dindex, "symptmCd")!= "") {	// [결과상세]탭의 설비번호 선택 여부 확인(설비번호 선택 시 같이 넘어온 설비종류 데이터를 비교)
						var datas = {
							prntActCd : ds_ResultList.get(obj.dindex, "symptmCd")
	  	        		};
	  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/co0502Pop.jsp", "causePop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
	  	        			ds_ResultList.set(obj.dindex, "failCd", data.actCd);
	  	        			ds_ResultList.set(obj.dindex, "failDesc", data.actNm);
	  	        		});
  	        		} else {
  	        			gf_AlertMsg('선택된 현상이 없습니다.') ;
  	        		}
              	}

              	if(obj.key == "reprDesc") {	//조치 팝업
              		if(ds_ResultList.get(obj.dindex, "failCd")!= "") {	// [결과상세]탭의 설비번호 선택 여부 확인(설비번호 선택 시 같이 넘어온 설비종류 데이터를 비교)
						var datas = {
							prntActCd : ds_ResultList.get(obj.dindex, "failCd")
	  	        		};
	  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/co0503Pop.jsp", "causePop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
	  	        			ds_ResultList.set(obj.dindex, "reprCd", data.actCd);
	  	        			ds_ResultList.set(obj.dindex, "reprDesc", data.actNm);
	  	        			ds_WO0301List.set(ds_WO0301List.getPosition(), "woNm", ds_ResultList.get(obj.dindex, "workRegionCd") + " " + ds_ResultList.get(obj.dindex, "reprDesc"));
	  	        		});
  	        		} else {
  	        			gf_AlertMsg('선택된 원인이 없습니다.') ;
  	        		}
              	}
            },
            onDataChanged: function(obj){
            	if(obj.key == "workRegionCd") {	//조치 팝업
            		ds_WO0301List.set(ds_WO0301List.getPosition(), "woNm", ds_ResultList.get(obj.dindex, "workRegionCd") + " " + ds_ResultList.get(obj.dindex, "reprDesc") + "[" + ds_ResultList.get(obj.dindex, "reprCd") + "]");
            	}

            }
		}
	});

	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {
			eqClsDiv = "EQ_PRCS";
			ds_WO0301List.setAllData(ds_WO0301PrcsList.getAllData());
			ds_WO0301List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_WO0301List.setAllData(ds_WO0301TpList.getAllData());
			ds_WO0301List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_WO0301List.setAllData(ds_WO0301LocList.getAllData());
			ds_WO0301List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_WO0301List.setAllData(ds_WO0301MyList.getAllData());
			ds_WO0301List.setPosition(CdRowNumMy);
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

	//작업표준서 검색버튼
	$("#stdNoBtn").on("click",function(event){
		if(ds_WO0301List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}
		event.preventDefault();

		var position = ds_WO0301List.getPosition();
		var datas = {
			companyCd : gv_companyCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/stdNoPop.jsp", "stdNoPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
			$("#stdNo").val(data["stdNo"]);
        	$("#stdNm").val(data["stdNm"]);
		});
	});

	//작업표준 적용버튼 이벤트
	$("#applyBtn").on("click", function(event){
		if(ds_WO0301List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		cf_ApplyStd();
	});

}

function f_PlanorgPopCallback(ds_SelOrgList){
	var pos = ds_WO0301List.getPosition();
	ds_WO0301List.set(pos, "planOrgCd", ds_SelOrgList.orgCd);
	ds_WO0301List.set(pos, "planOrgCdDesc", ds_SelOrgList.orgNm);
}
/**
* @class Grid Attach File Popup Callback
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_gridFilePopCallback(ds_FileAttach){
	var rowPos = ds_WO0301List.getPosition() ;
	if(ds_FileAttach.get(0,"fileCount") == 0) {		//파일수가 없을경우 fileAtchId 초기화
		$("#atchIcon").attr('class', 'fab fa-sistrix') ;
		ds_WO0301List.set(rowPos, "fileAtchId", "");
	} else {
		$("#atchIcon").attr('class', 'fas fa-save') ;
		ds_WO0301List.set(rowPos, "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
	}
	if(ds_FileAttach.get(0,"fileModify") == "Y") {		//파일을 수정했을 경우
		if(ds_WO0301List._rows[rowPos]._rowStatus == "NORMAL") {
			ds_WO0301List._rows[rowPos]._rowStatus = "UPDATE" ;
		}
	}
}

/**
* @class When Form Onload - Form Init
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
	//System Code
	gf_GetCommCds("SYSCD",  ds_SysCd);
	//Sub System Code
	gf_GetCommCds("bpls",  ds_SubSysCd);

	gf_GetCommCds("WO_TP",  ds_WoTpCdDs);
	gf_GetCommCds("WO_TP",  ds_fWoTpCdDs);

	gf_GetCommCds("WO_GRD",  ds_WoGrdCdDs, function(){
		ds_WoGrdCdDs.insert(0, {
			   code: "",
			   value : ""
		    });
		});

	gf_GetCommCds("PRIOR_CD",  ds_PriorCdDs,  function(){
		ds_PriorCdDs.insert(0, {
		   code: "",
		   value : ""
	    });
	});

	gf_GetCommCds("OCCPT_CD",  ds_occptCdDs,  function(){
		ds_occptCdDs.insert(0, {
		   code: "",
		   value : ""
	    });
	});


	gf_GetCommCds("WO_STS",  ds_fWoStsCdDs, function(){
		ds_fWoStsCdDs.filter("refCd1=='W'") ;
	});

	gf_GetCommCds("WO_STS",  ds_woStsCdDs, function(){
		ds_woStsCdDs.filter("refCd1=='W'") ;
		ds_woStsCdDs.insert(0, {
			   code: "",
			   value : ""
	    });
	});
	gf_GetCommCds("WO_STS",  ds_woStsCdDs, function(){
		ds_woStsCdDs.filter("refCd1=='W'") ;
		ds_woStsCdDs.insert(0, {
			   code: "",
			   value : ""
	    });
	});

	gf_GetCommCds("CHK_RSLT",  ds_ChkRsltCd, function(){
		ds_ChkRsltCd.insert(0, {
			   code: "",
			   value : ""
	    });
	});

	gf_GetCommCds("IN_OUT",  ds_InOutDiv);
	gf_GetCommCds("WO_DIV",  ds_WoDivCd);

	gf_GetCommCds("REPAIR_TP",  ds_fRepairTp);
	gf_GetCommCds("REPAIR_TP",  ds_repairTp, function(){
		ds_repairTp.insert(0, {
			   code: "",
			   value : ""
	    });
	});

	gf_GetCommCds("REQ_TP",  ds_reqTp, function(){
		ds_reqTp.insert(0, {
			   code: "",
			   value : ""
	    });
	});

	gf_GetCommCds("DELAY_REASON",  ds_delayReason, function(){
		ds_delayReason.insert(0, {
			   code: "",
			   value : ""
	    });
	});

	//$("#fWoSts").val("CA");
	$('#fWoSts').multipleSelect({width: 200});
	$('#fWoTp').multipleSelect({width: 200});
	$('#fRepairTp').multipleSelect({width: 200});


	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	cf_RetrieveWO0301Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

/*
	$('#planStartTimeGrp').datetimepicker({
		format: 'HH:mm'
    });
	$('#planEndTimeGrp').datetimepicker({
		format: 'HH:mm'
	});
	$('#startTimeGrp').datetimepicker({
		format: 'HH:mm'
    });
	$('#endTimeGrp').datetimepicker({
		format: 'HH:mm'
	});
	$('#brokenStartTimeGrp').datetimepicker({
		format: 'HH:mm'
    });
	$('#brokenEndTimeGrp').datetimepicker({
		format: 'HH:mm'
	});
*/
	$('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');
	$('#tabs-3').attr('class','tab-pane');

	//대쉬보드 작업정보(작업진행중에서 이동할때)
	if(v_woSts != '' && v_orgCd != ''){
		if(v_woSts == "YZ") {
			$("#fStartYmd").val(ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));
			$("#fEndYmd").val(ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));
		}
		$("#fWoNo").val(v_woNo);
		$("#fWoSts").val(v_woSts.split(","));

		$('#fWoSts').multipleSelect({width: 200});

	} else {
		if(v_woNo == ''){
			$("#fStartYmd").val(ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));
			$("#fEndYmd").val(ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));
		}
	}
	cf_RetrieveWO0301List();

}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveWO0301Tree(){
	ds_WO0301List.clear();
	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_WO0301List
	                , funcName : cf_RetrieveWO0301ListToTree
	                , root : ""
	                  }
	cf_treeRender(treeParams);


	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_WO0301List
	                , funcName : cf_RetrieveWO0301ListToTree
	                , root : ""
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);
}


/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveWO0301List(){
	retrieveDiv = "FORM";
	clsCd = "";
	var fWoSts = gf_MultiSelectParam($("#fWoSts").val());
	var fWoTp = gf_MultiSelectParam($("#fWoTp").val());
	var fRepairTp = gf_MultiSelectParam($("#fRepairTp").val());

	var params = {
			revNo     : gv_revNo,
			companyCd : gv_companyCd,
			userId    : gv_userId,
			fWoNo     : $("#fWoNo").val(),
			fWoNm     : $("#fWoNm").val(),
			feqNo     : $("#feqNo").val(),
			feqNoDesc : $("#feqNoDesc").val(),
			fWoTp     : fWoTp,
			fWoSts    : fWoSts,
			fUserId   : $("#fUserId").val(),
			fOrgCd    : v_orgCd,
			fStartYmd : $("#fStartYmd").val(),
			fEndYmd   : $("#fEndYmd").val(),
			fRepairTp : fRepairTp,
			pwoNo     : v_woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/wo/retrieveWO0301List.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveWO0301ListToTree(){
	retrieveDiv = "TREE";

	if (clsCd == 'N') return ;

	var params = {
			revNo     : gv_revNo,
			companyCd : gv_companyCd,
			eqNo      : clsCd,
			eqClsDiv  : eqClsDiv,
			clsCdOne  : clsCdOne,				//Tree 클릭했을떄의 설비번호
			fStartYmd : $("#fStartYmd").val(),
			fEndYmd   : $("#fEndYmd").val(),
			userId    : gv_userId
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/wo/retrieveWO0301ListToTree.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveJobList(){

	var woNo="";
	if(ds_WO0301List.get(CdRowNum, "woNo")!=null)
	{
		woNo=ds_WO0301List.get(CdRowNum, "woNo");
		companyCd=ds_WO0301List.get(CdRowNum, "companyCd");
	}

	var params = {
			revNo : gv_revNo,
			companyCd : companyCd,
			woNo : woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WOJOB", "/pw/wo/retrieveWoRJobList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveCraftList(){

	var woNo="";
	if(ds_WO0301List.get(CdRowNum, "woNo")!=null)
	{
		woNo = ds_WO0301List.get(CdRowNum, "woNo");
		companyCd = ds_WO0301List.get(CdRowNum, "companyCd");
	}

	var params = {
			revNo : gv_revNo,
			companyCd : companyCd,
			woNo : woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WOCRAFT", "/pw/wo/retrieveWoRCraftList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveMaterialList(){

	var woNo="";
	if(ds_WO0301List.get(CdRowNum, "woNo")!=null)
	{
		woNo = ds_WO0301List.get(CdRowNum, "woNo");
		companyCd = ds_WO0301List.get(CdRowNum, "companyCd");
	}

	var params = {
			revNo : gv_revNo,
			companyCd : companyCd,
			woNo : woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WOMATERIAL", "/pw/wo/retrieveWoRMaterialList.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveSymList(){

	var woNo="";
	if(ds_WO0301List.get(CdRowNum, "woNo")!=null)
	{
		woNo = ds_WO0301List.get(CdRowNum, "woNo");
		companyCd = ds_WO0301List.get(CdRowNum, "companyCd");
	}

	var params = {
			revNo : gv_revNo,
			companyCd : companyCd,
			woNo : woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WOSYM", "/pw/wo/retrieveWoSymList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveResultList(){

	var woNo="";
	if(ds_WO0301List.get(CdRowNum, "woNo")!=null)
	{
		woNo=ds_WO0301List.get(CdRowNum, "woNo");
		companyCd = ds_WO0301List.get(CdRowNum, "companyCd");
	}

	var params = {
			revNo : gv_revNo,
			companyCd : companyCd,
			woNo : woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WORESULT", "/pw/wo/retrieveWoResultList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Menu for storing.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveWO0301(){

	if(!ds_WO0301List.isUpdate()&& !ds_JobList.isUpdate() && !ds_CraftList.isUpdate() && !ds_MaterialList.isUpdate() && !ds_SymList.isUpdate()&&!ds_ResultList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}
	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('wo0301List,jobList,craftList,materialList,symList,resultList')) {
		return false ;
	}

	var fileAtchId = ds_WO0301List.get(CdRowNum, "fileAtchId");
	var params = {
			fileAtchId:fileAtchId
	};
	var dataSets = {
			ds_WO0301List : ds_WO0301List.getAllData("U")
			,ds_JobList : ds_JobList.getAllData("U")
			,ds_CraftList : ds_CraftList.getAllData("U")
			,ds_MaterialList : ds_MaterialList.getAllData("U")
			,ds_SymList : ds_SymList.getAllData("U")
			,ds_ResultList : ds_ResultList.getAllData("U")
	};

	if(v_saveDiv == "I") {
		v_GetPisition = 0;
		v_saveDiv = "U";
	} else {
		v_GetPisition = ds_WO0301List.getPosition() ;
	}
	v_key = ds_WO0301List.get(CdRowNum, "woNo") ;

	gf_Transaction("SAVE_WOP_FORM", "/pw/wo/saveWO0301.xpl", params, dataSets, "f_Callback", true);
}

//결재
function cf_ApprWO0301(){
	var selectRows = ds_WO0301List.getSelectedRows();

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ApprChk('wo0301List',selectRows)) {
		return false ;
	}

	event.preventDefault();
	var ds_ReqList = new DataSet(["companyCd", "apprNo", "apprSts", "title", "appYmd", "appUser", "apprTp", "dutyNo", "cmmnt", "userId", "orgCd", "eqNo", "reqNo", "compTime", "actionDetail"]);
	var validMsg ;
	ds_ReqList.clearData() ;

	if( ds_WO0301List.getSelectedRows().length === 0  ){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
	} else {
		var msg = "";
		var row = 0 ;

		for (var i = 0; i < selectRows.length; i++) {
			row = i + 1 ;
			if ( ds_WO0301List.get(selectRows[i],"woDiv") == "WO0101" ){
				if ( ds_WO0301List.get(selectRows[i],"woSts") == "YR" ){
					if (ds_WO0301List.get(selectRows[i],"orgCd") != gv_orgCd){
						msg = msg + '[결재요청불가] - 로그인자 부서와 작업자부서가 다름니다.] [' + ds_WO0301List.get(selectRows[i],"woStsNm") + '] [' + ds_WO0301List.get(selectRows[i],"woNo") + '] \n' ;
					}
				} else {
					// POM에서 요청한 내용중 계획서를 거치지 않고 즉시조치하는 경우만 요청자확인완료를 해야 결재가능
					if(ds_WO0301List.get(selectRows[i],"reqTp") == "20" && ds_WO0301List.get(selectRows[i],"planUserId") == "") {
						msg = msg + '[결재요청불가] - '  + ds_WO0301List.get(selectRows[i],"woStsNm") + ' 입니다 [' + ds_WO0301List.get(selectRows[i],"woNo") + '] \n' ;
					}
				}
			} else {
				if ( ds_WO0301List.get(selectRows[i],"woSts") == "YR" ){
					if (ds_WO0301List.get(selectRows[i],"orgCd") != gv_orgCd){
						msg = msg + '[결재요청불가] - 로그인자 부서와 작업자부서가 다름니다.] [' + ds_WO0301List.get(selectRows[i],"woStsNm") + '] [' + ds_WO0301List.get(selectRows[i],"woNo") + '] \n' ;
					}
				} else {
					msg = msg + '[결재요청불가] - '  + ds_WO0301List.get(selectRows[i],"woStsNm") + ' 입니다] [' + ds_WO0301List.get(selectRows[i],"woNo") + '] \n' ;
				}
			}

			if ( ds_WO0301List.get(selectRows[i],"resultCnt") == "0" ){
				msg = msg + '[결재요청불가] - 조치결과가 입력되지 않았습니다. [W/O No : ' + ds_WO0301List.get(selectRows[i],"woNo") + '] \n' ;
			}

    	}
    	if (msg != "") {
    		gf_AlertMsg(msg);
    		return false ;
    	}

 		for (var k = 0; k < selectRows.length; k++) {
 			v_key = ds_WO0301List.get(selectRows[k], "woNo") ;
	    	dutyNo = ds_WO0301List.get(selectRows[k], "woNo") ;
	    	companyCd = ds_WO0301List.get(selectRows[k], "companyCd") ;
	    	eqNo = ds_WO0301List.get(selectRows[k], "eqNo") ;
	    	apprTp = "WOC" ;
	    	title = ds_WO0301List.get(selectRows[k], "woNm") ;
	    	cmmnt = ds_WO0301List.get(selectRows[k], "workDesc") ;
	    	reqNo = ds_WO0301List.get(selectRows[k], "reqNo");
	    	compTime = ds_WO0301List.get(selectRows[k], "endYmd") + " " + ds_WO0301List.get(selectRows[k], "endTime");
	    	actionDetail = ds_WO0301List.get(selectRows[k], "woNm");

	    	var apprRow = gf_DataSetAddRow(ds_ReqList) ;

			ds_ReqList.set(apprRow, "apprNo", "");			//결재번호
			ds_ReqList.set(apprRow, "companyCd", companyCd);	// 회사코드
			ds_ReqList.set(apprRow, "apprSts", "APP01");	//결재상태
			ds_ReqList.set(apprRow, "title", title);		//제목
			ds_ReqList.set(apprRow, "appYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));		//결재일자
			ds_ReqList.set(apprRow, "appUser", gv_userNm);		//기안자
			ds_ReqList.set(apprRow, "dutyNo", dutyNo);		//문서번호
			ds_ReqList.set(apprRow, "apprTp", apprTp);
			ds_ReqList.set(apprRow, "cmmnt", cmmnt);
			ds_ReqList.set(apprRow, "userId", gv_userId);
			ds_ReqList.set(apprRow, "orgCd", gv_orgCd);
			ds_ReqList.set(apprRow, "cmmnt", cmmnt);
			ds_ReqList.set(apprRow, "eqNo", eqNo);
			ds_ReqList.set(apprRow, "reqNo", reqNo);
			ds_ReqList.set(apprRow, "compTime", compTime);
			ds_ReqList.set(apprRow, "actionDetail", actionDetail);

        }
        datas = ds_ReqList.getAllData() ;
		var newWin = gf_PostOpen("/pw/jsp/common/popup/afReqPop.jsp", "afReqPop", "toolbar=no,scrollbars=no,width=900,height=940", datas, false     , true  , function(data){
 		      gf_ToastMsg("결재요청이 완료되었습니다.", 'primary', 'N') ;
		});
	}
}

/**
* @class Menu for storing.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_WoCancelWO0301(){

	var woNo = ds_WO0301List.get(CdRowNum, "woNo");
	var companyCd = ds_WO0301List.get(CdRowNum, "companyCd");

	var params = {
		  woNo : woNo
		, companyCd : companyCd
	};
	var row = gf_DataSetAddRow(ds_WoCancel) ;
	ds_WoCancel.set(row, "woNo", woNo);
	ds_WoCancel.set(row, "companyCd", companyCd);
	ds_WoCancel.set(row, "woSts", "CX");
	var dataSets = {
			ds_WoCancel : ds_WoCancel.getAllData("U")
	};

	v_key = ds_WO0301List.get(CdRowNum, "woNo") ;

	gf_Transaction("SAVE_WO_CANCEL", "/pw/wo/saveWoCancelWO0301.xpl", params, dataSets, "f_Callback", true);
}


function cf_wo0301Print(){
	var selectRows = ds_WO0301List.getSelectedRows();
	var param = "";

	if(ds_WO0301List.getSelectedRows().length === 0){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		return;
	} else {
		for(var i = 0; i < selectRows.length; i++){
			param = param + ds_WO0301List.get(selectRows[i],"woNo") + ',';
		}
	}

	var url = gv_ContextPath + "/pw/jsp/common/report/wo/wo0301Print.jsp" + "?woNo=" + param + "&revNo=" + gv_revNo + "&stageDiv=" + gv_stageDiv;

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

function cf_ResultCancelWO0301(){
	var rows;
	var params = {};
	var row ;
	var woNo ;
	var woNm ;
	var reqNo ;
	rows = ds_WO0301List.getPosition();
	if(ds_WO0301List.get(rows, "workCancelDesc") == "") {
		gf_ToastMsg('작업취소사유를 입력하십시요', 'danger', 'N') ;
		return;
	}

  	woNo = ds_WO0301List.get(rows, "woNo");
  	woNm = ds_WO0301List.get(rows, "woNm");
  	reqNo = ds_WO0301List.get(rows, "reqNo");
    row = gf_DataSetAddRow(ds_ResultCancel) ;
    ds_ResultCancel.set(row, "woNo", woNo);
    ds_ResultCancel.set(row, "woSts", "CX");
    ds_ResultCancel.set(row, "returnUserId", gv_userId);
    ds_ResultCancel.set(row, "plantCode", gv_plantCd);
    ds_ResultCancel.set(row, "factoryCode", gv_factoryCd);
    ds_ResultCancel.set(row, "workCancelDesc", ds_WO0301List.get(rows, "workCancelDesc"));
    ds_ResultCancel.set(row, "companyCd", ds_WO0301List.get(rows, "companyCd"));
    ds_ResultCancel.set(row, "woNm", woNm);
    ds_ResultCancel.set(row, "reqNo", reqNo);
    ds_ResultCancel.set(row, "timeStamp", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));

  	var dataSets = {
   	    ds_ResultCancel : ds_ResultCancel.getAllData("A")
  	};

   	gf_Transaction("SAVE_RESULT_CANCEL", "/pw/wo/saveWoCancelWO0301.xpl", params, dataSets, "f_Callback", true);


}


/**
* @class Transaction Callback Function
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_EQ_LIST" :
	  		ds_JobList.clear();
			ds_CraftList.clear();
			ds_MaterialList.clear();
			ds_SymList.clear();
			ds_ResultList.clear();
	  		//넘겨온 param값 다시 초기화
	  		v_orgCd = '';
	  		v_woNo  = '';
	  		v_woSts  = '';
	  		ds_WO0301List.setAllData(resultData.ds_WO0301List);
	  		if(eqClsDiv == "EQ_PRCS") {
	  			ds_WO0301PrcsList.setAllData(resultData.ds_WO0301List);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_WO0301TpList.setAllData(resultData.ds_WO0301List);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_WO0301LocList.setAllData(resultData.ds_WO0301List);
	  		} else if(eqClsDiv == "EQ_MY") {
	  			ds_WO0301MyList.setAllData(resultData.ds_WO0301List);
	  		}
	  		gf_SetSort(wo0301List) ;
	  		if (ds_WO0301List.size() > 0) {
	  			var findRow = ds_WO0301List.find("woNo", v_key);
				if (findRow == -1) {
					ds_WO0301List.setPosition(0);
				} else {
					ds_WO0301List.setPosition(findRow);
				}
				$("#wo0301WorkPlan").show();
				$("#wo0301WorkReq").show();
	  		} else {
				$("#wo0301WorkPlan").hide();
				$("#wo0301WorkReq").hide();
	        }

			break;
	  	case "RETRIEVE_WOJOB" :
	  		ds_JobList.setAllData(resultData.ds_JobList);
	  		gf_SetSort(jobList) ;
			break;
	  	case "RETRIEVE_WOCRAFT" :
	  		ds_CraftList.setAllData(resultData.ds_CraftList);
	  		gf_SetSort(craftList) ;
	  		if (ds_CraftList.size() == 0) {
	  			$("#craftAddRowSave").trigger("click");
	  		}
			break;
	  	case "RETRIEVE_WOMATERIAL" :
	  		ds_MaterialList.setAllData(resultData.ds_MaterialList);
	  		gf_SetSort(materialList) ;

			break;
	  	case "RETRIEVE_WOSYM" :
	  		ds_SymList.setAllData(resultData.ds_SymList);
	  		if(ds_SymList.size() > 0){
	  			ds_SymList.setPosition(0);
	  		}
	  		gf_SetSort(symList) ;
			break;
	  	case "RETRIEVE_WORESULT" :
	  		ds_ResultList.setAllData(resultData.ds_ResultList);
	  		gf_SetSort(resultList) ;
			break;
	  	case "SAVE_WO_CANCEL" :
	  		ds_WoCancel.clear() ;
	  		if(retrieveDiv == "FORM") {
				cf_RetrieveWO0301List();
			} else {
				cf_RetrieveWO0301ListToTree();
			}
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	case "SAVE_WOP_FORM" :
	  		//ds_PrcsTree.setAllData(resultData.ds_PrcsTree);
	  		ds_WO0301List.apply();
			ds_JobList.apply();
			ds_CraftList.apply();
			ds_MaterialList.apply();
			ds_SymList.apply();
			ds_ResultList.apply();
			if(retrieveDiv == "FORM") {
				cf_RetrieveWO0301List();
			} else {
				cf_RetrieveWO0301ListToTree();
			}

		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	case "SAVE_RESULT_CANCEL" :
	  		break;
	  	case "SELECT_STDNO_DATA2":
			ds_JobList.setAllData(resultData.ds_StNoListGrid2);
			for (var i = 0, length = ds_JobList.size(); i < length; i++) {
				ds_JobList.set(i, "woNo", tmpWoNo);

				ds_JobList.view()[i].setStatus("INSERT");
			}
			var wo0301ListSubJobSize = ds_JobList.size();
			if ( wo0301ListSubJobSize > 0){
				ds_JobList.setPosition(0);
			}
			break;
		case "SELECT_STDNO_DATA3":
			ds_CraftList.setAllData(resultData.ds_StNoListGrid3);
			for (var i = 0, length = ds_CraftList.size(); i < length; i++) {
				ds_CraftList.set(i, "woNo", tmpWoNo);

				ds_CraftList.view()[i].setStatus("INSERT");
			}
			var wo0301ListSubCraftSize = ds_CraftList.size();
			if ( wo0301ListSubCraftSize > 0){
				ds_CraftList.setPosition(0);
			}
			break;
		case "SELECT_STDNO_DATA4":
			ds_MaterialList.setAllData(resultData.ds_StNoListGrid4);
			for (var i = 0, length = ds_MaterialList.size(); i < length; i++) {
				ds_MaterialList.set(i, "woNo", tmpWoNo);

				ds_MaterialList.view()[i].setStatus("INSERT");
			}
			var wo0301ListSubCraftSize = ds_MaterialList.size();
			if ( wo0301ListSubCraftSize > 0){
				ds_MaterialList.setPosition(0);
			}
			break;
		case "SAVE_COST_CENTER":
			cf_ApprWO0301();
			break;
	  	default :
	  		break;
	  }
}
function cf_dataCheck(){
	var msg = [] ;
	var row = 0 ;
	var k = 0 ;

	for (var i = 0, length = ds_WO0301List.size(); i < length; i++) {
		row = i + 1;
		if (ds_WO0301List.getStatus(i) === 'NORMAL' || ds_WO0301List.getStatus(i) === 'DELETE') continue;

		//일자/시간 체크
		var startYmd = ds_WO0301List.get(i, "startYmd") ;				//결과작업시작일자
		var endYmd = ds_WO0301List.get(i, "endYmd") ;					//결과작업종료일자

		var rtnMsg = gf_valid2Date(startYmd, endYmd) ;
		if (rtnMsg != "" ){
			msg[k] = '결과작업 ' + rtnMsg + ' [행 : ' + row + ']';
			k++;
			continue;												//일자에서  오류가 나면 시간은 체크할 필요 없음 ********** 추가 Validation 체크시 윗쪽에 스크립트 작성할 것
		}

		rtnMsg = "" ;
		var startTime = ds_WO0301List.get(i, "startTime") ;			//결과작업시작시간
		var endTime = ds_WO0301List.get(i, "endTime") ;				//결과작업종료시간

		if(startTime != "" &&  endTime !="") {						//시간이 둘다 널이 아닐경우
			if(startTime.length != 5 || endTime.length != 5) {
				msg[k] = '작업일시 시간이 올바르지 않습니다. [행 : ' + row + ']';
				k++;
			}
		}

		k = k + i;
	}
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
function cf_IsClosed(){
    if(ds_WO0301List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}


function f_apprCallBack() {
	if(retrieveDiv == "FORM") {
		cf_RetrieveWO0301List();
	} else {
		cf_RetrieveWO0301ListToTree();
	}
	gf_ToastMsg("결재요청이 완료되었습니다.", 'primary', 'N') ;
}

function cf_ApplyStd(){
	if (ds_WO0301List.size() === 0) {
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
		return false;
	}

	if($("#stdNo").val() != ''){
		var params = {
	            revNo : gv_revNo,
	            companyCd : gv_companyCd,
				stdNo : $("#stdNo").val()
		};

		gf_Transaction("SELECT_STDNO_DATA2", "/pw/wo/retrieveStNo2.xpl", params, {}, f_Callback, true);
		gf_Transaction("SELECT_STDNO_DATA3", "/pw/wo/retrieveStNo3.xpl", params, {}, f_Callback, true);
		gf_Transaction("SELECT_STDNO_DATA4", "/pw/wo/retrieveStNo4.xpl", params, {}, f_Callback, true);

	} else {
		gf_ToastMsg('작업표준서를 먼저 선택해 주세요', 'danger', 'N');
        return false;
	}

}
function f_outCallBack() {
	cf_RetrieveMaterialList();
	gf_ToastMsg("불출완료 되었습니다.", 'primary', 'N');
}

function workTimeValidate(sYmd,sTime,eYmd,eTime) {
	var sTimeVal = $("#"+sTime).val().replaceAll(":","");
	var eTimeVal = $("#"+eTime).val().replaceAll(":","");
	var sYmdVal = $("#"+sYmd).val().replaceAll("-","");
	var eYmdVal = $("#"+eYmd).val().replaceAll("-","");

	if(sYmdVal.length == 8 && eYmdVal.length == 8) {
		if(sTimeVal.length == 4 && eTimeVal.length == 4) {
			if( eYmdVal == sYmdVal) {
				if( sTimeVal > eTimeVal) {
					alert("시작시간이 종료시간보다 큽니다");
					$("#"+eTime).val("");
					return;
				} else {
					var sDate = new Date($("#"+sYmd).val()+" "+$("#"+sTime).val()+":00");
					var eDate = new Date($("#"+eYmd).val()+" "+$("#"+eTime).val()+":00");
					var diffTimeMin = (eDate.getTime()-sDate.getTime())/1000/60;
					$("#workMinuteDiff").val(diffTimeMin);

					for(var i=0; i<ds_CraftList.size(); i++) {
						ds_CraftList.set(i, "workHour", diffTimeMin);
						ds_CraftList.set(i, "userCost", diffTimeMin*400);
					}

					return;
				}
			} else if( eYmdVal > sYmdVal) {
				var sDate = new Date($("#"+sYmd).val()+" "+$("#"+sTime).val()+":00");
				var eDate = new Date($("#"+eYmd).val()+" "+$("#"+eTime).val()+":00");
				var diffTimeMin = (eDate.getTime()-sDate.getTime())/1000/60;
				$("#workMinuteDiff").val(diffTimeMin);

				for(var i=0; i<ds_CraftList.size(); i++) {
					ds_CraftList.set(i, "workHour", diffTimeMin);
					ds_CraftList.set(i, "userCost", diffTimeMin*400);
				}

				return;
			} else {
				alert("시작일이 종료일보다 큽니다");
				$("#"+eYmdVal).val("");
				$("#"+eTimeVal).val("");
				return;
			}
		}
	} else if(sYmdVal.length != 8) {
		$("#"+sTime).val("");
	} else if(eYmdVal.length != 8) {
		$("#"+eTime).val("");
	}

}
