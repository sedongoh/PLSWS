﻿/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_WO0601List = new DataSet(["woNo", "woNm", "woSts", "woStsNm", "reqOrgCdDesc", "reqYmd", "planOrgCd", "planOrgCdDesc", "reqUserId", "planUserId", "planUserDesc", "itemNo",
	"eqNm", "planStartYmd", "planEndYmd", "reqNo", "eqNo", "woTp", "woGrd", "priorCd", "workCndtCd", "workCndtHour", "woKind", "prntWoNo", "workDesc",
	"orgCd", "orgDesc", "workUserId", "workUserNm", "planStartTime", "planEndTime", "cmmnt", "fileAtchId", "planLaborCost", "planEtcCost", "startYmd", "endYmd", "startTime", "endTime", "woDiv", "woDivNm", "eqTp", "eqTpNm", "eqSts", "workDelayCmmnt", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "inOutDiv"]);

var ds_WO0601PrcsList = new DataSet(["woNo", "woNm", "woSts", "woStsNm", "reqOrgCdDesc", "reqYmd", "planOrgCd", "planOrgCdDesc", "reqUserId", "planUserId", "planUserDesc", "itemNo",
	"eqNm", "planStartYmd", "planEndYmd", "reqNo", "eqNo", "woTp", "woGrd", "priorCd", "workCndtCd", "workCndtHour", "woKind", "prntWoNo", "workDesc",
	"orgCd", "orgDesc", "workUserId", "workUserNm", "planStartTime", "planEndTime", "cmmnt", "fileAtchId", "planLaborCost", "planEtcCost", "startYmd", "endYmd", "startTime", "endTime", "woDiv", "woDivNm", "eqTp", "eqTpNm", "eqSts", "workDelayCmmnt", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "inOutDiv"]);

var ds_WO0601TpList = new DataSet(["woNo", "woNm", "woSts", "woStsNm", "reqOrgCdDesc", "reqYmd", "planOrgCd", "planOrgCdDesc", "reqUserId", "planUserId", "planUserDesc", "itemNo",
	"eqNm", "planStartYmd", "planEndYmd", "reqNo", "eqNo", "woTp", "woGrd", "priorCd", "workCndtCd", "workCndtHour", "woKind", "prntWoNo", "workDesc",
	"orgCd", "orgDesc", "workUserId", "workUserNm", "planStartTime", "planEndTime", "cmmnt", "fileAtchId", "planLaborCost", "planEtcCost", "startYmd", "endYmd", "startTime", "endTime", "woDiv", "woDivNm", "eqTp", "eqTpNm", "eqSts", "workDelayCmmnt", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "inOutDiv"]);

var ds_WO0601LocList = new DataSet(["woNo", "woNm", "woSts", "woStsNm", "reqOrgCdDesc", "reqYmd", "planOrgCd", "planOrgCdDesc", "reqUserId", "planUserId", "planUserDesc", "itemNo",
	"eqNm", "planStartYmd", "planEndYmd", "reqNo", "eqNo", "woTp", "woGrd", "priorCd", "workCndtCd", "workCndtHour", "woKind", "prntWoNo", "workDesc",
	"orgCd", "orgDesc", "workUserId", "workUserNm", "planStartTime", "planEndTime", "cmmnt", "fileAtchId", "planLaborCost", "planEtcCost", "startYmd", "endYmd", "startTime", "endTime", "woDiv", "woDivNm", "eqTp", "eqTpNm", "eqSts", "workDelayCmmnt", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "inOutDiv"]);

var ds_WO0601MyList = new DataSet(["woNo", "woNm", "woSts", "woStsNm", "reqOrgCdDesc", "reqYmd", "planOrgCd", "planOrgCdDesc", "reqUserId", "planUserId", "planUserDesc", "itemNo",
	"eqNm", "planStartYmd", "planEndYmd", "reqNo", "eqNo", "woTp", "woGrd", "priorCd", "workCndtCd", "workCndtHour", "woKind", "prntWoNo", "workDesc",
	"orgCd", "orgDesc", "workUserId", "workUserNm", "planStartTime", "planEndTime", "cmmnt", "fileAtchId", "planLaborCost", "planEtcCost", "startYmd", "endYmd", "startTime", "endTime", "woDiv", "woDivNm", "eqTp", "eqTpNm", "eqSts", "workDelayCmmnt", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "inOutDiv"]);

var ds_ResultCancel = new DataSet(["woNo", "woSts"]);
var ds_JobList = new DataSet(["seqNo", "workDesc", "cmmnt", "woNo", "woJobNo"]);
var ds_CraftList = new DataSet(["woOccptNo", "seqNo", "occptCd", "workUserId", "workUserNm", "workHour", "woNo", "userCost", "inOutDiv"]);

