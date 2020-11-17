/**
* @class Write global variables used in then program.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/

/*Code Group Dataset, Dataset common code */
var ds_CO0301MList = new DataSet(["stdNo", "stdNm", "eqTp", "eqTpNm", "useYn", "cmmnt"]);		//표준작업(CO0501M) : STD_NO, STD_NM, EQ_TP , USE_YN, CMMNT
var ds_CO0301CList = new DataSet(["stdOccptNo", "stdNo", "occptCd", "occptNm", "workHour", "seqNo", "workUserId", "workUserNm", "userCost"]);	//작업표준직종(CO0501C) : STD_OCCPT_NO, STD_NO, OCCPT_CD, WORK_HOUR, SEQ_NO
var ds_CO0301JList = new DataSet(["stdJobNo", "workNm", "stdNo", "seqNo", "cmmnt"]);	//작업표준작업(CO0501J) : stdJobNo, stdNo, seqNo, cmmnt
var ds_CO0301PList = new DataSet(["stdPartNo", "partCd", "stdNo", "seqNo", "useQty", "cmmnt", "amount", "unitCost"]);	//표준자재(CO0501P) : STD_PART_NO, PART_CD, STD_NO, USE_QTY, CMMNT

var ds_UseYn = new DataSet(["code", "value"]);
var ds_OccptCd = new DataSet(["code", "value"]);
/*System Dataset, Dataset subsystem */
//var ds_SubSysCdDs = new DataSet(["code", "value"]);

var co0301MRowNum = 0 ;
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
//	var ds_CO0301MList = new DataSet(["stdNo", "stdNm", "eqTp", "useYn", "cmmnt"]);		//표준작업(CO0501M) : STD_NO, STD_NM, EQ_TP , USE_YN, CMMNT
	//Code group list Grid
	co0301MList = new ax5.ui.grid({
        target: $('#co0301MList'),
        fixedWidth: true,
        columns: [
        		{key: "stdNo", label: "작업표준번호", width: 100, align: "center", editor: {type: "text"}, sortable:true},
                {key: "stdNm", label: "표준작업명칭", width:150, align: "left", editor: {type: "text"}, sortable:true},
        		{key: "eqTp", label: "설비종류코드", width: 100, align: "center", editor: {type: "text"}, sortable:true},
                {key: "eqTpNm", label: "설비종류명", width:150, align: "left", formatter: "textButton", sortable:true},
                {key: "useYn", label: "사용유무", width: 60, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_UseYn }}},
                {key: "cmmnt", label: "비고", width: 200, align: "left", editor: {type: "text"}, sortable:true}
        ]
	});
//	var ds_CO0301CList = new DataSet(["stdOccptNo", "stdNo", "occptCd", "workHour", "seqNo"]);	//작업표준직종(CO0501C) : STD_OCCPT_NO, STD_NO, OCCPT_CD, WORK_HOUR, SEQ_NO
	co0301MList = eval(gf_EnvGrid(co0301MList)) ;
	//Code list Grid
	co0301CList = new ax5.ui.grid({
        target: $('#co0301CList'),
        columns: [
    			{key: "stdOccptNo", label: "직종번호", width: 150, align: "center", editor: {type: "text"}, sortable:true},
    			{key: "stdNo", label: "작업표준번호", width: 150, align: "center", editor: {type: "text"}, sortable:true},
                {key: "occptCd", label: "직종코드", width: 60, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_OccptCd }}},
	    		{key: "workHour", label: "작업시간", width: 150, align: "left", editor: {type: "text"}, sortable:true},
	    		{key: "seqNo", label: "순번", width: 150, align: "right", editor: {type: "text"}, sortable:true}
        ]
	});
//	var ds_CO0301JList = new DataSet(["stdJobNo", "stdNo", "seqNo", "cmmnt"]);	//작업표준작업(CO0501J) : STD_JOB_NO, STD_NO, SEQ_NO, CMMNT
	co0301CList = eval(gf_EnvGrid(co0301CList)) ;

	co0301JList = new ax5.ui.grid({
        target: $('#co0301JList'),
        columns: [
				{key: "stdJobNo", label: "잡번호", width: 150, align: "center", editor: {type: "text"}, sortable:true},
				{key: "stdNo", label: "작업표준번호", width: 150, align: "left", editor: {type: "text"}, sortable:true},
	    		{key: "seqNo", label: "순번", width: 150, align: "center", editor: {type: "text"}, sortable:true},
                {key: "cmmnt", label: "비고", width: 200, align: "left", editor: {type: "text"}, sortable:true}
        ]
	});
	co0301JList = eval(gf_EnvGrid(co0301JList)) ;

