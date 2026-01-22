/**
* @class Write global variables used in then program.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/

/*Code Group Dataset, Dataset common code */
var ds_CommGrpCdList = new DataSet(["sysCd", "commGrpCd", "hgrCommGrpCd", "dutySysCd", "commGrpCdNm", "commGrpCdExpl", "useYn"]);
var ds_CommCdList = new DataSet(["sysCd", "commGrpCd","commCd","commCdNm","commCdExpl","arrayOrd","useYn","refCd1","refCd2","refCd3","refCd4","refCd5","hgrCommCd"]);
//nostatus 설정시 변경해도 변경 안된것으로 설정됨
//var ds_CommCdList = new DataSet(["sysCd", "commGrpCd","commCd","commCdNm","commCdExpl","arrayOrd","useYn:nostatus","refCd1","refCd2","refCd3","refCd4","refCd5","hgrCommCd"]);

/*System Dataset, Dataset subsystem */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);
var ds_SubSysCdDs = new DataSet(["code", "value"]);

var comCdRowNum = 0 ;

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason Park
* @since 2017-03-08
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
* @since 2017-03-08
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Init
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{
	/*Selector box to be used for grid generation system list, a list of sub-systems */

	//Code group list Grid
	commGrpCdList = new ax5.ui.grid({
        target: $('#commGrpCdList'),
        fixedWidth: true,
        columns: [
                  {key: "dutySysCd", label: "업무명", width: 200, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_SubSysCdDs }}},
                  {key: "commGrpCd", label: "그룹코드", width: 150, align: "center", editor: {type: "text"}, sortable:true},
                  {key: "commGrpCdNm", label: "그룹명", width: 200, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "commGrpCdExpl", label: "설명", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "useYn", label: "사용유무", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "hgrCommGrpCd", label: "상위그룹코드", width: 150, align: "left", editor: {type: "text"}}
        ]
	});


	commGrpCdList = eval(gf_EnvGrid(commGrpCdList)) ;


	//Code list Grid
	commCdList = new ax5.ui.grid({
        target: $('#commCdList'),
        columns: [
                  {key: "commCd", label: "공통코드", width: 150, align: "center", editor: {type: "text"}, sortable:true},
                  {key: "commCdNm", label: "공통명", width: 200, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "commCdExpl", label: "설명", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "arrayOrd", label: "정렬순서", width: 200, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "useYn", label: "사용유무", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "useYn", label: "사용유무", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "refCd1", label: "참조1", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "refCd2", label: "참조2", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "refCd3", label: "참조3", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "refCd4", label: "참조4", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "refCd5", label: "참조5", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "hgrCommCd", label: "상위공통코드", width: 150, align: "left", editor: {type: "text"}}
        ]
	});

	commCdList = eval(gf_EnvGrid(commCdList)) ;
}

/**
* @class When Form Onload - DataSet Binding
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid Dataset code groups bound to a code group as a common code Dataset bind to a common code as Grid*/
	ds_CommGrpCdList.bind(commGrpCdList);
	ds_CommCdList.bind(commCdList);

	/*System selector box Dataset binding as the search criteria, sub-system selector box Dataset binding as the search criteria */
	ds_SysCd.bind($("#sysCdS")[0], {val: "code", text: "value"});
	ds_SubSysCd.bind($("#dutySysCdS")[0], {val: "code", text: "value"});
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author Jason Park
* @since 2017-03-08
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
    		$("#commonRetrieve").trigger("click");
	});

	/* Code group to be viewed. */
	$("#commonRetrieve").click(function(){
		cf_RetrieveCommGrpCdList();
	});
	/* Code Groups / Common code for storing. */
	$("#commonSave").click(function(){
		cf_SaveCommGrpCd();
	});
	/* Code Groups / Common code for storing. */
	$("#commonRefresh").click(function(){
		cf_RefreshCommCd();
	});

	/* Add a row to the code as a group. */
	$("#grpAddRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_CommGrpCdList) ;
		ds_CommGrpCdList.set(row, "sysCd", $("#sysCdS").val());
		ds_CommGrpCdList.set(row, "dutySysCd", $("#dutySysCdS").val());
		ds_CommGrpCdList.set(row, "useYn", "Y");
	});
	/* Code group row has been deleted. */
	$("#grpDelRowSave").click(function(){
		ds_CommGrpCdList.removeAtSelectedRows();
	});
	/* To undo the work of the code as a group. */
	$("#grpCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_CommGrpCdList) ;
	});

	/* Changed the order of the common code sequence. */
	$("#cdAutoSort").click(function(){

		var rowIds = $("#commCdList").jqGrid('getDataIDs');
		for(var i = 0 ; i < commCdList.size() ; i++){
			ds_CommCdList.set((i+1), "arrayOrd", (i+1));
		}
	});
	/* Add a row to be the common code. */
	$("#cdAddRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_CommCdList) ;

		ds_CommCdList.set(row, "sysCd", ds_CommGrpCdList.get(comCdRowNum, "sysCd"));
		ds_CommCdList.set(row, "commGrpCd", ds_CommGrpCdList.get(comCdRowNum, "commGrpCd"));
		ds_CommCdList.set(row, "useYn", "Y");
	});
	/* Common code in a row has been deleted. */
	$("#cdDelRowSave").click(function(){
		ds_CommCdList.removeAtSelectedRows();
	});
	/* Work and canceled common code. */
	$("#cdCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_CommCdList) ;
	});

	//시스템관리 이벤트
	commGrpCdList.setEvents({
		body: {
			onRowChanged: function(rowId, status, e){
				comCdRowNum = rowId.dindex ;

				if (rowId.dindex == -1) return ;
				cf_RetrieveCommCdList();
	    	}
		}
	});
}