var ds_SymList = new DataSet(["woSymptmNo", "symptmCd", "cmmnt", "woNo", "symptmDesc", "woDivNm"]);
var ds_ResultList = new DataSet(["symptmCd", "symptmDesc", "woMngNo", "workRegionCd", "failCd", "reprCd", "cmmnt", "woNo", "failDesc", "reprDesc"]);
var ds_WoCancel = new DataSet(["woNo", "woSts"]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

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
var ds_WorkCndtCdDs = new DataSet(["code", "value"]);
var ds_WoKindCdDs = new DataSet(["code", "value"]);
var ds_occptCdDs = new DataSet(["code", "value"]);
var ds_woStsCdDs = new DataSet(["code", "value", "refCd1"]);
var ds_fWoStsCdDs = new DataSet(["code", "value", "refCd1"]);
//var ds_WoDivCdDs = new DataSet(["code", "value"]);
var ds_ChkRsltCd = new DataSet(["code", "value"]);
var ds_InOutDiv = new DataSet(["code", "value"]);
var ds_WoDivCd = new DataSet(["code", "value"]);
var ds_fWoDivCd = new DataSet(["code", "value"]);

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
	wo0601List = new ax5.ui.grid({
        target: $('#wo0601List'),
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
	              {key: "woGrd", label: "작업등급", width: 100, align: "left", hidden:true},
	              {key: "priorCd", label: "우선순위코드", width: 100, align: "left", hidden:true},
	              {key: "workCndtCd", label: "작업조건코드", width: 100, align: "left", hidden:true},
	              {key: "workCndtHour", label: "작업조건시간", width: 100, align: "left", hidden:true},
	              {key: "woKind", label: "작업종류", width: 100, align: "left", hidden:true},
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

	wo0601List = eval(gf_EnvGrid(wo0601List)) ;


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





	symList = new ax5.ui.grid({
		target : $('#symList'),
		columns : [ {key : "symptmDesc", label : "현상",width: 100,formatter: "textButton"},
		            {key : "cmmnt",	label : "비고", align : "left",width: 300, editor : { type : "text"}},
	                {key : "reqNo", label: "작업요청번호", align: "left", hidden:true},
	                {key : "symptmCd", label: "현상코드", align: "left", hidden:true},
	                {key : "symptmNo", label: "요청현상번호", align: "left", hidden:true}
		          ]});

	symList = eval(gf_EnvGrid(symList)) ;


	resultList = new ax5.ui.grid({
		target : $('#resultList'),
		columns : [ {key : "workRegionCd", label : "작업부위",width: 100, editor : { type : "text"}},
		            {key : "failDesc",	label : "원인", align : "left",width: 200,formatter: "textButton"},
		            {key : "reprDesc",	label : "조치", align : "left",width: 200,formatter: "textButton"},
		            {key : "cmmnt",	label : "비고", align : "left",width: 300, editor : { type : "text"}},
	                {key : "woNo", label: "W/O No", align: "left", hidden:true},
	                {key : "failCd", label: "장애코드", align: "left", hidden:true},
	                {key : "reprCd", label: "수리코드", align: "left", hidden:true},
	                {key : "mngNo", label: "관리번호", align: "left", hidden:true}
		          ]});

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
    		gf_ToastMsg('bqs.err.stratDateGTendDate', 'danger', 'N') ;
    		ds_WO0601List.set(CdRowNum,"startYmd","");
    	}
    }});
    $('#endYmd').ax5picker({direction: "bottom", content: {type: 'date'}, onStateChanged:function () {
    	var sDate = $("#startYmd").val();
    	var eDate = $("#endYmd").val();
    	sDate = new Date(sDate);
    	eDate = new Date(eDate);
    	if(sDate > eDate) {
    		gf_ToastMsg('bqs.err.stratDateGTendDate', 'danger', 'N') ;
    		ds_WO0601List.set(CdRowNum,"endYmd","");
    	}
    }});
    $('#brokenStartYmd').ax5picker({direction: "bottom", content: {type: 'date'}, onStateChanged:function () {
    	var sDate = $("#brokenStartYmd").val();
    	var eDate = $("#brokenEndYmd").val();
    	sDate = new Date(sDate);
    	eDate = new Date(eDate);
    	if(sDate > eDate) {
    		gf_ToastMsg('bqs.err.stratDateGTendDate', 'danger', 'N') ;
    		ds_WO0601List.set(CdRowNum,"brokenStartYmd","");
    	}
    }});
    $('#brokenEndYmd').ax5picker({direction: "bottom", content: {type: 'date'}, onStateChanged:function () {
    	var sDate = $("#brokenStartYmd").val();
    	var eDate = $("#brokenEndYmd").val();
    	sDate = new Date(sDate);
    	eDate = new Date(eDate);
    	if(sDate > eDate) {
    		gf_ToastMsg('bqs.err.stratDateGTendDate', 'danger', 'N') ;
    		ds_WO0601List.set(CdRowNum,"brokenEndYmd","");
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
	ds_WO0601List.bind(wo0601List);
	ds_JobList.bind(jobList);
	ds_CraftList.bind(craftList);
	ds_SymList.bind(symList);
	ds_ResultList.bind(resultList);

	ds_WO0601List.bind($("#wo0601Form")[0]);

	/*Selector box (System) to the data set (the system) and to bind. Selector box (Local) in the data set (Local) to bind to.*/
	ds_WoTpCdDs.bind($("#woTp")[0], {val: "code", text: "value"});
	ds_fWoTpCdDs.bind($("#fWoTp")[0], {val: "code", text: "value"});
	ds_WoGrdCdDs.bind($("#woGrd")[0], {val: "code", text: "value"});
	ds_PriorCdDs.bind($("#priorCd")[0], {val: "code", text: "value"});
	ds_WorkCndtCdDs.bind($("#workCndtCd")[0], {val: "code", text: "value"});
	ds_WoKindCdDs.bind($("#woKind")[0], {val: "code", text: "value"});
	ds_fWoStsCdDs.bind($("#fWoSts")[0], {val: "code", text: "value"});
	ds_woStsCdDs.bind($("#woSts")[0], {val: "code", text: "value"});
	ds_WoDivCd.bind($("#woDiv")[0], {val: "code", text: "value"});
	ds_fWoDivCd.bind($("#fWoDiv")[0], {val: "code", text: "value"});
	//ds_techTpCdDs.bind($("#techTp")[0], {val: "code", text: "value"});
	//ds_WoDivCdDs.bind($("#woDiv")[0], {val: "code", text: "value"});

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
	   gf_ContextMenu(wo0601List, "설비리스트") ;

	   // ContextMenu 생성 및 엑셀 제목
	   gf_ContextMenu(jobList, "스펙리스트") ;

	$("#tabs").tabs({
		activate : function(event, ui) {
			jobList.repaint();
			craftList.repaint();
		}
	});

	$('#startTime, #endTime, #brokenStartTime, #brokenEndTime').mouseleave(function() {
		if(this.value == '') {
			this.value = '00:00';
		}
	});

	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#wo0601Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#wo0601Retrieve").click(function(){
		cf_RetrieveWO0601List();
	});
	/* Menu for storing. */
	$("#wo0601Save").click(function(){
		ds_WO0601List.saveRow();
		cf_SaveWO0601();
	});

	$("#wo0601Approval").click(function(){
		cf_ApprWO0601();
	});


	/* Menu for storing. */
	$("#wo0601WoCancel").click(function(){
		cf_WoCancelWO0601();
	});

	$("#wo0601Print").click(function(){
		cf_wo0601Print();
	});


	// 작업결과취소(작업수행상태인 경우)
	$("#wo0601PlanCancel").click(function(){
		var selectRows = ds_WO0601List.getSelectedRows();

    	if( ds_WO0601List.getSelectedRows().length === 0  ){
    		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
    	} else {
    		if (ds_WO0601List.get(selectRows, "woSts") === 'CA'){
    			cf_ResultCancelWO0601();
    		} else {
    			gf_ToastMsg('결과취소 대상이 아닙니다.', 'danger', 'N');
    		}
    	}
	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){

			fv_GvSingleData = gf_GetDBSequence("SQWO_NO_01");

			var row = gf_DataSetAddRow(ds_WO0601List) ;
			ds_WO0601List.set(row, "woNo", fv_GvSingleData);
			ds_WO0601List.set(row, "workUserId", gv_userId);
			ds_WO0601List.set(row, "workUserNm", gv_userNm);
			ds_WO0601List.set(row, "orgCd", gv_orgCd);
			ds_WO0601List.set(row, "orgDesc", gv_orgNm);
			ds_WO0601List.set(row, "woTp", "WT01");
			ds_WO0601List.set(row, "woGrd", "B");
			ds_WO0601List.set(row, "priorCd", "P02");
			ds_WO0601List.set(row, "workCndtCd", "C01");
			ds_WO0601List.set(row, "workCndtHour", "0");
			ds_WO0601List.set(row, "woSts", "CA");
			ds_WO0601List.set(row, "woKind", "W02");
			ds_WO0601List.set(row, "woDiv", "WO0601");

			ds_WO0601List.set(row, "startYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
			ds_WO0601List.set(row, "endYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
			ds_WO0601List.set(row, "startTime", "00:00");
			ds_WO0601List.set(row, "endTime", "23:59");

			ds_WO0601List.set(row, "brokenStartYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
			ds_WO0601List.set(row, "brokenEndYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
			ds_WO0601List.set(row, "brokenStartTime", "00:00");
			ds_WO0601List.set(row, "brokenEndTime", "23:59");

			$(".editInput").removeAttr('disabled');
			$(".editBtn").removeAttr('disabled');
			$("#eqNoBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn, #applyBtn").show() ;
			fileAuth = "Y";
			v_saveDiv = "I";

	});

	/* To undo the work of the Menu. */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_WO0601List) ;
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});


	//검색 부서 버튼이벤트
	$("#forgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			orgCd : "",
			orgNm : ""
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#fOrgCd").val(data["orgCd"]);
        	$("#fOrgNm").val(data["orgNm"]);
		});
	});

	/* 작업  */
	$("#jobAddRowSave").click(function(){
		if (ds_WO0601List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			var row = gf_DataSetAddRow(ds_JobList) ;
			ds_JobList.set(row, "woNo", ds_WO0601List.get(CdRowNum, "woNo"));
			ds_JobList.set(row, "seqNo", (row+1)*10);
		}
	});

	/* Delete Row Item. */
	$("#jobDelRowSave").click(function(){
		if (ds_WO0601List.size() === 0) {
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
		if (ds_WO0601List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn1").attr("aria-expanded") == "false" ) {
				$("#toggleBtn1").trigger("click") ;
			}
			var row = gf_DataSetAddRow(ds_CraftList) ;
			ds_CraftList.set(row, "woNo", ds_WO0601List.get(CdRowNum, "woNo"));
			ds_CraftList.set(row, "seqNo", (row+1)*10);
		}
	});

	/* Delete Row Item. */
	$("#craftDelRowSave").click(function(){
		if (ds_WO0601List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			ds_CraftList.removeAtSelectedRows();
		}
	});
	/* Cancel Item. */
	$("#craftCancelBtnSave").click(function(){
		if (ds_WO0601List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			gf_DataSetCancRow(ds_CraftList) ;
		}
	});

	/* 현상  */
	$("#symAddRowSave").click(function(){
		if (ds_WO0601List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			var row = gf_DataSetAddRow(ds_SymList) ;
			ds_SymList.set(row, "woNo", ds_WO0601List.get(CdRowNum, "woNo"));
		}
	});

	/* Delete Row Item. */
	$("#symDelRowSave").click(function(){
		if (ds_WO0601List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			ds_SymList.removeAtSelectedRows();
		}
	});
	/* Cancel Item. */
	$("#symCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_SymList) ;
		gf_DataSetCancRow(ds_ResultList) ;
	});

	/* 조치  */
	$("#resultAddRowSave").click(function(){
		if (ds_WO0601List.size() === 0 || ds_SymList.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			var row = gf_DataSetAddRow(ds_ResultList) ;
			ds_ResultList.set(row, "woNo", ds_WO0601List.get(CdRowNum, "woNo"));
			ds_ResultList.set(row, "symptmCd", ds_SymList.get(SymptmRowNum, "symptmCd"));
			ds_ResultList.set(row, "symptmDesc", ds_SymList.get(SymptmRowNum, "symptmDesc"));
		}

	});

	/* Delete Row Item. */
	$("#resultDelRowSave").click(function(){
		if (ds_WO0601List.size() === 0) {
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

	$("#btnfileAtchPop").click(function(){
		if(ds_WO0601List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}
		var pos = ds_WO0601List.getPosition();
		var param = {
					fileAttach : ds_WO0601List.get(pos, "fileAtchId")
					, saveYn : fileAuth	//권한에 따라 저장과 다운로드를 못하도록 설정함
				};
				gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
	});

	//상세정보 설비 버튼 이벤트
	$("#eqNoBtn").on("click",function(event){
		if(ds_WO0601List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_WO0601List.getPosition();
		var datas = {
			eqNo : ds_WO0601List.get(position,"eqNo")
		  , revNo : gv_revNo
		  , treeOrgCd : gv_treeOrgCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
        	ds_WO0601List.set(position, "eqNm", data["eqNm"]);
        	ds_WO0601List.set(position, "eqNo", data["eqNo"]);
        	ds_WO0601List.set(position, "eqTp", data["eqTp"]);
        	$("#eqTp").text("> 설비종류 : " + data["eqTp"] +"["+data["eqTpNm"]+"]");
		});
	});


	//작업자 버튼 이벤트
	$("#workUserCdBtn").on("click",function(event){
		if(ds_WO0601List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_WO0601List.getPosition();
		var datas = {
			 userId : ds_WO0601List.get(position,"workUserId")
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			ds_WO0601List.set(position, "workUserId", data["userId"]);
        	ds_WO0601List.set(position, "workUserNm", data["userNm"]);
        	ds_WO0601List.set(position, "orgCd", data["orgCd"]);
			ds_WO0601List.set(position, "orgDesc", data["orgCdNm"]);
		});
	});
	//계획자 버튼 이벤트
	$("#planUserCdBtn").on("click",function(event){
		if(ds_WO0601List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_WO0601List.getPosition();
		var datas = {
			 userId : ds_WO0601List.get(position,"planUserId")
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			ds_WO0601List.set(position, "planUserId", data["userId"]);
			ds_WO0601List.set(position, "planUserDesc", data["userNm"]);
		});
	});

	$("#orgCdBtn").click(function(){
		if(ds_WO0601List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		var pos = ds_WO0601List.getPosition();
		if(pos < 0)
			return;

		event.preventDefault();
		var datas = {
			 orgCd : ds_WO0601List.get(pos, "orgCd")
			,orgNm : ds_WO0601List.get(pos, "orgDesc")
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			ds_WO0601List.set(pos, "orgCd", data["orgCd"]);
			ds_WO0601List.set(pos, "orgDesc", data["orgNm"]);
		});
	});

	$("#PlanOrgCdBtn").click(function(){
		if(ds_WO0601List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		var pos = ds_WO0601List.getPosition();
		if(pos < 0)
			return;

		var param = {
				orgCd : ds_WO0601List.get(pos, "planOrgCd")
				, orgNm : ds_WO0601List.get(pos, "planOrgCdDesc")
		};
		gf_CommOrgPop(true, true, param, "f_PlanorgPopCallback");
	});

	$("#feqNoBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			eqNo : $("#feqNo").val()
		  , revNo : gv_revNo
		  , treeOrgCd : gv_treeOrgCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
        	$("#feqNoDesc").val(data["eqNm"]);
		});
	});

	$("#wo0601ApprovalStatus").click(function(){
		var dutyNo = ds_WO0601List.get(CdRowNum, "woNo") ;

        datas = {
        	dutyNo : dutyNo,
        	userId : gv_userId,
        	apprTp : 'WOC'

        };
		var newWin = gf_PostOpen("/pw/jsp/common/popup/afStsPop.jsp", "afStsPop", "toolbar=no,scrollbars=no,width=900,height=500", datas, false     , true  , function(data){});
	});


	//작업요청서 버튼 클릭시 작업요청서로 이동
	//$("#wo0601WorkReq").on("click",function(event){
    //
	//	event.preventDefault();
    //
    //	if( ds_WO0601List.getSelectedRows().length === 0  ){
    //		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
    //		return false;
    //	}
    //
    //	var selectRows = ds_WO0601List.getSelectedRows();
	//	var woNo = '';
	//	var params = '';
	//	var woDiv = '';
	//	var pmNo = '';
    //
    //	for(var i=0; i < selectRows.length; i++){
    //    	if ( ds_WO0601List.get(selectRows[i],"woDiv") === 'WO0301'){
    //    		gf_ToastMsg('W/O생성구분이 작업결과서 입니다. 다른 생성구분을 선택해주세요.', 'danger', 'N') ;
    //    		return false;
    //    	}
    //
    //		if ( ds_WO0601List.get(selectRows[0],"woDiv") != ds_WO0601List.get(selectRows[i],"woDiv") ) {
    //    		gf_ToastMsg('같은 종류의 W/O생성구분만 선택이 가능합니다.', 'danger', 'N') ;
    //    		return false;
    //		} else if ( ds_WO0601List.get(selectRows[i],"woDiv") === 'MT0401') {
    //    		pmNo = pmNo + "'"+ds_WO0601List.get(selectRows[i],"pmNo")+"'";
    //    		if(i+1 != selectRows.length){
    //    			pmNo = pmNo + ",";
    //    		}
    //		} else if ( ds_WO0601List.get(selectRows[i],"woDiv") === 'MT0201') {
    //    		pmNo = pmNo + "'"+ds_WO0601List.get(selectRows[i],"pmNo")+"'";
    //    		if(i+1 != selectRows.length){
    //    			pmNo = pmNo + ",";
    //    		}
    //		}else {
    //    		woNo = woNo + "'"+ds_WO0601List.get(selectRows[i],"woNo")+"'";
    //    		if(i+1 != selectRows.length){
    //    			woNo = woNo + ",";
    //    		}
    //		}
    //	}
    //
	//	parent.$("#main").hide(0, function(){
	//		parent.$("#tabMain").show(0, function(){
	//		});
	//	});
    //
	//	params = {
	//			woNo:woNo,
	//			pmNo:pmNo
	//	}
    //
	//	parent.f_AddTab(ds_WO0601List.get(selectRows[0],"woDiv"), params) ;
    //
	//});

	//작업계획서 버튼 클릭시 작업계획서로 이동
	//$("#wo0601WorkPlan").on("click",function(event){
	//	event.preventDefault();
    //
    //	if( ds_WO0601List.getSelectedRows().length === 0  ){
    //		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
    //		return false;
    //	}
    //
    //	var selectRows = ds_WO0601List.getSelectedRows();
	//	var woNo = '';
	//	var params = '';
    //
    //	for(var i=0; i < selectRows.length; i++){
    //		woNo = woNo + "'"+ds_WO0601List.get(selectRows[i],"woNo")+"'";
    //		if(i+1 != selectRows.length){
    //			woNo = woNo + ",";
    //		}
    //	}
    //
	//	parent.$("#main").hide(0, function(){
	//		parent.$("#tabMain").show(0, function(){
	//		});
	//	});
    //
	//	params = {
	//			woNo:woNo
	//	}
	//	parent.f_AddTab("wo0301", params) ;
    //
	//});

	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		wo0601List.repaint();
	});


	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		wo0601List.repaint();
	});

	//문서 그리드 이벤트
	wo0601List.setEvents({
		body: {
			onExtendClick : function(obj){
            	 if(obj.key == "fileAtchId") {	//첨부파일
	   					var param = {
	  	   						fileAttach : obj.item.fileAtchId
	  	   						, saveYn : fileAuth	//권한에 따라 저장과 다운로드를 못하도록 설정함
	  	   					};
	  	   					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
            	}
            	 if(obj.key == "eqTpNm") {	//자료종류 팝업
  	            	var datas = {
  	        		};
  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
  	        			ds_WO0601List.set(obj.dindex, "eqTp", data.clsCd);
  	        			ds_WO0601List.set(obj.dindex, "eqTpNm", data.clsNm);
  	        		});
              	}
            },
			//Row 변경시 이벤트
			onRowChanged: function(obj){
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

				if(ds_WO0601List.get(CdRowNum, "eqTp") == "" ) {
					$("#eqTp").text("") ;
				} else {
					$("#eqTp").text("> 설비종류 : " + ds_WO0601List.get(CdRowNum, "eqTp")+"["+ds_WO0601List.get(CdRowNum, "eqTpNm")+"]");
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

				if(obj.list[obj.dindex].fileAtchId != "") {
					$('#atchIcon').attr('class','far fa-save');
				}
				if(obj.list[obj.dindex].fileAtchId == "") {
					$('#atchIcon').attr('class','fab fa-sistrix');
				}

				if (obj.dindex == -1) return ;
				cf_RetrieveJobList();
				cf_RetrieveCraftList();

				cf_RetrieveSymList();
				cf_RetrieveResultList();


				if(obj.list[obj.dindex].woSts == 'BS' || obj.list[obj.dindex].woSts == 'CS' || obj.list[obj.dindex].woSts == 'YZ' || obj.list[obj.dindex].woSts == 'CX') {	// 작업상태가 계획결재, 작업결재, 작업완료 인 경우 수정 불가능
					$(".editInput").attr('disabled',true);
					$(".editBtn").attr('disabled',true);
					$("#eqNoBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn, #applyBtn").hide() ;
					$("#wo0601Approval").hide();
					fileAuth = "N";
				} else {
					if(obj.list[obj.dindex].workUserId == "") {
						if(obj.list[obj.dindex].orgCd == gv_orgCd) {

							$(".editInput").removeAttr('disabled');
							$(".editBtn").removeAttr('disabled');
							$("#eqNoBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn, #applyBtn").show() ;
							$("#wo0601Approval").show();
							fileAuth = "Y";

						} else {
							$(".editInput").attr('disabled',true);
							$(".editBtn").attr('disabled',true);
							$("#eqNoBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn, #applyBtn").hide() ;
							$("#wo0601Approval").hide();
							fileAuth = "N";
						}

					} else {
						if(obj.list[obj.dindex].workUserId == gv_userId) {

							$(".editInput").removeAttr('disabled');
							$(".editBtn").removeAttr('disabled');
							$("#eqNoBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn, #applyBtn").show() ;
							$("#wo0601Approval").show();
							fileAuth = "Y";

						} else {
							$(".editInput").attr('disabled',true);
							$(".editBtn").attr('disabled',true);
							$("#eqNoBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn, #applyBtn").hide() ;
							$("#wo0601Approval").hide();
							fileAuth = "N";
						}
					}
				}

				if(obj.list[obj.dindex].woSts != 'CA') {
					if(obj.list[obj.dindex].orgCd == gv_orgCd) {
						$("#wo0601ApprovalStatus").show();
					} else {
						$("#wo0601ApprovalStatus").hide();
					}
					$("#wo0601PlanCancel").hide();
				} else {
					$("#wo0601ApprovalStatus").hide();
					$("#wo0601PlanCancel").show();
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
				if(obj.key == "workUserId") {	// 인력,업체 코드
					var datas = {
					};
					if(v_inOutDiv == "IN") {
						var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
							ds_CraftList.set(obj.dindex, "workUserId", data.userId);
							ds_CraftList.set(obj.dindex, "workUserNm", data.userNm);
						});
					} else if(v_inOutDiv == "OUT") {
						var newWin = gf_PostOpen("/pw/jsp/common/popup/tradePop.jsp", "tradePop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
							ds_CraftList.set(obj.dindex, "workUserId", data.tradeCd);
							ds_CraftList.set(obj.dindex, "workUserNm", data.tradeNm);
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

	//자재비 그리드 이벤트

	//현상 그리드 이벤트
	symList.setEvents({
		body: {
			onExtendClick : function(obj){
            	 if(obj.key == "symptmDesc") {	//설비 팝업
            	 	if(ds_WO0601List.get(CdRowNum, "eqTp")!= "") {	// [결과상세]탭의 설비번호 선택 여부 확인(설비번호 선택 시 같이 넘어온 설비종류 데이터를 비교)
						var datas = {
							 prntActCd : ds_WO0601List.get(CdRowNum, "eqTp"),
							 revNo : gv_revNo
	  	        		};
	  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/co0501Pop.jsp", "symptmPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
	  	        			ds_SymList.set(obj.dindex, "symptmCd", data.actCd);
	  	        			ds_SymList.set(obj.dindex, "symptmDesc", data.actNm);
	  	        		});
  	        		} else {
  	        			gf_ToastMsg('bqs.err.noSelectedEquip', 'danger', 'N') ;
  	        		}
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
				if(obj.key == "failDesc") {	//원인 팝업
					if(ds_SymList.get(SymptmRowNum, "symptmCd")!= "") {	// [결과상세]탭의 설비번호 선택 여부 확인(설비번호 선택 시 같이 넘어온 설비종류 데이터를 비교)
						var datas = {
							prntActCd : ds_SymList.get(SymptmRowNum, "symptmCd")
	  	        		};
	  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/co0502Pop.jsp", "causePop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
	  	        			ds_ResultList.set(obj.dindex, "failCd", data.actCd);
	  	        			ds_ResultList.set(obj.dindex, "failDesc", data.actNm);
	  	        		});
  	        		} else {
  	        			gf_ToastMsg('선택된 현상이 없습니다.', 'danger', 'N') ;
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
	  	        		});
  	        		} else {
  	        			gf_ToastMsg('선택된 원인이 없습니다.', 'danger', 'N') ;
  	        		}
              	}
            },
		}
	});

	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {
			eqClsDiv = "EQ_PRCS";
			ds_WO0601List.setAllData(ds_WO0601PrcsList.getAllData());
			ds_WO0601List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_WO0601List.setAllData(ds_WO0601TpList.getAllData());
			ds_WO0601List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_WO0601List.setAllData(ds_WO0601LocList.getAllData());
			ds_WO0601List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_WO0601List.setAllData(ds_WO0601MyList.getAllData());
			ds_WO0601List.setPosition(CdRowNumMy);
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
		if(ds_WO0601List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}
		event.preventDefault();

		var position = ds_WO0601List.getPosition();
		var datas = {
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/stdNoPop.jsp", "stdNoPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
			$("#stdNo").val(data["stdNo"]);
        	$("#stdNm").val(data["stdNm"]);
		});
	});

	//작업표준 적용버튼 이벤트
	$("#applyBtn").on("click", function(event){
		if(ds_WO0601List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		cf_ApplyStd();
	});
}

