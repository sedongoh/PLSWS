/**
* @class Write global variables used in then program.
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/

/*Code Group Dataset, Dataset rpt code */
var ds_EnvMngMList = new DataSet(["dutyCd", "menuCd", "gridId", "sqlHead", "sqlTail", "cmmnt", "useYn", "arrayOrd", "clsDiv", "rptNm"]);
var ds_EnvMngDList = new DataSet(["dutyCd", "menuCd", "gridId", "colSeq", "colKey", "colLabel", "colWidth", "colAlign", "colFormatter", "colOption", "colDisable", "colSortable", "colFrozen", "colColspan", "colGroup", "colSummary", "mergeCells", "colHidden", "keyYn", "useYn", "colMax", "colReqYn", "colFilter","sortSeq","colColor", "colIcon"]);
var ds_EnvMngRList = new DataSet(["dutyCd", "menuCd", "rptObj", "objTitle", "rptCondition", "rptConditionTp", "useYn", "rptConditionCont", "arrayOrd", "mndtyn"]);
var ds_EnvMngIList = new DataSet(["dutyCd", "menuCd", "gridId", "rptObj", "objTitle", "rptCondition", "rptConditionTp", "useYn", "rptConditionCont", "arrayOrd"]);
var ds_EnvMlang   = new DataSet(["menuCd"]);

/*System Dataset, Dataset subsystem */
var ds_dutyCd = new DataSet(["code", "value"]);
var ds_dutyCdRet = new DataSet(["code", "value"]);
var ds_formatter = new DataSet(["code", "value"]);
var ds_trueFalse = new DataSet(["code", "value"]);
var ds_align = new DataSet(["code", "value"]);
var ds_summary = new DataSet(["code", "value"]);
var ds_UseYn = new DataSet(["code", "value"]);
var ds_SortDiv = new DataSet(["code", "value"]);
var ds_ClsDiv = new DataSet(["code", "value"]);
var ds_rptConditionTp = new DataSet(["code", "value"]);