/**
* @class When Form Onload - Form Init
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
	//System Code
	gf_GetCommCds("SYSCD",  ds_SysCd);

	//Sub System Code
	gf_GetCommCds("bpls",  ds_SubSysCdDs);
	//Sub System Code
	gf_GetCommCds("bpls",  ds_SubSysCd, function(){
		ds_SubSysCd.insert(0, {
			code: "",
			value : "전체"
		});
	});

	$("#buttonBox :button").attr("disabled", true);
}


/**
* @class Viewed as a code group to meet the criteria.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveCommGrpCdList(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_COMM_GRP_CD_LIST", "/sys/sysMgmt/commCd/retrieveCommGrpCdList.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Meet the criteria as a common code to query.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveCommCdList(params){
	var params = {
			sysCd : ds_CommGrpCdList.get(comCdRowNum, "sysCd"),
			commGrpCd : ds_CommGrpCdList.get(comCdRowNum, "commGrpCd")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_COMM_CD_LIST", "/sys/sysMgmt/commCd/retrieveCommCdList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Code Groups / Common code for storing.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveCommGrpCd(){
	var params = {};
	var dataSets = null;
	if(!ds_CommCdList.isUpdate() && !ds_CommGrpCdList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('commGrpCdList, commCdList')) {
		return false ;
	}

	dataSets = {
			ds_CommGrpCdList : ds_CommGrpCdList.getAllData("U")
			, ds_CommCdList : ds_CommCdList.getAllData("U")
	};
	gf_Transaction("SAVE_COMM_GRP_CD", "/sys/sysMgmt/commCd/saveCommGrpCd.xpl", params, dataSets, "f_Callback", true);
}

function cf_RefreshCommCd(){
	gf_Transaction("REFRESH_COMM_CD", "/sys/sysMgmt/commCd/refreshCommCd.xpl", {}, {}, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_COMM_GRP_CD_LIST" :
	  		ds_CommGrpCdList.setAllData(resultData.ds_CommGrpCdList);
	  		ds_CommCdList.clear();
	  		if(ds_CommGrpCdList.size()) ds_CommGrpCdList.setPosition(0);
			break;
	  	case "RETRIEVE_COMM_CD_LIST" :
	  		ds_CommCdList.setAllData(resultData.ds_CommCdList);
	  		$("#buttonBox :button").attr("disabled", false);
			break;
	  	case "SAVE_COMM_GRP_CD" :
	  		ds_CommGrpCdList.apply();
	  		ds_CommCdList.apply();
	  		gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}
/**
* @class Input Data Check
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function f_dataCheck(){
	//Common Group Code Input Mandatory Check
	for(var i=0 ; i < ds_CommGrpCdList.size(); i++){
		if(ds_CommGrpCdList.getStatus(i) == 'NORMAL'||ds_CommGrpCdList.getStatus(i) == 'DELETE') continue ;
		if(!gf_Validate("required", ds_CommGrpCdList.get(i, "dutySysCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('Sub System Name')]);
			return false;
			break;
		}
		if(!gf_Validate("required", ds_CommGrpCdList.get(i, "commGrpCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('Group Code')]);
			return false;
			break;
		}
		if(!gf_Validate("maxlength", ds_CommGrpCdList.get(i, "commGrpCd"), "30")) {
			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('Group Code'), "30"]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_CommGrpCdList.get(i, "commGrpCdNm"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('Group Name')]);
			return false;
			break;
		}
	}
	//Common Code  Input Mandatory Check
	for(var i=0 ; i < ds_CommCdList.size(); i++){
		if(ds_CommCdList.getStatus(i) == 'NORMAL'||ds_CommCdList.getStatus(i) == 'DELETE') continue ;
		if(!gf_Validate("required", ds_CommCdList.get(i, "sysCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('System Code')]);
			return false;
			break;
		}
		if(!gf_Validate("required", ds_CommCdList.get(i, "commGrpCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('Group Code')]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_CommCdList.get(i, "commCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('Common Code')]);
			return false;
			break;
		}
		if(!gf_Validate("maxlength", ds_CommCdList.get(i, "commCd"), "30")) {
			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('Common Code'), "30"]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_CommCdList.get(i, "commCdNm"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('Common Code Name')]);
			return false;
			break;
		}
	}
	return true;
}
/**
* @class Close Check
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_CommGrpCdList.isUpdate()||ds_CommCdList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
