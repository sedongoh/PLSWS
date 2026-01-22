/**
* @class Write global variables used in then program.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/

/*Code Group Dataset, Dataset common code */
var ds_CO0101MList = new DataSet(["specDiv", "specNo", "specNm", "eqTp", "eqTpNm"]);
var ds_CO0101DList = new DataSet(["seqNo","specDesc", "specNo", "specDtlNo", "unitCd", "unitNm", "arrayOrd"]);

/*System Dataset, Dataset subsystem */
//var ds_SubSysCdDs = new DataSet(["code", "value"]);

var co0101MRowNum = 0 ;
var rowIndex = 0 ;
var colIndex = 0 ;
var specDiv = "" ;
var v_SSpecNo = '' ;		//저장전 WoNo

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
	meneVar = gf_GetCurMenu().menuVar.substring(1);

	if ( meneVar === "JI") {
		specDiv = "JI";
	} else if ( meneVar === "MA") {
		specDiv = "MA";
	}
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
	co0101MList = new ax5.ui.grid({
        target: $('#co0101MList'),
        fixedWidth: true,
        columns: [
        		{key: "eqTp", label: "설비종류", width: 150, align: "center", editor: {type: "text"}, sortable:true, hidden:true},
        		{key: "specNm", label: "규격명", width: 150, align: "center", editor: {type: "text"}, sortable:true},
                {key: "specNo", label: "규격코드", width: 200, align: "left", editor: {type: "text"}, sortable:true, hidden:true},
                {key: "eqTpNm", label: "공구분류", width:120, align: "left", formatter: "textButton", sortable:true}
        ]
	});
	co0101MList = eval(gf_EnvGrid(co0101MList)) ;
    //Code list Grid
	co0101DList = new ax5.ui.grid({
        target: $('#co0101DList'),
        columns: [
                {key: "seqNo", label: "순번", width: 100, align: "left", editor: {type: "text"}, sortable:false},
                {key: "specDesc", label: "항목명", width: 300, align: "left", editor: {type: "text"}, sortable:false},
                {key: "specNo", label: "스펙번호", width: 150, align: "center", editor: {type: "text"}, sortable:true},
                {key: "specDtlNo", label: "스펙상세번호", width: 200, align: "left", editor: {type: "text"}, sortable:true}
        ]
	});
	co0101DList = eval(gf_EnvGrid(co0101DList)) ;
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
	ds_CO0101MList.bind(co0101MList);
	ds_CO0101DList.bind(co0101DList);

	/*System selector box Dataset binding as the search criteria, sub-system selector box Dataset binding as the search criteria */
//	ds_SysCd.bind($("#sysCd")[0], {val: "code", text: "value"});
//	ds_SubSysCd.bind($("#dutySysCd")[0], {val: "code", text: "value"});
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
	if (specDiv == "JI") {
		gf_ContextMenu(co0101MList, "치공구종류") ;
	} else {
		gf_ContextMenu(co0101MList, "설비종류") ;
	}

	// ContextMenu 생성 및 엑셀 제목
	gf_ContextMenu(co0101DList, "스펙리스트") ;

	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#commonRetrieve").trigger("click");
	});
	/* Code group to be viewed. */
//	$("#commonTemp").click(function(){
//		ds_CO0101DList.set("4", "seqNo", "10");
//	});
	/* Code group to be viewed. */
	$("#commonReg").click(function(){
		rowCnt = ds_CO0101DList.size() - 1 ;
		var clipboardData = navigator.clipboard.readText().then(function (clipboardData) {
			var pasteTextReturnArray = [] ;
			pasteTextReturnArray = clipboardData.split('\n');
			var pasteTextTabArray = [];
			var colValue ;

			for (var r = 0; r < pasteTextReturnArray.length - 1 ; r++) {
//				if (rowindex > rowCnt) {
//					row = gf_DataSetAddRow(ds_CO0101DList) ;
//				}
				row = gf_DataSetAddRow(ds_CO0101DList) ;
				pasteTextTabArray = pasteTextReturnArray[r].split('\t');
				for (i=0  ; i < pasteTextTabArray.length ; i++) {
			    	colNm = ds_CO0101DList.getColumns()[colindex].key ;
			    	colValue = pasteTextTabArray[i] ;
					ds_CO0101DList.set(rowindex, colNm, colValue);
			    	colindex = colindex + 1 ;
				}
				colindex = 0 ;
				rowindex = rowindex + 1;
			}
		});
	});

	/* Code group to be viewed. */
