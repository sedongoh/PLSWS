﻿/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_WO0201List = new DataSet(["woNo", "woNm","woSts", "woStsNm", "reqOrgCdDesc","reqYmd","planOrgCd","planOrgCdDesc", "reqUserId","planUserId","planUserDesc","itemNo",
	"eqNm", "planStartYmd","planEndYmd","reqNo","eqNo","woTp","woGrd","priorCd","workCndtCd","workCndtHour","woKind","prntWoNo",
	"orgCd","orgDesc","workUserId","workUserNm","planStartTime","planEndTime","cmmnt","fileAtchId","planLaborCost","planEtcCost", "workDesc", "woDiv", "woDivNm", "pmNo", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "eqLineNm", "eqLine", "fileCnt", "planMinuteDiff", "repairTp", "companyCd"]);

var ds_WO0201PrcsList = new DataSet(["woNo", "woNm","woSts", "woStsNm", "reqOrgCdDesc","reqYmd","planOrgCd","planOrgCdDesc", "reqUserId","planUserId","planUserDesc","itemNo",
	"eqNm","planStartYmd","planEndYmd","reqNo","eqNo","woTp","woGrd","priorCd","workCndtCd","workCndtHour","woKind","prntWoNo",
	"orgCd","orgDesc","workUserId","workUserNm","planStartTime","planEndTime","cmmnt","fileAtchId","planLaborCost","planEtcCost", "workDesc", "woDiv", "woDivNm", "pmNo", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "eqLineNm", "fileCnt", "repairTp", "companyCd"]);
var ds_WO0201TpList = new DataSet(["woNo", "woNm","woSts", "woStsNm", "reqOrgCdDesc","reqYmd","planOrgCd","planOrgCdDesc", "reqUserId","planUserId","planUserDesc","itemNo",
	"eqNm","planStartYmd","planEndYmd","reqNo","eqNo","woTp","woGrd","priorCd","workCndtCd","workCndtHour","woKind","prntWoNo",
	"orgCd","orgDesc","workUserId","workUserNm","planStartTime","planEndTime","cmmnt","fileAtchId","planLaborCost","planEtcCost", "workDesc", "woDiv", "woDivNm", "pmNo", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "eqLineNm", "fileCnt", "repairTp", "companyCd"]);
var ds_WO0201LocList = new DataSet(["woNo", "woNm","woSts", "woStsNm", "reqOrgCdDesc","reqYmd","planOrgCd","planOrgCdDesc", "reqUserId","planUserId","planUserDesc","itemNo",
	"eqNm","planStartYmd","planEndYmd","reqNo","eqNo","woTp","woGrd","priorCd","workCndtCd","workCndtHour","woKind","prntWoNo",
	"orgCd","orgDesc","workUserId","workUserNm","planStartTime","planEndTime","cmmnt","fileAtchId","planLaborCost","planEtcCost", "workDesc", "woDiv", "woDivNm", "pmNo", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "eqLineNm", "fileCnt", "repairTp", "companyCd"]);
var ds_WO0201MyList = new DataSet(["woNo", "woNm","woSts", "woStsNm", "reqOrgCdDesc","reqYmd","planOrgCd","planOrgCdDesc", "reqUserId","planUserId","planUserDesc","itemNo",
	"eqNm","planStartYmd","planEndYmd","reqNo","eqNo","woTp","woGrd","priorCd","workCndtCd","workCndtHour","woKind","prntWoNo",
	"orgCd","orgDesc","workUserId","workUserNm","planStartTime","planEndTime","cmmnt","fileAtchId","planLaborCost","planEtcCost", "workDesc", "woDiv", "woDivNm", "pmNo", "brokenStartYmd", "brokenStartTime", "brokenEndYmd", "brokenEndTime", "eqLineNm", "fileCnt", "repairTp", "companyCd"]);

var ds_JobList = new DataSet(["seqNo", "workDesc", "cmmnt","woNo","planJobNo", "woSts", "companyCd"]);
var ds_CraftList = new DataSet(["planOccptNo", "seqNo", "occptCd","workUserId","workUserNm","workHour","woNo","userCost", "inOutDiv", "woSts", "companyCd"]);
var ds_MaterialList = new DataSet(["woNo", "plantCode", "factoryCode", "plantCodeNm", "factoryCodeNm", "wrhsNm", "partCd", "partNm", "useQty", "unitCd", "unitCost", "amount", "woSts", "companyCd"]);
var ds_PlanConfirm = new DataSet(["woNo", "woSts", "companyCd"]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])


/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);
var ds_fWoTpCdDs = new DataSet(["code", "value"]);
var ds_WoTpCdDs = new DataSet(["code", "value"]);
//var ds_WoGrdCdDs = new DataSet(["code", "value"]);
//var ds_PriorCdDs = new DataSet(["code", "value"]);
var ds_WorkCndtCdDs = new DataSet(["code", "value"]);
var ds_WoKindCdDs = new DataSet(["code", "value"]);
var ds_occptCdDs = new DataSet(["code", "value"]);
var ds_woStsCdDs = new DataSet(["code", "value", "refCd1"]);
var ds_fWoStsCdDs = new DataSet(["code", "value", "refCd1"]);
//var ds_WoDivCdDs = new DataSet(["code", "value"]);
var ds_InOutDiv = new DataSet(["code", "value"]);
var ds_WoDivCd = new DataSet(["code", "value"]);
var ds_repairTp = new DataSet(["code", "value"]);

var tmpWoNo = "";

/*Selector box to be used for grid system list, a list of Local */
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
var fileAuth = "Y";
var v_inOutDiv = "";

