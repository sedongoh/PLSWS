/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_EQ0101List = new DataSet(["revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
    , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","constVndr","instYmd","cmmnt","eqPrcsNm","eqTp", "funcLoc", "tagNo", "eqLoc", "eqLocNm", "prntEqNo"]);
var ds_EQ0101PrcsList = new DataSet(["revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
    , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","constVndr","instYmd","cmmnt","eqPrcsNm","eqTp", "funcLoc", "tagNo", "eqLoc", "eqLocNm", "prntEqNo"]);
var ds_EQ0101TpList = new DataSet(["revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
    , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","constVndr","instYmd","cmmnt","eqPrcsNm","eqTp", "funcLoc", "tagNo", "eqLoc", "eqLocNm", "prntEqNo"]);
var ds_EQ0101LocList = new DataSet(["revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
    , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","constVndr","instYmd","cmmnt","eqPrcsNm","eqTp", "funcLoc", "tagNo", "eqLoc", "eqLocNm", "prntEqNo"]);
var ds_EQ0101MyList = new DataSet(["revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
    , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","constVndr","instYmd","cmmnt","eqPrcsNm","eqTp", "funcLoc", "tagNo", "eqLoc", "eqLocNm", "prntEqNo"]);
var ds_SpecList = new DataSet(["seqNo", "eqSpecNm", "eqSpecVal", "cmmnt", "eqSpecNo","eqNo"]);
var ds_WoHist = new DataSet(["startYmd", "endYmd", "woNo", "woNm", "planOrgCd","orgCd","cmmnt","woSts"]);
var ds_LoHist = new DataSet(["fstRegDt", "oldPrntClsCd", "prntClsCd", "eqCls", "oldPrntClsCdNm","prntClsCdNm", "fstRegUserId"]);
var ds_EqHist = new DataSet(["inputNo", "inputNm", "eqNo", "workDesc", "orgCd","workUserId", "fileAtchId", "startYmd","endYmd","startTime","endTime"]);
var ds_EqStd = new DataSet(["stdNo", "stdNm", "cmmnt", "eqNo", "oldStdNo"]);
var ds_InspList = new DataSet(["chkNo", "chkNm", "eqNo", "eqNm", "chkTp", "cycleCd", "cycleTp", "cycleDesc", "orgCdDesc"]);
var ds_InspHistList = new DataSet(["chkNo", "orgCd", "orgCdDesc", "actlYmd", "cycleCd", "cycleTp", "cycleDesc", "cmpltYn", "cmplYmd", "resultCount"]);
var ds_ThingList = new DataSet([ "thingId", "thingNm", "thingUseDiv", "eqNo", "eqNm", "barCd", "qrCd", "thingSts", "dataCycle", "dataUnit", "chkStdVal", "chkMinVal",
									"chkMaxVal", "warnMinVal", "warnMaxVal", "cmmnt", "useYn" ]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);
var ds_eqStsCdDs = new DataSet(["code", "value"]);
var ds_eqStsCdMDs = new DataSet(["code", "value"]);
var ds_eqGrdCdDs = new DataSet(["code", "value"]);
var ds_eqDivCdDs = new DataSet(["code", "value"]);
var ds_eqClsCdDs = new DataSet(["code", "value"]);
var ds_ChkTp = new DataSet(["code", "value"]);

var ds_ThingUseDiv = new DataSet([ "code", "value" ]); // THING구분
var ds_ThingSts = new DataSet([ "code", "value" ]); // THING상태
var ds_DataUnit = new DataSet([ "code", "value" ]); // 자료단위
var ds_UseYn = new DataSet([ "code", "value" ]); // 사용유무
var ds_DataDiv = new DataSet([ "code", "value" ]); // 데이터입력구분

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
                  {key: "constVndr", label: "시공사", width: 100, align: "left", hidden:true},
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
		columns : [ {key : "seqNo", label : "순번", align : "left", editor : { type : "text"},enableFilter: true},
		            {key : "eqSpecNm",	label : "항목", align : "left", editor : {	type : "text"},enableFilter: true},
		            {key : "eqSpecVal", label : "속성값", align : "left", editor : {type : "text"},enableFilter: true},
		            {key : "cmmnt", label : "비고", align : "left", editor : {type : "text"}},
	                {key: "eqSpecNo", label: "비고", width: 100, align: "left", hidden:true},
	                {key: "eqNo", label: "비고", width: 100, align: "left", hidden:true},
		          ]});

	specList = eval(gf_EnvGrid(specList)) ;

	woHist = new ax5.ui.grid({
		target : $('#woHist'),
		fixedWidth: true,
		columns : [ {key : "startYmd", label : "작업시작일자", align : "left"},
		            {key : "endYmd",	label : "작업종료일자", align : "left"},
		            {key : "woNo", label : "W/O No", align : "left"},
		            {key : "woNm", label : "작업명", align : "left"},
		            {key : "planOrgCd", label : "계획부서", align : "left"},
		            {key : "orgCd", label : "작업부서", align : "left"},
		            {key : "cmmnt", label : "작업내용", align : "left"},
		            {key : "woSts", label : "작업상태", align : "left"}
		          ]});

	woHist = eval(gf_EnvGrid(woHist)) ;

	loHist = new ax5.ui.grid({
		target : $('#loHist'),
		fixedWidth: true,
		columns : [ {key : "fstRegDt", label : "이동일자", align : "left"},
		            {key : "prevEqPrcs",	label : "이전 기능위치", align : "left"},
		            {key : "prevEqPrcsNm", label : "이전 기능위치명", align : "left"},
		            {key : "eqPrcs", label : "기능위치", align : "left"},
		            {key : "eqPrcsNm", label : "기능위치명", align : "left"},
		            {key : "fstRegUserId", label : "변경자", align : "left"}
		          ]});

	loHist = eval(gf_EnvGrid(loHist)) ;

	eqHist = new ax5.ui.grid({
		target : $('#eqHist'),
		fixedWidth: true,
		columns : [ {key : "eqHistNm", label : "이력내용", align : "left", editor : { type : "text"}},
		            {key : "fstRegUserId",	label : "입력자", align : "left"},
		            {key : "orgCd", label : "입력부서", align : "left"},
		            {key : "fstRegDt", label : "입력일자", align : "left"},
		            {key : "eqNo", label : "설비번호", align : "left", hidden:true},
		            {key : "eqHistNo", label : "설비이력번호", align : "left", hidden:true}
		          ]});

	eqHist = eval(gf_EnvGrid(eqHist)) ;

	eqStd = new ax5.ui.grid({
		target : $('#eqStd'),
		fixedWidth: true,
		columns : [ {key : "stdNo", label : "작업표준번호", align : "left", formatter: "textButton", sortable: false},
		            {key : "stdNm",	label : "작업표준명", align : "left"},
		            {key : "cmmnt", label : "비고", align : "left" , editor : { type : "text"}},
		            {key : "eqNo", label : "설비번호", align : "left", hidden:true},
		            {key : "oldStdNo", label : "설비이력번호", align : "left", hidden:true}
		          ]});

	eqStd = eval(gf_EnvGrid(eqStd)) ;


	inspList = new ax5.ui.grid({
		target : $('#inspList'),
		fixedWidth: true,
		columns : [{}]
	});

	inspList = eval(gf_EnvGrid(inspList)) ;

	inspHistList = new ax5.ui.grid({
		target : $('#inspHistList'),
		fixedWidth: true,
		columns : [ {key : "chkNo", label : "점검번호", align : "left"},
					{key : "orgCd", label : "점검부서", align : "left"}
		          ]});

	inspHistList = eval(gf_EnvGrid(inspHistList)) ;

	thingList = new ax5.ui.grid({
		target : $('#thingList'),
		fixedWidth: true,
		columns : [{}]
	});

	thingList = eval(gf_EnvGrid(thingList)) ;

	$("#tabs").tabs({
		active : 0
	});

	$("#treeTabs").tabs({
		active : 0
	});

	$("#mnfctrYmd").ax5picker({direction: "bottom", content: {type: 'date'}});
	$("#instYmd").ax5picker({direction: "bottom", content: {type: 'date'}});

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
	ds_LoHist.bind(loHist);
	ds_EqHist.bind(eqHist);
	ds_EqStd.bind(eqStd);
	ds_InspList.bind(inspList);
	ds_InspHistList.bind(inspHistList);
	ds_ThingList.bind(thingList);
	ds_EQ0101List.bind(eq0101Form);

	ds_ThingList.bind($("#eq0101Sub01Form")[0]);

	/*Selector box (System) to the data set (the system) and to bind. Selector box (Local) in the data set (Local) to bind to.*/
	//ds_SysCd.bind($("#sysCd")[0], {val: "code", text: "value"});

	ds_eqStsCdDs.bind($("#eqSts")[0], {val: "code", text: "value"});
	ds_eqGrdCdDs.bind($("#eqGrd")[0], {val: "code", text: "value"});
//	ds_eqDivCdDs.bind($("#eqDiv")[0], {val: "code", text: "value"});
	ds_eqStsCdMDs.bind($("#filterEqStsS")[0], {val: "code", text: "value"});
	ds_ThingUseDiv.bind($("#thingUseDiv")[0], {val: "code", text: "value"});
	ds_ThingSts.bind($("#thingSts")[0], {val: "code", text: "value"});
	ds_DataUnit.bind($("#dataUnit")[0], {val: "code", text: "value"});
	ds_UseYn.bind($("#useYn")[0], {val: "code", text: "value"});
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
		cf_RetrieveEQ0101List();
	});
	/* Menu for storing. */
	$("#eq0101Save").click(function(){
		ds_EQ0101List.saveRow();
		cf_SaveEQ0101();
	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_EQ0101List) ;
		ds_EQ0101List.set(row, "prntEqNo", selectEqNo); // 상위설비 로직추가 필요 - 트리에서 선택한 Node가 공정/종류/위치면 상위는 '!', 설비면 설비코드로 세팅함
		ds_EQ0101List.set(row, "revNo", gv_revNo);
		
		//트리에서 선택된 값 세팅
		ds_EQ0101List.set(row, "eqPrcs", selectClsCdPrcs);
		ds_EQ0101List.set(row, "eqPrcsNm", selectClsCdPrcsNm);
		ds_EQ0101List.set(row, "eqTp", selectClsCdTp);
		ds_EQ0101List.set(row, "eqTpNm", selectClsCdTpNm);
		ds_EQ0101List.set(row, "eqLoc", selectClsCdLoc);
		ds_EQ0101List.set(row, "eqLocNm", selectClsCdLocNm);
	});

	/* Add a row to the Menu. */
	$("#addRowFilter").click(function(){
		eq0101List.setColumnSort({eqPrcs:{seq:0, orderBy:"asc"}, eqNo:{seq:1, orderBy:"desc"}});
//		ax5grid.setColumnSort({a:{eqNo:0, orderBy:"desc"}, b:{seq:1, orderBy:"asc"}});
	});

	$("#closeEqDiv").click(function(){
        $("#eq0101Div").hide();
        $("#closeEqDiv").hide();
        $("#openEqDiv").show();

	});

	$("#openEqDiv").click(function(){
        $("#eq0101Div").show();
        $("#closeEqDiv").show();
        $("#openEqDiv").hide();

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
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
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
	$("#spec").click(function(){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			var row = gf_DataSetAddRow(ds_SpecList) ;
			ds_SpecList.set(row, "eqNo", ds_EQ0101List.get(CdRowNum, "eqNo"));
		}
	});

	$("#addRowFilter").click(function(){
		if (!gf_ValChk('eq0101List, specList, eqHist, eqStd')) {
			return false ;
		}
	});

	/* Delete Row Item. */
	$("#specDelRowSave").click(function(){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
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
	$("#std").click(function(){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			var row = gf_DataSetAddRow(ds_EqStd) ;
			ds_EqStd.set(row, "eqNo", ds_EQ0101List.get(CdRowNum, "eqNo"));
		}
	});

	/* Delete Row Item. */
	$("#stdDelRowSave").click(function(){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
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
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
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

	//상세정보 설비 버튼 이벤트
	$("#eqNo").on("change",function(event){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}
	/*
		if($("#eqNo").val().length != 9) {
			gf_ToastMsg('설비번호는 9지리입니다.', 'danger', 'N');
			return false;
		}
		if($("#eqNo").val().substring(0,1) != 'E') {
			gf_ToastMsg("설비코드는 'E'로 시작해야 합니다", 'danger', 'N');
			return false;
		}
	*/
		var params = {
				  treeName : "prcsTree"
                , findTreeName: $("#eqNo").val()
		}

//		nodeList = findTreeNodeEq(params) ;
//		if(nodeList != null) {
//			gf_ToastMsg("이미 존재하는 설비코드입니다.", 'danger', 'N');
//			$("#eqNo").attr("placeholder",$("#eqNo").val());
//			$("#eqNo").val("");
//			return false;
//		}
	});

	//상세정보 설비 버튼 이벤트
	$("#eqPrcsBtn").on("click",function(event){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}

		if(ds_EQ0101List.getAllData().length != 0) {
			event.preventDefault();

			var position = ds_EQ0101List.getPosition();
			var datas = {
					eqPrcsNm : ds_EQ0101List.get(position,"eqPrcsNm")
				  , revNo    : gv_revNo
			};

			var newWin = gf_PostOpen("/pw/jsp/common/popup/equipPrcsPop.jsp", "equipPrcsPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
				ds_EQ0101List.set(position, "eqPrcs", data["clsCd"]);
	        	ds_EQ0101List.set(position, "eqPrcsNm", data["clsNm"]);
	        	
	        	if (data["clsNm"] != "") {
					var params = {
							  treeName : "prcsTree"
			                , findTreeName: data["clsNm"]
			                , findType: "s"		//자기자신만 선택 , "p" 부모까지 선택
					}
					nodeList = findTreeNode(params) ;
				}
			});
		}
	});

	//상세정보 설비종류 버튼 이벤트
	$("#eqTpBtn").on("click",function(event){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}

		if(ds_EQ0101List.getAllData().length != 0) {
			event.preventDefault();

			var position = ds_EQ0101List.getPosition();
			var datas = {
					fEqTpNm  : ds_EQ0101List.get(position,"eqTpNm")
				  , revNo    : gv_revNo
			};

			var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
				ds_EQ0101List.set(position, "eqTp", data["clsCd"]);
	        	ds_EQ0101List.set(position, "eqTpNm", data["clsNm"]);
	        	if (data["clsNm"] != "") {
					var params = {
							  treeName : "tpTree"
			                , findTreeName: data["clsNm"]
			                , findType: "s"		//자기자신만 선택 , "p" 부모까지 선택
					}
					nodeList = findTreeNode(params) ;
				}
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
            	 if(obj.key == "eqPrcs") {	//공정 팝업
  	            	var datas = {
  	            			revNo    : gv_revNo
  	        		};
 	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipPrcsPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
  	        			ds_EQ0101List.set(obj.dindex, "eqTp", data.clsCd);
  	        			ds_EQ0101List.set(obj.dindex, "eqTpNm", data.clsNm);
 	        		});
             	}
            	 if(obj.key == "eqTpNm") {	//설비종류 팝업
  	            	var datas = {
  	            			revNo    : gv_revNo
  	        		};
  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
  	        			ds_EQ0101List.set(obj.dindex, "eqTp", data.clsCd);
  	        			ds_EQ0101List.set(obj.dindex, "eqTpNm", data.clsNm);
  	        		});
              	}
            },
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				ds_SpecList.clear();
				ds_WoHist.clear();
				ds_LoHist.clear();
				ds_EqHist.clear();
				ds_EqStd.clear();
				ds_InspList.clear();
				ds_InspHistList.clear();
				ds_ThingList.clear();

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

				if(v_EqNo != '') {
					$("#eqNo").attr("disabled","disabled");
					$("#eqDiv").attr("disabled","disabled");
				} else {
					$("#eqNo").removeAttr("disabled");
					$("#eqDiv").removeAttr("disabled");
				}

				cf_RetrieveEqSpecList();
				cf_RetrieveWoHist();
				cf_RetrieveLoHist();
				cf_RetrieveEqHist();
				cf_RetrieveEqStd();
				cf_RetrieveInspectionList();
				cf_RetrieveThingList();
				//cf_RetrieveInspectionHistoryList();
	    	}
		}
	});

	eqHist.setEvents({
		body: {
			onExtendClick : function(obj){
            	 if(obj.key == "fileAtchId") {	//첨부파일
	   					var param = {
	  	   						fileAttach : obj.item.fileAtchId
	  	   						, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
	  	   					};
	  	   					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
            	}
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

	inspList.setEvents({
		body: {
			onRowChanged: function(obj){
				v_ChkNo = obj.item.chkNo;
				cf_RetrieveInspectionHistoryList();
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
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			cf_RetrieveInspectionHistoryList();
		}

	});
	//Tab 이동시 클릭 이벤트
	$(".nav-link").click(function(){
//	    if(ds_EQ0101List.isUpdate()){
//	    	return gf_ConfirmMsg("작업중인 자료가 있습니다. Tab을 이동하시겠습니까 ? 이동시 자료는 사라집니다.");
//	    }
		if($(this).attr("href") == "#treeTabs-Prcs") {		//공정 Tree
			eqClsDiv = "EQ_PRCS";
			ds_EQ0101List.setAllData(ds_EQ0101PrcsList.getAllData());
			ds_EQ0101List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_EQ0101List.setAllData(ds_EQ0101TpList.getAllData());
			ds_EQ0101List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_EQ0101List.setAllData(ds_EQ0101LocList.getAllData());
			ds_EQ0101List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_EQ0101List.setAllData(ds_EQ0101MyList.getAllData());
			ds_EQ0101List.setPosition(CdRowNumMy);
			treeName = 'myTree' ;
		}
		oldFindTreeName = "" ;
	    nodeList = null ;

	});

	$('#eqDiv').on('change',function() {
		var row = ds_EQ0101List.getPosition();
		if($('#eqDiv').val() == 'E') {
			fv_GvSingleData = gf_GetDBSequence("SQEQ_NO_01");
			ds_EQ0101List.set(row, "eqNo", fv_GvSingleData);
			$('#eqNo').attr('disabled','disabled');
		}

		if($('#eqDiv').val() == 'L') {
			ds_EQ0101List.set(row, "eqNo", '');
			$('#eqNo').removeAttr('disabled');
			ds_EQ0101List.set(row, "eqNo", '');
		}
	});

	$("#eqLocBtn").on("click",function(event){
		if (ds_EQ0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}

		if(ds_EQ0101List.getAllData().length != 0) {
			event.preventDefault();

			var position = ds_EQ0101List.getPosition();
			var datas = {
					fEqLocNm  : ds_EQ0101List.get(position,"eqLocNm")
				  , revNo    : gv_revNo
			};

			var newWin = gf_PostOpen("/pw/jsp/common/popup/equipLocPop.jsp", "equipLocPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
				ds_EQ0101List.set(position, "eqLoc", data["clsCd"]);
	        	ds_EQ0101List.set(position, "eqLocNm", data["clsNm"]);
			});
		}
	});
}

/**
* @class Grid Attach File Popup Callback
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_gridFilePopCallback(ds_FileAttach){
	ds_EQ0101List.set(ds_EQ0101List.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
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

	//설비공정 Tree값	gf_GetTreeData();
	//설비종류 Tree값	gf_GetCommCds("EQ_TP_M",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC_M",  ds_LocTree);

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
	gf_GetCommCds("SM009",  ds_UseYn, function(){
		ds_UseYn.insert(0, {
			code: "",
			value : ""
		});
	});
	gf_GetCommCds("THING_USE_DIV" , ds_ThingUseDiv, function(){
		ds_ThingUseDiv.insert(0, {
			code: "",
			value : ""
		});
	});
	gf_GetCommCds("THING_STS", ds_ThingSts, function(){
		ds_ThingSts.insert(0, {
			code: "",
			value : ""
		});
	});
	gf_GetCommCds("DATA_UNIT", ds_DataUnit, function(){
		ds_DataUnit.insert(0, {
			code: "",
			value : ""
		});
	});

	$("#filterEqStsS").multipleSelect({width: 350});
	$('.ms-parent').width('100%');

	cf_RetrieveEQ0101Tree();

	$('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');
	$('#tabs-3').attr('class','tab-pane');
	$('#tabs-4').attr('class','tab-pane');
	$('#tabs-5').attr('class','tab-pane');
	$('#tabs-6').attr('class','tab-pane');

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

function cf_RetrieveEQ0101Tree(){
	ds_EQ0101List.clear();

	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_EQ0101List
	                , funcName : cf_RetrieveEQ0101List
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
	                , funcName : cf_RetrieveEQ0101List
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

	if (clsCd == 'N') return ;

	if(clsCd == '' && clsCdOne == '') {
		ds_EQ0101List.clearData();
		return false;
	}
	var filterEqSts = gf_MultiSelectParam($("#filterEqStsS").val());

	var params = {
			revNo : gv_revNo,
			eqNo : clsCd,					//Tree에서 선택한 설비번호
			eqCls : eqCls,
			eqNoS : $("#eqNoS").val(),		//조건에서 작성한 설비번호
			eqNmS : $("#eqNmS").val(),
			userId : gv_userId,
			filterEqSts :filterEqSts
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/eq/retrieveEQ0101List.xpl", params, dataSets, "f_Callback", true);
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
			eqNo : eqNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_SPEC", "/pw/eq/retrieveSpecList.xpl", params, dataSets, "f_Callback", true);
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
			eqNo : eqNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WOHIST", "/pw/eq/retrieveWoHist.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveLoHist(){

	var eqNo="";
	if(ds_EQ0101List.get(CdRowNum, "eqNo")!=null)
	{
		eqNo=ds_EQ0101List.get(CdRowNum, "eqNo");
	}

	var params = {
			revNo : gv_revNo,
			eqNo : eqNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_LOHIST", "/pw/eq/retrieveLoHist.xpl", params, dataSets, "f_Callback", true);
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
			eqNo : eqNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQHIST", "/pw/eq/retrieveEqHist.xpl", params, dataSets, "f_Callback", true);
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
			eqNo : eqNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQSTD", "/pw/eq/retrieveEqStd.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Menu for storing.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveEQ0101(){
	if(!ds_EQ0101List.isUpdate()&& !ds_SpecList.isUpdate()&& !ds_EqStd.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('eq0101List, specList, eqHist, eqStd')) {
		return false ;
	}

	var params = {
	};
	var dataSets = {
			ds_EQ0101List : ds_EQ0101List.getAllData("U")
			,ds_SpecList : ds_SpecList.getAllData("U")
			,ds_EqHist : ds_EqHist.getAllData("U")
			,ds_EqStd : ds_EqStd.getAllData("U")
	};

	gf_Transaction("SAVE_EQ_FORM", "/pw/eq/saveEQ0101.xpl", params, dataSets, "f_Callback", true);
}

function gf_Eq0101Print(){
	var selectRows = ds_EQ0101List.getSelectedRows();
	var param = "";

	if(ds_EQ0101List.getSelectedRows().length === 0){
		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
		return;
	} else {
		for(var i = 0; i < selectRows.length; i++){
			param = param + ds_EQ0101List.get(selectRows[i],"eqNo") + ',';
		}
	}

	var url = gv_ContextPath + "/pw/jsp/common/report/eq/eq0101Print.jsp" + "?eqNo=" + param + "&revNo=" + gv_revNo;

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
	  		if (ds_EQ0101List.size() > 0) {
	  			ds_EQ0101List.setPosition(0);
	        }
			break;
	  	case "RETRIEVE_SPEC" :
	  		ds_SpecList.setAllData(resultData.ds_SpecList);
			break;
	  	case "RETRIEVE_WOHIST" :
	  		ds_WoHist.setAllData(resultData.ds_WoHist);
	  	case "RETRIEVE_LOHIST" :
	  		ds_LoHist.setAllData(resultData.ds_LoHist);
			break;
	  	case "RETRIEVE_EQHIST" :
	  		ds_EqHist.setAllData(resultData.ds_EqHist);
			break;
	  	case "RETRIEVE_EQSTD" :
	  		ds_EqStd.setAllData(resultData.ds_EqStd);
			break;
	  	case "SAVE_EQ_FORM" :
	  		ds_EQ0101List.apply();
			ds_SpecList.apply();
			ds_EqHist.apply();
			ds_EqStd.apply();
			parent.f_GetTreeData() ;
	  		//cf_RetrieveEQ0101Tree();
	  		//cf_RetrieveLoHist();	//설비이력만 다시조회함
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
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
			break;
		case "RETRIEVE_THING" :
			ds_ThingList.setAllData(resultData.ds_ThingList);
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
			eqNo : v_EqNo
	};

	gf_Transaction("RETRIEVE_INSP", "/pw/eq/retrieveInspection.xpl", params, {}, "f_Callback", true);

}

function cf_RetrieveInspectionHistoryList(){
	/*
	var eqNo="";
	if(ds_EQ0101List.get(CdRowNum, "eqNo")!=null)
	{
		eqNo=ds_EQ0101List.get(CdRowNum, "eqNo");
	}


	var params = {
			revNo : gv_revNo,
			eqNo : v_EqNo,
			fStartDate : $("#fStartDate").val(),
			fEndDate   : $("#fEndDate").val()
	};
	*/

	var params = {
			revNo : gv_revNo,
			chkNo : v_ChkNo,
			fStartDate : $("#fStartDate").val(),
			fEndDate   : $("#fEndDate").val()
	};

	var dataSets ={
	};

	gf_Transaction("RETRIEVE_INSPHIST", "/pw/eq/retrieveInspectionHistory.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveThingList(){
	var params = {
			revNo : gv_revNo,
			eqNo : v_EqNo
	};

	gf_Transaction("RETRIEVE_THING", "/pw/eq/retrieveThing.xpl", params, {}, "f_Callback", true);

}

