﻿/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_WO0201List = new DataSet(["woNo", "woNm","woSts", "woStsNm", "reqOrgCdDesc","reqYmd","planOrgCd","planOrgCdDesc", "reqUserId","planUserId","planUserDesc","itemNo",
	"eqNm","reqStartYmd","reqEndYmd","planStartYmd","planEndYmd","reqNo","eqNo","woTp","woGrd","priorCd","workCndtCd","workCndtHour","woKind","prntWoNo",
	"orgCd","orgDesc","workUserId","workUserNm","planStartTime","planEndTime","cmmnt","fileAtchId","planLaborCost","planEtcCost", "workDesc", "woDiv", "woDivNm", "pmNo"]);

var ds_WO0201PrcsList = new DataSet(["woNo", "woNm","woSts", "woStsNm", "reqOrgCdDesc","reqYmd","planOrgCd","planOrgCdDesc", "reqUserId","planUserId","planUserDesc","itemNo",
	"eqNm","reqStartYmd","reqEndYmd","planStartYmd","planEndYmd","reqNo","eqNo","woTp","woGrd","priorCd","workCndtCd","workCndtHour","woKind","prntWoNo",
	"orgCd","orgDesc","workUserId","workUserNm","planStartTime","planEndTime","cmmnt","fileAtchId","planLaborCost","planEtcCost", "workDesc", "woDiv", "woDivNm"]);
var ds_WO0201TpList = new DataSet(["woNo", "woNm","woSts", "woStsNm", "reqOrgCdDesc","reqYmd","planOrgCd","planOrgCdDesc", "reqUserId","planUserId","planUserDesc","itemNo",
	"eqNm","reqStartYmd","reqEndYmd","planStartYmd","planEndYmd","reqNo","eqNo","woTp","woGrd","priorCd","workCndtCd","workCndtHour","woKind","prntWoNo",
	"orgCd","orgDesc","workUserId","workUserNm","planStartTime","planEndTime","cmmnt","fileAtchId","planLaborCost","planEtcCost", "workDesc", "woDiv", "woDivNm"]);
var ds_WO0201LocList = new DataSet(["woNo", "woNm","woSts", "woStsNm", "reqOrgCdDesc","reqYmd","planOrgCd","planOrgCdDesc", "reqUserId","planUserId","planUserDesc","itemNo",
	"eqNm","reqStartYmd","reqEndYmd","planStartYmd","planEndYmd","reqNo","eqNo","woTp","woGrd","priorCd","workCndtCd","workCndtHour","woKind","prntWoNo",
	"orgCd","orgDesc","workUserId","workUserNm","planStartTime","planEndTime","cmmnt","fileAtchId","planLaborCost","planEtcCost", "workDesc", "woDiv", "woDivNm"]);
var ds_WO0201MyList = new DataSet(["woNo", "woNm","woSts", "woStsNm", "reqOrgCdDesc","reqYmd","planOrgCd","planOrgCdDesc", "reqUserId","planUserId","planUserDesc","itemNo",
	"eqNm","reqStartYmd","reqEndYmd","planStartYmd","planEndYmd","reqNo","eqNo","woTp","woGrd","priorCd","workCndtCd","workCndtHour","woKind","prntWoNo",
	"orgCd","orgDesc","workUserId","workUserNm","planStartTime","planEndTime","cmmnt","fileAtchId","planLaborCost","planEtcCost", "workDesc", "woDiv", "woDivNm"]);

var ds_JobList = new DataSet(["seqNo", "workDesc", "cmmnt","woNo","planJobNo"]);
var ds_CraftList = new DataSet(["planOccptNo", "seqNo", "occptCd","workUserId","workUserNm","workHour","woNo","userCost"]);
//var ds_MaterialList = new DataSet(["seqNo", "planEtcNm", "planEtcCost","woNo","planEtcNo"]);
var ds_MaterialList = new DataSet(["woNo", "partCd", "partNm", "useQty", "unitCd", "unitCost", "amount"]);
var ds_PlanCancel = new DataSet(["woNo", "woSts"]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])