var v_GetPisition = 0 ;
var v_saveDiv = "U" ;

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
	wo0201List = new ax5.ui.grid({
        target: $('#wo0201List'),
        columns: [{}]
	});
	wo0201List = eval(gf_EnvGrid(wo0201List)) ;


	jobList = new ax5.ui.grid({
		target : $('#jobList'),
		columns : [ {key : "seqNo", label : "순번",width: 150,  editor : { type : "number"}},
		            {key : "workDesc",	label : "작업", align : "left",width: 200,  editor : { type : "text"}},
		            {key : "cmmnt",	label : "비고", align : "left",width: 200,  editor : { type : "text"}},
	                {key : "woNo", label: "W/O 작업번호", align: "left", hidden:true},
	                {key : "planJobNo", label: "작업번호", align: "left", hidden:true}
		          ]});
	jobList = eval(gf_EnvGrid(jobList)) ;


	craftList = new ax5.ui.grid({
		target : $('#craftList'),
		columns : [ {key : "seqNo", label : "순번",width: 150,  editor : { type : "number"}},
			        {key : "occptCd", label: "직종", width: 150, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_occptCdDs }}},
			        {key : "workUserId", label: "작업자", width:120, align: "left", formatter: "textButton", sortable:false},
			        {key : "workUserNm", label : "작업자명",width: 150},
			        {key : "workHour", label : "작업시간",width: 150,  editor : { type : "number"}},
			        {key : "userCost", label : "금액",width: 150,  editor : { type : "money"}},
	                {key : "woNo", label: "W/O No", align: "left", hidden:true},
	                {key : "planOccptNo", label: "직종번호", align: "left", hidden:true}
		          ]});
	craftList = eval(gf_EnvGrid(craftList)) ;


	materialList = new ax5.ui.grid({
		target : $('#materialList'),
		columns : [ {key : "seqNo", label : "순번",width: 150,  editor : { type : "number"}},
		            {key : "planEtcNm",	label : "항목", align : "left",width: 200,  editor : { type : "text"}},
		            {key : "planEtcCost",	label : "금액", align : "left",width: 200,  editor : { type : "money"}},
	                {key : "woNo", label: "W/O No", align: "left", hidden:true},
	                {key : "planEtcNo", label: "항목번호", align: "left", hidden:true}
		          ]});
	materialList = eval(gf_EnvGrid(materialList)) ;


	$("#tabs").tabs({
		active : 0
	});

	$("#treeTabs").tabs({
		active : 0
	});


	$('#planStartYmd').ax5picker({direction: "bottom", content: {type: 'date'}, onStateChanged:function () {
    	var sDate = $("#planStartYmd").val();
    	var eDate = $("#planEndYmd").val();
    	sDate = new Date(sDate);
    	eDate = new Date(eDate);
    	if(sDate > eDate) {
    		gf_AlertMsg('bqs.err.stratDateGTendDate', 'danger', 'N') ;
    		ds_WO0201List.set(CdRowNum,"planStartYmd","");
    	}
    }});
    $('#planEndYmd').ax5picker({direction: "bottom", content: {type: 'date'}, onStateChanged:function () {
    	var sDate = $("#planStartYmd").val();
    	var eDate = $("#planEndYmd").val();
    	sDate = new Date(sDate);
    	eDate = new Date(eDate);
    	if(sDate > eDate) {
    		gf_AlertMsg('bqs.err.stratDateGTendDate', 'danger', 'N') ;
    		ds_WO0201List.set(CdRowNum,"planEndYmd","");
    	}
    }});

	$("#brokenStartYmd").ax5picker({direction: "bottom", content: {type: 'date'}});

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
	ds_WO0201List.bind(wo0201List);
	ds_JobList.bind(jobList);
	ds_CraftList.bind(craftList);
	ds_MaterialList.bind(materialList);
	//ds_WO0201List.bind(wo0201Form);

	ds_WO0201List.bind($("#wo0201Form")[0]);


	/*Selector box (System) to the data set (the system) and to bind. Selector box (Local) in the data set (Local) to bind to.*/
	ds_WoTpCdDs.bind($("#woTp")[0], {val: "code", text: "value"});
	ds_fWoTpCdDs.bind($("#fWoTp")[0], {val: "code", text: "value"});
//	ds_WoGrdCdDs.bind($("#woGrd")[0], {val: "code", text: "value"});
//	ds_PriorCdDs.bind($("#priorCd")[0], {val: "code", text: "value"});
	ds_WorkCndtCdDs.bind($("#workCndtCd")[0], {val: "code", text: "value"});