//	var ds_CO0301PList = new DataSet(["stdPartNo", "partCd", "stdNo", "useQty", "cmmnt"]);	//표준자재(CO0501P) : STD_PART_NO, PART_CD, STD_NO, USE_QTY, CMMNT
	co0301PList = new ax5.ui.grid({
        target: $('#co0301PList'),
        columns: [
				{key: "stdPartNo", label: "자재번호", width: 150, align: "center", editor: {type: "text"}, sortable:true},
				{key: "stdNo", label: "작업표준번호", width: 150, align: "left", editor: {type: "text"}, sortable:true},
				{key: "partCd", label: "자재코드", width: 150, align: "left", editor: {type: "text"}, sortable:true},
	    		{key: "useQty", label: "수량", width: 150, align: "right", editor: {type: "text"}, sortable:true},
	            {key: "cmmnt", label: "비고", width: 200, align: "left", editor: {type: "text"}, sortable:true}
        ]
	});
	co0301PList = eval(gf_EnvGrid(co0301PList)) ;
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
	ds_CO0301MList.bind(co0301MList);
	ds_CO0301CList.bind(co0301CList);
	ds_CO0301JList.bind(co0301JList);
	ds_CO0301PList.bind(co0301PList);

	/*System selector box Dataset binding as the search criteria, sub-system selector box Dataset binding as the search criteria */
	ds_UseYn.bind($("#useYnS")[0], {val: "code", text: "value"});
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
	gf_ContextMenu(co0301MList, "표준작업리스트") ;

	// ContextMenu 생성 및 엑셀 제목
	gf_ContextMenu(co0301CList, "직종리스트") ;

	// ContextMenu 생성 및 엑셀 제목
	gf_ContextMenu(co0301JList, "작업리스트") ;

	// ContextMenu 생성 및 엑셀 제목
	gf_ContextMenu(co0301PList, "자재리스트") ;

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
		cf_RetrieveCO0301MList();
	});
	/* Code Groups / Common code for storing. */
	$("#commonSave").click(function(){
		cf_SaveCO0301();
	});

	/* Add a row to the code as a group. */
	$("#mAddRowSave").click(function(){
		fv_GvSingleData = gf_GetDBSequence("SQSTD_NO_01");
		var row = gf_DataSetAddRow(ds_CO0301MList) ;
		ds_CO0301MList.set(row, "stdNo", fv_GvSingleData);
		ds_CO0301MList.set(row, "useYn", "Y");
	});
	/* Code group row has been deleted. */
	$("#mDelRowSave").click(function(){
		ds_CO0301MList.removeAtSelectedRows();
  		ds_CO0301CList.clear();
  		ds_CO0301JList.clear();
  		ds_CO0301PList.clear();
	});
	/* To undo the work of the code as a group. */
	$("#mCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_CO0301MList) ;
	});


	/* Add a row to the code as a group. */
	$("#cAddRowSave").click(function(){
		if (ds_CO0301MList.size() === 0) {
			gf_ToastMsg('선택된 표준작업이 없습니다', 'danger', 'N');
			return false;
		}

		fv_GvSingleDataC = gf_GetDBSequence("SQSTD_CRAFT_NO_01");
		var row = gf_DataSetAddRow(ds_CO0301CList) ;

		var stdNo = ds_CO0301MList.get(co0301MRowNum, "stdNo") ;

		ds_CO0301CList.set(row, "stdNo", stdNo);
		ds_CO0301CList.set(row, "stdOccptNo", fv_GvSingleDataC);
	});
	/* Code group row has been deleted. */
	$("#cDelRowSave").click(function(){
		if (ds_CO0301MList.size() === 0) {
			gf_ToastMsg('선택된 표준작업이 없습니다', 'danger', 'N');
			return false;
		}

		ds_CO0301CList.removeAtSelectedRows();
	});
	/* To undo the work of the code as a group. */
	$("#cCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_CO0301CList) ;
	});



	/* Add a row to the code as a group. */
	$("#jAddRowSave").click(function(){
		if (ds_CO0301MList.size() === 0) {
			gf_ToastMsg('선택된 표준작업이 없습니다', 'danger', 'N');
			return false;
		}

		fv_GvSingleDataJ = gf_GetDBSequence("SQSTD_JOB_NO_01");
		var row = gf_DataSetAddRow(ds_CO0301JList) ;
		var stdNo = ds_CO0301MList.get(co0301MRowNum, "stdNo") ;

		ds_CO0301JList.set(row, "stdNo", stdNo);
		ds_CO0301JList.set(row, "stdJobNo", fv_GvSingleDataJ);
	});
	/* Code group row has been deleted. */
	$("#jDelRowSave").click(function(){
		if (ds_CO0301MList.size() === 0) {
			gf_ToastMsg('선택된 표준작업이 없습니다', 'danger', 'N');
			return false;
		}

		ds_CO0301JList.removeAtSelectedRows();
	});
	/* To undo the work of the code as a group. */
	$("#jCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_CO0301JList) ;
	});

	/* Add a row to the code as a group. */
	$("#pAddRowSave").click(function(){
		if (ds_CO0301MList.size() === 0) {
			gf_ToastMsg('선택된 표준작업이 없습니다', 'danger', 'N');
			return false;
		}

		fv_GvSingleDataP = gf_GetDBSequence("SQSTD_PART_NO_01");
		var row = gf_DataSetAddRow(ds_CO0301PList) ;
		var stdNo = ds_CO0301MList.get(co0301MRowNum, "stdNo") ;

		ds_CO0301PList.set(row, "stdNo", stdNo);
		ds_CO0301PList.set(row, "stdPartNo", fv_GvSingleDataP);
	});
	/* Code group row has been deleted. */
	$("#pDelRowSave").click(function(){
		ds_CO0301PList.removeAtSelectedRows();
	});
	/* To undo the work of the code as a group. */
	$("#pCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_CO0301PList) ;
	});


	//시스템관리 이벤트
	co0301MList.setEvents({
		body: {
			onExtendClick : function(obj){
           	 if(obj.key == "eqTpNm") {	//설비종류 팝업
 	            	var datas = {
 	            		fEqTpNm : ds_CO0301MList.get(obj.dindex,"eqTpNm")
 	            	  , revNo   : gv_revNo
 	        		};
 	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
 	        			ds_CO0301MList.set(obj.dindex, "eqTp", data.clsCd);
 	        			ds_CO0301MList.set(obj.dindex, "eqTpNm", data.clsNm);
 	        		});
             	}
           },
           onRowChanged: function(rowId, status, e){
				co0301MRowNum = rowId.dindex ;
				cf_RetrieveCO0301CList();
				cf_RetrieveCO0301JList();
				cf_RetrieveCO0301PList();
	    	}
		}
	});
	
	// 인건비 이벤트
	co0301CList.setEvents({
		body: {
			onExtendClick : function(obj){
           	 if(obj.key == "workUserId") {	//설비종류 팝업
 	            	var datas = {
					  };
					  var newWin = gf_PostOpen("/pw/jsp/common/popup/tradePop.jsp", "tradePop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
						  ds_CO0301CList.set(obj.dindex, "workUserId", data.tradeCd);
						  ds_CO0301CList.set(obj.dindex, "workUserNm", data.tradeNm);
					  });
             	}
           }
		}
	});
	
	//자재비 그리드 이벤트
	co0301PList.setEvents({
		body: {
			onExtendClick : function(obj){
				 if(obj.key == "partCd") {	//설비 팝업
					 var datas = {
					  };
					  var newWin = gf_PostOpen("/pw/jsp/common/popup/materialPop.jsp", "materialPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
						  ds_CO0301PList.set(obj.dindex, "partCd", data.partCd);
						  ds_CO0301PList.set(obj.dindex, "partNm", data.partNm);
						  ds_CO0301PList.set(obj.dindex, "unitCd", data.unitCd);
						  ds_CO0301PList.set(obj.dindex, "unitCost", data.unitCost);
						  ds_CO0301PList.set(obj.dindex, "amount", ds_CO0301PList.getAllData()[obj.dindex].useQty * data.unitCost);
					  });
				  }
			},
			onDataChanged: function(obj){
				if(obj.key == "useQty" || obj.key == "unitCost") {
					ds_CO0301PList.set(obj.dindex, "amount", ds_CO0301PList.getAllData()[obj.dindex].useQty * ds_CO0301PList.getAllData()[obj.dindex].unitCost);
				}
			}
		}
	});

	//상세정보 설비종류 버튼 이벤트
	$("#eqTpBtn").on("click",function(event){
		event.preventDefault();

		var datas = {
			fEqTpNm : $("#eqTpNm").val()
		};

		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#eqTp").val(data["clsCd"]);
			$("#eqTpNm").val(data["clsNm"]);
		});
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
	gf_GetCommCds("SM009",  ds_UseYn, function(){
		ds_UseYn.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("OCCPT_CD",  ds_OccptCd, function(){
		ds_OccptCd.insert(0, {
			code: "",
			value : ""
		});
	});
	//cf_RetrieveCO0301MList();
}


/**
* @class Viewed as a code group to meet the criteria.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveCO0301MList(){
	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{revNo : gv_revNo}
	);
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_CO0301M_LIST", "/pw/co/retrieveCO0301MList.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Meet the criteria as a common code to query.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveCO0301CList(params){
	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{revNo : gv_revNo},
			{stdNo : ds_CO0301MList.get(co0301MRowNum, "stdNo")}
	);

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_CO0301C_LIST", "/pw/co/retrieveCO0301CList.xpl", params, dataSets, "f_Callback", true);
}
/**
* @class Meet the criteria as a common code to query.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveCO0301JList(params){
	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{revNo : gv_revNo},
			{stdNo : ds_CO0301MList.get(co0301MRowNum, "stdNo")}
	);

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_CO0301J_LIST", "/pw/co/retrieveCO0301JList.xpl", params, dataSets, "f_Callback", true);
}
/**
* @class Meet the criteria as a common code to query.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveCO0301PList(params){
	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{revNo : gv_revNo},
			{stdNo : ds_CO0301MList.get(co0301MRowNum, "stdNo")}
	);

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_CO0301P_LIST", "/pw/co/retrieveCO0301PList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Code Groups / Common code for storing.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveCO0301(){
	var params = {};
	var dataSets = null;
	var pos = ds_CO0301MList.getPosition();
	var commGrpCd;

	if(!ds_CO0301MList.isUpdate() && !ds_CO0301CList.isUpdate() && !ds_CO0301JList.isUpdate() && !ds_CO0301PList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('co0301MList, co0301CList, co0301JList, co0301PList')) {
		return false ;
	}

	dataSets = {
			  ds_CO0301MList : ds_CO0301MList.getAllData("U")
			, ds_CO0301CList : ds_CO0301CList.getAllData("U")
			, ds_CO0301JList : ds_CO0301JList.getAllData("U")
			, ds_CO0301PList : ds_CO0301PList.getAllData("U")
	};
	gf_Transaction("SAVE_CO0301", "/pw/co/saveCO0301.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_CO0301M_LIST" :
	  		ds_CO0301MList.setAllData(resultData.ds_CO0301MList);
	  		ds_CO0301CList.clear();
	  		ds_CO0301JList.clear();
	  		ds_CO0301PList.clear();
	  		if(ds_CO0301MList.size()) ds_CO0301MList.setPosition(0);
			break;
	  	case "RETRIEVE_CO0301C_LIST" :
	  		ds_CO0301CList.setAllData(resultData.ds_CO0301CList);
			break;
	  	case "RETRIEVE_CO0301J_LIST" :
	  		ds_CO0301JList.setAllData(resultData.ds_CO0301JList);
			break;
	  	case "RETRIEVE_CO0301P_LIST" :
	  		ds_CO0301PList.setAllData(resultData.ds_CO0301PList);
			break;
	  	case "SAVE_CO0301" :
	  		ds_CO0301MList.apply();
	  		ds_CO0301CList.apply();
	  		ds_CO0301JList.apply();
	  		ds_CO0301PList.apply();
			gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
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

/**
* @class Close Check
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_CO0301MList.isUpdate()||ds_CO0301CList.isUpdate()||ds_CO0301JList.isUpdate()||ds_CO0301PList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
