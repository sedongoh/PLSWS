/**
* @class Global variables can be used in the program as described below.
* @author Jason
* @since 2017-03-08
* @version 1.0
*/

/*System Code Dataset, Sub System Code Dataset  */
var ds_SysCdList = new DataSet(["sysCd","sysNm","arrayOrd","useYn","rem"]);
var ds_SubSysCdList = new DataSet(["sysCd","dutySysCd","dutySysNm","arrayOrd","useYn","rem"]);
var sysCdRowNum = 0 ;

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason PARK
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
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Init
* @author Jason PARK
* @since 2013-12-11
* @version 1.0
*/
function cf_SetComponents()
{
	//System Code list Grid
	sysCdList = new ax5.ui.grid({
        target: $('#sysCdList'),
        fixedWidth: false,
        columns: [
                  {key: "sysCd", label: "시스템코드", width: 150, align: "center", editor: {type: "text"}, sortable:true},
                  {key: "sysNm", label: "시스템명", width: 200, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "arrayOrd", label: "정렬순서", width: 80, align: "center", editor: {type: "text"}, sortable:true},
                  {key: "useYn", label: "사용유무", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "rem", label: "비고", width: 300, align: "left", editor: {type: "text"}}
        ]
	});

	sysCdList = eval(gf_EnvGrid(sysCdList)) ;

//	//Sub System Code list Grid
//	subSysCdList = new ax5.ui.grid({
//        target: $('#subSysCdList'),
//        fixedWidth: true,
//        columns: [
//                  {key: "dutySysCd", label: "업무코드", width: 150, align: "center", editor: {type: "text"}, sortable:true},
//                  {key: "dutySysNm", label: "업무명", width: 200, align: "left", editor: {type: "text"}, sortable:true},
//                  {key: "arrayOrd", label: "정렬순서", width: 80, align: "center", editor: {type: "text"}, sortable:true},
//                  {key: "useYn", label: "사용유무", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
//                  {key: "rem", label: "비고", width: 300, align: "left", editor: {type: "text"}}
//        ]
//	});

	subSysCdList = new ax5.ui.grid({
		target : $("#subSysCdList"),
		fixedWidth: true,
		frozenColumnIndex: 1,
		columns : [
		 			{key : "",	label : ""}
		]
	});

	subSysCdList = eval(gf_EnvGrid(subSysCdList)) ;
}

/**
* @class When Form Onload - DataSet Binding
* @author Jason PARK
* @since 2013-12-11
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid Dataset System Code, Grid Dataset Sub System Code */
	ds_SysCdList.bind(sysCdList);
	ds_SubSysCdList.bind(subSysCdList);
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author Jason PARK
* @since 2013-12-11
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
    		$("#sysCdRetrieve").trigger("click");
	});

	/* System Code Search */
	$("#sysCdRetrieve").click(function(){
		cf_RetrieveSysCdList();
	});

	/* System Code & Sub System Code Save. */
	$("#sysCdSave").click(function(){
		cf_SaveSysCd();
	});

	/* Add Row System Code. */
	$("#sysAddRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_SysCdList) ;
		ds_SysCdList.set(row, "useYn", "Y");
	});

	/* Delete Row System Code. */
	$("#sysDelRowSave").click(function(){
		ds_SysCdList.removeAtSelectedRows();
	});

	/* Cancel System Code. */
	$("#sysCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_SysCdList) ;
	});

	/* Add Row Sub System Code. */
	$("#subAddRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_SubSysCdList) ;
		ds_SubSysCdList.set(row, "sysCd", ds_SysCdList.get(sysCdRowNum,"sysCd"));
		ds_SubSysCdList.set(row, "useYn", "Y");
	});
	/* Delete Row Sub System Code. */
	$("#subDelRowSave").click(function(){
		ds_SubSysCdList.removeAtSelectedRows();
	});
	/* Cancel Sub System Code. */
	$("#subCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_SubSysCdList) ;
	});
	//시스템관리 이벤트
	sysCdList.setEvents({
		body: {
			onRowChanged: function(rowId, status, e){
				sysCdRowNum = rowId.dindex ;
				if (rowId.dindex == -1) return ;
		     	cf_RetrieveSubSysCdList();
	    	}
		}
	});
}

/**
* @class When Form Onload - Form Init
* @author Jason PARK
* @since 2013-12-11
* @version 1.0
*/
function cf_InitForm()
{
	$("#buttonBox :button").attr("disabled", true);

	cf_RetrieveSysCdList() ;
}