//	ds_WoKindCdDs.bind($("#woKind")[0], {val: "code", text: "value"});
	ds_fWoStsCdDs.bind($("#fWoSts")[0], {val: "code", text: "value"});
	ds_woStsCdDs.bind($("#woSts")[0], {val: "code", text: "value"});
	ds_WoDivCd.bind($("#woDiv")[0], {val: "code", text: "value"});
	//ds_WoDivCdDs.bind($("#woDiv")[0], {val: "code", text: "value"});
	ds_repairTp.bind($("#repairTp")[0], {val: "code", text: "value"});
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
   gf_ContextMenu(wo0201List, "작업계획서") ;
   // ContextMenu 생성 및 엑셀 제목
   gf_ContextMenu(jobList, "작업계획내역") ;
   // ContextMenu 생성 및 엑셀 제목
   gf_ContextMenu(craftList, "인건비") ;
   // ContextMenu 생성 및 엑셀 제목
   gf_ContextMenu(materialList, "계획자재") ;


   $('#planStartTime, #planEndTime').mouseleave(function() {
		if(this.value == '') {
			this.value = '00:00';
		}
	});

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
    		$("#wo0201Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#wo0201Retrieve").click(function(){
		v_key = "";
		cf_RetrieveWO0201List();
	});
	/* Menu for storing. */
	$("#wo0201Save").click(function(){
		ds_WO0201List.saveRow();
		cf_SaveWO0201();
	});

	//검색 부서 버튼이벤트
	$("#fPlanOrgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			orgCd : $("#fPlanOrgCd").val(),
			orgNm : $("#fPlanOrgNm").val(),
			companyCd : gv_companyCd
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#fPlanOrgCd").val(data["orgCd"]);
        	$("#fPlanOrgNm").val(data["orgNm"]);
		});

	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){

		fv_GvSingleData = gf_GetDBSequence("SQWO_NO_01");

		var row = gf_DataSetAddRow(ds_WO0201List) ;
		ds_WO0201List.set(row, "woNo", fv_GvSingleData);
		ds_WO0201List.set(row, "planUserId", gv_userId);
		ds_WO0201List.set(row, "planUserDesc", gv_userNm);
		ds_WO0201List.set(row, "planOrgCd", gv_orgCd);
		ds_WO0201List.set(row, "planOrgCdDesc", gv_orgNm);
		ds_WO0201List.set(row, "companyCd", gv_companyCd);
		ds_WO0201List.set(row, "woTp", "WT01");
		ds_WO0201List.set(row, "workCndtCd", "C01");
		ds_WO0201List.set(row, "woSts", "BA");
		ds_WO0201List.set(row, "woDiv", "WO0201");
		ds_WO0201List.set(row, "orgCd", gv_orgCd);
		ds_WO0201List.set(row, "orgDesc", gv_orgNm);

		ds_WO0201List.set(row, "brokenStartYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
		ds_WO0201List.set(row, "planStartYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
		ds_WO0201List.set(row, "planEndYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
		ds_WO0201List.set(row, "planStartTime", "00:00");
		ds_WO0201List.set(row, "planEndTime", "00:00");
		ds_WO0201List.set(row, "brokenStartTime", "00:00");

		$(".editInput").removeAttr('disabled');
		$(".editBtn").removeAttr('disabled');
		$("#eqNoBtn, #planUserCdBtn, #planOrgCdBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn").show() ;

		fileAuth = "Y" ;
		v_saveDiv = "I" ;

	});

	/* To undo the work of the Menu. */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_WO0201List) ;
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});


	/* 작업  */
	$("#jobAddRowSave").click(function(){
		if (ds_WO0201List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn0").attr("aria-expanded") == "false" ) {
				$("#toggleBtn0").trigger("click") ;
			}
			var row = gf_DataSetAddRow(ds_JobList) ;
			ds_JobList.set(row, "woNo", ds_WO0201List.get(CdRowNum, "woNo"));
			ds_JobList.set(row, "companyCd", ds_WO0201List.get(CdRowNum, "companyCd"));
			ds_JobList.set(row, "seqNo", (row+1)*10);
			ds_JobList.set(row, "woSts", "BA");
		}
	});

	/* Delete Row Item. */
	$("#jobDelRowSave").click(function(){
		if (ds_WO0201List.size() === 0) {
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
		if (ds_WO0201List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn1").attr("aria-expanded") == "false" ) {
				$("#toggleBtn1").trigger("click") ;
			}
			var row = gf_DataSetAddRow(ds_CraftList) ;
			ds_CraftList.set(row, "woNo", ds_WO0201List.get(CdRowNum, "woNo"));
			ds_CraftList.set(row, "companyCd", ds_WO0201List.get(CdRowNum, "companyCd"));
			ds_CraftList.set(row, "seqNo", (row+1)*10);
			ds_CraftList.set(row, "woSts", ds_WO0201List.get(CdRowNum, "woSts"));

			if (ds_CraftList.size() === 1) {
				v_inOutDiv = "IN";
				ds_CraftList.set(row, "inOutDiv", "1");
				ds_CraftList.set(row, "workUserId", gv_userId);
				ds_CraftList.set(row, "workUserNm", gv_userNm);
			}


		}
	});

	/* Delete Row Item. */
	$("#craftDelRowSave").click(function(){
		if (ds_WO0201List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			ds_CraftList.removeAtSelectedRows();
		}
	});
	/* Cancel Item. */
	$("#craftCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_CraftList) ;
	});

	/* 자재비  */
	$("#materialAddRowSave").click(function(){
		if (ds_WO0201List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn2").attr("aria-expanded") == "false" ) {
				$("#toggleBtn2").trigger("click") ;
			}
			var row = gf_DataSetAddRow(ds_MaterialList) ;
			ds_MaterialList.set(row, "woNo", ds_WO0201List.get(CdRowNum, "woNo"));
			ds_MaterialList.set(row, "companyCd", ds_WO0201List.get(CdRowNum, "companyCd"));
			ds_MaterialList.set(row, "woSts", ds_WO0201List.get(CdRowNum, "woSts"));
		}
	});

	/* Delete Row Item. */
	$("#materialDelRowSave").click(function(){
		if (ds_WO0201List.size() === 0) {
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
		if(ds_WO0201List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		var pos = ds_WO0201List.getPosition();
		var param = {
					fileAttach : ds_WO0201List.get(pos, "fileAtchId")
					, saveYn : fileAuth	//권한에 따라 저장과 다운로드를 못하도록 설정함
				};
				gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
	});

	//상세정보 설비 버튼 이벤트
	$("#eqNoBtn").on("click",function(event){
		if(ds_WO0201List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_WO0201List.getPosition();
		var datas = {
			 eqNo : ds_WO0201List.get(position,"eqNo")
		   , revNo : gv_revNo
		   , companyCd : gv_companyCd
		   , treeOrgCd : gv_treeOrgCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
        	ds_WO0201List.set(position, "eqNm", data["eqNm"]);
        	ds_WO0201List.set(position, "eqNo", data["eqNo"]);
        	ds_WO0201List.set(position, "eqLineNm", data["eqLineNm"]);
		});

	});

	//계획자 버튼 이벤트
	$("#planUserCdBtn").on("click",function(event){
		if(ds_WO0201List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_WO0201List.getPosition();
		var datas = {
			 userId : ds_WO0201List.get(position,"planUserId"),
			 companyCd : ds_WO0201List.get(position,"companyCd")
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			ds_WO0201List.set(position, "planUserId", data["userId"]);
        	ds_WO0201List.set(position, "planUserDesc", data["userNm"]);
			ds_WO0201List.set(position, "planOrgCd", data["orgCd"]);
			ds_WO0201List.set(position, "planOrgCdDesc", data["orgCdNm"]);
		});

	});

	//작업자 버튼 이벤트
	$("#workUserCdBtn").on("click",function(event){
		if(ds_WO0201List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_WO0201List.getPosition();
		var datas = {
			 userId : ds_WO0201List.get(position,"workUserId"),
			 companyCd : ds_WO0201List.get(position,"companyCd")
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			ds_WO0201List.set(position, "workUserId", data["userId"]);
        	ds_WO0201List.set(position, "workUserNm", data["userNm"]);
        	ds_WO0201List.set(position, "orgCd", data["orgCd"]);
			ds_WO0201List.set(position, "orgDesc", data["orgCdNm"]);
		});
	});

	$("#planOrgCdBtn").click(function(){
		if(ds_WO0201List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		var pos = ds_WO0201List.getPosition();
		if(pos < 0) {
			return;
		}

		event.preventDefault();
		var datas = {
			  orgCd : ds_WO0201List.get(pos, "planOrgCd")
			, orgNm : ds_WO0201List.get(pos, "planOrgCdDesc")
			, companyCd : ds_WO0201List.get(pos, "companyCd")
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){

			ds_WO0201List.set(pos, "planOrgCd", data["orgCd"]);
			ds_WO0201List.set(pos, "planOrgCdDesc", data["orgNm"]);
		});

	});

	$("#orgCdBtn").click(function(){
		if(ds_WO0201List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		var pos = ds_WO0201List.getPosition();
		if(pos < 0)
			return;

		var datas = {
			  orgCd : ds_WO0201List.get(pos, "orgCd")
			, orgNm : ds_WO0201List.get(pos, "orgDesc")
			, companyCd : ds_WO0201List.get(pos, "companyCd")
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){

			ds_WO0201List.set(pos, "orgCd", data["orgCd"]);
			ds_WO0201List.set(pos, "orgDesc", data["orgNm"]);
		});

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
        	$("#feqNm").val(data["eqNm"]);
		});

	});

	$("#wo0201Approval").click(function(){
		cf_ApprWO0201();
	});

	$("#wo0201ApprovalStatus").click(function(){
		var dutyNo = ds_WO0201List.get(CdRowNum, "woNo") ;

        datas = {
        	dutyNo : dutyNo,
        	userId : gv_userId,
        	companyCd : gv_companyCd,
        	apprTp : 'WOP'

        };
		var newWin = gf_PostOpen("/pw/jsp/common/popup/afStsPop.jsp", "afStsPop", "toolbar=no,scrollbars=no,width=900,height=500", datas, false     , true  , function(data){});
	});

	$("#wo0201Print").click(function(){
		gf_W0201Print() ;
	});


	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		wo0201List.repaint();
	});


	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		wo0201List.repaint();
	});


	//문서 그리드 이벤트
	wo0201List.setEvents({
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
  	            		companyCd : gv_companyCd
  	        		};
  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
  	        			ds_WO0201List.set(obj.dindex, "eqTp", data.clsCd);
  	        			ds_WO0201List.set(obj.dindex, "eqTpNm", data.clsNm);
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
				tmpWoNo = obj.item.woNo ;
				$("#stdNo, #stdNm").val("");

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
				} else {
					$('#atchIcon').attr('class','fab fa-sistrix');
				}

				/** [woSts] - 작업상태
				* BA	작업계획
				* BQ	계획확정
				* BS	계획결재
				* BX	계획취소
				* CA	작업수행
				* CS	작업결재
				* CX	작업취소
				* YZ	작업완료
				*/

				if(obj.list[obj.dindex].woSts == "BA" ) {
					$("#wo0201ApprovalStatus, #wo0201Approval").hide() ;
					// 계획자가 없는 경우
					if(obj.list[obj.dindex].planUserId == "") {
						// 계획자와 로그인자의 부서가 같은 경우
						if(obj.list[obj.dindex].planOrgCd == gv_orgCd) {
							$(".editInput").removeAttr('disabled');
							$(".editBtn").removeAttr('disabled');
							$("#eqNoBtn, #planUserCdBtn, #planOrgCdBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn").show() ;
							$("#wo0201Approval").show() ;
							fileAuth = "Y" ;
						// 계획자와 로그인자의 부서가 다른 경우
						} else {
							$(".editInput").attr('disabled',true);
							$(".editBtn").attr('disabled',true);
							$("#eqNoBtn, #planUserCdBtn, #planOrgCdBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn").hide() ;
							fileAuth = "N" ;
						}
					// 계획자가 있는 경우
					} else {
						if(obj.list[obj.dindex].planUserId == gv_userId) {
							$(".editInput").removeAttr('disabled');
							$(".editBtn").removeAttr('disabled');
							$("#eqNoBtn, #planUserCdBtn, #planOrgCdBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn").show() ;
							$("#wo0201Approval").show() ;
							fileAuth = "Y" ;

						} else {											// 계획자와 로그인자가 같은 경우 수정 불가능
							$(".editInput").attr('disabled',true);
							$(".editBtn").attr('disabled',true);
							$("#eqNoBtn, #planUserCdBtn, #planOrgCdBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn").hide() ;
							fileAuth = "N" ;
						}
					}
				} else {
					$(".editInput").attr('disabled',true);
					$(".editBtn").attr('disabled',true);
					$("#eqNoBtn, #planUserCdBtn, #planOrgCdBtn, #workUserCdBtn, #orgCdBtn, #stdNoBtn").hide() ;
					$("#wo0201ApprovalStatus, #wo0201Approval").hide() ;
					fileAuth = "N" ;
				}

				if (obj.dindex == -1) return ;
				cf_RetrieveJobList();
				cf_RetrieveCraftList();
				cf_RetrieveMaterialList();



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
            		      , companyCd : gv_companyCd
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
				if(obj.key == "workUserNm") {	// 인력,업체 코드

					if(obj.item.woSts == "BA") {
						var datas = {
							companyCd : gv_companyCd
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

					if(obj.item.woSts == "BA" || obj.item.woSts == "") {
						var orginData = [] ;
						var cnt = ds_MaterialList.size() ;

						for( var i = 0; i < cnt - 1; i++ ) {
							orginData.push(ds_MaterialList.getAllData()[i].partCd) ;
						}

						var datas = {
							companyCd : gv_companyCd,
							orginData : orginData
						};
						var newWin = gf_PostOpen("/pw/jsp/common/popup/materialPop.jsp", "materialPop", "toolbar=no,scrollbars=no,width=1400,height=660", datas, false, true, function(data){
							var sindex = obj.dindex ;
							var rowLength = data.length ;

							for( var i = 0 ; i < rowLength; i++ ) {
								ds_MaterialList.set(sindex, "companyCd", gv_companyCd);
								ds_MaterialList.set(sindex, "partCd", data[i].partCd);
								ds_MaterialList.set(sindex, "partNm", data[i].partNm);
								ds_MaterialList.set(sindex, "unitCd", data[i].unitCd);
								ds_MaterialList.set(sindex, "unitCost", data[i].unitCost);
								ds_MaterialList.set(sindex, "amount", ds_MaterialList.getAllData()[obj.dindex].useQty * data[i].unitCost);

								if(i < rowLength - 1) {
									var row = gf_DataSetAddRow(ds_MaterialList) ;
									ds_MaterialList.set(row, "woNo", ds_WO0201List.get(CdRowNum, "woNo"));
									ds_MaterialList.set(row, "useQty", 1);
									sindex = sindex + 1 ;
								}
							}
						});
					}
				}
			},
			onDataChanged: function(obj){
				if(obj.key == "useQty" || obj.key == "unitCost") {
					ds_MaterialList.set(obj.dindex, "amount", ds_MaterialList.get(obj.dindex,"useQty") * ds_MaterialList.get(obj.dindex,"unitCost"));

				}
			}
		}
	});

	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {
			eqClsDiv = "EQ_PRCS";
			ds_WO0201List.setAllData(ds_WO0201PrcsList.getAllData());
			ds_WO0201List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_WO0201List.setAllData(ds_WO0201TpList.getAllData());
			ds_WO0201List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_WO0201List.setAllData(ds_WO0201LocList.getAllData());
			ds_WO0201List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_WO0201List.setAllData(ds_WO0201MyList.getAllData());
			ds_WO0201List.setPosition(CdRowNumMy);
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
		if(ds_WO0201List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}
		event.preventDefault();

		var position = ds_WO0201List.getPosition();
		var datas = {
			companyCd : gv_companyCd,
			revNo : gv_revNo
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/stdNoPop.jsp", "stdNoPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
			$("#stdNo").val(data["stdNo"]);
        	$("#stdNm").val(data["stdNm"]);
		});
	});

	//작업표준 적용버튼 이벤트
	$("#applyBtn").on("click", function(event){
		if(ds_WO0201List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		cf_ApplyStd();
	});

	$("#workCndtCd").on('change', function() {
		$(this).val();
		if($(this).val() == "C04") {
			$("#workCndtHour").removeAttr('disabled');

		} else {
			$("#workCndtHour").attr('disabled', true);
			ds_WO0201List.set(CdRowNum, "workCndtHour", "");
		}

	});



	//계획확정버튼 이벤트
//	$("#planConfirmBtn").on("click", function(event){
//		/*
//		계획확정 시 MOM 생산 I/F 하여 생산에서 합의 완료 되는 경우 결재요청 가능한 상태가 됨
//		I/F전에는 임시로 계획확정상태 변경
//		*/
//		cf_PlanConfirmWO0201() ;
//	});

}