var comCdRowNum = 0 ;
var objOrgHeight = [];

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason Park
* @since 2019-07-25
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
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Init
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/
function cf_SetComponents()
{
	/*Selector box to be used for grid generation system list, a list of sub-systems */

	//Code group list Grid
	envMngMList = new ax5.ui.grid({
        target: $('#envMngMList'),
        fixedWidth: false,
        columns: [
                  {key: "dutyCd", label: "업무명", width: 100, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_dutyCd }}},
                  {key: "menuCd", label: "메뉴코드", width: 60, editor: {type: "text"}, sortable:false},
                  {key: "gridId", label: "그리드ID", width: 100, editor: {type: "text"}, sortable:false},
                  {key: "cmmnt", label: "그리드명", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "sqlHead", label: "SQL BODY(SELECT,WHERE절)", width: 200, align: "left", editor: {type: "text"}, sortable:false, hidden:true},
                  {key: "sqlTail", label: "SQL TAIL(GROUP BY,ORDER BY절)", width: 200, align: "left", editor: {type: "text"}, sortable:false, hidden:true},
                  {key: "useYn", label: "사용유무", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "arrayOrd", label: "정렬순서", width: 80, editor: {type: "text"}, sortable:true, hidden:true}
        ]
	});

	envMngMList = eval(gf_EnvGrid(envMngMList)) ;
	//Code list Grid
	envMngDList = new ax5.ui.grid({
        target: $('#envMngDList'),
        frozenColumnIndex: 6,
        columns: [
                  {key: "dutyCd", label: "업무", width: 0, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_dutyCd }}},
                  {key: "menuCd", label: "메뉴코드", width: 0, align: "left", editor: {type: "text"}, sortable:true, keyYn:true},
                  {key: "gridId", label: "그리드ID", width: 0, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "colSeq", label: "순서", width: 50, align: "center", sortable:true},
                  {key: "colKey", label: "컬럼ID", width: 100, align: "left", editor: {type: "text", disabled: function (){return this.item.colKey != ''}}, sortable:false},
                  {key: "colLabel", label: "컬럼명", width: 100, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "colWidth", label: "너비", width: 80, align: "right", editor: {type: "text"}, sortable:true},
                  {key: "colAlign", label: "글자정렬", width: 80, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_align }}},
                  {key: "colFormatter", label: "컬럼포멧", align: "left", width: 80, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_formatter }}},
                  {key: "colOption", label: "포멧옵션", editor: {type: "text"}, sortable:true},
                  {key: "colDisable", label: "Disable", width: 150, align: "left", editor: {type: "text"}},
                  {key: "colSortable", label: "정렬방법", width: 80, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_SortDiv }}},
                  {key: "sortSeq", label: "정렬순서", width: 80, align: "center", editor: {type: "text"}},
                  {key: "colFrozen", label: "컬럼고정", align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_UseYn }}},
                  {key: "colGroup", label: "소계여부", width: 80, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_UseYn }}},
                  {key: "colSummary", label: "소계/합계유형", align: "left", width: 80, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_summary }}},
                  {key: "colColspan", label: "헤더병합", width: 80, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "mergeCells", label: "Row병합", width: 60, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_UseYn }}},
                  {key: "colHidden", label: "히든", width: 60, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_trueFalse }}},
                  {key: "keyYn", label: "PK유무", width: 60, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_UseYn }}},
                  {key: "colReqYn", label: "필수유무", width: 60, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_UseYn }}},
                  {key: "colFilter", label: "필터유무", width: 60, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_UseYn }}},
                  {key: "colMax", label: "컬럼길이", width: 80, align: "right", editor: {type: "text"}, sortable:false},
                  {key: "useYn", label: "사용유무", width: 60, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_UseYn }}}
        ]
	});
	envMngDList = eval(gf_EnvGrid(envMngDList)) ;

	envMngRList = new ax5.ui.grid({
		target: $('#envMngRList'),
		frozenColumnIndex: false,
		columns: [
			]
	});
	envMngRList = eval(gf_EnvGrid(envMngRList)) ;

	envMngIList = new ax5.ui.grid({
		target: $('#envMngIList'),
		frozenColumnIndex: false,
		columns: [
			]
	});
	envMngIList = eval(gf_EnvGrid(envMngIList)) ;
}
/**
* @class When Form Onload - DataSet Binding
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid Dataset code groups bound to a code group as a rpt code Dataset bind to a rpt code as Grid*/
	ds_EnvMngMList.bind(envMngMList);
	ds_EnvMngMList.bind(envForm);
	ds_EnvMngDList.bind(envMngDList);
	ds_EnvMngRList.bind(envMngRList);
	ds_EnvMngIList.bind(envMngIList);

	ds_dutyCd.bind($("#dutyCdS")[0], {val: "code", text: "value"});
	ds_dutyCd.bind($("#dutyCd")[0], {val: "code", text: "value"});
	ds_UseYn.bind($("#useYn")[0], {val: "code", text: "value"});
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/
function cf_SetEventListener()
{
	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#rptRetrieve").trigger("click");
	});

	/* Code group to be viewed. */
	$("#rptRetrieve").click(function(){
		cf_RetrieveenvMngMList();
	});
	/* Code Groups / rpt code for storing. */
	$("#rptSave").click(function(){
		ds_EnvMngMList.saveRow();
		ds_EnvMngDList.saveRow();
		ds_EnvMngRList.saveRow();
		cf_SaveRptMng();
	});

	/* Add a row to the code as a group. */
	$("#grpAddRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_EnvMngMList) ;
		ds_EnvMngMList.set(row, "useYn", "Y");
		ds_EnvMngMList.set(row, "clsDiv", "P");		//이화면은 그리드 환경설정만 쓴다
	});
	/* Code group row has been deleted. */
	$("#grpDelRowSave").click(function(){
		ds_EnvMngMList.removeAtSelectedRows();
	});
	/* To undo the work of the code as a group. */
	$("#grpCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_EnvMngMList) ;
	});

	/* Add a row to be the common code. */
	$("#cdAddRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_EnvMngDList) ;
		var colSeq = row+1 ;

		ds_EnvMngDList.set(row, "dutyCd", ds_EnvMngMList.get(comCdRowNum, "dutyCd"));
		ds_EnvMngDList.set(row, "menuCd", ds_EnvMngMList.get(comCdRowNum, "menuCd"));
		ds_EnvMngDList.set(row, "gridId", ds_EnvMngMList.get(comCdRowNum, "gridId"));
		ds_EnvMngDList.set(row, "colSeq", colSeq);
		ds_EnvMngDList.set(row, "colWidth", '100');
		ds_EnvMngDList.set(row, "colAlign", 'left');
		ds_EnvMngDList.set(row, "colFormatter", '');
		ds_EnvMngDList.set(row, "colSortable", '');
		ds_EnvMngDList.set(row, "colFrozen", 'N');
		ds_EnvMngDList.set(row, "colGroup", 'N');
		ds_EnvMngDList.set(row, "colSummary", '');
		ds_EnvMngDList.set(row, "colColspan", '');
		ds_EnvMngDList.set(row, "mergeCells", 'N');
		ds_EnvMngDList.set(row, "colHidden", 'false');
		ds_EnvMngDList.set(row, "colDisable", '');
		ds_EnvMngDList.set(row, "colMax", '');
		ds_EnvMngDList.set(row, "colReqYn", "N");
		ds_EnvMngDList.set(row, "colFilter", "N");
		ds_EnvMngDList.set(row, "keyYn", "N");
		ds_EnvMngDList.set(row, "useYn", "Y");
	});
	/* Common code in a row has been deleted. */
	$("#cdDelRowSave").click(function(){
		ds_EnvMngDList.removeAtSelectedRows();
	});
	/* Work and canceled common code. */
	$("#cdCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_EnvMngDList) ;
	});

	/* Add a row to the code as a group. */
	$("#btnMoveUp").click(function(){
		ds_EnvMngDList.move(comGrpRowNum, comGrpRowNum-1);
	});

	/* Add a row to the code as a group. */
	$("#btnMoveDown").click(function(){
		ds_EnvMngDList.move(comGrpRowNum, comGrpRowNum+1);
	});

	/* Add a row to be the common code. */
	$("#subAddRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_EnvMngRList) ;
		var arrayOrd = row+1 ;

		ds_EnvMngRList.set(row, "dutyCd", ds_EnvMngMList.get(comCdRowNum, "dutyCd"));
		ds_EnvMngRList.set(row, "menuCd", ds_EnvMngMList.get(comCdRowNum, "menuCd"));
		ds_EnvMngRList.set(row, "arrayOrd", arrayOrd);
		ds_EnvMngRList.set(row, "useYn", 'N');
	});

	/* Common code in a row has been deleted. */
	$("#subDelRowSave").click(function(){
		ds_EnvMngRList.removeAtSelectedRows();
	});

	/* Work and canceled common code. */
	$("#subCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_EnvMngRList) ;
	});

	/* Add a row to the code as a group. */
	$("#btnSubMoveUp").click(function(){
		ds_EnvMngRList.move(comGrpRowNum, comGrpRowNum-1);
	});

	/* Add a row to the code as a group. */
	$("#btnSubMoveDown").click(function(){
		ds_EnvMngRList.move(comGrpRowNum, comGrpRowNum+1);
	});

	$('#envMngRList').on('show.bs.collapse', function () {
		$('#subAddRowSave').show();
		$('#subDelRowSave').show();
		$('#subCancelBtnSave').show();
		$('#btnSubMoveUp').show();
		$('#btnSubMoveDown').show();
		var objArry = ['envMngRList'] ;
		gf_ObjectResize(objArry, objOrgHeight, $('#iconId200')) ;

		$('#iconId200').removeClass("fa fa-angle-down").addClass("fa fa-angle-up");
	});

	$('#envMngRList').on('hidden.bs.collapse', function () {
		$('#subAddRowSave').hide();
		$('#subDelRowSave').hide();
		$('#subCancelBtnSave').hide();
		$('#btnSubMoveUp').hide();
		$('#btnSubMoveDown').hide();
		var objArry = ['envMngRList'] ;
		gf_ObjectResize(objArry, objOrgHeight, $('#iconId200')) ;

		$('#iconId200').removeClass("fa fa-angle-up").addClass("fa fa-angle-down");
	});

	/* Add a row to be the common code. */
	$("#inputAddRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_EnvMngIList) ;
		var arrayOrd = row+1 ;
		ds_EnvMngIList.set(row, "dutyCd", ds_EnvMngMList.get(comCdRowNum, "dutyCd"));
		ds_EnvMngIList.set(row, "menuCd", ds_EnvMngMList.get(comCdRowNum, "menuCd"));
		ds_EnvMngIList.set(row, "gridId", ds_EnvMngMList.get(comCdRowNum, "gridId"));
		ds_EnvMngIList.set(row, "arrayOrd", arrayOrd);
		ds_EnvMngIList.set(row, "useYn", 'N');
	});

	/* Common code in a row has been deleted. */
	$("#inputDelRowSave").click(function(){
		ds_EnvMngIList.removeAtSelectedRows();
	});

	/* Work and canceled common code. */
	$("#inputCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_EnvMngIList) ;
	});

	/* Add a row to the code as a group. */
	$("#btnInputMoveUp").click(function(){
		ds_EnvMngIList.move(comGrpRowNum, comGrpRowNum-1);
	});

	/* Add a row to the code as a group. */
	$("#btnInputMoveDown").click(function(){
		ds_EnvMngIList.move(comGrpRowNum, comGrpRowNum+1);
	});

	$('#envMngIList').on('show.bs.collapse', function () {
		$('#inputAddRowSave').show();
		$('#inputDelRowSave').show();
		$('#inputCancelBtnSave').show();
		$('#btnInputMoveUp').show();
		$('#btnInputMoveDown').show();
		var objArry = ['envMngIList'] ;
		gf_ObjectResize(objArry, objOrgHeight, $('#iconId201')) ;
		$('#iconId201').removeClass("fa fa-angle-down").addClass("fa fa-angle-up");
	});

	$('#envMngIList').on('hidden.bs.collapse', function () {
		$('#inputAddRowSave').hide();
		$('#inputDelRowSave').hide();
		$('#inputCancelBtnSave').hide();
		$('#btnInputMoveUp').hide();
		$('#btnInputMoveDown').hide();
		var objArry = ['envMngIList'] ;
		gf_ObjectResize(objArry, objOrgHeight, $('#iconId201')) ;
		$('#iconId201').removeClass("fa fa-angle-up").addClass("fa fa-angle-down");
	});

	$('#envMngDList').on('show.bs.collapse', function () {
		$('#cdAddRowSave').show();
		$('#cdDelRowSave').show();
		$('#cdCancelBtnSave').show();
		$('#btnMoveUp').show();
		$('#btnMoveDown').show();
		var objArry = ['envMngDList'] ;
		gf_ObjectResize(objArry, objOrgHeight, $('#iconId300')) ;
		$('#iconId300').removeClass("fa fa-angle-down").addClass("fa fa-angle-up");
	});

	$('#envMngDList').on('hidden.bs.collapse', function () {
		$('#cdAddRowSave').hide();
		$('#cdDelRowSave').hide();
		$('#cdCancelBtnSave').hide();
		$('#btnMoveUp').hide();
		$('#btnMoveDown').hide();
		var objArry = ['envMngDList'] ;
		gf_ObjectResize(objArry, objOrgHeight, $('#iconId300')) ;
		$('#iconId300').removeClass("fa fa-angle-up").addClass("fa fa-angle-down");
	});

	//시스템관리 이벤트
	envMngMList.setEvents({
		body: {
			onRowChanged: function(rowId, status, e){
				comCdRowNum = rowId.dindex ;

				if (rowId.dindex == -1) return ;
				cf_RetrieveenvMngDList();
				cf_RetrieveenvMngRList();
				cf_RetrieveenvMngIList();
	    	}
		}
	});

	//시스템관리 이벤트
	envMngDList.setEvents({
		body: {
            onDataChanged: function(obj){
        		if(obj.key == "colSortable") {
        			if(obj.value == "") ds_EnvMngDList.set(obj.dindex, "sortSeq", "") ;
        		} else if (obj.key == "sortSeq") {
        			if(obj.value == "") ds_EnvMngDList.set(obj.dindex, "colSortable", "") ;
        		}
            },
			onRowChanged: function(rowId, status, e){
				comGrpRowNum = rowId.dindex ;
	    	}
		}
	});

	//시스템관리 이벤트
	envMngRList.setEvents({
		body: {
			onDataChanged: function(obj){
			},
			onRowChanged: function(rowId, status, e){
				comGrpRowNum = rowId.dindex ;
			}
		}
	});

	//시스템관리 이벤트
	envMngIList.setEvents({
		body: {
			onDataChanged: function(obj){
			},
			onRowChanged: function(rowId, status, e){
				comGrpRowNum = rowId.dindex ;
			}
		}
	});
}