function f_PlanorgPopCallback(ds_SelOrgList){
	var pos = ds_WO0601List.getPosition();
	ds_WO0601List.set(pos, "planOrgCd", ds_SelOrgList.orgCd);
	ds_WO0601List.set(pos, "planOrgCdDesc", ds_SelOrgList.orgNm);
}
/**
* @class Grid Attach File Popup Callback
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_gridFilePopCallback(ds_FileAttach){
	ds_WO0601List.set(ds_WO0601List.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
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

	/*
	gf_GetCommCds("WO_DIV",  ds_WoDivCdDs, function(){
		ds_WoDivCdDs.insert(0, {
			   code: "",
			   value : ""
		    });
		});
*/

	gf_GetCommCds("WO_TP",  ds_WoTpCdDs, function(){
		ds_WoTpCdDs.insert(0, {
		   code: "",
		   value : ""
	    });
	});

	gf_GetCommCds("WO_TP",  ds_fWoTpCdDs);
	gf_GetCommCds("WO_DIV",  ds_fWoDivCd);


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
	gf_GetCommCds("WORK_CNDT_CD",  ds_WorkCndtCdDs,  function(){
		ds_WorkCndtCdDs.insert(0, {
			   code: "",
			   value : ""
		    });
		});
	gf_GetCommCds("WO_KIND",  ds_WoKindCdDs,  function(){
		ds_WoKindCdDs.insert(0, {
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

	gf_GetCommCds("IN_OUT",  ds_InOutDiv);
	gf_GetCommCds("WO_DIV",  ds_WoDivCd);

	//$("#fWoSts").val("CA");
	$('#fWoSts').multipleSelect({width: 200});
	$('#fWoTp').multipleSelect({width: 200});
	$('#fWoDiv').multipleSelect({width: 200});
	$("#fStartYmd").val(ax5.util.date((new Date()), {add:{d:-7}, return:'yyyy-MM-dd'}));
	$("#fEndYmd").val(ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));

	$("#fOrgCd").val(gv_orgCd);
	$("#fOrgNm").val(gv_orgNm);

	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	cf_RetrieveWO0601Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');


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

	$('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');
	$('#tabs-3').attr('class','tab-pane');

	if(v_woNo != ''){

		$("#fOrgCd").val('');
		$("#fOrgNm").val('');
		$("#fStartYmd").val('1900-01-01');
		$("#fEndYmd").val('9999-12-31');

		cf_RetrieveWO0601List();

		$("#fStartYmd").val(ax5.util.date((new Date()), {add:{d:-7}, return:'yyyy-MM-dd'}));
		$("#fEndYmd").val(ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));

		$("#fOrgCd").val(gv_orgCd);
		$("#fOrgNm").val(gv_orgNm);
	}

	//대쉬보드 작업정보(작업진행중에서 이동할때)
	if(v_woSts != '' && v_orgCd != ''){
		$("#fOrgCd").val(v_orgCd);
		$("#fOrgNm").val(v_orgNm);
		$("#fWoSts").val(v_woSts);
		$('#fWoSts').multipleSelect({width: 200});

		$("#fStartYmd").val('1900-01-01');
		$("#fEndYmd").val('9999-12-31');

		cf_RetrieveWO0601List();

		$("#fStartYmd").val(ax5.util.date((new Date()), {add:{d:-7}, return:'yyyy-MM-dd'}));
		$("#fEndYmd").val(ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));

		$("#fWoSts").val('');
		$('#fWoSts').multipleSelect({width: 200});
	}

}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveWO0601Tree(){
	ds_WO0601List.clear();
	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_WO0601List
	                , funcName : cf_RetrieveWO0601List
	                , root : ""
	                  }
	cf_treeRender(treeParams);


	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_WO0601List
	                , funcName : cf_RetrieveWO0601List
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
function cf_RetrieveWO0601List(){


	if (clsCd == 'N') return ;

//	if(clsCd == '' && clsCdOne == '') {
//		ds_WO0601List.clearData();
//		return false;
//	}


	var fWoSts = gf_MultiSelectParam($("#fWoSts").val());
	var fWoTp = gf_MultiSelectParam($("#fWoTp").val());
	var fWoDiv = gf_MultiSelectParam($("#fWoDiv").val());

	var params = {
			revNo     : gv_revNo,
			eqNo      : clsCd,
			eqClsDiv  : eqClsDiv,
			clsCdOne  : clsCdOne,				//Tree 클릭했을떄의 설비번호
			userId    : gv_userId,
			fWoNo     : $("#fWoNo").val(),
			fWoNm     : $("#fWoNm").val(),
			feqNo     : $("#feqNo").val(),
			feqNoDesc : $("#feqNoDesc").val(),
			fWoTp     : fWoTp,
			fWoDiv    : fWoDiv,
			fWoSts    : fWoSts,
			fOrgCd    : $("#fOrgCd").val(),
			fStartYmd : $("#fStartYmd").val(),
			fEndYmd   : $("#fEndYmd").val(),
			fOrgCd    : $("#fOrgCd").val(),
			pwoNo     : v_woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/wo/retrieveWO0601List.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveJobList(){

	var woNo="";
	if(ds_WO0601List.get(CdRowNum, "woNo")!=null)
	{
		woNo=ds_WO0601List.get(CdRowNum, "woNo");
	}

	var params = {
			revNo : gv_revNo,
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
	if(ds_WO0601List.get(CdRowNum, "woNo")!=null)
	{
		woNo=ds_WO0601List.get(CdRowNum, "woNo");
	}

	var params = {
			revNo : gv_revNo,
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
function cf_RetrieveSymList(){

	var woNo="";
	if(ds_WO0601List.get(CdRowNum, "woNo")!=null)
	{
		woNo=ds_WO0601List.get(CdRowNum, "woNo");
	}

	var params = {
			revNo : gv_revNo,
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
	if(ds_WO0601List.get(CdRowNum, "woNo")!=null)
	{
		woNo=ds_WO0601List.get(CdRowNum, "woNo");
	}

	var params = {
			revNo : gv_revNo,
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
function cf_SaveWO0601(){

	if(!ds_WO0601List.isUpdate()&& !ds_JobList.isUpdate() &&!ds_CraftList.isUpdate() &&!ds_SymList.isUpdate()&&!ds_ResultList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}
	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('wo0601List, jobList, craftList, symList, resultList')) {
		return false ;
	}

	var fileAtchId = ds_WO0601List.get(CdRowNum, "fileAtchId");
	var params = {
			fileAtchId:fileAtchId
	};
	var dataSets = {
			ds_WO0601List : ds_WO0601List.getAllData("U")
			,ds_JobList : ds_JobList.getAllData("U")
			,ds_CraftList : ds_CraftList.getAllData("U")
			,ds_SymList : ds_SymList.getAllData("U")
			,ds_ResultList : ds_ResultList.getAllData("U")
	};

	if(v_saveDiv == "I") {
		v_GetPisition = 0;
		v_saveDiv = "U";
	} else {
		v_GetPisition = ds_WO0601List.getPosition() ;
	}

	gf_Transaction("SAVE_WOP_FORM", "/pw/wo/saveWO0601.xpl", params, dataSets, "f_Callback", true);
}

//결재
function cf_ApprWO0601(){

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('wo0601List, jobList, craftList, symList, resultList')) {
		return false ;
	}

	event.preventDefault();
	var selectRows = ds_WO0601List.getSelectedRows();
	var ds_ReqList = new DataSet(["apprNo", "apprSts", "title", "appYmd", "appUser", "apprTp", "dutyNo", "cmmnt", "userId", "orgCd", "eqNo"]);
	var validMsg ;
	ds_ReqList.clearData() ;

	if( ds_WO0601List.getSelectedRows().length === 0  ){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
	} else {
		var msg = "";
		var row = 0 ;
		for (var i = 0; i < selectRows.length; i++) {
			row = i + 1 ;
       		if ( ds_WO0601List.get(selectRows[i],"woSts") == "CA" ){
       		   if (ds_WO0601List.get(selectRows[i],"orgCd") != gv_orgCd){
					msg = msg + '[결재요청불가 - 로그인자 부서와 결재부서가 다름니다.] [' + ds_WO0601List.get(selectRows[i],"woStsNm") + '] [' + ds_WO0601List.get(selectRows[i],"woNm") + '] [Row : ' + row + '] \n' ;

       		   }
             } else {
					msg = msg + '[결재요청불가 - '  + ds_WO0601List.get(selectRows[i],"woStsNm") + ' 입니다] [' + ds_WO0601List.get(selectRows[i],"woNm") + '] [Row : ' + row + '] \n' ;
         	}
    	}
    	if (msg != "") {
    		gf_AlertMsg(msg);
    		return false ;
    	}

 		for (var k = 0; k < selectRows.length; k++) {
	    	dutyNo = ds_WO0601List.get(selectRows[k], "woNo") ;
	    	eqNo = ds_WO0601List.get(selectRows[k], "eqNo") ;
	    	apprTp = "WOC" ;
	    	title = ds_WO0601List.get(selectRows[k], "woNm") ;
	    	cmmnt = ds_WO0601List.get(selectRows[k], "cmmnt") ;

	    	var apprRow = gf_DataSetAddRow(ds_ReqList) ;

			ds_ReqList.set(apprRow, "apprNo", "");			//결재번호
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
			/*
       		if ( ds_WO0601List.get(selectRows[k],"woSts") == "CA" ){
       		   if ( ds_WO0601List.get(selectRows[k],"planOrgCd") == gv_orgCd  ){
       		      gf_ToastMsg('계획부서가 [' + ds_WO0601List.get(selectRows[k],"woStsNm") + '] 다릅니다.' , 'danger', 'N') ;
       		   }
             } else {
         	   gf_ToastMsg('진행 상태가 [' + ds_WO0601List.get(selectRows[k],"woStsNm") + ']이라서 요청을 할 수 없습니다.' , 'danger', 'N') ;
         	}
         	*/

        }
        datas = ds_ReqList.getAllData() ;
		var newWin = gf_PostOpen("/pw/jsp/common/popup/afReqPop.jsp", "afReqPop", "toolbar=no,scrollbars=no,width=900,height=940", datas, false     , true  , function(data){
 		      cf_RetrieveWO0601List();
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
function cf_WoCancelWO0601(){

	var woNo = ds_WO0601List.get(CdRowNum, "woNo");

	var params = {
			woNo:woNo
	};
	var row = gf_DataSetAddRow(ds_WoCancel) ;
	ds_WoCancel.set(row, "woNo", woNo);
	ds_WoCancel.set(row, "woSts", "CX");
	var dataSets = {
			ds_WoCancel : ds_WoCancel.getAllData("U")
	};

	gf_Transaction("SAVE_WO_CANCEL", "/pw/wo/saveWoCancelWO0601.xpl", params, dataSets, "f_Callback", true);
}


function cf_wo0601Print(){
	var selectRows = ds_WO0601List.getSelectedRows();
	var param = "";

	if(ds_WO0601List.getSelectedRows().length === 0){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		return;
	} else {
		for(var i = 0; i < selectRows.length; i++){
			param = param + ds_WO0601List.get(selectRows[i],"woNo") + ',';
		}
	}

	var url = gv_ContextPath + "/pw/jsp/common/report/wo/wo0601Print.jsp" + "?woNo=" + param + "&revNo=" + gv_revNo;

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

function cf_ResultCancelWO0601(){
	var rows = [];
	var params = {};
	var row ;
	var woNo ;
	rows = ds_WO0601List.getSelectedRows() ;

    for (var i = 0, length = rows.length; i < length; i++) {
      	woNo = ds_WO0601List.get(rows[i], "woNo");
        row = gf_DataSetAddRow(ds_ResultCancel) ;
        ds_ResultCancel.set(row, "woNo", woNo);
        ds_ResultCancel.set(row, "woSts", "CX");
    }

  	var dataSets = {
   	    ds_ResultCancel : ds_ResultCancel.getAllData("U")
  	};

   	gf_Transaction("SAVE_RESULT_CANCEL", "/pw/wo/saveWoCancelWO0601.xpl", params, dataSets, "f_Callback", true);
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
	  		ds_WO0601List.setAllData(resultData.ds_WO0601List);
	  		if(eqClsDiv == "EQ_PRCS") {
	  			ds_WO0601PrcsList.setAllData(resultData.ds_WO0601List);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_WO0601TpList.setAllData(resultData.ds_WO0601List);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_WO0601LocList.setAllData(resultData.ds_WO0601List);
	  		} else if(eqClsDiv == "EQ_MY") {
	  			ds_WO0601MyList.setAllData(resultData.ds_WO0601List);
	  		}
	  		gf_SetSort(wo0601List) ;
	  		if (ds_WO0601List.size() > 0) {
	  			ds_WO0601List.setPosition(v_GetPisition);

				$("#wo0601WorkPlan").show();
				$("#wo0601WorkReq").show();
	        }else {
				$("#wo0601WorkPlan").hide();
				$("#wo0601WorkReq").hide();
	        }

	  		//넘겨온 param값 다시 초기화
	  		v_woNo  = '';
			break;
	  	case "RETRIEVE_WOJOB" :
	  		ds_JobList.setAllData(resultData.ds_JobList);
	  		gf_SetSort(jobList) ;
			break;
	  	case "RETRIEVE_WOCRAFT" :
	  		ds_CraftList.setAllData(resultData.ds_CraftList);
	  		gf_SetSort(craftList) ;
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
	  		cf_RetrieveWO0601List();
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	case "SAVE_WOP_FORM" :
	  		//ds_PrcsTree.setAllData(resultData.ds_PrcsTree);
	  		ds_WO0601List.apply();
			ds_JobList.apply();
			ds_CraftList.apply();
			ds_SymList.apply();
			ds_ResultList.apply();
			cf_RetrieveWO0601List();
//	  		ds_WO0601List.clear();
//	  		f_TreeRender(selectNode);
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	case "SAVE_RESULT_CANCEL" :
	  		ds_ResultCancel.clear() ;
	  		cf_RetrieveWO0601List();
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
	  		break;
	  	case "SELECT_STDNO_DATA2":
			ds_JobList.setAllData(resultData.ds_StNoListGrid2);
			for (var i = 0, length = ds_JobList.size(); i < length; i++) {
				ds_JobList.set(i, "woNo", ds_WO0601List.get(CdRowNum,"woNo"));
				ds_JobList.view()[i].setStatus("INSERT");
			}
			var wo0601ListSubJobSize = ds_JobList.size();
			if ( wo0601ListSubJobSize > 0){
				ds_JobList.setPosition(0);
			}
			break;
		case "SELECT_STDNO_DATA3":
			ds_CraftList.setAllData(resultData.ds_StNoListGrid3);
			for (var i = 0, length = ds_CraftList.size(); i < length; i++) {
				ds_CraftList.set(i, "woNo", ds_WO0601List.get(CdRowNum,"woNo"));

				ds_CraftList.view()[i].setStatus("INSERT");
			}
			var wo0601ListSubCraftSize = ds_CraftList.size();
			if ( wo0601ListSubCraftSize > 0){
				ds_CraftList.setPosition(0);
			}
			break;
	  	default :
	  		break;
	  }
}
function cf_dataCheck(){
	var msg = [] ;
	var row = 0 ;
	var k = 0 ;

	for (var i = 0, length = ds_WO0601List.size(); i < length; i++) {
		row = i + 1;
		if (ds_WO0601List.getStatus(i) === 'NORMAL' || ds_WO0601List.getStatus(i) === 'DELETE') continue;

		//일자/시간 체크
		var startYmd = ds_WO0601List.get(i, "startYmd") ;				//결과작업시작일자
		var endYmd = ds_WO0601List.get(i, "endYmd") ;					//결과작업종료일자

		var rtnMsg = gf_valid2Date(startYmd, endYmd) ;
		if (rtnMsg != "" ){
			msg[k] = '결과작업 ' + rtnMsg + ' [행 : ' + row + ']';
			k++;
			continue;												//일자에서  오류가 나면 시간은 체크할 필요 없음 ********** 추가 Validation 체크시 윗쪽에 스크립트 작성할 것
		}

		rtnMsg = "" ;
		var startTime = ds_WO0601List.get(i, "startTime") ;			//결과작업시작시간
		var endTime = ds_WO0601List.get(i, "endTime") ;				//결과작업종료시간

		if(startTime != "" &&  endTime !="") {						//시간이 둘다 널이 아닐경우
			if(startTime == endTime) {								//일자가 같을경우
				rtnMsg = gf_valid2Time(startTime, endTime) ;
				if (rtnMsg != "" ){
					msg[k] = '결과작업 ' + rtnMsg + ' [행 : ' + row + ']';
					k++;
				}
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
    if(ds_WO0601List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}


function f_apprCallBack() {
	cf_RetrieveWO0601List();
	gf_ToastMsg("결재요청이 완료되었습니다.", 'primary', 'N') ;
}

function cf_ApplyStd(){
	if (ds_WO0601List.size() === 0) {
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
		return false;
	}

	if($("#stdNo").val() != ''){
		var params = {
	            revNo : gv_revNo,
				stdNo : $("#stdNo").val()
		};

		gf_Transaction("SELECT_STDNO_DATA2", "/pw/wo/retrieveStNo2.xpl", params, {}, f_Callback, true);
		gf_Transaction("SELECT_STDNO_DATA3", "/pw/wo/retrieveStNo3.xpl", params, {}, f_Callback, true);

	} else {
		gf_ToastMsg('작업표준서를 먼저 선택해 주세요', 'danger', 'N');
        return false;
	}

}