function f_OrgPopCallback(ds_SelOrgList){
	var pos = ds_WO0201List.getPosition();
	ds_WO0201List.set(pos, "orgCd", ds_SelOrgList.orgCd);
	ds_WO0201List.set(pos, "orgDesc", ds_SelOrgList.orgNm);
}

function f_PlanorgPopCallback(ds_SelOrgList){
	var pos = ds_WO0201List.getPosition();
	ds_WO0201List.set(pos, "planOrgCd", ds_SelOrgList.orgCd);
	ds_WO0201List.set(pos, "planOrgCdDesc", ds_SelOrgList.orgNm);
}
/**
* @class Grid Attach File Popup Callback
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_gridFilePopCallback(ds_FileAttach){
	var rowPos = ds_WO0201List.getPosition() ;
	if(ds_FileAttach.get(0,"fileCount") == 0) {		//파일수가 없을경우 fileAtchId 초기화
		$("#atchIcon").attr('class', 'fab fa-sistrix') ;
		ds_WO0201List.set(rowPos, "fileAtchId", "");
	} else {
		$("#atchIcon").attr('class', 'fas fa-save') ;
		ds_WO0201List.set(rowPos, "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
	}
	if(ds_FileAttach.get(0,"fileModify") == "Y") {		//파일을 수정했을 경우
		if(ds_WO0201List._rows[rowPos]._rowStatus == "NORMAL") {
			ds_WO0201List._rows[rowPos]._rowStatus = "UPDATE" ;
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

	gf_GetCommCds("WO_TP",  ds_fWoTpCdDs);
	gf_GetCommCds("WO_TP",  ds_WoTpCdDs, function(){
		ds_WoTpCdDs.insert(0, {
			   code: "",
			   value : ""
		    });
		});
	gf_GetCommCds("WORK_CNDT_CD",  ds_WorkCndtCdDs, function(){
		ds_WorkCndtCdDs.insert(0, {
			   code: "",
			   value : ""
		    });
		});
	gf_GetCommCds("WO_KIND",  ds_WoKindCdDs, function(){
		ds_WoKindCdDs.insert(0, {
			   code: "",
			   value : ""
		    });
		});
	gf_GetCommCds("OCCPT_CD",  ds_occptCdDs);
	gf_GetCommCds("IN_OUT",  ds_InOutDiv);

	gf_GetCommCds("WO_STS",  ds_fWoStsCdDs);
	gf_GetCommCds("WO_DIV",  ds_WoDivCd);

	gf_GetCommCds("WO_STS",  ds_woStsCdDs, function(){
		ds_woStsCdDs.insert(0, {
			   code: "",
			   value : ""
	    });
	});

	$('#fWoSts').multipleSelect({width: 200});
	$('#fWoTp').multipleSelect({width: 200});

	gf_GetCommCds("REPAIR_TP",  ds_repairTp, function(){
		ds_repairTp.insert(0, {
			   code: "",
			   value : ""
	    });
	});

	$('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');

	if(v_orgCd != '' && v_woSts != '') {
	 	$("#fWoSts").val("");
		$("#fWoSts").val(v_woSts);
		$('#fWoSts').multipleSelect({width: 200});
		$("#fPlanOrgCd").val(v_orgCd);
		$("#fPlanOrgNm").val(v_orgNm);
		$('#fWoSts').multipleSelect({width: 200});
		cf_RetrieveWO0201List();
	}

	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	cf_RetrieveWO0201Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

	if(v_woNo != ''){
		$('#fWoSts').val(['BA', 'BQ', 'BS', 'BX']);
		$('#fWoSts').multipleSelect({width: 200});

		cf_RetrieveWO0201List();
	}

	if(v_clsCdOne != "" && v_clsCdOne !== null) {
		clsCdOne = v_clsCdOne;
		eqClsDiv = v_eqClsDiv;

		$('#fWoTp').val(['WT01']);
		$('#fWoTp').multipleSelect({width: 200});

		$('#fWoSts').val(['CS','CX','YZ']);
		$('#fWoSts').multipleSelect({width: 200});

		if(v_eqClsDiv == 'EQ_PRCS') {
			$('a[href="#treeTabs-Prcs"]').tab('show');
			$('#treeTabs-Tp').attr('class','tab-pane');
			$('#treeTabs-Loc').attr('class','tab-pane');
		} else if(v_eqClsDiv == 'EQ_TP') {
			$('a[href="#treeTabs-Tp"]').tab('show');
			$('#treeTabs-Prcs').attr('class','tab-pane');
			$('#treeTabs-Loc').attr('class','tab-pane');

		} else if(v_eqClsDiv == 'EQ_LOC') {
			$('a[href="#treeTabs-Loc"]').tab('show');
			$('#treeTabs-Prcs').attr('class','tab-pane');
			$('#treeTabs-Tp').attr('class','tab-pane');
		}

		cf_RetrieveWO0201List() ;
	}

}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveWO0201Tree(){
	ds_WO0201List.clear();
	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_WO0201List
	                , funcName : cf_RetrieveWO0201ListToTree
	                , root : ""
	                  }
	cf_treeRender(treeParams);


	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_WO0201List
	                , funcName : cf_RetrieveWO0201ListToTree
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
function cf_RetrieveWO0201List(){
	retrieveDiv = "FORM";
	clsCd = "";

	var fWoSts = gf_MultiSelectParam($("#fWoSts").val());
	if(fWoSts == "") {
		fWoSts  = "'BA', 'BQ', 'BS', 'BX'";
		$("#fWoSts").val(['BA', 'BQ', 'BS', 'BX']);
		$('#fWoSts').multipleSelect({width: 200});
	}
	var filterEqSts = gf_MultiSelectParam($("#filterEqStsS").val());
	var fWoTp = gf_MultiSelectParam($("#fWoTp").val());

	var params = {
			revNo : gv_revNo,
			userId : gv_userId,
			companyCd : gv_companyCd,
			fWoNo : $("#fWoNo").val(),
			fWoNm : $("#fWoNm").val(),
			feqNo : $("#feqNo").val(),
			fWoTp : fWoTp,
			fWoSts : fWoSts,
			fPlanOrgCd : $("#fPlanOrgCd").val(),
			pwoNo  : v_woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/wo/retrieveWO0201List.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveWO0201ListToTree(){
	retrieveDiv = "TREE";

	if (clsCd == 'N') return ;

	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			eqNo : clsCd,
			eqClsDiv : eqClsDiv,
			clsCdOne : clsCdOne,				//Tree 클릭했을떄의 설비번호
			userId : gv_userId
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/wo/retrieveWO0201ListToTree.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveJobList(){

	var woNo="";
	if(ds_WO0201List.get(CdRowNum, "woNo")!=null)
	{

		woNo=ds_WO0201List.get(CdRowNum, "woNo");
	}

	var params = {
			revNo : gv_revNo,
			companyCd : ds_WO0201List.get(CdRowNum, "companyCd"),
			woNo : woNo
	};

	var dataSets ={
	};


	gf_Transaction("RETRIEVE_WOJOB", "/pw/wo/retrieveWoJobList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveCraftList(){

	var woNo="";
	if(ds_WO0201List.get(CdRowNum, "woNo")!=null)
	{
		woNo=ds_WO0201List.get(CdRowNum, "woNo");
	}

	var params = {
			revNo : gv_revNo,
			companyCd : ds_WO0201List.get(CdRowNum, "companyCd"),
			woNo : woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WOCRAFT", "/pw/wo/retrieveWoCraftList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveMaterialList(){

	var woNo="";
	if(ds_WO0201List.get(CdRowNum, "woNo")!=null)
	{
		woNo=ds_WO0201List.get(CdRowNum, "woNo");
	}

	var params = {
			revNo : gv_revNo,
			companyCd : ds_WO0201List.get(CdRowNum, "companyCd"),
			woNo : woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WOMATERIAL", "/pw/wo/retrieveWoMaterialList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Menu for storing.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveWO0201(){

	if(!ds_WO0201List.isUpdate()&& !ds_JobList.isUpdate() &&!ds_CraftList.isUpdate() &&!ds_MaterialList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('wo0201List')) {
		return false ;
	}

	var fileAtchId = ds_WO0201List.get(CdRowNum, "fileAtchId");
	var params = {
			fileAtchId:fileAtchId
	};
	var dataSets = {
			ds_WO0201List    : ds_WO0201List.getAllData("U")
			,ds_JobList      : ds_JobList.getAllData("U")
			,ds_CraftList    : ds_CraftList.getAllData("U")
			,ds_MaterialList : ds_MaterialList.getAllData("U")
	};

	if(v_saveDiv == "I") {
		v_GetPisition = 0;
		v_saveDiv = "U";
	} else {
		v_GetPisition = ds_WO0201List.getPosition() ;
	}
	v_key = ds_WO0201List.get(CdRowNum, "woNo") ;
	gf_Transaction("SAVE_WOP_FORM", "/pw/wo/saveWO0201.xpl", params, dataSets, "f_Callback", true);
}

function cf_ApprWO0201(){
	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('wo0201List, jobList, craftList, materialList')) {
		return false ;
	}
	event.preventDefault();
	var selectRows = ds_WO0201List.getSelectedRows();
	var ds_ReqList = new DataSet(["companyCd", "apprNo", "apprSts", "title", "appYmd", "appUser", "apprTp", "dutyNo", "cmmnt", "userId", "orgCd"]);
	var validMsg ;
	ds_ReqList.clearData() ;

	if( ds_WO0201List.getSelectedRows().length === 0  ){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
	} else {
		var msg = "";
		var row = 0 ;
		for (var i = 0; i < selectRows.length; i++) {
			row = i + 1 ;
       		if ( ds_WO0201List.get(selectRows[i],"woSts") == "BA" ){
       		   if (ds_WO0201List.get(selectRows[i],"planOrgCd") != gv_orgCd){
					msg = msg + '[결재요청불가 - 로그인자 부서와 결재부서가 다름니다.] [' + ds_WO0201List.get(selectRows[i],"woStsNm") + '] [' + ds_WO0201List.get(selectRows[i],"woNm") + '] [Row : ' + row + '] \n' ;

       		   }
             } else {
					msg = msg + '[결재요청불가 - '  + ds_WO0201List.get(selectRows[i],"woStsNm") + ' 입니다] [' + ds_WO0201List.get(selectRows[i],"woNm") + '] [Row : ' + row + '] \n' ;
         	}
    	}
    	if (msg != "") {
    		gf_AlertMsg(msg);
    		return false ;
    	}

 		for (var k = 0; k < selectRows.length; k++) {
 			v_key = ds_WO0201List.get(selectRows[k],"woNo");
	    	dutyNo = ds_WO0201List.get(selectRows[k], "woNo") ;
	    	apprTp = "WOP" ;
	    	title = ds_WO0201List.get(selectRows[k], "woNm") ;
	    	cmmnt = ds_WO0201List.get(selectRows[k], "cmmnt") ;

	    	var apprRow = gf_DataSetAddRow(ds_ReqList) ;

			ds_ReqList.set(apprRow, "apprNo", "");			//결재번호
			ds_ReqList.set(apprRow, "companyCd", gv_companyCd);	// 회사코드
			ds_ReqList.set(apprRow, "apprSts", "APP01");	//결재상태
			ds_ReqList.set(apprRow, "title", title);		//제목
			ds_ReqList.set(apprRow, "appYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));		//결재일자
			ds_ReqList.set(apprRow, "apprTp", apprTp);
			ds_ReqList.set(apprRow, "appUser", gv_userNm);		//기안자
			ds_ReqList.set(apprRow, "dutyNo", dutyNo);		//문서번호
			ds_ReqList.set(apprRow, "userId", gv_userId);
			ds_ReqList.set(apprRow, "orgCd", gv_orgCd);
			ds_ReqList.set(apprRow, "cmmnt", cmmnt);
        }
        datas = ds_ReqList.getAllData() ;
		var newWin = gf_PostOpen("/pw/jsp/common/popup/afReqPop.jsp", "afReqPop", "toolbar=no,scrollbars=no,width=900,height=940", datas, false     , true  , function(data){
 		      gf_ToastMsg("결재요청이 완료되었습니다.", 'primary', 'N') ;
		});
	}
}

function gf_W0201Print(){
	var selectRows = ds_WO0201List.getSelectedRows();
	var param = "";

	if(ds_WO0201List.getSelectedRows().length === 0){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		return;
	} else {
		for(var i = 0; i < selectRows.length; i++){
			param = param + ds_WO0201List.get(selectRows[i],"woNo") + ',';
		}
	}

	var url = gv_ContextPath + "/pw/jsp/common/report/wo/wo0201Print.jsp" + "?woNo=" + param + "&revNo=" + gv_revNo + "&stageDiv=" + gv_stageDiv;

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

function cf_dataCheck(){
	var msg = [] ;
	var row = 0 ;
	var k = 0 ;

	for (var i = 0, length = ds_WO0201List.size(); i < length; i++) {
		row = i + 1;
		if (ds_WO0201List.getStatus(i) === 'NORMAL'
				|| ds_WO0201List.getStatus(i) === 'DELETE')
			continue;

		var planStartYmd = ds_WO0201List.get(i, "planStartYmd") ;		//계획작업시작일자
		var planEndYmd = ds_WO0201List.get(i, "planEndYmd") ;			//계획작업종료일자

		if(planStartYmd != "" &&  planEndYmd !="") {					//일자가 둘다 널이 아닐경우
			var rtnMsg = gf_valid2Date(planStartYmd, planEndYmd) ;
			if (rtnMsg != "" ){
				msg[k] = '계획작업 ' + rtnMsg + ' [행 : ' + row + ']';
				k++;
				continue;												//일자에서  오류가 나면 시간은 체크할 필요 없음 ********** 추가 Validation 체크시 윗쪽에 스크립트 작성할 것
			}
			rtnMsg = "" ;
			var planStartTime = ds_WO0201List.get(i, "planStartTime") ;	//계획작업시작시간
			var planEndTime = ds_WO0201List.get(i, "planEndTime") ;		//계획작업종료시간

			if(planStartTime != "" &&  planEndTime !="") {				//시간이 둘다 널이 아닐경우
				if(planStartYmd == planEndYmd) {						//일자가 같을경우
					rtnMsg = gf_valid2Time(planStartTime, planEndTime) ;
					if (rtnMsg != "" ){
						msg[k] = '계획작업 ' + rtnMsg + ' [행 : ' + row + ']';
						k++;
					}
				}
			}
		}

		k = k + i;
	}
	return msg ;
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
	  		ds_WO0201List.setAllData(resultData.ds_WO0201List);
	  		if(eqClsDiv == "EQ_PRCS") {
	  			ds_WO0201PrcsList.setAllData(resultData.ds_WO0201List);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_WO0201TpList.setAllData(resultData.ds_WO0201List);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_WO0201LocList.setAllData(resultData.ds_WO0201List);
	  		} else if(eqClsDiv == "EQ_MY") {
	  			ds_WO0201MyList.setAllData(resultData.ds_WO0201List);
	  		}
  			gf_SetSort(wo0201List) ;
  			if (ds_WO0201List.size() > 0) {
	  			var findRow = ds_WO0201List.find("woNo", v_key);
				if (findRow == -1) {
					ds_WO0201List.setPosition(0);
				} else {
					ds_WO0201List.setPosition(findRow);
				}
	  		} else {
	        	ds_JobList.clear();
				ds_CraftList.clear();
				ds_MaterialList.clear();
	        }

	  		//넘겨온 param값 다시 초기화
	  		v_woNo = '';
			break;
	  	case "RETRIEVE_WOJOB" :
	  		ds_JobList.setAllData(resultData.ds_JobList);
  			gf_SetSort(jobList) ;
	  		if (ds_JobList.size() > 0) {
				ds_JobList.setPosition(0);
	  		}

			break;
	  	case "RETRIEVE_WOCRAFT" :
	  		ds_CraftList.setAllData(resultData.ds_CraftList);
	  		gf_SetSort(craftList) ;
	  		if (ds_CraftList.size() > 0) {
	  			ds_CraftList.setPosition(0);
	        } else {
	        	$("#craftAddRowSave").trigger("click");
	        }
			break;
	  	case "RETRIEVE_WOMATERIAL" :
	  		ds_MaterialList.setAllData(resultData.ds_MaterialList);
	  		gf_SetSort(materialList) ;
	  		if (ds_JobList.size() > 0) {
	  			ds_MaterialList.setPosition(0);
	  		}
			break;
	  	case "SAVE_PLAN_CONFIRM" :
	  		ds_PlanConfirm.clear() ;
	  		cf_RetrieveWO0201List();
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	case "SAVE_WOP_FORM" :
	  		ds_WO0201List.apply();
	  		ds_JobList.apply();
	  		ds_CraftList.apply();
	  		ds_MaterialList.apply();
	  		if(retrieveDiv == "FORM") {
				cf_RetrieveWO0201List();
			} else {
				cf_RetrieveWO0201ListToTree();
			}
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
		case "SELECT_STDNO_DATA2":
			ds_JobList.setAllData(resultData.ds_StNoListGrid2);
			for (var i = 0, length = ds_JobList.size(); i < length; i++) {
				ds_JobList.set(i, "woNo", tmpWoNo);

				ds_JobList.view()[i].setStatus("INSERT");
			}
			var wo0201ListSubJobSize = ds_JobList.size();
			if ( wo0201ListSubJobSize > 0){
				ds_JobList.setPosition(0);
			}
			break;
		case "SELECT_STDNO_DATA3":
			ds_CraftList.setAllData(resultData.ds_StNoListGrid3);
			for (var i = 0, length = ds_CraftList.size(); i < length; i++) {
				ds_CraftList.set(i, "woNo", tmpWoNo);

				ds_CraftList.view()[i].setStatus("INSERT");
			}
			var wo0201ListSubCraftSize = ds_CraftList.size();
			if ( wo0201ListSubCraftSize > 0){
				ds_CraftList.setPosition(0);
			}
			break;
		case "SELECT_STDNO_DATA4":
			ds_MaterialList.setAllData(resultData.ds_StNoListGrid4);
			for (var i = 0, length = ds_MaterialList.size(); i < length; i++) {
				ds_MaterialList.set(i, "woNo", tmpWoNo);

				ds_MaterialList.view()[i].setStatus("INSERT");
			}
			var wo0201ListSubCraftSize = ds_MaterialList.size();
			if ( wo0201ListSubCraftSize > 0){
				ds_MaterialList.setPosition(0);
			}
			break;
	  	default :
	  		break;
	  }
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/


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
    if(ds_WO0201List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}

function f_apprCallBack() {
	if(retrieveDiv == "FORM") {
		cf_RetrieveWO0201List();
	} else {
		cf_RetrieveWO0201ListToTree();
	}
	gf_ToastMsg("결재요청이 완료되었습니다.", 'primary', 'N') ;
}

function cf_ApplyStd(){
	if (ds_WO0201List.size() === 0) {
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


/**
* @class Menu for storing.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_PlanConfirmWO0201(){
	var rows = [];
	var params = {};
	var row ;
	var woNo ;
	rows = ds_WO0201List.getSelectedRows() ;

	if(rows.length == 0 ) {
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		return false;
	}

    for (var i = 0, length = rows.length; i < length; i++) {
      	woNo = ds_WO0201List.get(rows[i], "woNo");
      	companyCd = ds_WO0201List.get(rows[i], "companyCd");
        row = gf_DataSetAddRow(ds_PlanConfirm) ;
        ds_PlanConfirm.set(row, "woNo", woNo);
        ds_PlanConfirm.set(row, "companyCd", companyCd);
        ds_PlanConfirm.set(row, "woSts", "BQ");
    }

  	var dataSets = {
        ds_PlanConfirm : ds_PlanConfirm.getAllData("U")
  	};

	v_GetPisition = ds_WO0201List.getPosition() ;
   	gf_Transaction("SAVE_PLAN_CONFIRM", "/pw/wo/updatePlanConfirmWO0201.xpl", params, dataSets, "f_Callback", true);
}


function workTimeValidate(sYmd,sTime,eYmd,eTime) {
	var sTimeVal = $("#"+sTime).val().replaceAll(":","");
	var eTimeVal = $("#"+eTime).val().replaceAll(":","");
	var sYmdVal = $("#"+sYmd).val().replaceAll("-","");
	var eYmdVal = $("#"+eYmd).val().replaceAll("-","");
	if(!isNaN(sTimeVal) && !isNaN(eTimeVal)) {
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
	} else {
		$("#"+sTime).val("");
		$("#"+eTime).val("");
	}



}