//	$("#commonReg").click(function(){
//		var clipboardData = navigator.clipboard.readText().then(function (clipboardData) {
//			var pasteTextReturnArray = [] ;
//			pasteTextReturnArray = clipboardData.split('\n');
//			var pasteTextTabArray = [];
//			var colValue ;
//
//			for (var r = 0; r < pasteTextReturnArray.length - 1 ; r++) {
//				pasteTextTabArray = pasteTextReturnArray[r].split('\t');
//				for (i=0  ; i < pasteTextTabArray.length ; i++) {
//					colValue = pasteTextTabArray[i] ;
//					ds_CO0101DList.set(rowindex, colNm, colValue);
//				}
//			}
//		});
//	});

	/* Code group to be viewed. */
	$("#commonRetrieve").click(function(){
		cf_RetrieveCO0101MList();
	});
	/* Code Groups / Common code for storing. */
	$("#commonSave").click(function(){
		cf_SaveCO0101M();
	});

	/* Add a row to the code as a group. */
	$("#grpAddRowSave").click(function(){

		fv_GvSingleData = gf_GetDBSequence("SQSPEC_NO_01");
		var row = gf_DataSetAddRow(ds_CO0101MList) ;
		ds_CO0101MList.set(row, "specDiv", specDiv);
		ds_CO0101MList.set(row, "specNo", fv_GvSingleData);
	});
	/* Code group row has been deleted. */
	$("#grpDelRowSave").click(function(){
		ds_CO0101MList.removeAtSelectedRows();
  		ds_CO0101DList.clear();
	});
	/* To undo the work of the code as a group. */
	$("#grpCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_CO0101MList) ;
	});

	/* Add a row to be the common code. */
	$("#cdAddRowSave").click(function(){

		fv_GvSingleData = gf_GetDBSequence("SQSPEC_DTL_NO_01");
		var row = gf_DataSetAddRow(ds_CO0101DList) ;
		var specNo = ds_CO0101MList.get(co0101MRowNum, "specNo") ;
		if (specNo == "") {
			gf_AlertMsg("스팩 리스트에 스팩번호가 없습니다");
			return ;
		}
		ds_CO0101DList.set(row, "specNo", specNo);
		ds_CO0101DList.set(row, "specDtlNo", fv_GvSingleData);

	});


	/* Common code in a row has been deleted. */
	$("#cdDelRowSave").click(function(){
		ds_CO0101DList.removeAtSelectedRows();
	});
	/* Work and canceled common code. */
	$("#cdCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_CO0101DList) ;
	});

	//시스템관리 이벤트
	co0101MList.setEvents({
		body: {
			onExtendClick : function(obj){
           	 if(obj.key == "eqTpNm") {	//설비종류 팝업
				if (specDiv == "JI") {
					var datas = {
							eqTp  : ds_CO0101MList.get(obj.dindex,"eqTp")
						  , revNo    : gv_revNo
						  , clsType : 'T'
					};

					var newWin = gf_PostOpen("/pw/jsp/common/popup/jtTpPop.jsp", "jtTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
						ds_CO0101MList.set(obj.dindex, "eqTp", data.clsCd);
			        	ds_CO0101MList.set(obj.dindex, "eqTpNm", data.clsNm);
					});
             	} else {
 	            	var datas = {
 	            		revNo : gv_revNo,
 	            		eqTp : ds_CO0101MList.get(obj.dindex,"eqTp")
 	        		};
 	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
 	        			ds_CO0101MList.set(obj.dindex, "eqTp", data.clsCd);
 	        			ds_CO0101MList.set(obj.dindex, "eqTpNm", data.clsNm);
 	        		});
             		}
             	}
           },
           onRowChanged: function(rowId, status, e){
				co0101MRowNum = rowId.dindex ;
				if (rowId.dindex == -1) return ;
				cf_RetrieveCO0101DList();
	    	}
