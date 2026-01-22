/**
* @class Write global variables used in then program.
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/

/*Code Group Dataset, Dataset rpt code */
var ds_RptMngHList = new DataSet(["dutyCd", "rptDiv", "rptSqlHead", "rptSqlTail", "cmmnt", "useYn"]);
var ds_RptMngDList = new DataSet(["dutyCd", "rptDiv", "colSeq", "colKey", "colLabel", "colWidth", "colAlign", "colFormatter", "colSortable", "colFrozen", "colColspan", "colGroup", "colSummary", "mergeCells", "colHidden", "useYn"]);

/*System Dataset, Dataset subsystem */
var ds_rptDiv = new DataSet(["code", "value"]);
var ds_rptDivRet = new DataSet(["code", "value"]);
var ds_dutyCd = new DataSet(["code", "value"]);
var ds_dutyCdRet = new DataSet(["code", "value"]);
var ds_formatter = new DataSet(["code", "value"]);
var ds_trueFalse = new DataSet(["code", "value"]);
var ds_align = new DataSet(["code", "value"]);
var ds_summary = new DataSet(["code", "value"]);
var ds_UseYn = new DataSet(["code", "value"]);

var comCdRowNum = 0 ;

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
	rptMngHList = new ax5.ui.grid({
        target: $('#rptMngHList'),
        fixedWidth: true,
        columns: [
                  {key: "dutyCd", label: "업무명", width: 100, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_dutyCd }}},
                  {key: "rptDiv", label: "구분", width: 100, editor: {type: "text"}, sortable:false},
                  {key: "cmmnt", label: "레포트명", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "rptSqlHead", label: "SQL BODY(SELECT,WHERE절)", width: 200, align: "left", editor: {type: "text"}, sortable:false, hidden:true},
                  {key: "rptSqlTail", label: "SQL TAIL(GROUP BY,ORDER BY절)", width: 200, align: "left", editor: {type: "text"}, sortable:false, hidden:true},
                  {key: "useYn", label: "사용유무", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}}
        ]
	});
	//Code list Grid
	rptMngDList = new ax5.ui.grid({
        target: $('#rptMngDList'),
        columns: [
                  {key: "dutyCd", label: "업무", width: 100, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_dutyCd }}},
                  {key: "rptDiv", label: "레포트구분", width: 150, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_rptDiv }}},
                  {key: "colSeq", label: "순서", width: 80, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "colKey", label: "컬럼ID", width: 100, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "colLabel", label: "컬럼명", width: 100, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "colWidth", label: "너비", width: 80, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "colAlign", label: "정렬", width: 80, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_align }}},
                  {key: "colFormatter", label: "컬럼포멧", width: 80, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_formatter }}},
                  {key: "colSortable", label: "정렬여부", width: 80, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_trueFalse }}},
                  {key: "colFrozen", label: "컬럼고정", width: 80, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_trueFalse }}},
                  {key: "colGroup", label: "소계여부", width: 80, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_trueFalse }}},
                  {key: "colSummary", label: "소계/합계유형", width: 80, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_summary }}},
                  {key: "colColspan", label: "헤더병합", width: 80, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "mergeCells", label: "Row병합", width: 80, align: "left", editor: {type: "text"}},
                  {key: "colHidden", label: "히든", width: 80, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_trueFalse }}},
                  {key: "useYn", label: "사용유무", width: 80, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_UseYn }}}
        ]
	});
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
	ds_RptMngHList.bind(rptMngHList);
	ds_RptMngHList.bind(rptForm);
	ds_RptMngDList.bind(rptMngDList);

	ds_rptDivRet.bind($("#rptDivS")[0], {val: "code", text: "value"});
	ds_rptDiv.bind($("#rptDiv")[0], {val: "code", text: "value"});
	ds_dutyCdRet.bind($("#dutyCdS")[0], {val: "code", text: "value"});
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
		cf_RetrieverptMngHList();
	});
	/* Code Groups / rpt code for storing. */
	$("#rptSave").click(function(){
		cf_SaveRptMng();
	});

	/* Add a row to the code as a group. */
	$("#grpAddRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_RptMngHList) ;
		ds_RptMngHList.set(row, "useYn", "Y");
	});
	/* Code group row has been deleted. */
	$("#grpDelRowSave").click(function(){
		ds_RptMngHList.removeAtSelectedRows();
	});
	/* To undo the work of the code as a group. */
	$("#grpCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_RptMngHList) ;
	});

	/* Add a row to be the common code. */
	$("#cdAddRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_RptMngDList) ;

		ds_RptMngDList.set(row, "dutyCd", ds_RptMngHList.get(comCdRowNum, "dutyCd"));
		ds_RptMngDList.set(row, "rptDiv", ds_RptMngHList.get(comCdRowNum, "rptDiv"));
		ds_RptMngDList.set(row, "useYn", "Y");
	});
	/* Common code in a row has been deleted. */
	$("#cdDelRowSave").click(function(){
		ds_RptMngDList.removeAtSelectedRows();
	});
	/* Work and canceled common code. */
	$("#cdCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_RptMngDList) ;
	});

	//시스템관리 이벤트
	rptMngHList.setEvents({
		body: {
			onRowChanged: function(rowId, status, e){
				comCdRowNum = rowId.dindex ;

				if (rowId.dindex == -1) return ;
				cf_RetrieverptMngDList();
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
	//RPT DIV
	gf_GetCommCds("RPT_DIV",  ds_rptDiv);
	//Sub System Code
	gf_GetCommCds("RPT_DIV",  ds_rptDivRet, function(){
		ds_rptDivRet.insert(0, {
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
}


/**
* @class Viewed as a code group to meet the criteria.
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/
function cf_RetrieverptMngHList(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_RPT_MNG_M_LIST", "/sys/sysMgmt/rptMngCd/retrieveRptMngHList.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Meet the criteria as a common code to query.
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/
function cf_RetrieverptMngDList(params){
	var params = {
			  dutyCd : ds_RptMngHList.get(comCdRowNum, "dutyCd")
			, rptDiv : ds_RptMngHList.get(comCdRowNum, "rptDiv")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_RPT_MNG_D_LIST", "/sys/sysMgmt/rptMngCd/retrieveRptMngDList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Code Groups / Common code for storing.
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/
function cf_SaveRptMng(){
	var params = {};
	var dataSets = null;
	var pos = ds_RptMngHList.getPosition();

	if(!ds_RptMngDList.isUpdate() && !ds_RptMngHList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	if(!f_dataCheck()){	//Mandatory Column, Digit Check
		return false;
	}

	dataSets = {
			ds_RptMngHList : ds_RptMngHList.getAllData("U")
		  , ds_RptMngDList : ds_RptMngDList.getAllData("U")
	};
	gf_Transaction("SAVE_RPT_MNG", "/sys/sysMgmt/rptMngCd/saveRptMng.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_RPT_MNG_M_LIST" :
	  		ds_RptMngHList.setAllData(resultData.ds_RptMngHList);
	  		ds_RptMngDList.clear();
	  		if(ds_RptMngHList.size()) ds_RptMngHList.setPosition(0);
			break;
	  	case "RETRIEVE_RPT_MNG_D_LIST" :
	  		ds_RptMngDList.setAllData(resultData.ds_RptMngDList);
			break;
	  	case "SAVE_RPT_MNG" :
	  		ds_RptMngHList.apply();
	  		ds_RptMngDList.apply();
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
	//Common Group Code Input Mandatory Check
//	for(var i=0 ; i < ds_RptMngHList.size(); i++){
//		if(ds_RptMngHList.getStatus(i) == 'NORMAL'||ds_RptMngHList.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_RptMngHList.get(i, "dutySysCd"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Sub System Name')]);
//			return false;
//			break;
//		}
//		if(!gf_Validate("required", ds_RptMngHList.get(i, "commGrpCd"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Group Code')]);
//			return false;
//			break;
//		}
//		if(!gf_Validate("maxlength", ds_RptMngHList.get(i, "commGrpCd"), "30")) {
//			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('Group Code'), "30"]);
//			return false;
//			break;
//		}
//
//		if(!gf_Validate("required", ds_RptMngHList.get(i, "commGrpCdNm"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Group Name')]);
//			return false;
//			break;
//		}
//	}
	//Common Code  Input Mandatory Check
//	for(var i=0 ; i < ds_RptMngDList.size(); i++){
//		if(ds_RptMngDList.getStatus(i) == 'NORMAL'||ds_RptMngDList.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_RptMngDList.get(i, "sysCd"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('System Code')]);
//			return false;
//			break;
//		}
//		if(!gf_Validate("required", ds_RptMngDList.get(i, "commGrpCd"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Group Code')]);
//			return false;
//			break;
//		}
//
//		if(!gf_Validate("required", ds_RptMngDList.get(i, "rptMngD"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Common Code')]);
//			return false;
//			break;
//		}
//		if(!gf_Validate("maxlength", ds_RptMngDList.get(i, "rptMngD"), "30")) {
//			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('Common Code'), "30"]);
//			return false;
//			break;
//		}
//
//		if(!gf_Validate("required", ds_RptMngDList.get(i, "rptMngDNm"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Common Code Name')]);
//			return false;
//			break;
//		}
//	}
	return true;
}
/**
* @class Close Check
* @author Jason Park
* @since 2019-07-25
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_RptMngHList.isUpdate()||ds_RptMngDList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
