﻿/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/
/*Menu Dataset */
var ds_EQ0101List = new DataSet(["companyCd", "revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
    , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","instYmd","cmmnt","eqPrcsNm","eqTp" , "eqLoc", "eqLocNm"
    , "prntEqNo", "eqRevNo", "eqRevSeq", "eqRevYmd", "mngRecNo", "mngRecNm", "eqRevStartYmd", "eqRevSts" , "supplierCd", "supplierNm"
    , "plantCode", "factoryCode"
    , "assetMng", "useYn", "fstRegUserId", "eqLine", "powerEfficient", "treeLvl", "fileCnt", "eqLineNm"]);
var ds_EQ0101PrcsList = new DataSet(["companyCd", "revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
    , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","instYmd","cmmnt","eqPrcsNm","eqTp" , "eqLoc", "eqLocNm"
    , "prntEqNo", "eqRevNo", "eqRevSeq", "eqRevYmd", "mngRecNo", "mngRecNm", "eqRevStartYmd", "eqRevSts" , "supplierCd", "supplierNm"
    , "plantCode", "factoryCode"
    , "assetMng", "useYn", "fstRegUserId", "eqLine", "powerEfficient", "fileCnt", "eqLineNm"]);
var ds_EQ0101TpList = new DataSet(["companyCd", "revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
    , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","instYmd","cmmnt","eqPrcsNm","eqTp" , "eqLoc", "eqLocNm"
    , "prntEqNo", "eqRevNo", "eqRevSeq", "eqRevYmd", "mngRecNo", "mngRecNm", "eqRevStartYmd", "eqRevSts"  , "supplierCd", "supplierNm"
    , "plantCode", "factoryCode"
    , "assetMng", "useYn", "fstRegUserId", "eqLine", "powerEfficient", "fileCnt", "eqLineNm"]);
var ds_EQ0101LocList = new DataSet(["companyCd", "revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
    , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","instYmd","cmmnt","eqPrcsNm","eqTp" , "eqLoc", "eqLocNm"
    , "prntEqNo", "eqRevNo", "eqRevSeq", "eqRevYmd", "mngRecNo", "mngRecNm", "eqRevStartYmd", "eqRevSts"  , "supplierCd", "supplierNm"
    , "plantCode", "factoryCode"
    , "assetMng", "useYn", "fstRegUserId", "eqLine", "powerEfficient", "fileCnt", "eqLineNm"]);
var ds_EQ0101MyList = new DataSet(["companyCd", "revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
    , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","instYmd","cmmnt","eqPrcsNm","eqTp" , "eqLoc", "eqLocNm"
    , "prntEqNo", "eqRevNo", "eqRevSeq", "eqRevYmd", "mngRecNo", "mngRecNm", "eqRevStartYmd", "eqRevSts"  , "supplierCd", "supplierNm"
    , "plantCode", "factoryCode"
    , "assetMng", "useYn", "fstRegUserId", "eqLine", "powerEfficient", "fileCnt", "eqLineNm"]);
var ds_SpecList = new DataSet(["companyCd", "seqNo", "eqSpecNm", "eqSpecVal", "cmmnt", "eqSpecNo","eqNo"]);
var ds_WoHist = new DataSet(["companyCd", "startYmd", "endYmd", "woNo", "woNm", "planOrgCd", "planOrgNm", "orgCd", "orgNm", "cmmnt", "woSts", "workUserId", "workUserNm", "eqGrd", "eqNo"]);
var ds_EqHist = new DataSet(["companyCd", "inputNo", "inputNm", "eqNo", "workDesc", "orgCd", "orgNm","workUserId","workUserNm", "fileAtchId", "startYmd","endYmd","startTime","endTime"]);
var ds_EqStd = new DataSet(["companyCd", "stdNo", "stdNm", "cmmnt", "eqNo", "oldStdNo"]);
var ds_InspList = new DataSet(["companyCd", "chkNo", "chkNm", "eqNo", "eqNm", "chkTp", "cycleCd", "cycleTp", "cycleDesc", "orgCdDesc"]);
var ds_InspHistList = new DataSet(["companyCd", "chkNo", "orgCd", "orgCdDesc", "actlYmd", "cycleCd", "cycleTp", "cycleDesc", "cmpltYn", "cmplYmd", "resultCount", "chkUserId", "chkUserNm"]);
var ds_BomList = new DataSet(["companyCd", "bomNo", "eqNo", "partCd", "partNm", "unitCost", "unitCd" ]) ;
var ds_EQ0101RList = new DataSet(["companyCd", "revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
    , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","instYmd","cmmnt","eqPrcsNm","eqTp" , "eqLoc", "eqLocNm"
    , "prntEqNo", "eqRevNo", "mngRecNo", "mngRecNm", "eqRevSeq", "eqRevStartYmd", "eqRevSts", "eqRevStsNm", "eqRevNo"
    , "supplierCd", "supplierNm", "fstRegUserId", "fstRegDt", "plantCode", "factoryCode"
   , "assetMng", "useYn", "fstRegUserId", "eqLine", "powerEfficient"]);

var ds_EQ0102RList = new DataSet(["companyCd", "seqNo", "eqRevSeq", "eqSpecNm", "eqSpecVal", "cmmnt", "eqSpecNo", "eqNo"]);

var ds_EQ0108MList = new DataSet(["companyCd", "eqNo", "mnfctrCost", "mnfctrCostCd", "eqWeight", "phaseDiv", "voltage", "powerConsum", "powerEfficient", "horizontal"
	, "vertical", "squareMeter", "remarks"]);
var ds_EQ0108RList = new DataSet(["companyCd", "eqNo", "eqRevSeq", "mnfctrCost", "mnfctrCostCd", "eqWeight", "phaseDiv", "voltage", "powerConsum", "horizontal"
	, "vertical", "squareMeter", "remarks"]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])