//	       onClick: function(obj){
//	    	   colIndex = obj.colIndex ;
//	    	   rowIndex = obj.dindex ;
//	    	   alert("Master onClick - colIndex : "+colIndex+ ", rowIndex : "+rowIndex);
//		    }
		}
	});
	// 이벤트삽입
	co0101DList.setEvents({
		body: {
	       onClick: function(obj){
	    	   colIndex = obj.colIndex ;
	    	   rowIndex = obj.dindex ;
		    },
			onExtendClick : function(obj){
           		if(obj.key == "unitCd") {	//단위
					if (specDiv == "JI") {
						var datas = {
 	        			};
						var newWin = gf_PostOpen("/pw/jsp/common/popup/unitCdPop.jsp", "unitCdPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
							ds_CO0101DList.set(obj.dindex, "unitCd", data["unitCd"]);
        					ds_CO0101DList.set(obj.dindex, "unitNm", data["unitNm"]);
						});
					}
				}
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
//	gf_GetCommCds("SYSCD",  ds_SysCd);
//
//	//Sub System Code
//	gf_GetCommCds("bpls",  ds_SubSysCdDs);
//	//Sub System Code
//	gf_GetCommCds("bpls",  ds_SubSysCd, function(){
//		ds_SubSysCd.insert(0, {
//			code: "",
//			value : ""
//		});
//	});
	cf_RetrieveCO0101MList();
}


/**
* @class Viewed as a code group to meet the criteria.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveCO0101MList(){
	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{revNo : gv_revNo, specDivS : specDiv}
	);

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_CO0101M_LIST", "/pw/co/retrieveCO0102MList.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Meet the criteria as a common code to query.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveCO0101DList(params){
	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{revNo : gv_revNo},
			{specNo : ds_CO0101MList.get(co0101MRowNum, "specNo")}
	);

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_CO0101D_LIST", "/pw/co/retrieveCO0102DList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Code Groups / Common code for storing.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveCO0101M(){
	var params = {};
	var dataSets = null;
	var pos = ds_CO0101MList.getPosition();
	var commGrpCd;

	v_SSpecNo = ds_CO0101MList.get(pos, "specNo") ;
	if(!ds_CO0101DList.isUpdate() && !ds_CO0101MList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('co0101MList, co0101DList')) {
//		if (!gf_ValChk('co0101MList')) {
		return false ;
	}

	dataSets = {
			ds_CO0101MList : ds_CO0101MList.getAllData("U")
			, ds_CO0101DList : ds_CO0101DList.getAllData("U")
	};
	gf_Transaction("SAVE_CO0101", "/pw/co/saveCO0102.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_CO0101M_LIST" :
	  		ds_CO0101MList.setAllData(resultData.ds_CO0101MList);
	  		if (ds_CO0101MList.size() > 0) {
				var findRow = ds_CO0101MList.find("specNo", v_SSpecNo);

				if (findRow == -1) {
					ds_CO0101MList.setPosition(0);
				} else {
					ds_CO0101MList.setPosition(findRow);
				}
	  		} else {
	  			ds_CO0101DList.clear();
	  		}
	  		//ds_CO0101DList.clear();
	  		//if(ds_CO0101MList.size()) ds_CO0101MList.setPosition(0);
			break;
	  	case "RETRIEVE_CO0101D_LIST" :
	  		ds_CO0101DList.setAllData(resultData.ds_CO0101DList);
			break;
	  	case "SAVE_CO0101" :
//	  		ds_CO0101MList.apply();
//	  		ds_CO0101DList.apply();
			cf_RetrieveCO0101MList();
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

//colindex = obj.colIndex ;
//colNm = ds_CO0101DList.getColumns()[colindex].key ;
//rowId = obj.dindex ;
//rowCnt = obj.list.length ;
//ds_CO0101DList.set(row, "specNo", ds_CO0101MList.get(co0101MRowNum, "specNo"));
//function cf_PasteData() {
//    var isChrome = navigator.userAgent.indexOf("Chrome") > -1,
//    isSafari = !isChrome && navigator.userAgent.indexOf("Safari") > -1,
//    isIE = /*@cc_on!@*/false || !!document.documentMode; // this works with IE10 and IE11 both :)
//
//	rowCntA = ds_CO0101DList.size() - 1 ;
//	colindexA = colindex ;
//	if (isIE){		//IE일때
//		var clipboardData = window.clipboardData.getData("Text") ;
//			var pasteTextReturnArray = [] ;
//			pasteTextReturnArray = clipboardData.split('\n');
//			var pasteTextTabArray = [];
//			var colValue ;
//
//			for (var r = 0; r < pasteTextReturnArray.length - 1 ; r++) {
//				if (rowindex > rowCntA) {
//					row = gf_DataSetAddRow(ds_CO0101DList) ;
//				}
//				pasteTextTabArray = pasteTextReturnArray[r].split('\t');
//				for (i=0  ; i < pasteTextTabArray.length ; i++) {
//			    	colNm = ds_CO0101DList.getColumns()[colindexA].key ;
//			    	colValue = pasteTextTabArray[i] ;
//					ds_CO0101DList.set(rowindex, colNm, colValue);
//					colindexA = colindexA + 1 ;
//				}
//				colindexA = colindex ;
//				rowindex = rowindex + 1;
//			}
//	} else {	//IE 안 일때
//		var clipboardData = navigator.clipboard.readText().then(function (clipboardData) {
//			var pasteTextReturnArray = [] ;
//			pasteTextReturnArray = clipboardData.split('\n');
//			var pasteTextTabArray = [];
//			var colValue ;
//
//			for (var r = 0; r < pasteTextReturnArray.length - 1 ; r++) {
//				if (rowindex > rowCntA) {
//					row = gf_DataSetAddRow(ds_CO0101DList) ;
//				}
//				pasteTextTabArray = pasteTextReturnArray[r].split('\t');
//				for (i=0  ; i < pasteTextTabArray.length ; i++) {
//			    	colNm = ds_CO0101DList.getColumns()[colindexA].key ;
//			    	colValue = pasteTextTabArray[i] ;
//					ds_CO0101DList.set(rowindex, colNm, colValue);
//					colindexA = colindexA + 1 ;
//				}
//				colindexA = colindex ;
//				rowindex = rowindex + 1;
//			}
//		});
//	}
//}

// Excel 붙여넣기
function cf_PasteData() {
	// 변수 : DataSet, onClick : rowIndex, colIndex  function(a, b) { test(a, b); }
	var params = {
			ds_CO0101DList, rowIndex, colIndex
	};
	addEventListener('paste', event => gf_PasteData(event, params));
}

//var gf_PasteData= function(e, ds_CO0101DList, rowIndex, colIndex){};
/**
* @class Close Check
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_CO0101MList.isUpdate()||ds_CO0101DList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