/**
* @class When Form Onload - Form Init
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/
function cf_InitForm()
{
	gf_GetCommCds("bpls",  ds_dutyCd);
	//Sub System Code
	gf_GetCommCds("bpls",  ds_dutyCdRet, function(){
		ds_dutyCdRet.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("FORMATTER",  ds_formatter, function(){
		ds_formatter.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("TRUEFALSE",  ds_trueFalse, function(){
		ds_trueFalse.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("ALIGN",  ds_align, function(){
		ds_align.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("SUMMARY",  ds_summary, function(){
		ds_summary.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("SM009",  ds_UseYn);

	gf_GetCommCds("SORT_DIV",  ds_SortDiv, function(){
		ds_SortDiv.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("RPT_CONDITION_TP",  ds_rptConditionTp, function(){
		ds_rptConditionTp.insert(0, {
			code: "",
			value : ""
		});
	});

	$("#dutyCdS").multipleSelect({width: 200});
}


/**
* @class Viewed as a code group to meet the criteria.
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/
function cf_RetrieveenvMngMList(){
	var dutyCdS = gf_MultiSelectParam($("#dutyCdS").val());
	var clsDivS = "P" ;
	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{dutyCdS : dutyCdS},
			{clsDivS : clsDivS}
	);
	var dataSets ={};
	gf_Transaction("RETRIEVE_ENV_MNG_M_LIST", "/sys/authmgmt/envMng/retrieveEnvMngMList.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Meet the criteria as a common code to query.
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/
function cf_RetrieveenvMngDList(params){
	var params = {
			  dutyCd : ds_EnvMngMList.get(comCdRowNum, "dutyCd")
				, menuCd : ds_EnvMngMList.get(comCdRowNum, "menuCd")
				, gridId : ds_EnvMngMList.get(comCdRowNum, "gridId")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_ENV_MNG_D_LIST", "/sys/authmgmt/envMng/retrieveEnvMngDList.xpl", params, dataSets, "f_Callback", true);
}

/**
 * @class Meet the criteria as a common code to query.
 * @author Jason Park
 * @since 2019-07-25
 * @version 1.0
 */