/**
* @class System Code Retrieve.
* @author Jason PARK
* @since 2013-12-11
* @version 1.0
*/

function cf_RetrieveSysCdList(){
	var params = {
			sysNm : $("#sysNmS").val()
	};

	gf_Transaction("RETRIEVE_SYS_CD_LIST", "/sys/sysMgmt/sysCd/retrieveSysCdList.xpl", params, {}, "f_Callback", true);
}


/**
* @class Sub System Code Retrieve.
* @author Jason PARK
* @since 2013-12-11
* @version 1.0
*/
function cf_RetrieveSubSysCdList(params){
	var params = {
			sysCd : ds_SysCdList.get(sysCdRowNum, "sysCd")
	};
	gf_Transaction("RETRIEVE_SUB_SYS_CD_LIST", "/sys/sysMgmt/sysCd/retrieveSubSysCdList.xpl", params, {}, "f_Callback", true);
}

/**
* @class System Code/Sub System Code Save.
* @author Jason PARK
* @since 2013-12-11
* @version 1.0
*/
function cf_SaveSysCd(){
	var params = {};
	var dataSets = null;

	if(!ds_SubSysCdList.isUpdate() && !ds_SysCdList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}
	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('sysCdList, subSysCdList')) {
		return false ;
	}

	dataSets = {
			  ds_SysCdList : ds_SysCdList.getAllData("U")			//Modified System Code DataSet. Option : "U" - Only modify data
			, ds_SubSysCdList : ds_SubSysCdList.getAllData("U")		//Modified Sub System Code DataSet. Option : "U" - Only modify data
	};
	gf_Transaction("SAVE_SYS_CD", "/sys/sysMgmt/sysCd/saveSysCdAll.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author Jason PARK
* @since 2013-12-11
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // Transaction Result Value
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_SYS_CD_LIST" :		//System Code Retrieve Callback
	  		ds_SysCdList.setAllData(resultData.ds_SysCdList);
	  		ds_SubSysCdList.clear();
	  		if(ds_SysCdList.size() > 0) {
	  			ds_SysCdList.setPosition(0);
	  			cf_RetrieveSubSysCdList() ;
	  		}

			break;
	  	case "RETRIEVE_SUB_SYS_CD_LIST" :	//Sub System Code Retrieve Callback
	  		ds_SubSysCdList.setAllData(resultData.ds_SubSysCdList);
	  		ds_SubSysCdList.bind(subSysCdList);
	  		$("#buttonBox :button").attr("disabled", false);
			break;
	  	case "SAVE_SYS_CD" :
	  		ds_SysCdList.apply(false);//Sub System Code Save Callback
	  		ds_SubSysCdList.apply();
	  		gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}
/**
* @class Input Data Check
* @author Jason PARK
* @since 2013-01-06
* @version 1.0
*/
function f_dataCheck(){
	for(var i=0 ; i < ds_SysCdList.size(); i++){
		if(ds_SysCdList.getStatus(i) == 'NORMAL'||ds_SysCdList.getStatus(i) == 'DELETE') continue ;
		if(!gf_Validate("required", ds_SysCdList.get(i, "sysCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('System Code')]);
			return false;
			break;
		}
		if(!gf_Validate("maxlength", ds_SysCdList.get(i, "sysCd"), "4")) {
			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('System Code'), "4"]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_SysCdList.get(i, "sysNm"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('System Name')]);
			return false;
			break;
		}
	}
	//Sub System Code Input Mandatory Check
	for(var i=0 ; i < ds_SubSysCdList.size(); i++){
		if(ds_SubSysCdList.getStatus(i) == 'NORMAL'||ds_SubSysCdList.getStatus(i) == 'DELETE') continue ;
		if(!gf_Validate("required", ds_SubSysCdList.get(i, "sysCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('System Code')]);
			return false;
			break;
		}
		if(!gf_Validate("required", ds_SubSysCdList.get(i, "dutySysCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('Sub System Code')]);
			return false;
			break;
		}
		if(!gf_Validate("maxlength", ds_SubSysCdList.get(i, "dutySysCd"), "2")) {
			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('Sub System Code'), "2"]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_SubSysCdList.get(i, "dutySysNm"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('Sub System Name')]);
			return false;
			break;
		}
	}
	return true;
}

//Grid환경설정후 Call Back
function cf_GridReSet(obj) {
	location.reload();		// 적용후 프레임 새로고침
}
/**
* @class Close Check
* @author sj.lee
* @since 2013-12-26
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_SysCdList.isUpdate()||ds_SubSysCdList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