/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);
var ds_fWoTpCdDs = new DataSet(["code", "value"]);
var ds_WoTpCdDs = new DataSet(["code", "value"]);
var ds_WoGrdCdDs = new DataSet(["code", "value"]);
var ds_PriorCdDs = new DataSet(["code", "value"]);
var ds_WorkCndtCdDs = new DataSet(["code", "value"]);
var ds_WoKindCdDs = new DataSet(["code", "value"]);
var ds_occptCdDs = new DataSet(["code", "value"]);
var ds_woStsCdDs = new DataSet(["code", "value", "refCd1"]);
var ds_fWoStsCdDs = new DataSet(["code", "value", "refCd1"]);
//var ds_WoDivCdDs = new DataSet(["code", "value"]);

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
var fromMain = "";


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
        columns: [
                  {key: "woNo", label: "W/O No", width: 100, align: "center",enableFilter: true},
                  {key: "woNm", label: "작업명", width: 200, align: "left", editor : { type : "text"}},
                  {key: "woSts", label: "작업상태", width: 100, align: "center", sortable:true},
                  {key: "reqOrgCdDesc", label: "작업요청부서", width: 150, align: "center", sortable:true},
                  {key: "reqYmd", label: "작업요청일자", width: 100, align: "center", sortable:true},
                  {key: "planOrgCdDesc", label: "계획부서", width: 100, align: "left", sortable:true},
                  {key: "fileAtchId", label: "첨부파일", width: 70, align: "center", formatter: "attchButton", sortable: false},
                  {key: "reqUserId", label: "요청자", width: 100, align: "left", sortable:true},
                  {key: "planUserDesc", label: "계획자", width: 100, align: "left", sortable:true},
                  {key: "itemNo", label: "설비번호", width: 100, align: "center", sortable:true},
                  {key: "eqNm", label: "설비명", width: 150, align: "left", sortable:true},
                  {key: "reqStartYmd", label: "요청시작일자", width: 100, align: "center", sortable:true},
                  {key: "reqEndYmd", label: "요청종료일자", width: 100, align: "center", sortable:true},
                  {key: "planStartYmd", label: "계획시작일자", width: 100, align: "center", sortable:true},
                  {key: "planEndYmd", label: "계획종료일자", width: 100, align: "center", sortable:true},
                  {key: "reqNo", label: "요청번호", width: 100, align: "center", sortable:true},
	              {key: "eqNo", label: "설비번호", width: 100, align: "left", hidden:true},
	              {key: "planOrgCd", label: "설비번호", width: 100, align: "left", hidden:true},
	              {key: "planUserId", label: "설비번호", width: 100, align: "left", hidden:true},
	              {key: "woTp", label: "", width: 100, align: "left", hidden:true},
	              {key: "woGrd", label: "", width: 100, align: "left", hidden:true},
	              {key: "priorCd", label: "", width: 100, align: "left", hidden:true},
	              {key: "workCndtCd", label: "", width: 100, align: "left", hidden:true},
	              {key: "workCndtHour", label: "", width: 100, align: "left", hidden:true},
	              {key: "woKind", label: "", width: 100, align: "left", hidden:true},
	              {key: "prntWoNo", label: "", width: 100, align: "left", hidden:true},
	              {key: "orgCd", label: "", width: 100, align: "left", hidden:true},
	              {key: "orgDesc", label: "", width: 100, align: "left", hidden:true},
	              {key: "workUserId", label: "", width: 100, align: "left", hidden:true},
	              {key: "workUserNm", label: "", width: 100, align: "left", hidden:true},
	              {key: "planStartTime", label: "", width: 100, align: "left", hidden:true},
	              {key: "planEndTime", label: "", width: 100, align: "left", hidden:true},
	              {key: "cmmnt", label: "", width: 100, align: "left", hidden:true}
        ]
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
			        {key : "workUserId", label: "작업자", width:120, align: "left", formatter: "textButton", sortable:true},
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

	$("#planStartYmd").ax5picker({direction: "bottom", content: {type: 'date'}});
	$("#planEndYmd").ax5picker({direction: "bottom", content: {type: 'date'}});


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
	ds_WoGrdCdDs.bind($("#woGrd")[0], {val: "code", text: "value"});
	ds_PriorCdDs.bind($("#priorCd")[0], {val: "code", text: "value"});
	ds_WorkCndtCdDs.bind($("#workCndtCd")[0], {val: "code", text: "value"});
	ds_WoKindCdDs.bind($("#woKind")[0], {val: "code", text: "value"});
	ds_fWoStsCdDs.bind($("#fWoSts")[0], {val: "code", text: "value"});
	ds_woStsCdDs.bind($("#woSts")[0], {val: "code", text: "value"});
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
   gf_ContextMenu(wo0201List, "설비리스트") ;

   // ContextMenu 생성 및 엑셀 제목
   gf_ContextMenu(jobList, "스펙리스트") ;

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
		cf_RetrieveWO0201List();
	});
	/* Menu for storing. */
	$("#wo0201Save").click(function(){
		ds_WO0201List.saveRow();
		cf_SaveWO0201();
	});

	/* Menu for storing. */
	$("#wo0201PlanCancel").click(function(){
		var selectRows = ds_WO0201List.getSelectedRows();

    	if( ds_WO0201List.getSelectedRows().length === 0  ){
    		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
    	} else {
    		//작업요청 일때만 삭제가능
    		if (ds_WO0201List.get(selectRows, "woSts") === 'BA'){
    			cf_PlanCancelWO0201();
    		} else {
    			gf_ToastMsg('계획취소 대상이 아닙니다.', 'danger', 'N');
    		}
    	}

	});

	//검색 부서 버튼이벤트
	$("#fPlanOrgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			orgCd : $("#fPlanOrgCd").val(),
			orgNm : $("#fPlanOrgCdDesc").val()
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#fPlanOrgCd").val(data["orgCd"]);
        	$("#fPlanOrgCdDesc").val(data["orgNm"]);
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
		ds_WO0201List.set(row, "planStartTime", "00:00");
		ds_WO0201List.set(row, "planEndTime", "00:00");
		ds_WO0201List.set(row, "woTp", "WT01");
		ds_WO0201List.set(row, "woGrd", "B");
		ds_WO0201List.set(row, "priorCd", "P02");
		ds_WO0201List.set(row, "workCndtCd", "C01");
		ds_WO0201List.set(row, "woSts", "BA");

		ds_WO0201List.set(row, "planStartYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
		ds_WO0201List.set(row, "planEndYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );

		$("#wo0201Form :input").removeAttr('disabled');
		$("#woSts").attr('disabled',true);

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
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn0").attr("aria-expanded") == "false" ) {
				$("#toggleBtn0").trigger("click") ;
			}
			var row = gf_DataSetAddRow(ds_JobList) ;
			ds_JobList.set(row, "woNo", ds_WO0201List.get(CdRowNum, "woNo"));
		}
	});

	/* Delete Row Item. */
	$("#jobDelRowSave").click(function(){
		if (ds_WO0201List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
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
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn1").attr("aria-expanded") == "false" ) {
				$("#toggleBtn1").trigger("click") ;
			}
			var row = gf_DataSetAddRow(ds_CraftList) ;
			ds_CraftList.set(row, "woNo", ds_WO0201List.get(CdRowNum, "woNo"));
		}
	});

	/* Delete Row Item. */
	$("#craftDelRowSave").click(function(){
		if (ds_WO0201List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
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
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn2").attr("aria-expanded") == "false" ) {
				$("#toggleBtn2").trigger("click") ;
			}
			var row = gf_DataSetAddRow(ds_MaterialList) ;
			ds_MaterialList.set(row, "woNo", ds_WO0201List.get(CdRowNum, "woNo"));
			ds_MaterialList.set(row, "useQty", 1);
		}
	});

	/* Delete Row Item. */
	$("#materialDelRowSave").click(function(){
		if (ds_WO0201List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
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
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
	        return false;
		}

		var pos = ds_WO0201List.getPosition();
		var param = {
					fileAttach : ds_WO0201List.get(pos, "fileAtchId")
					, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
				};
				gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
	});

	//상세정보 설비 버튼 이벤트
	$("#eqNoBtn").on("click",function(event){
		if(ds_WO0201List.size() === 0){
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_WO0201List.getPosition();
		var datas = {
			 eqNo : ds_WO0201List.get(position,"eqNo")
		   , revNo : gv_revNo
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
        	ds_WO0201List.set(position, "eqNm", data["eqNm"]);
        	ds_WO0201List.set(position, "eqNo", data["eqNo"]);
		});

	});

	//계획자 버튼 이벤트
	$("#planUserCdBtn").on("click",function(event){
		if(ds_WO0201List.size() === 0){
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_WO0201List.getPosition();
		var datas = {
			 userId : ds_WO0201List.get(position,"planUserId")   
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=540", datas, false, true, function(data){
			ds_WO0201List.set(position, "planUserId", data["userId"]);
        	ds_WO0201List.set(position, "planUserDesc", data["userNm"]);
		});

	});

	//작업자 버튼 이벤트
	$("#workUserCdBtn").on("click",function(event){
		if(ds_WO0201List.size() === 0){
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_WO0201List.getPosition();
		var datas = {
			 userId : ds_WO0201List.get(position,"workUserId")
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=540", datas, false, true, function(data){
			ds_WO0201List.set(position, "workUserId", data["userId"]);
        	ds_WO0201List.set(position, "workUserNm", data["userNm"]);
		});
	});

	$("#PlanOrgCdBtn").click(function(){
		if(ds_WO0201List.size() === 0){
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
	        return false;
		}

		var pos = ds_WO0201List.getPosition();
		if(pos < 0)
			return;
			
			
		event.preventDefault();
		var datas = {
			 orgCd : ds_WO0201List.get(pos, "planOrgCd")
			,orgNm : ds_WO0201List.get(pos, "planOrgCdDesc")
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
		
			ds_WO0201List.set(pos, "planOrgCd", data["orgCd"]);
			ds_WO0201List.set(pos, "planOrgCdDesc", data["orgNm"]);
		});

	});

	$("#orgCdBtn").click(function(){
		if(ds_WO0201List.size() === 0){
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
	        return false;
		}

		var pos = ds_WO0201List.getPosition();
		if(pos < 0)
			return;
			
		var datas = {
			 orgCd : ds_WO0201List.get(pos, "planOrgCd")
			,orgNm : ds_WO0201List.get(pos, "planOrgCdDesc")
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
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
        	$("#feqNoDesc").val(data["eqNm"]);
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
        	apprTp : 'WOP'

        };
		var newWin = gf_PostOpen("/pw/jsp/common/popup/afStsPop.jsp", "afStsPop", "toolbar=no,scrollbars=no,width=900,height=500", datas, false     , true  , function(data){});
	});

	$("#wo0201Print").click(function(){
		gf_W0201Print() ;
	});

	//작업계획서 버튼 클릭시 작업계획서로 이동
	$("#wo0201WorkPlan").on("click",function(event){

		event.preventDefault();

    	if( ds_WO0201List.getSelectedRows().length === 0  ){
    		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
    		return false;
    	}

    	var selectRows = ds_WO0201List.getSelectedRows();
		var woNo = '';
		var params = '';
		var woDiv = '';
		var pmNo = '';

    	for(var i=0; i < selectRows.length; i++){
        	if ( ds_WO0201List.get(selectRows[i],"woDiv") === 'WO0201'){
        		gf_ToastMsg('W/O생성구분이 작업계획서 입니다. 다른 생성구분을 선택해주세요.', 'danger', 'N') ;
        		return false;
        	}

    		if ( ds_WO0201List.get(selectRows[0],"woDiv") != ds_WO0201List.get(selectRows[i],"woDiv") ) {
        		gf_ToastMsg('같은 종류의 W/O생성구분만 선택이 가능합니다.', 'danger', 'N') ;
        		return false;
    		} else if ( ds_WO0201List.get(selectRows[i],"woDiv") === 'MT0401') {
        		pmNo = pmNo + "'"+ds_WO0201List.get(selectRows[i],"pmNo")+"'";
        		if(i+1 != selectRows.length){
        			pmNo = pmNo + ",";
        		}
    		} else if ( ds_WO0201List.get(selectRows[i],"woDiv") === 'MT0201') {
        		pmNo = pmNo + "'"+ds_WO0201List.get(selectRows[i],"pmNo")+"'";
        		if(i+1 != selectRows.length){
        			pmNo = pmNo + ",";
        		}
    		}else {
        		woNo = woNo + "'"+ds_WO0201List.get(selectRows[i],"woNo")+"'";
        		if(i+1 != selectRows.length){
        			woNo = woNo + ",";
        		}
    		}
    	}

		parent.$("#main").hide(0, function(){
			parent.$("#tabMain").show(0, function(){
			});
		});

		params = {
				woNo:woNo,
				pmNo:pmNo
		}

		//parent.f_AddTab("WO0301", params) ;
		parent.f_AddTab(ds_WO0201List.get(selectRows[0],"woDiv"), params) ;

	});

	//작업결과서 버튼 클릭시 작업계획서로 이동
	$("#wo0201WorkResult").on("click",function(event){
		event.preventDefault();

    	if( ds_WO0201List.getSelectedRows().length === 0  ){
    		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
    		return false;
    	}

    	var selectRows = ds_WO0201List.getSelectedRows();
		var woNo = '';
		var params = '';

    	for(var i=0; i < selectRows.length; i++){
    		woNo = woNo + "'"+ds_WO0201List.get(selectRows[i],"woNo")+"'";
    		if(i+1 != selectRows.length){
    			woNo = woNo + ",";
    		}
    	}

		parent.$("#main").hide(0, function(){
			parent.$("#tabMain").show(0, function(){
			});
		});

		params = {
				woNo:woNo
		}
		parent.f_AddTab("WO0301", params) ;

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
	  	   						, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
	  	   					};
	  	   					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
            	}
            	 if(obj.key == "eqTpNm") {	//자료종류 팝업
  	            	var datas = {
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

				if(obj.list[obj.dindex].woSts == 'BS' || obj.list[obj.dindex].woSts == 'CS' || obj.list[obj.dindex].woSts == 'YZ') {	// 작업상태가 계획결재, 작업결재, 작업완료 인 경우 수정 불가능
					$("#wo0201Form :input").attr('disabled',true);
				} else {
					if(obj.list[obj.dindex].planUserId == "") {	// 계획자가 없는 경우
						if(obj.list[obj.dindex].planOrgCd == gv_orgCd) {	// 계획자와 로그인자가 같은 경우 수정 가능
							$("#wo0201Form :input").removeAttr('disabled');
							$("#woSts").attr('disabled',true);
						} else {											// 계획자와 로그인자가 같은 경우 수정 불가능
							$("#wo0201Form :input").attr('disabled',true);
						}
					} else {	// 계획자가 있는 경우
						if(obj.list[obj.dindex].planUserId == gv_userId) {
							$("#wo0201Form :input").removeAttr('disabled');
							$("#woSts").attr('disabled',true);
						} else {											// 계획자와 로그인자가 같은 경우 수정 불가능
							$("#wo0201Form :input").attr('disabled',true);
						}
					}
				}

				if(obj.list[obj.dindex].woDiv == 'WO0101'){
					$("#wo0201WorkPlan").text("작업요청서");
				}else if(obj.list[obj.dindex].woDiv == 'WO0201'){
					$("#wo0201WorkPlan").text("작업계획서");
				}else if(obj.list[obj.dindex].woDiv == 'MT0201'){
					$("#wo0201WorkPlan").text("예방정비");
				}else if(obj.list[obj.dindex].woDiv == 'MT0401'){
					$("#wo0201WorkPlan").text("UBM");
				}else if(obj.list[obj.dindex].woDiv == 'IN0601'){
					$("#wo0201WorkPlan").text("이상점검");
				}

				if(obj.list[obj.dindex].woSts != 'BA') {
					if(obj.list[obj.dindex].planOrgCd == gv_orgCd) {	// 계획자와 로그인자가 같은 경우 결재진행상태 버튼 show
						$("#wo0201ApprovalStatus").show();
					} else {											// 계획자와 로그인자가 다른 경우 결재진행상태 버튼 hide
						$("#wo0201ApprovalStatus").hide();
					}
					$("#wo0201PlanCancel").hide();
				} else {
					$("#wo0201ApprovalStatus").hide();
					$("#wo0201PlanCancel").show();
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
				 if(obj.key == "workUserId") {	//설비 팝업
					 var datas = {
					  };
					  var newWin = gf_PostOpen("/pw/jsp/common/popup/tradePop.jsp", "tradePop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
						  ds_CraftList.set(obj.dindex, "workUserId", data.tradeCd);
						  ds_CraftList.set(obj.dindex, "workUserNm", data.tradeNm);
					  });
				  }
			},
		}
	});

	//자재비 그리드 이벤트
	materialList.setEvents({
		body: {
			onExtendClick : function(obj){
				 if(obj.key == "partCd") {	//설비 팝업
					 var datas = {
					  };
					  var newWin = gf_PostOpen("/pw/jsp/common/popup/materialPop.jsp", "materialPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
						  ds_MaterialList.set(obj.dindex, "partCd", data.partCd);
						  ds_MaterialList.set(obj.dindex, "partNm", data.partNm);
						  ds_MaterialList.set(obj.dindex, "unitCd", data.unitCd);
						  ds_MaterialList.set(obj.dindex, "unitCost", data.unitCost);
						  ds_MaterialList.set(obj.dindex, "amount", ds_MaterialList.getAllData()[obj.dindex].useQty * data.unitCost);
					  });
				  }
			},
			onDataChanged: function(obj){
				if(obj.key == "useQty" || obj.key == "unitCost") {
					ds_MaterialList.set(obj.dindex, "amount", ds_MaterialList.getAllData()[obj.dindex].useQty * ds_MaterialList.getAllData()[obj.dindex].unitCost);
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
	ds_WO0201List.set(ds_WO0201List.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
}

/**
* @class When Form Onload - Form Init
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
	//$('#fWoSts').multipleSelect({width: 200});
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
	gf_GetCommCds("WO_GRD",  ds_WoGrdCdDs, function(){
		ds_WoGrdCdDs.insert(0, {
			   code: "",
			   value : ""
		    });
		});
	gf_GetCommCds("PRIOR_CD",  ds_PriorCdDs, function(){
		ds_PriorCdDs.insert(0, {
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

	gf_GetCommCds("WO_STS",  ds_fWoStsCdDs);

	gf_GetCommCds("WO_STS",  ds_woStsCdDs, function(){
		ds_woStsCdDs.filter("refCd1=='P'") ;
		ds_woStsCdDs.insert(0, {
			   code: "",
			   value : ""
	    });
	});
	$('#fWoSts').multipleSelect({width: 200});
	$('#fWoTp').multipleSelect({width: 200});

	$('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');

	$('#startTimeGrp').datetimepicker({
        format: 'HH:mm'
    });
	 $('#endTimeGrp').datetimepicker({
		 format: 'HH:mm'
	 });

	 if(v_orgCd != '' && v_woSts != '') {
	 	$("#fWoSts").val("");
		$("#fWoSts").val(v_woSts);
		$('#fWoSts').multipleSelect({width: 200});
		$("#fPlanOrgCd").val(v_orgCd);
		$("#fPlanOrgCdDesc").val(v_orgCdDesc);
	}

	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	if(v_orgCd != "" && v_orgCdDesc != "" && v_woSts != "") {
		fromMain = "MAIN";
	}

	cf_RetrieveWO0201Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

	if(v_woNo != ''){
		$('#fWoSts').val(['BA','BS','BX','CA','CS','CX','YZ']);
		$('#fWoSts').multipleSelect({width: 200});

		cf_RetrieveWO0201List();

		$('#fWoSts').val(['BA','BS','BX']);
		$('#fWoSts').multipleSelect({width: 200});

	}

	$("#defaultTable1").attr('class','body collapse');
	$("#toggleBtn1").attr("aria-expanded","false");
	$("#defaultTable2").attr('class','body collapse');
	$("#toggleBtn2").attr("aria-expanded","false");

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
	                , funcName : cf_RetrieveWO0201List
	                , root : fromMain
	                  }
	cf_treeRender(treeParams);


	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_WO0201List
	                , funcName : cf_RetrieveWO0201List
	                , root : fromMain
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

	if (clsCd == 'N') return ;

	var fWoSts = gf_MultiSelectParam($("#fWoSts").val());
	if(fWoSts == "") {
		fWoSts  = "'BA','BS','BX'";
		$("#fWoSts").val(['BA','BS','BX']);
		$('#fWoSts').multipleSelect({width: 200});
	}
	var filterEqSts = gf_MultiSelectParam($("#filterEqStsS").val());
	var fWoTp = gf_MultiSelectParam($("#fWoTp").val());

	var params = {
			revNo : gv_revNo,
			eqNo : clsCd,
			eqClsDiv : eqClsDiv,
			clsCdOne : clsCdOne,				//Tree 클릭했을떄의 설비번호
			userId : gv_userId,
			fWoNo : $("#fWoNo").val(),
			fWoNm : $("#fWoNm").val(),
			feqNo : $("#feqNo").val(),
			feqNoDesc : $("#feqNoDesc").val(),
			fWoTp : fWoTp,
			fWoSts : fWoSts,
			fPlanOrgCd : $("#fPlanOrgCd").val(),
			pwoNo  : v_woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/wo/retrieveWO0201List.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveJobList(){

	var woNo="";
	//console.log(CdRowNum);
	if(ds_WO0201List.get(CdRowNum, "woNo")!=null)
	{

		woNo=ds_WO0201List.get(CdRowNum, "woNo");
		//console.log(woNo);
	}

	var params = {
			revNo : gv_revNo,
			woNo : woNo
	};

	var dataSets ={
	};

	//console.log(params)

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
	if (!gf_ValChk('wo0201List, jobList, craftList, materialList')) {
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

	gf_Transaction("SAVE_WOP_FORM", "/pw/wo/saveWO0201.xpl", params, dataSets, "f_Callback", true);
}

function cf_ApprWO0201(){

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('wo0201List, jobList, craftList, materialList')) {
		return false ;
	}
	event.preventDefault();
	var selectRows = ds_WO0201List.getSelectedRows();
	var ds_ReqList = new DataSet(["apprNo", "apprSts", "title", "appYmd", "appUser", "apprTp", "dutyNo", "cmmnt", "userId", "orgCd"]);
	var validMsg ;
	ds_ReqList.clearData() ;

	if( ds_WO0201List.getSelectedRows().length === 0  ){
		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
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
	    	dutyNo = ds_WO0201List.get(selectRows[k], "woNo") ;
	    	apprTp = "WOP" ;
	    	title = ds_WO0201List.get(selectRows[k], "woNm") ;
	    	cmmnt = ds_WO0201List.get(selectRows[k], "cmmnt") ;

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
			/*
       		if ( ds_WO0201List.get(selectRows[k],"woSts") == "BA" ){
       		   if ( ds_WO0201List.get(selectRows[k],"planOrgCd") == gv_orgCd  ){
       		      gf_ToastMsg('계획부서가 [' + ds_WO0201List.get(selectRows[k],"woStsNm") + '] 다릅니다.' , 'danger', 'N') ;
       		   }
             } else {
         	   gf_ToastMsg('진행 상태가 [' + ds_WO0201List.get(selectRows[k],"woStsNm") + ']이라서 요청을 할 수 없습니다.' , 'danger', 'N') ;
         	}
         	*/
        }
        datas = ds_ReqList.getAllData() ;
		var newWin = gf_PostOpen("/pw/jsp/common/popup/afReqPop.jsp", "afReqPop", "toolbar=no,scrollbars=no,width=900,height=940", datas, false     , true  , function(data){
 		      cf_RetrieveWO0201List();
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
function cf_PlanCancelWO0201(){
	var rows = [];
	var params = {};
	var row ;
	var woNo ;
	rows = ds_WO0201List.getSelectedRows() ;

    for (var i = 0, length = rows.length; i < length; i++) {
      	woNo = ds_WO0201List.get(rows[i], "woNo");
        row = gf_DataSetAddRow(ds_PlanCancel) ;
        ds_PlanCancel.set(row, "woNo", woNo);
        ds_PlanCancel.set(row, "woSts", "BX");
    }

  	var dataSets = {
        ds_PlanCancel : ds_PlanCancel.getAllData("U")
  	};

   	gf_Transaction("SAVE_PLAN_CANCEL", "/pw/wo/savePlanCancelWO0201.xpl", params, dataSets, "f_Callback", true);
}

function gf_W0201Print(){
	var selectRows = ds_WO0201List.getSelectedRows();
	var param = "";

	if(ds_WO0201List.getSelectedRows().length === 0){
		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
		return;
	} else {
		for(var i = 0; i < selectRows.length; i++){
			param = param + ds_WO0201List.get(selectRows[i],"woNo") + ',';
		}
	}

	var url = gv_ContextPath + "/pw/jsp/common/report/wo/wo0201Print.jsp" + "?woNo=" + param + "&revNo=" + gv_revNo;;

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

		if (ds_JobList.size() === 0){
			msg[k] = '[계획내역] 계획내역의 작업은 필수 입력사항입니다. [행 : ' + row + ']';
			k++;
		}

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
	  			ds_WO0201List.setPosition(0);
				$("#wo0201WorkPlan").show();
				$("#wo0201WorkResult").show();
	        } else {
				$("#wo0201WorkPlan").hide();
				$("#wo0201WorkResult").hide();
	        }

	  		//넘겨온 param값 다시 초기화
	  		v_woNo = '';
			break;
	  	case "RETRIEVE_WOJOB" :
	  		ds_JobList.setAllData(resultData.ds_JobList);
	  		gf_SetSort(jobList) ;
			break;
	  	case "RETRIEVE_WOCRAFT" :
	  		ds_CraftList.setAllData(resultData.ds_CraftList);
	  		gf_SetSort(craftList) ;
			break;
	  	case "RETRIEVE_WOMATERIAL" :
	  		ds_MaterialList.setAllData(resultData.ds_MaterialList);
	  		gf_SetSort(materialList) ;
			break;
	  	case "SAVE_PLAN_CANCEL" :
	  		ds_PlanCancel.clear() ;
	  		cf_RetrieveWO0201List();
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	case "SAVE_WOP_FORM" :
	  		//ds_PrcsTree.setAllData(resultData.ds_PrcsTree);
	  		ds_WO0201List.apply();
	  		ds_JobList.apply();
	  		ds_CraftList.apply();
	  		ds_MaterialList.apply();

		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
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
	cf_RetrieveWO0201List();
	gf_ToastMsg("결재요청이 완료되었습니다.", 'primary', 'N') ;
}