var ds_EQ0101CopyList = new DataSet(["companyCd","revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
    , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","instYmd","cmmnt","eqPrcsNm","eqTp" ,  "eqLoc", "eqLocNm", "prntEqNo", "assetMng", "useYn" ]);

var ds_SpecCopyList = new DataSet(["companyCd","seqNo", "eqSpecNm", "eqSpecVal", "cmmnt", "eqSpecNo","eqNo"]);
var ds_EqStdCopy = new DataSet(["companyCd", "stdNo", "stdNm", "cmmnt", "eqNo", "oldStdNo"]);

/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);
var ds_eqStsCdDs = new DataSet(["code", "value"]);
var ds_eqStsCdMDs = new DataSet(["code", "value"]);
var ds_eqGrdCdDs = new DataSet(["code", "value"]);
var ds_eqDivCdDs = new DataSet(["code", "value"]);
var ds_eqClsCdDs = new DataSet(["code", "value"]);
var ds_ChkTp = new DataSet(["code", "value"]);

var ds_DataUnit = new DataSet([ "code", "value" ]); // 자료단위
var ds_UseYn = new DataSet([ "code", "value" ]); // 사용유무
var ds_DataDiv = new DataSet([ "code", "value" ]); // 데이터입력구분

var ds_EqRevSts = new DataSet([ "code", "value" ]); // 설비Rev상태

var ds_PlantCode = new DataSet([ "code", "value" ]); // 사업부코드
var ds_FactoryCode  = new DataSet(["code", "value", "refCd1"]); // 사업장코드

var ds_WorkGroup = new DataSet([ "code", "value" ]); // 작업반코드

var ds_MonetaryUnit = new DataSet([ "code", "value" ]); // 통화 코드
var ds_PhaseDiv = new DataSet([ "code", "value" ]); // 양산이관코드

var ds_WoSts = new DataSet([ "code", "value" ]);

var ds_TargetYn = new DataSet([ "code", "value" ]); // 대상여부

var ds_LineCd = new DataSet(["code", "value"]);

/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var v_EqNo = "";
var v_ChkNo = "";

var CdRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var CdRowNumMy = -1 ;
var eqClsDiv = "EQ_PRCS";	// 화면 시작 시 먼저 열리는 탭 종류
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수

var newDate = new Date();
var picker = new ax5.ui.picker();

var v_EqRevSeq = "";
var saveDiv = "C";	//저장구분 (C:생성/ U:수정)
var v_eqPrcs = "";
var v_eqTp = "";
var v_eqLoc = "";

var v_eqGroup = "";
var v_key = '' ;		//저장 전 키 값
var retrieveDiv = "FORM"; // 조회구분(트리 or 조회버튼)

// http://www.htmldrive.net/items/demo/1785/Useful-jQuery-Tree-Plugin-zTree
// EQ0101.js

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
//	eq0101List.bind("contextmenu", function (e, grid) {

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
	eq0101List = new ax5.ui.grid({
        target: $('#eq0101List'),
        columns: [
                  {key: "eqNo", label: "설비번호", width: 100, align: "left"},
                  {key: "prntEqNo", label: "설비번호", width: 100, align: "left"},
                  {key: "eqNm", label: "설비명", width: 200, align: "left", sortable:true,enableFilter: true},
                  {key: "eqSts", label: "설비상태", width: 120, align: "left", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_eqStsCdDs }}},
                  {key: "eqPrcs", label: "기능위치", width: 100, align: "left", formatter: "textButton",sortable:false},
                  {key: "eqTpNm", label: "설비종류", width:120, align: "left", formatter: "textButton", sortable:true},
                  {key: "eqGrd", label: "설비등급", width: 80, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_eqGrdCdDs }}},
                  {key: "eqDiv", label: "설비구분", width: 100, align: "left", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_eqDivCdDs }}},
                  {key: "mnfctrVndr", label: "제작사", width: 150, align: "left", editor: {type: "text"}, sortable:false},
	              {key: "fileAtchId", label: "File", width: 70, align: "center", formatter: "attchButton", sortable: false},
                  {key: "mngOrgCd", label: "관리부서", width: 100, align: "left", hidden:true},
                  {key: "mngOrgNm", label: "관리부서", width: 100, align: "left", hidden:true},
                  {key: "mnfctrYmd", label: "제작일자", width: 100, align: "left", align: "center", editor: {type: "date"}, formatter: {type: "date", format: "yy-mm-dd", parse: "yy-mm-dd"}/*, formatter: "dateRender"*/},
                  {key: "modelNo", label: "Model No", width: 100, align: "left", hidden:true},
                  {key: "serialNo", label: "Serial No", width: 100, align: "left", hidden:true},
                  {key: "instYmd", label: "설치일자", width: 100, align: "left", hidden:true},
                  {key: "cmmnt", label: "비고", width: 100, align: "left", hidden:true},
                  {key: "eqPrcsNm", label: "비고", width: 100, align: "left", hidden:true},
                  {key: "eqTp", label: "비고", width: 100, align: "left", hidden:true}
        ],
            tree: {
                use: true,
                indentWidth: 10,
                arrowWidth: 15,
                iconWidth: 18,
                icons: {
                    openedArrow: '<i class="fa fa-caret-down" aria-hidden="true"></i>',
                    collapsedArrow: '<i class="fa fa-caret-right" aria-hidden="true"></i>',
                    groupIcon: '<i class="fa fa-folder-open" aria-hidden="true"></i>',
                    collapsedGroupIcon: '<i class="fa fa-folder" aria-hidden="true"></i>',
                    itemIcon: '<i class="fa fa-circle" aria-hidden="true"></i>'
                },
                columnKeys: {
                    parentKey: "prntEqNo",
                    selfKey: "eqNo"
                }
            }
	});

	eq0101List = eval(gf_EnvGrid(eq0101List)) ;

	specList = new ax5.ui.grid({
		target : $('#specList'),
		fixedWidth: true,
		columns : [{}]
	});

	specList = eval(gf_EnvGrid(specList)) ;

	woHist = new ax5.ui.grid({
		target : $('#woHist'),
		fixedWidth: true,
		columns : [{}]
	});

	woHist = eval(gf_EnvGrid(woHist)) ;

	eqHist = new ax5.ui.grid({
		target : $('#eqHist'),
		fixedWidth: true,
		columns : [{}]
	});

	eqHist = eval(gf_EnvGrid(eqHist)) ;

	eqStd = new ax5.ui.grid({
		target : $('#eqStd'),
		fixedWidth: true,
		columns : [{}]
	});

	eqStd = eval(gf_EnvGrid(eqStd)) ;


	inspList = new ax5.ui.grid({
		target : $('#inspList'),
		fixedWidth: true,
		columns : [{}]
	});

	inspList = eval(gf_EnvGrid(inspList)) ;

	inspHistList = new ax5.ui.grid({
		target : $('#inspHistList'),
		fixedWidth: false,
		columns : [{}]
	});

	inspHistList = eval(gf_EnvGrid(inspHistList)) ;

	bomList = new ax5.ui.grid({
		target : $('#bomList'),
		fixedWidth: true,
		columns : [{}]
	});

	bomList = eval(gf_EnvGrid(bomList)) ;

	eq0101RList = new ax5.ui.grid({
		target : $('#eq0101RList'),
		fixedWidth: true,
		columns : [{}]
	});

	eq0101RList = eval(gf_EnvGrid(eq0101RList)) ;

	eq0102RList = new ax5.ui.grid({
		target : $('#eq0102RList'),
		fixedWidth: true,
		columns : [{}]
	});

	eq0102RList = eval(gf_EnvGrid(eq0102RList)) ;

	$("#tabs").tabs({
		active : 0
	});

	$("#treeTabs").tabs({
		active : 0
	});

	$("#revTabs").tabs({
		active : 0
	});

	$("#mnfctrYmd").ax5picker({direction: "bottom", content: {type: 'date'}});
	$("#instYmd").ax5picker({direction: "bottom", content: {type: 'date'}});
	$("#acqYmd").ax5picker({direction: "bottom", content: {type: 'date'}});
	$("#disposalYmd").ax5picker({direction: "bottom", content: {type: 'date'}});

    $("#openEqDiv").hide();

    picker.bind({target: $('[data-ax5picker="basic"]'), direction: "bottom", content: {type: 'date'}}); // Multi date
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
	ds_EQ0101List.bind(eq0101List);
	ds_SpecList.bind(specList);
	ds_WoHist.bind(woHist);
	ds_EqHist.bind(eqHist);
	ds_EqStd.bind(eqStd);
	ds_InspList.bind(inspList);
	ds_InspHistList.bind(inspHistList);
	ds_BomList.bind(bomList);
	ds_EQ0101List.bind(eq0101Form);
	ds_EQ0101RList.bind(eq0101RList);
	ds_EQ0101RList.bind(eq0101RForm);
	ds_EQ0102RList.bind(eq0102RList);
	ds_EQ0108MList.bind(eq0108MForm);
	ds_EQ0108RList.bind(eq0108RForm);

	ds_eqStsCdDs.bind($("select[name=eqSts]")[0], {val: "code", text: "value"});
	ds_eqStsCdDs.bind($("select[name=eqSts]")[1], {val: "code", text: "value"});
	ds_eqGrdCdDs.bind($("select[name=eqGrd]")[0], {val: "code", text: "value"});
	ds_eqGrdCdDs.bind($("select[name=eqGrd]")[1], {val: "code", text: "value"});

	ds_eqStsCdMDs.bind($("#filterEqStsS")[0], {val: "code", text: "value"});
	ds_EqRevSts.bind($("select[name=eqRevSts]")[0], {val: "code", text: "value"});
	ds_EqRevSts.bind($("select[name=eqRevSts]")[1], {val: "code", text: "value"});

	ds_PlantCode.bind($("select[name=plantCode]")[0], {val: "code", text: "value"});
	ds_FactoryCode.bind($("select[name=factoryCode]")[0], {val: "code", text: "value"});

	ds_PlantCode.bind($("select[name=plantCode]")[1], {val: "code", text: "value"});
	ds_FactoryCode.bind($("select[name=factoryCode]")[1], {val: "code", text: "value"});

	ds_MonetaryUnit.bind($("select[name=mnfctrCostCd]")[0], {val: "code", text: "value"});
	ds_PhaseDiv.bind($("select[name=phaseDiv]")[0], {val: "code", text: "value"});
	ds_MonetaryUnit.bind($("select[name=mnfctrCostCd]")[1], {val: "code", text: "value"});
	ds_PhaseDiv.bind($("select[name=phaseDiv]")[1], {val: "code", text: "value"});

	ds_TargetYn.bind($("select[name=assetMng]")[0], {val: "code", text: "value"});
	ds_TargetYn.bind($("select[name=assetMng]")[1], {val: "code", text: "value"});

	ds_UseYn.bind($("select[name=useYn]")[0], {val: "code", text: "value"});
	ds_UseYn.bind($("select[name=useYn]")[1], {val: "code", text: "value"});
	ds_UseYn.bind($("#filterUseYnS")[0], {val: "code", text: "value"});

}