function cf_RetrieveenvMngRList(params){
	var params = {
			dutyCd : ds_EnvMngMList.get(comCdRowNum, "dutyCd")
			, menuCd : ds_EnvMngMList.get(comCdRowNum, "menuCd")
			, gridId : ds_EnvMngMList.get(comCdRowNum, "gridId")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_ENV_MNG_R_LIST", "/sys/authmgmt/envMng/retrieveEnvMngRList.xpl", params, dataSets, "f_Callback", true);
}

/**
 * @class Meet the criteria as a common code to query.
 * @author Jason Park
 * @since 2019-07-25
 * @version 1.0
 */
function cf_RetrieveenvMngIList(params){
	var params = {
			dutyCd : ds_EnvMngMList.get(comCdRowNum, "dutyCd")
			, menuCd : ds_EnvMngMList.get(comCdRowNum, "menuCd")
			, gridId : ds_EnvMngMList.get(comCdRowNum, "gridId")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_ENV_MNG_I_LIST", "/sys/authmgmt/envMng/retrieveEnvMngIList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Code Groups / Common code for storing.
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/
function cf_SaveRptMng(){

	f_SetSeq() ;
	f_SetArrayOrd() ;
	f_SetInputArrayOrd() ;

	if(!ds_EnvMngDList.isUpdate() && !ds_EnvMngMList.isUpdate() && !ds_EnvMngRList.isUpdate() && !ds_EnvMngIList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('envMngMList, envMngDList, envMngRList, envMngIList')) {
		return false ;
	}
	var params = {
	};

//	if(!f_dataCheck()){	//Mandatory Column, Digit Check
//		return false;
//	}


	var row = gf_DataSetAddRow(ds_EnvMlang) ;

	if(ds_EnvMngDList.getAllData().length > 0) {
		ds_EnvMlang.set(row, "menuCd", ds_EnvMngDList.getAllData()[0].menuCd) ;
	}

	var dataSets = {
			ds_EnvMngMList : ds_EnvMngMList.getAllData("U")
		  , ds_EnvMngDList : ds_EnvMngDList.getAllData("U")
		  , ds_EnvMngRList : ds_EnvMngRList.getAllData("U")
		  , ds_EnvMngIList : ds_EnvMngIList.getAllData("U")
		  , ds_EnvMlang : ds_EnvMlang.getAllData("U")
	};
	gf_Transaction("SAVE_ENV_MNG", "/sys/authmgmt/envMng/saveEnvMng.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_ENV_MNG_M_LIST" :
	  		ds_EnvMngMList.setAllData(resultData.ds_EnvMngMList);
	  		ds_EnvMngDList.clear();
	  		if(ds_EnvMngMList.size()) ds_EnvMngMList.setPosition(0);
			break;
	  	case "RETRIEVE_ENV_MNG_D_LIST" :
	  		ds_EnvMngDList.setAllData(resultData.ds_EnvMngDList);
			break;
	  	case "RETRIEVE_ENV_MNG_R_LIST" :
	  		ds_EnvMngRList.setAllData(resultData.ds_EnvMngRList);
	  		break;
	  	case "RETRIEVE_ENV_MNG_I_LIST" :
	  		ds_EnvMngIList.setAllData(resultData.ds_EnvMngIList);
	  		break;
	  	case "SAVE_ENV_MNG" :
	  		ds_EnvMngMList.apply();
	  		ds_EnvMngDList.apply();
	  		gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}
/**
* @class Input Data Check
* @author Jason PARK
* @since 2019-07-25
* @version 1.0
*/
function f_dataCheck(){
	var returnTF = true ;
	var seq = 0 ;
	for(var i=0 ; i < ds_EnvMngDList.size(); i++){
//		if(ds_EnvMngDList.getStatus(i) == 'NORMAL'||ds_EnvMngDList.getStatus(i) == 'DELETE') continue ;
		if (ds_EnvMngDList.get(i, "sortSeq") != "") {
            if (Number(seq) < Number(ds_EnvMngDList.get(i, "sortSeq"))) {		//Sort 기준값중 가장큰값을 가져온다
            	seq = ds_EnvMngDList.get(i, "sortSeq") ;
            }
		}
	}
	for(var k=0 ; k <= Number(seq); k++){
		for(var j=0 ; j < ds_EnvMngDList.size(); j++){
//			if(ds_EnvMngDList.getStatus(i) == 'NORMAL'||ds_EnvMngDList.getStatus(i) == 'DELETE') continue ;
			if (ds_EnvMngDList.get(j, "sortSeq") != "") {
				if(k == Number(ds_EnvMngDList.get(j, "sortSeq"))) {
					returnTF = true ;
					break ;
				} else {
					returnTF = false ;
				}
			}
		}
		if(returnTF == false) {
			break ;
		}
	}
	if (returnTF == false) {
		gf_ToastMsg('순번은 0부터 시작하며 중간에 빠진 숫자가 없어야 합니다.', 'primary', 'Y') ;
	}
	return returnTF ;
}

function f_SetSeq(){
	for(var i=0 ; i < ds_EnvMngDList.size(); i++){
		row = i + 1 ;
		ds_EnvMngDList.set(i, "colSeq", row);
		ds_EnvMngDList.setStatus(i, "INSERT") ;
	}
	return true;
}

function f_SetArrayOrd(){
	for(var i=0 ; i < ds_EnvMngRList.size(); i++){
		row = i + 1 ;
		ds_EnvMngRList.set(i, "arrayOrd", row);
		ds_EnvMngRList.setStatus(i, "INSERT") ;
	}
	return true;
}

function f_SetInputArrayOrd(){
	for(var i=0 ; i < ds_EnvMngIList.size(); i++){
		row = i + 1 ;
		ds_EnvMngIList.set(i, "arrayOrd", row);
		ds_EnvMngIList.setStatus(i, "INSERT") ;
	}
	return true;
}

//Grid환경설정후 Call Back
function cf_GridReSet(obj) {
	location.reload();		// 적용후 프레임 새로고침
}
/**
* @class Close Check
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_EnvMngMList.isUpdate()||ds_EnvMngDList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
