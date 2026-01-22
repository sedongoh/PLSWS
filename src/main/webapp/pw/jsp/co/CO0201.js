/**
* @class Write global variables used in then program.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/

/*Code Group Dataset, Dataset common code */
var ds_CO0201MList = new DataSet(["companyCd", "prntUnitCd", "unitCd", "unitNm", "cmmnt", "seqNo"]);
var ds_CO0201DList = new DataSet(["companyCd", "prntUnitCd", "unitCd", "unitNm", "cmmnt", "seqNo"]);

/*System Dataset, Dataset subsystem */
//var ds_SubSysCdDs = new DataSet(["code", "value"]);

var co0201MRowNum = 0 ;
var rowIndex = 0 ;
var colIndex = 0 ;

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
//	PRNT_UNIT_CD, UNIT_CD, UNIT_NM, CMMNT, SEQ_NO
	//Code group list Grid
	co0201MList = new ax5.ui.grid({
        target: $('#co0201MList'),
        fixedWidth: true,
        columns: [
        		{key: "unitCd", label: "단위그룹코드", width: 100, align: "center", editor: {type: "text"}, sortable:true},
                {key: "unitNm", label: "단위그룹명", width:150, align: "left", editor: {type: "text"}, sortable:true},
        		{key: "cmmnt", label: "비고", width: 200, align: "left", editor: {type: "text"}, sortable:true},
                {key: "seqNo", label: "정렬순서", width: 80, align: "center", editor: {type: "text"}, sortable:true},
        		{key: "prntUnitCd", label: "상위그룹코드", width: 100, align: "center", editor: {type: "text"}, sortable:true, hidden:true}
        ]
	});
	co0201MList = eval(gf_EnvGrid(co0201MList)) ;
	//Code list Grid
	co0201DList = new ax5.ui.grid({
        target: $('#co0201DList'),
        columns: [
    		{key: "prntUnitCd", label: "상위그룹코드", width: 100, align: "center", editor: {type: "text"}, sortable:true},
    		{key: "unitCd", label: "단위그룹코드", width: 100, align: "center", editor: {type: "text"}, sortable:true},
            {key: "unitNm", label: "단위그룹명", width:150, align: "left", editor: {type: "text"}, sortable:true},
    		{key: "cmmnt", label: "비고", width: 200, align: "left", editor: {type: "text"}, sortable:true},
            {key: "seqNo", label: "정렬순서", width: 80, align: "center", editor: {type: "text"}, sortable:true}
        ]
	});
	co0201DList = eval(gf_EnvGrid(co0201DList)) ;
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
	ds_CO0201MList.bind(co0201MList);
	ds_CO0201DList.bind(co0201DList);
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SetEventListener()
{
	// ContextMenu 생성 및 엑셀 제목
	gf_ContextMenu(co0201MList, "단위코드") ;

	// ContextMenu 생성 및 엑셀 제목
	gf_ContextMenu(co0201DList, "단위리스트") ;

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
		cf_RetrieveCO0201MList();
	});
	/* Code Groups / Common code for storing. */
	$("#commonSave").click(function(){
		cf_SaveCO0201M();
	});

	/* Add a row to the code as a group. */
	$("#grpAddRowSave").click(function(){
		fv_GvSingleData = gf_GetDBSequence("SQUNIT_CD_01");
		var row = gf_DataSetAddRow(ds_CO0201MList) ;
		ds_CO0201MList.set(row, "prntUnitCd", "!");
		ds_CO0201MList.set(row, "companyCd", gv_companyCd);
		ds_CO0201MList.set(row, "unitCd", fv_GvSingleData);
	});
	/* Code group row has been deleted. */
	$("#grpDelRowSave").click(function(){
		ds_CO0201MList.removeAtSelectedRows();
  		ds_CO0201DList.clear();
	});
	/* To undo the work of the code as a group. */
	$("#grpCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_CO0201MList) ;
	});

	/* Add a row to be the common code. */
	$("#cdAddRowSave").click(function(){

		fv_GvSingleData = gf_GetDBSequence("SQUNIT_CD_01");
		var row = gf_DataSetAddRow(ds_CO0201DList) ;
		var unitCd = ds_CO0201MList.get(co0201MRowNum, "unitCd") ;
		var companyCd = ds_CO0201MList.get(co0201MRowNum, "companyCd") ;
		if (unitCd == "") {
			gf_AlertMsg("단위 리스트에 단위번호가 없습니다");
			return ;
		}
		ds_CO0201DList.set(row, "prntUnitCd", unitCd);
		ds_CO0201DList.set(row, "companyCd", companyCd);
		ds_CO0201DList.set(row, "unitCd", fv_GvSingleData);
	});


	/* Common code in a row has been deleted. */
	$("#cdDelRowSave").click(function(){
		ds_CO0201DList.removeAtSelectedRows();
	});
	/* Work and canceled common code. */
	$("#cdCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_CO0201DList) ;
	});

	//시스템관리 이벤트
	co0201MList.setEvents({
		body: {
           onRowChanged: function(rowId, status, e){
				co0201MRowNum = rowId.dindex ;
				if (rowId.dindex == -1) return ;
				cf_RetrieveCO0201DList();
		    }
		}
	});
	// 이벤트삽입
	co0201DList.setEvents({
		body: {
	       onClick: function(obj){
	    	   colIndex = obj.colIndex ;
	    	   rowIndex = obj.dindex ;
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
	cf_RetrieveCO0201MList();
}


/**
* @class Viewed as a code group to meet the criteria.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveCO0201MList(){
	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{revNo : gv_revNo},
			{companyCd : gv_companyCd}
	);
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_CO0201M_LIST", "/pw/co/retrieveCO0201MList.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Meet the criteria as a common code to query.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveCO0201DList(params){
	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{revNo : gv_revNo},
			{unitCd : ds_CO0201MList.get(co0201MRowNum, "unitCd")},
			{companyCd : ds_CO0201MList.get(co0201MRowNum, "companyCd")}
	);

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_CO0201D_LIST", "/pw/co/retrieveCO0201DList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Code Groups / Common code for storing.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveCO0201M(){
	var params = {};
	var dataSets = null;
	var pos = ds_CO0201MList.getPosition();
	var commGrpCd;

	if(!ds_CO0201DList.isUpdate() && !ds_CO0201MList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('co0201MList, co0201DList')) {
		return false ;
	}

	dataSets = {
			ds_CO0201MList : ds_CO0201MList.getAllData("U")
		  , ds_CO0201DList : ds_CO0201DList.getAllData("U")
	};
	gf_Transaction("SAVE_COMM_GRP_CD", "/pw/co/saveCO0201.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_CO0201M_LIST" :
	  		ds_CO0201MList.setAllData(resultData.ds_CO0201MList);
	  		ds_CO0201DList.clear();
	  		if(ds_CO0201MList.size()) ds_CO0201MList.setPosition(0);
			break;
	  	case "RETRIEVE_CO0201D_LIST" :
	  		ds_CO0201DList.setAllData(resultData.ds_CO0201DList);
			break;
	  	case "SAVE_CO0201" :
	  		ds_CO0201MList.apply();
	  		ds_CO0201DList.apply();
			gf_ToastMsg('저장이 완료되었습니다', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}
/**
* @class Input Data Check gf_ValChk() 함수에서 호출함 / 필수및 길이 이외의 Valildation만 체크함
* @author
* @since
* @version 1.0
*/
function cf_dataCheck(){
	var msg = [] ;
//	var grdNm = [] ;
//	var k = 0 ;
//	var row = 0 ;
//	for(var i=0 ; i < ds_EQ0101List.size(); i++){
//		row = i + 1 ;
//		if(ds_EQ0101List.getStatus(i) == 'NORMAL'||ds_EQ0101List.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_EQ0101List.get(i, "eqNo"), "")){
//			msg[k] = '[설비리스트] 설비ID1는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		if(!gf_Validate("required", ds_EQ0101List.get(i, "eqNm"), "")){
//			msg[k] = '[설비리스트] 설비ID2는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		if(!gf_Validate("required", ds_EQ0101List.get(i, "eqDiv"), "")){
//			msg[k] = '[설비리스트] 설비ID3는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		k = k + i ;
//	}
	return msg ;
}

//Excel 붙여넣기
function cf_PasteData() {
	// 변수 : DataSet, onClick : rowIndex, colIndex
	gf_PasteData(ds_CO0201DList, rowIndex, colIndex) ;
}

/**
* @class Close Check
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_CO0201MList.isUpdate()||ds_CO0201DList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