/**
* @class When Form Onload - Element/Component Event Init.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SetEventListener()
{
	// ContextMenu 생성 및 엑셀 제목
	gf_ContextMenu(eq0101List, "설비리스트") ;

	// ContextMenu 생성 및 엑셀 제목
	gf_ContextMenu(specList, "스펙리스트") ;


	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#eq0101Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#eq0101Retrieve").click(function(){
		v_key = "";
		cf_RetrieveEQ0101List();
	});
	/* Menu for storing. */
	$("#eq0101Save").click(function(){

		ds_EQ0101List.saveRow();

		for(var i = 0; i < ds_SpecList.size(); i++ ) {
			ds_SpecList.set(i,"eqNo", $("#eqNo").val()) ;
			ds_SpecList.set(i,"companyCd", gv_companyCd) ;
		}

		for(var i = 0; i < ds_EqStd.size(); i++ ) {
			ds_EqStd.set(i,"eqNo", $("#eqNo").val()) ;
			ds_EqStd.set(i,"companyCd", gv_companyCd) ;
		}

		ds_EQ0108MList.set(0,"eqNo", $("#eqNo").val()) ;
		ds_EQ0108MList.set(0,"companyCd", gv_companyCd) ;
		if(ds_EQ0108MList.get(0,"mnfctrCost") == "") {
			ds_EQ0108MList.set(0,"mnfctrCost", "0");
			ds_EQ0108MList.set(0,"mnfctrCostCd", "KRW");
		}

		cf_SaveEQ0101();
	});

	/* 설비복사기능 */
	$("#eq0101Copy").click(function(){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		} else {
			ds_EQ0101CopyList = ds_EQ0101List.getAllData()[ds_EQ0101List.getPosition()] ;
			ds_SpecCopyList.setAllData(ds_SpecList.getAllData());
			ds_EqStdCopy.setAllData(ds_EqStd.getAllData());

			var row = gf_DataSetAddRow(ds_EQ0101List) ;
			fv_EqNoSeqData = gf_GetDBSequence("EQ_NO_SEQ_01");
			ds_EQ0101List.set(row, "eqNo", ds_EQ0101CopyList.eqNo.replace(/[0-9]/g,"") + fv_EqNoSeqData);
			ds_EQ0101List.set(row, "prntEqNo", ds_EQ0101CopyList.prntEqNo); // 상위설비 로직추가 필요 - 트리에서 선택한 Node가 공정/종류/위치면 상위는 '!', 설비면 설비코드로 세팅함
			ds_EQ0101List.set(row, "revNo", ds_EQ0101CopyList.revNo);
			ds_EQ0101List.set(row, "eqNm", ds_EQ0101CopyList.eqNm);
			ds_EQ0101List.set(row, "plantCode", ds_EQ0101CopyList.plantCode);
			ds_EQ0101List.set(row, "factoryCode", ds_EQ0101CopyList.factoryCode);
			ds_EQ0101List.set(row, "eqPrcs", ds_EQ0101CopyList.eqPrcs);
			ds_EQ0101List.set(row, "eqPrcsNm", ds_EQ0101CopyList.eqPrcsNm);
			ds_EQ0101List.set(row, "eqTp", ds_EQ0101CopyList.eqTp);
			ds_EQ0101List.set(row, "eqTpNm", ds_EQ0101CopyList.eqTpNm);
			ds_EQ0101List.set(row, "eqLoc", ds_EQ0101CopyList.eqLoc);
			ds_EQ0101List.set(row, "eqLocNm", ds_EQ0101CopyList.eqLocNm);
			ds_EQ0101List.set(row, "eqGrd", ds_EQ0101CopyList.eqGrd);
			ds_EQ0101List.set(row, "eqSts", ds_EQ0101CopyList.eqSts);
			ds_EQ0101List.set(row, "mnfctrVndr", ds_EQ0101CopyList.mnfctrVndr);
			ds_EQ0101List.set(row, "mngOrgCd", ds_EQ0101CopyList.mngOrgCd);
			ds_EQ0101List.set(row, "mngOrgNm", ds_EQ0101CopyList.mngOrgNm);
			ds_EQ0101List.set(row, "modelNo", ds_EQ0101CopyList.modelNo);
			ds_EQ0101List.set(row, "serialNo", ds_EQ0101CopyList.serialNo);
			ds_EQ0101List.set(row, "mnfctrYmd", ds_EQ0101CopyList.mnfctrYmd);
			ds_EQ0101List.set(row, "instYmd", ds_EQ0101CopyList.instYmd);
			ds_EQ0101List.set(row, "cmmnt", ds_EQ0101CopyList.cmmnt);
			ds_EQ0101List.set(row, "eqDiv", ds_EQ0101CopyList.eqDiv);
			ds_EQ0101List.set(row, "useYn", ds_EQ0101CopyList.useYn);
			ds_EQ0101List.set(row, "assetMng", ds_EQ0101CopyList.assetMng);

			ds_EQ0101List.set(row, "eqRevSts", ds_EQ0101CopyList.eqRevSts);
			ds_EQ0101List.set(row, "companyCd", ds_EQ0101CopyList.companyCd);
		}
	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){
		if( selectEqYn == "Y" || (treeLvl == 1 && treeName == "prcsTree" )) {
			fv_EqNoSeqData = gf_GetDBSequence("EQ_NO_SEQ_01");
			var row = gf_DataSetAddRow(ds_EQ0101List) ;
			ds_EQ0108MList.clear() ;
			var eq0108MRow = gf_DataSetAddRow(ds_EQ0108MList) ;

			ds_EQ0101List.set(row, "prntEqNo", selectEqNo); // 상위설비 로직추가 필요 - 트리에서 선택한 Node가 공정/종류/위치면 상위는 '!', 설비면 설비코드로 세팅함
			ds_EQ0101List.set(row, "revNo", gv_revNo);
			ds_EQ0101List.set(row, "companyCd", gv_companyCd);
			ds_EQ0101List.set(row, "eqNo", "EA" + fv_EqNoSeqData);

			//트리에서 선택된 값 세팅
			ds_EQ0101List.set(row, "eqRevSts", '30');
			ds_EQ0101List.set(row, "eqDiv", "E");
			ds_EQ0101List.set(row, "eqGrd", "E");
			ds_EQ0101List.set(row, "treeLvl", treeLvl);

			saveDiv = "C" ;
		} else {
			gf_AlertMsg("bqs.inf.selectTreeEquip");
		}




	});

	/* Add a row to the Menu. */
	$("#addRowFilter").click(function(){
		eq0101List.setColumnSort({eqPrcs:{seq:0, orderBy:"asc"}, eqNo:{seq:1, orderBy:"desc"}});
//		ax5grid.setColumnSort({a:{eqNo:0, orderBy:"desc"}, b:{seq:1, orderBy:"asc"}});
	});

	/* To undo the work of the Menu. */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_EQ0101List) ;
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});

	$("#btnOrgPop").click(function(){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}

		if(ds_EQ0101List.getAllData().length != 0) {
			var pos = ds_EQ0101List.getPosition();
			if(pos < 0)
				return;

			var datas = {
				orgCd : ds_EQ0101List.get(pos, "mngOrgCd"),
				orgNm : ds_EQ0101List.get(pos, "mngOrgNm")
			};

			var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
				ds_EQ0101List.set(pos, "mngOrgCd", data["orgCd"]);
				ds_EQ0101List.set(pos, "mngOrgNm", data["orgNm"]);
			});
		}
	});

	/* 스펙  */
	$("#specAddRowSave").click(function(){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			var row = gf_DataSetAddRow(ds_SpecList) ;
			ds_SpecList.set(row, "eqNo", ds_EQ0101List.get(CdRowNum, "eqNo"));
			ds_SpecList.set(row, "companyCd", ds_EQ0101List.get(CdRowNum, "companyCd"));
			ds_SpecList.set(row, "seqNo", (row+1)*10);
		}
	});

	/* Delete Row Item. */
	$("#specDelRowSave").click(function(){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			ds_SpecList.removeAtSelectedRows();
		}
	});
	/* Cancel Item. */
	$("#specCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_SpecList) ;
	});

	/* 작업표준  */
	$("#stdAddRowSave").click(function(){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			var row = gf_DataSetAddRow(ds_EqStd) ;
			ds_EqStd.set(row, "eqNo", ds_EQ0101List.get(CdRowNum, "eqNo"));
			ds_EqStd.set(row, "companyCd", ds_EQ0101List.get(CdRowNum, "companyCd"));
		}
	});

	/* Delete Row Item. */
	$("#stdDelRowSave").click(function(){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			ds_EqStd.removeAtSelectedRows();
		}
	});
	/* Cancel Item. */
	$("#stdCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_EqStd) ;
	});

	$("#btnfileAtchPop").click(function(){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}
		if(ds_EQ0101List.getAllData().length != 0) {
			var pos = ds_EQ0101List.getPosition();
			var param = {
						fileAttach : ds_EQ0101List.get(pos, "fileAtchId")
						, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
					};
					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");

		}

	});

	$("#btnRevfileAtchPop").click(function(){
		if (ds_EQ0101RList.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}
		if(ds_EQ0101RList.getAllData().length != 0) {
			var pos = ds_EQ0101RList.getPosition();
			var param = {
						fileAttach : ds_EQ0101RList.get(pos, "fileAtchId")
						, saveYn : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
					};
					gf_OpenFileAttachPop(true, true, param, null);

		}

	});

	//상세정보 설비 버튼 이벤트
	$("#eqPrcsBtn").on("click",function(event){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}

		if(ds_EQ0101List.getAllData().length != 0) {
			event.preventDefault();

			// 기능분류의 경우 좌측 트리에서 선택한 기능분류의 라인단위로만 조회
			// 종류, 위치는 X
			if(treeCommGrpCd == "EQ_PRCS_M") {
				selectPrntClsCd = selectPrntClsCd ;
			} else {
				selectPrntClsCd = gv_treeOrgCd;
			}

			var position = ds_EQ0101List.getPosition();
			var datas = {
					eqPrcs : v_eqPrcs
				  , revNo    : gv_revNo
				  , companyCd    : gv_companyCd
				  , prntClsCd : selectPrntClsCd
				  , commGrpCd : treeCommGrpCd
				  , eqCls : eqCls
				  , treeLvl : treeLvl
			};

			var newWin = gf_PostOpen("/pw/jsp/common/popup/equipPrcsPop.jsp", "equipPrcsPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
				ds_EQ0101List.set(position, "eqPrcs", data["clsCd"]);
	        	ds_EQ0101List.set(position, "eqPrcsNm", data["clsNm"]);

	        	$("#eqPrcsNm").attr("data-original-title",data["clsNm"]) ;
		        $("#eqPrcsNm").tooltip() ;

			});
		}
	});

	//상세정보 설비종류 버튼 이벤트
	$("#eqTpBtn").on("click",function(event){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}

		if(ds_EQ0101List.getAllData().length != 0) {
			event.preventDefault();

			var position = ds_EQ0101List.getPosition();
			var datas = {
					eqTp  : v_eqTp
				  , revNo    : gv_revNo
				  , companyCd    : gv_companyCd
				  , clsType : 'E'
			};

			var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
				ds_EQ0101List.set(position, "eqTp", data["clsCd"]);
	        	ds_EQ0101List.set(position, "eqTpNm", data["clsNm"]);
	        	ds_EQ0108MList.set(0, "powerEfficient", data["powerEfficient"]);
	        	$("#eqTpNm").attr("data-original-title",data["clsNm"]) ;
		        $("#eqTpNm").tooltip() ;

//	        	if (data["clsNm"] != "") {
//					var params = {
//							  treeName : "tpTree"
//			                , findTreeName: data["clsNm"]
//			                , findType: "s"		//자기자신만 선택 , "p" 부모까지 선택
//					}
//					//nodeList = findTreeNode(params) ;
//				}
			});
		}
	});

	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		eq0101List.repaint();
	});


	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		eq0101List.repaint();
	});


	//설비 그리드 이벤트
	eq0101List.setEvents({
		body: {
			onExtendClick : function(obj){
            	if(obj.key == "fileAtchId") {	//첨부파일
   					var param = {
   						fileAttach : obj.item.fileAtchId
   						, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
   					};
   					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
				}
				if(obj.key == "eqPrcsNm") {	//공정 팝업
					if(treeCommGrpCd == "EQ_PRCS_M") {
						selectPrntClsCd = selectPrntClsCd ;
					} else {
						selectPrntClsCd = gv_treeOrgCd;
					}
  	            	var datas = {
            			  revNo    : gv_revNo
            			, companyCd : gv_companyCd
            			, prntClsCd : selectPrntClsCd
            			, commGrpCd : treeCommGrpCd
            			, eqPrcs   : v_eqPrcs
  	        		};
 	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipPrcsPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
  	        			ds_EQ0101List.set(obj.dindex, "eqPrcs", data.clsCd);
  	        			ds_EQ0101List.set(obj.dindex, "eqPrcsNm", data.clsNm);
 	        		});
				}
				if(obj.key == "eqTpNm") {	//설비종류 팝업
  	            	var datas = {
  	            		revNo    : gv_revNo,
  	            		companyCd    : gv_companyCd,
  	            		eqTp   : v_eqTp
  	        		};
  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
  	        			ds_EQ0101List.set(obj.dindex, "eqTp", data.clsCd);
  	        			ds_EQ0101List.set(obj.dindex, "eqTpNm", data.clsNm);
  	        		});
				}
				if(obj.key == "eqLocNm") {	//설비위치 팝업
  	            	var datas = {
  	            		revNo    : gv_revNo,
  	            		companyCd    : gv_companyCd,
  	            		eqLoc   : v_eqLoc
  	        		};
  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipLocPop.jsp", "equipLocPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
  	        			ds_EQ0101List.set(obj.dindex, "eqLoc", data.clsCd);
  	        			ds_EQ0101List.set(obj.dindex, "eqLocNm", data.clsNm);
  	        		});
				}
            },
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				ds_SpecList.clear();
				ds_WoHist.clear();
				ds_EqHist.clear();
				ds_EqStd.clear();
				ds_InspList.clear();
				ds_InspHistList.clear();
				ds_BomList.clear();
				ds_EQ0101RList.clear();
				ds_EQ0108MList.clear();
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
				v_EqNo = obj.list[obj.dindex].eqNo;
				v_eqPrcs = obj.list[obj.dindex].eqPrcs;
				v_eqTp = obj.list[obj.dindex].eqTp;
				v_eqLoc = obj.list[obj.dindex].eqLoc;
				parent.gv_eqNo = obj.list[obj.dindex].eqNo ;	//전역변수에 설비번호 넣기
				if(obj.item.fstRegUserId != "") {
					saveDiv = "U";
				} else {
					saveDiv = "C";
				}

				$("#eqPrcsNm").attr("data-original-title",obj.item.eqPrcsNm) ;
		        $("#eqPrcsNm").tooltip() ;

		        $("#eqTpNm").attr("data-original-title",obj.item.eqTpNm) ;
		        $("#eqTpNm").tooltip() ;

		        $("#eqLocNm").attr("data-original-title",obj.item.eqLocNm) ;
		        $("#eqLocNm").tooltip() ;

				if(eqClsDiv == "EQ_PRCS") {
					CdRowNumPrcs = CdRowNum ;
				} else if(eqClsDiv == "EQ_TP") {
					CdRowNumTp = CdRowNum ;
				} else if(eqClsDiv == "EQ_LOC") {
					CdRowNumLoc = CdRowNum ;
				} else if(eqClsDiv == "EQ_MY") {
					CdRowNumMy = CdRowNum ;
				}

				if (obj.dindex == -1) return ;
				cf_RetrieveEqSpecList();
				cf_RetrieveWoHist();
				cf_RetrieveEqHist();
				cf_RetrieveEqStd();
				cf_RetrieveInspectionList();
				if(obj.item.prntEqNo == "!"){
					cf_RetrieveBomList();
				}else{
					cf_RetrieveBomListN();
				}
				cf_RetrieveEQ0101RList() ;
				cf_RetrieveEQ0108MList() ;
	    	}
		}
	});

	eqHist.setEvents({
		body: {
			//Row 변경시 이벤트
			onRowChanged: function(obj){
            }
		}
	});


	//작업절차서 그리드 이벤트
	eqStd.setEvents({
		body: {
			onExtendClick : function(obj){
            	if(obj.key == "stdNo") {
	            	var datas = {
	            		stdNo : obj.list[obj.dindex].stdNo,
	            		fEqTp  : ds_EQ0101List.get(ds_EQ0101List.getPosition(),"eqTp"),
	            		fEqTpNm : ds_EQ0101List.get(ds_EQ0101List.getPosition(),"eqTpNm")
	        		};
	        		//var newWin = gf_PostOpen("/pw/jsp/common/popup/woStdPop.jsp", "woStdPop", "toolbar=no,scrollbars=no,width=800,height=900", datas, false, true, function(data){
        			var newWin = gf_PostOpen("/pw/jsp/common/popup/stdNoPop.jsp", "stdNoPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
	        			ds_EqStd.set(obj.dindex, "stdNo", data.stdNo);
	        			ds_EqStd.set(obj.dindex, "stdNm", data.stdNm);
	        			ds_EqStd.set(obj.dindex, "cmmnt", data.cmmnt);
	        		});
            	}
            },
		}
	});


	//bom 그리드 이벤트
	bomList.setEvents({
		body: {
			onExtendClick : function(obj){
				if(obj.key == "partCd") {	//설비 팝업
					var orginData = [] ;
					var cnt = ds_BomList.size() ;

					for( var i = 0; i < cnt - 1; i++ ) {
						orginData.push(ds_BomList.getAllData()[i].partCd) ;
					}

					var datas = {
						orginData : orginData
					};

					var newWin = gf_PostOpen("/pw/jsp/common/popup/materialPop.jsp", "materialPop", "toolbar=no,scrollbars=no,width=1400,height=660", datas, false, true, function(data){
						var sindex = obj.dindex ;
						var rowLength = data.length ;
						for( var i = 0 ; i < rowLength; i++ ) {
							ds_BomList.set(sindex, "partCd", data[i].partCd);
							ds_BomList.set(sindex, "partNm", data[i].partNm);
							ds_BomList.set(sindex, "unitCd", data[i].unitCd);
							ds_BomList.set(sindex, "unitCost", data[i].unitCost);
							if(i < rowLength - 1) {
								var row = gf_DataSetInsRow(ds_BomList) ;
								ds_BomList.set(row, "eqNo", ds_EQ0101List.get(CdRowNum, "eqNo"));
								sindex = sindex + 1 ;
							}
						}
					});
				}
            },
		}
	});

	inspList.setEvents({
		body: {
			onRowChanged: function(obj){
				v_ChkNo = obj.item.chkNo;
				cf_RetrieveInspectionHistoryList();
			}
		}
	});

	eq0101RList.setEvents({
		body: {
			onRowChanged: function(obj){
				ds_EQ0102RList.clear();
				ds_EQ0108RList.clear();
				if (obj.dindex == -1) return ;
				v_EqRevSeq = obj.item.eqRevSeq;
				cf_RetrieveEQ0102RList() ;
				cf_RetrieveEQ0108RList() ;
			}
		}
	});

	//인쇄버튼
	$("#eq0101Print").on("click",function(event){
		gf_Eq0101Print() ;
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

	$("#retrievevInspBtn").on("click",function(event){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			cf_RetrieveInspectionHistoryList();
		}

	});
	//Tab 이동시 클릭 이벤트
	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {		//공정 Tree
			eqClsDiv = "EQ_PRCS";
			ds_EQ0101List.setAllData(ds_EQ0101PrcsList.getAllData());
			ds_EQ0101List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
			oldFindTreeName = "" ;
	    	nodeList = null ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_EQ0101List.setAllData(ds_EQ0101TpList.getAllData());
			ds_EQ0101List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
			oldFindTreeName = "" ;
	    	nodeList = null ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_EQ0101List.setAllData(ds_EQ0101LocList.getAllData());
			ds_EQ0101List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
			oldFindTreeName = "" ;
	    	nodeList = null ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_EQ0101List.setAllData(ds_EQ0101MyList.getAllData());
			ds_EQ0101List.setPosition(CdRowNumMy);
			treeName = 'myTree' ;
			oldFindTreeName = "" ;
	    	nodeList = null ;
		}

	});

	$("#eqLocBtn").on("click",function(event){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}
		event.preventDefault();
		var position = ds_EQ0101List.getPosition();
		if(ds_EQ0101List.get(position, "factoryCode") != "") {
			var datas = {
					eqLoc  : v_eqLoc
				  , revNo    : gv_revNo
				  , companyCd    : gv_companyCd
				  //, factoryCode : ds_EQ0101List.get(position, "factoryCode")
			};

			var newWin = gf_PostOpen("/pw/jsp/common/popup/equipLocPop.jsp", "equipLocPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
				ds_EQ0101List.set(position, "eqLoc", data["clsCd"]);
	        	ds_EQ0101List.set(position, "eqLocNm", data["clsNm"]);
			});
		} else {
			gf_AlertMsg('사업장과 설치사업장 항목이 선택되지 않았습니다.');
			return false;
		}

	});

	/* BOM 행 추가  */
	$("#bomAddRowSave").click(function(){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			var row = gf_DataSetAddRow(ds_BomList) ;
			ds_BomList.set(row, "eqNo", ds_EQ0101List.get(CdRowNum, "eqNo"));
			ds_BomList.set(row, "companyCd", ds_EQ0101List.get(CdRowNum, "companyCd"));
		}
	});

	/* Delete Row Item. */
	$("#bomDelRowSave").click(function(){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			ds_BomList.removeAtSelectedRows();
		}
	});

	/* Cancel Item. */
	$("#bomCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_BomList) ;
	});

	$("#revDeleteBtn").click(function(){
		var row = ds_EQ0101RList.getPosition();
		if( ds_EQ0101RList.getAllData().length === 0  ){
    		gf_ToastMsg('삭제할 리비전이 없습니다.') ;
    	} else {
    		if(ds_EQ0101RList.get(row,"eqRevSts") != "10") {
				gf_AlertMsg('[삭제불가 - 작성중인 리비전만 삭제 할 수 있습니다.');
	    		return false ;
			}

			if (!gf_ConfirmMsg('bqs.cfm.delete')) {
		        return;
		    }
		    v_key = ds_EQ0101List.get(CdRowNum, "eqNo") ;
			var params = {
        		  eqRevSeq : ds_EQ0101RList.get(row, "eqRevSeq")
        		, companyCd : ds_EQ0101RList.get(row, "companyCd")
        		, eqDiv : "E"
        		, eqNo : ds_EQ0101RList.get(row, "eqNo")
			};
			gf_Transaction("DELETE_EQ_REV", "/pw/eq/deleteEq0101R.xpl", params, {}, "f_Callback", true);

    	}


	});


	/* Revision 결재 버튼 */
	$("#eq0101RAppr").click(function(){
		event.preventDefault();
		var ds_ReqList = new DataSet(["companyCd", "apprNo", "apprSts", "title", "appYmd", "appUser", "apprTp", "dutyNo", "cmmnt", "userId", "orgCd"]);
		ds_ReqList.clearData() ;
		var row = ds_EQ0101RList.getPosition();

    	if( ds_EQ0101RList.getAllData().length === 0  ){
    		gf_ToastMsg('결재할 리비전이 없습니다.') ;
    	} else {
    		var msg = "";
			if(ds_EQ0101RList.get(row,"eqRevSts") == "20" || ds_EQ0101RList.get(row,"eqRevSts") == "30") {
				msg = msg + '[결재요청불가 - '  + ds_EQ0101RList.get(row,"eqRevStsNm") + ' 입니다.] \n' ;
				gf_AlertMsg(msg);
	    		return false ;
			}

			dutyNo = ds_EQ0101RList.get(row,"eqRevSeq") ;
			apprTp = "EQR" ;
			title =  ds_EQ0101RList.get(row,"eqNo") + "[" + ds_EQ0101RList.get(row,"eqNm") + "] 설비 리비전 결재입니다."
			cmmnt = ''

			var apprRow = gf_DataSetAddRow(ds_ReqList) ;

			ds_ReqList.set(apprRow, "companyCd", gv_companyCd);			//결재번호
			ds_ReqList.set(apprRow, "apprNo", "");			//결재번호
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

	$("#btnSupplierPop").click(function(){
		if(ds_EQ0101List.size() > 0 ) {
			var datas = {
				companyCd : gv_companyCd
			};
			var newWin = gf_PostOpen("/pw/jsp/common/popup/tradePop.jsp", "tradePop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
				  ds_EQ0101List.set(CdRowNum, "supplierCd", data.tradeCd);
				  ds_EQ0101List.set(CdRowNum, "supplierNm", data.tradeNm);
			});
		} else {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		}
	});

	//작업표준서 검색버튼
	$("#specNoBtn").on("click",function(event){
		if(ds_EQ0101List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}
		event.preventDefault();

		var position = ds_EQ0101List.getPosition();
		var datas = {
			revNo : gv_revNo
			, specDivS : "MA"
			, companyCd : gv_companyCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/specNoPop.jsp", "specNoPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
			$("#specNo").val(data["specNo"]);
        	$("#specNm").val(data["specNm"]);
		});
	});

	//작업표준 적용버튼 이벤트
	$("#applyBtn").on("click", function(event){
		if(ds_EQ0101List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		cf_ApplyStdSpec();
	});

}

/**
* @class Grid Attach File Popup Callback
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_gridFilePopCallback(ds_FileAttach){
	var rowPos = ds_EQ0101List.getPosition() ;
	if(ds_FileAttach.get(0,"fileCount") == 0) {		//파일수가 없을경우 fileAtchId 초기화
		$("#atchIcon").attr('class', 'fab fa-sistrix') ;
		ds_EQ0101List.set(rowPos, "fileAtchId", "");
	} else {
		$("#atchIcon").attr('class', 'fas fa-save') ;
		ds_EQ0101List.set(rowPos, "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
	}
	if(ds_FileAttach.get(0,"fileModify") == "Y") {		//파일을 수정했을 경우
		if(ds_EQ0101List._rows[rowPos]._rowStatus == "NORMAL") {
			ds_EQ0101List._rows[rowPos]._rowStatus = "UPDATE" ;
		}
	}
}

function f_orgPopCallback(ds_SelOrgList){
	var pos = ds_EQ0101List.getPosition();
	ds_EQ0101List.set(pos, "mngOrgCd", ds_SelOrgList.orgCd);
	ds_EQ0101List.set(pos, "mngOrgNm", ds_SelOrgList.orgNm);
}

function f_eqTpPopCallback(ds_EqTp){
	var pos = ds_EQ0101List.getPosition();
	ds_EQ0101List.set(pos, "eqTp", ds_EqTp.clsCd);
	ds_EQ0101List.set(pos, "eqTpNm", ds_EqTp.clsNm);
}

function f_eqNoPopCallback(ds_EqNo){
	var pos = ds_EQ0101List.getPosition();
	ds_EQ0101List.set(pos, "eqPrcs", ds_EqNo.eqNo);
	ds_EQ0101List.set(pos, "eqPrcsNm", ds_EqNo.eqNm);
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

	gf_GetCommCds("CHECK_TYPE",  ds_ChkTp);

	gf_GetCommCds("EQ_REV_STS",  ds_EqRevSts, function(){
		ds_EqRevSts.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("EQ_CLS",  ds_eqClsCdDs);

	ds_PrcsTree = parent.gds_PrcsTreeM ;
	ds_TpTree = parent.gds_TpTreeM ;
	ds_LocTree = parent.gds_LocTreeM ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs ;

	gf_GetCommCds("EQ_STS",  ds_eqStsCdMDs);
	gf_GetCommCds("EQ_STS",  ds_eqStsCdDs, function(){
		ds_eqStsCdDs.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("EQ_GRD",  ds_eqGrdCdDs, function(){
		ds_eqGrdCdDs.insert(0, {
			code: "",
			value : ""
		});
	});
	gf_GetCommCds("EQ_DIV",  ds_eqDivCdDs);

	gf_GetCommCds("DATA_DIV",  ds_DataDiv);

	gf_GetCommCds("WO_STS",  ds_WoSts);
	gf_GetCommCds("TARGET_YN",  ds_TargetYn);

	gf_GetCommCds("USE_YN",  ds_UseYn);

	gf_GetCommCds("DATA_UNIT", ds_DataUnit, function(){
		ds_DataUnit.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("PLANT_CODE",  ds_PlantCode);
	gf_GetCommCds("FACTORY_CODE",  ds_FactoryCode);


	gf_GetCommCds("WORK_GROUP",  ds_WorkGroup, function(){
		ds_WorkGroup.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("MONETARY_UNIT",  ds_MonetaryUnit, function(){
		ds_MonetaryUnit.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("PHASE_DIV",  ds_PhaseDiv, function(){
		ds_PhaseDiv.insert(0, {
			code: "",
			value : ""
		});
	});



	$("#filterEqStsS").multipleSelect({width: 350});
	$("#filterUseYnS").multipleSelect({width: 350});
	$('.ms-parent').width('100%');


	cf_RetrieveEQ0101Tree();

	$('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');
	$('#tabs-3').attr('class','tab-pane');
	$('#tabs-4').attr('class','tab-pane');
	$('#tabs-5').attr('class','tab-pane');
	$('#tabs-7').attr('class','tab-pane');
	$('#tabs-9').attr('class','tab-pane');

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

	$('a[href="#revTabs-1"]').tab('show');
	$('#revTabs-2').attr('class','tab-pane');

}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/

function cf_RetrieveEQ0101Tree(){
	ds_EQ0101List.clear();

	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_EQ0101List
	                , funcName : cf_RetrieveEQ0101ListToTree
	                , root : ""
	                  }
	cf_treeRender(treeParams);


	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_EQ0101List
	                , funcName : cf_RetrieveEQ0101ListToTree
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
function cf_RetrieveEQ0101List(){
	retrieveDiv = "FORM";

	if (clsCd == 'N') return ;

	if(clsCd == '' && clsCdOne == '') {
		clsCd = "'!'";
		eqCls = eqClsDiv;
	}

	var filterEqSts = gf_MultiSelectParam($("#filterEqStsS").val());
	var filterUseYn = gf_MultiSelectParam($("#filterUseYnS").val());

	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			eqCls : eqCls,
			eqNoS : $("#eqNoS").val(),		//조건에서 작성한 설비번호
			userId : gv_userId,
			filterEqSts :filterEqSts,
			fuseYn : filterUseYn
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/eq/retrieveEQ0101List.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveEQ0101ListToTree(){
	retrieveDiv = "TREE";

	if (clsCd == 'N') return ;

	if(clsCd == '' && clsCdOne == '') {
		clsCd = "'!'";
		eqCls = eqClsDiv;
	}

	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			eqNo : clsCd,					//Tree에서 선택한 설비번호
			eqCls : eqCls,
			userId : gv_userId
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST_TO_TREE", "/pw/eq/retrieveEQ0101ListToTree.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveEqSpecList(){

	var eqNo="";
	if(ds_EQ0101List.get(CdRowNum, "eqNo")!=null)
	{
		eqNo=ds_EQ0101List.get(CdRowNum, "eqNo");
	}

	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			eqNo : eqNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_SPEC", "/pw/eq/retrieveEQ0101SpecList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveWoHist(){

	var eqNo="";
	if(ds_EQ0101List.get(CdRowNum, "eqNo")!=null)
	{
		eqNo=ds_EQ0101List.get(CdRowNum, "eqNo");
	}

	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			eqNo : eqNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WOHIST", "/pw/eq/retrieveEQ0101WoHist.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveEqHist(){

	var eqNo="";
	if(ds_EQ0101List.get(CdRowNum, "eqNo")!=null)
	{
		eqNo=ds_EQ0101List.get(CdRowNum, "eqNo");
	}

	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			eqNo : eqNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQHIST", "/pw/eq/retrieveEQ0101EqHist.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveEqStd(){

	var eqNo="";
	if(ds_EQ0101List.get(CdRowNum, "eqNo")!=null)
	{
		eqNo=ds_EQ0101List.get(CdRowNum, "eqNo");
	}

	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			eqNo : eqNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQSTD", "/pw/eq/retrieveEQ0101EqStd.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Menu for storing.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveEQ0101(){
	if(!ds_EQ0101List.isUpdate()&& !ds_SpecList.isUpdate()&& !ds_EqStd.isUpdate() && !ds_BomList.isUpdate() && !ds_EQ0108MList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	cf_dataCheck();

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('eq0101List, specList, eqStd, bomList')) {
		return false ;
	}



	if(!ds_EQ0101List.isUpdate()) {
		if(ds_EQ0108MList.isUpdate()) {
			ds_EQ0101List._rows[CdRowNum]._rowStatus = "UPDATE" ;
		}
	}
	//저장시 선택된 eqNo
	v_key = ds_EQ0101List.get(CdRowNum, "eqNo") ;
	var params = {
		saveDiv : saveDiv
	};
	var dataSets = {
			ds_EQ0101List : ds_EQ0101List.getAllData("U")
			,ds_SpecList : ds_SpecList.getAllData()
			,ds_EqStd : ds_EqStd.getAllData("U")
			,ds_BomList : ds_BomList.getAllData("U")
			,ds_EQ0108MList : ds_EQ0108MList.getAllData()
	};

	gf_Transaction("SAVE_EQ_FORM", "/pw/eq/saveEQ0101.xpl", params, dataSets, "f_Callback", true);
}

function cf_dataCheck(){
	var msg = [] ;
	var k = 0 ;
	var row = 0 ;
	for(var i=0 ; i < ds_EQ0101List.size(); i++){
		row = i + 1 ;
		if(ds_EQ0101List.getStatus(i) == 'NORMAL'||ds_EQ0101List.getStatus(i) == 'DELETE') continue ;
		if ( ds_EQ0101List.get(i, "treeLvl") == '2'){
			if(!gf_Validate("required", ds_EQ0101List.get(i, "eqLoc"), "")){

				msg[k] = '[설비리스트] 위치코드 컬럼은 필수입력하셔야 합니다. [행 : ' + row + ']';
				k++ ;
			}
		}
	}
	return msg ;
}


function gf_Eq0101Print(){
	var selectRows = ds_EQ0101List.getSelectedRows();
	var param = "";

	if(ds_EQ0101List.getSelectedRows().length === 0){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		return;
	} else {
		for(var i = 0; i < selectRows.length; i++){
			param = param + "'" + ds_EQ0101List.get(selectRows[i],"eqNo") + "'" + ',';
		}
	}
	var url = gv_ContextPath + "/pw/jsp/common/report/eq/eq0101Print.jsp" + "?eqNo=" + param + "&revNo=" + gv_revNo+ "&stageDiv=" + gv_stageDiv;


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
	  		ds_EQ0101List.clear() ;
	  		ds_EQ0101List.setAllData(resultData.ds_EQ0101List);
	  		if (ds_EQ0101List.size() > 0) {
	  			var findRow = ds_EQ0101List.find("eqNo", v_key);
				if (findRow == -1) {
					ds_EQ0101List.setPosition(0);
				} else {
					ds_EQ0101List.setPosition(findRow);
				}
	  		}


	  		if(eqClsDiv == "EQ_PRCS") {
	  			ds_EQ0101PrcsList.setAllData(resultData.ds_EQ0101List);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_EQ0101TpList.setAllData(resultData.ds_EQ0101List);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_EQ0101LocList.setAllData(resultData.ds_EQ0101List);
	  		} else if(eqClsDiv == "EQ_MY") {
	  			ds_EQ0101MyList.setAllData(resultData.ds_EQ0101List);
	  		}

	  		$("#fStartDate").val(ax5.util.date(new Date(),{ add:{y:-1}, return:'yyyy-MM-dd'}));
	  		$("#fEndDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

			break;
	  	case "RETRIEVE_EQ_LIST_TO_TREE" :
	  		ds_EQ0101List.clear() ;
	  		ds_EQ0101List.setAllData(resultData.ds_EQ0101List);
	  		if (ds_EQ0101List.size() > 0) {
	  			var findRow = ds_EQ0101List.find("eqNo", v_key);
				if (findRow == -1) {
					ds_EQ0101List.setPosition(0);
				} else {
					ds_EQ0101List.setPosition(findRow);
				}
	  		}

	  		if(eqClsDiv == "EQ_PRCS") {
	  			ds_EQ0101PrcsList.setAllData(resultData.ds_EQ0101List);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_EQ0101TpList.setAllData(resultData.ds_EQ0101List);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_EQ0101LocList.setAllData(resultData.ds_EQ0101List);
	  		} else if(eqClsDiv == "EQ_MY") {
	  			ds_EQ0101MyList.setAllData(resultData.ds_EQ0101List);
	  		}

	  		$("#fStartDate").val(ax5.util.date(new Date(),{ add:{y:-1}, return:'yyyy-MM-dd'}));
	  		$("#fEndDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

			break;
	  	case "RETRIEVE_SPEC" :
	  		ds_SpecList.setAllData(resultData.ds_SpecList);

	  		if(ds_SpecCopyList.size() > 0 ) {
	  			ds_SpecList.setAllData(ds_SpecCopyList.getAllData());
	  			for(var i = 0; i < ds_SpecCopyList.size(); i++ ) {
	  				ds_SpecList.set(i,"eqNo","") ;
	  				ds_SpecList.set(i,"eqSpecNo","") ;
	  				ds_SpecList._rows[i]._rowStatus = "INSERT" ;
	  			}
	  			ds_SpecCopyList.clear();
	  		}
			break;
		case "RETRIEVE_SPEC_ITEM":
			ds_SpecList.setAllData(resultData.ds_SpecItemList);
			for (var i = 0, length = ds_SpecList.size(); i < length; i++) {
				ds_SpecList.set(i, "eqNo", v_EqNo);
				ds_SpecList.view()[i].setStatus("INSERT");
			}

			if ( ds_SpecList.size() > 0){
				ds_SpecList.setPosition(0);
			}
			break;
	  	case "RETRIEVE_WOHIST" :
	  		ds_WoHist.setAllData(resultData.ds_WoHist);
	  		if (ds_WoHist.size() > 0){
	  			ds_WoHist.setPosition(0);
	  		}
			break;
	  	case "RETRIEVE_EQHIST" :
	  		ds_EqHist.setAllData(resultData.ds_EqHist);
	  		if (ds_EqHist.size() > 0){
	  			ds_EqHist.setPosition(0);
	  		}
			break;
	  	case "RETRIEVE_EQSTD" :
	  		ds_EqStd.setAllData(resultData.ds_EqStd);
	  		if(ds_EqStdCopy.size() > 0 ) {
	  			ds_EqStd.setAllData(ds_EqStdCopy.getAllData());
	  			for(var i = 0; i < ds_EqStdCopy.size(); i++ ) {
	  				ds_EqStd.set(i,"eqNo","") ;
	  				ds_EqStd._rows[i]._rowStatus = "INSERT" ;
	  			}
	  			ds_EqStdCopy.clear();
	  		}

			break;
	  	case "RETRIEVE_INSP" :
	  		ds_InspList.setAllData(resultData.ds_InspList);
	  		if (ds_InspList.size() > 0){
	  			ds_InspList.setPosition(0);
	  			cf_RetrieveInspectionHistoryList();
	  		}
	  		break;
		case "RETRIEVE_INSPHIST" :
	  		ds_InspHistList.setAllData(resultData.ds_InspHistList);
	  		if (ds_InspHistList.size() > 0){
	  			ds_InspHistList.setPosition(0);
	  		}
			break;
		case "RETRIEVE_BOM" :
			ds_BomList.setAllData(resultData.ds_BomList);
			if (ds_BomList.size() > 0){
	  			ds_BomList.setPosition(0);
	  		}
			break;
		case "RETRIEVE_EQ0101R_LIST" :
	  		ds_EQ0101RList.setAllData(resultData.ds_EQ0101RList);
	  		if (ds_EQ0101RList.size() > 0){
	  			ds_EQ0101RList.setPosition(0);
	  		}
	  		break;
		case "RETRIEVE_EQ0102R_LIST" :
	  		ds_EQ0102RList.setAllData(resultData.ds_EQ0102RList);
	  		if (ds_EQ0102RList.size() > 0){
	  			ds_EQ0102RList.setPosition(0);
	  		}
	  		break;
		case "RETRIEVE_EQ0108M_LIST" :
	  		ds_EQ0108MList.setAllData(resultData.ds_EQ0108MList);
	  		if (ds_EQ0108MList.size() > 0){
	  			ds_EQ0108MList.setPosition(0);
	  		} else {
	  			var row = gf_DataSetAddRow(ds_EQ0108MList) ;
				ds_EQ0108MList.set(row, "eqNo", v_EqNo);
	  		}

	  		ds_EQ0108MList.set(0, "powerEfficient", ds_EQ0101List.get(CdRowNum, "powerEfficient"));

	  		break;
		case "RETRIEVE_EQ0108R_LIST" :
	  		ds_EQ0108RList.setAllData(resultData.ds_EQ0108RList);
	  		if (ds_EQ0108RList.size() > 0){
	  			ds_EQ0108RList.setPosition(0);
	  		}
	  		break;
	    case "SAVE_EQ_FORM" :
	  		ds_EQ0101List.apply();
			ds_SpecList.apply();
			ds_EqHist.apply();
			ds_EqStd.apply();
//			parent.f_GetTreeData() ;
			if(retrieveDiv == "FORM") {
				cf_RetrieveEQ0101List() ;
			} else {
				cf_RetrieveEQ0101ListToTree();
			}
		    gf_ToastMsg('bqs.suc.saveAndRevisionAppr', 'primary', 'N') ;
			break;
	    case "DELETE_EQ_REV" :
		    gf_ToastMsg('bqs.suc.delete', 'primary', 'N') ;
		    if(retrieveDiv == "FORM") {
				cf_RetrieveEQ0101List() ;
			} else {
				cf_RetrieveEQ0101ListToTree();
			}
			break;
	  	default :
	  		break;
	  }
}

//Grid환경설정후 Call Back
function cf_filter() {
	alert(cf_filter) ;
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
    if(ds_EQ0101List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}

function cf_RetrieveInspectionList(){

	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			eqNo : v_EqNo
	};

	gf_Transaction("RETRIEVE_INSP", "/pw/eq/retrieveEQ0101Insp.xpl", params, {}, "f_Callback", true);

}

function cf_RetrieveInspectionHistoryList(){

	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			chkNo : v_ChkNo,
			fStartDate : $("#fStartDate").val(),
			fEndDate   : $("#fEndDate").val()
	};

	var dataSets ={
	};

	gf_Transaction("RETRIEVE_INSPHIST", "/pw/eq/retrieveEQ0101InspHist.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveBomList(){
	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			eqNo : v_EqNo,
			eqPrcs : v_eqPrcs
	};

	gf_Transaction("RETRIEVE_BOM", "/pw/eq/retrieveEQ0101BomList.xpl", params, {}, "f_Callback", true);

}

function cf_RetrieveBomListN(){
	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			eqNo : v_EqNo
	};

	gf_Transaction("RETRIEVE_BOM", "/pw/eq/retrieveEQ0101BomListN.xpl", params, {}, "f_Callback", true);

}

function cf_RetrieveEQ0101RList(){
	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			eqNo : v_EqNo
	};

	gf_Transaction("RETRIEVE_EQ0101R_LIST", "/pw/eq/retrieveEQ0101RList.xpl", params, {}, "f_Callback", true);

}

function cf_RetrieveEQ0102RList(){

	var params = {
			eqRevSeq : v_EqRevSeq
		, companyCd : gv_companyCd
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ0102R_LIST", "/pw/eq/retrieveEQ0102RList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveEQ0108MList(){

	var params = {
			eqNo : v_EqNo,
			companyCd : gv_companyCd
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ0108M_LIST", "/pw/eq/retrieveEQ0108MList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveEQ0108RList(){

	var params = {
			eqRevSeq : v_EqRevSeq,
			companyCd : gv_companyCd,
			eqNo : v_EqNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ0108R_LIST", "/pw/eq/retrieveEQ0108RList.xpl", params, dataSets, "f_Callback", true);
}

function cf_ApplyStdSpec(){
	if($("#specNo").val() != ''){
		var params = {
	            revNo : gv_revNo,
	            companyCd : gv_companyCd,
				specNo : $("#specNo").val()
		};

		gf_Transaction("RETRIEVE_SPEC_ITEM", "/pw/eq/retrieveEQ0101SpecItemList.xpl", params, {}, f_Callback, true);
	} else {
		gf_ToastMsg('표준규격을 먼저 선택해 주세요', 'danger', 'N');
        return false;
	}

}


function f_apprCallBack() {
	if(retrieveDiv == "FORM") {
		cf_RetrieveEQ0101List() ;
	} else {
		cf_RetrieveEQ0101ListToTree();
	}
	gf_ToastMsg("결재요청이 완료되었습니다.", 'primary', 'N');
}



