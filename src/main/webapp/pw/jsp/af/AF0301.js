/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_AF0301List = new DataSet(["companyCd", "flowTranYn", "apprNo", "title", "apprSts", "apprStsNm", "apprTp", "apprTpNm", "dutyNo", "apprFlowNo","apprYmd", "apprSumitYmd", "flowTran", "apprSeqNo"]);
var ds_AF0301SubList = new DataSet(["companyCd", "apprSeqNo", "flowSts", "apprYmd", "apprDiv", "flowUserInfo", "userId", "apprDesc", "apprFlowNo", "flowTran" ]);

/*System Dataset, Dataset Local */
var ds_ApprStsCd = new DataSet(["code", "value"]);
var ds_ApprTpCd = new DataSet(["code", "value"]);

var ds_fApprStsCd = new DataSet(["code", "value"]);
var ds_fApprTpCd = new DataSet(["code", "value"]);

// var ds_fApprDiv = new DataSet(["code", "value"]);
// var ds_fFlowSts = new DataSet(["code", "value"]);
// var ds_fFlowTran = new DataSet(["code", "value"]);

/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var v_ExCol = 'P';
var CdRowNum = 0 ;
var newDate = new Date();
var picker = new ax5.ui.picker();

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
	af0301List = new ax5.ui.grid({
        target: $('#af0301List'),
        columns: [
            {key: "flowTranYn", label: "확인여부", width: 80, align: "center", sortable:true},
            {key: "apprNo", label: "결재번호", width: 80, align: "center", sortable:true},
            {key: "title", label: "제목", width: 200, align: "left",  sortable:true},
            {key: "apprStsNm", label: "결재상태", width: 80, align: "center",  sortable:true},
            {key: "apprTpNm", label: "결재종류", width: 100, align: "center",  sortable:true},
            {key: "dutyNo", label: "W/O No", width: 100, align: "center",  sortable:true},
            {key: "apprSumitYmd", label: "확인일자", width: 150, align: "center",  sortable:true},
            {key: "apprYmd", label: "기안일자", width: 150, align: "center",  sortable:true}
        ]
	});

	af0301List = eval(gf_EnvGrid(af0301List)) ;

	af0301SubList = new ax5.ui.grid({
		target : $('#af0301SubList'),
		columns : [ {key : "apprSeqNo", label : "순번",width: 80, align : "center" },
			        {key : "flowSts", label : "처리상태",width: 100, align : "center" },
			        {key : "apprYmd", label : "결재일시",width: 150, align : "center" },
			        {key : "apprDiv", label : "결재구분",width: 100, align : "center" },
			        {key : "flowUserInfo", label : "결재자정보",width: 150, align : "center" },
			        {key : "apprDesc", label : "결재의견",width: 150, align : "center" }
		          ]});

	af0301SubList = eval(gf_EnvGrid(af0301SubList)) ;

//	$('#apprStartYmd').ax5picker({direction: "top", content: {type: 'date'}});
//	$('#apprEndYmd').ax5picker({direction: "top", content: {type: 'date'}});
//
//	$('#apprConfirmStartYmd').ax5picker({direction: "top", content: {type: 'date'}});
//	$('#apprConfirmEndYmd').ax5picker({direction: "top", content: {type: 'date'}});
	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date
	picker.bind({target: $('[data-ax5picker="basic2"]'), direction: "top", content: {type: 'date'}}); // Multi date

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
	ds_AF0301List.bind(af0301List);
	ds_AF0301SubList.bind(af0301SubList);

	ds_AF0301List.bind($("#af0301Form")[0]);

	ds_ApprStsCd.bind($("#apprSts")[0], {val: "code", text: "value"});
	ds_ApprTpCd.bind($("#apprTp")[0], {val: "code", text: "value"});

	ds_fApprStsCd.bind($("#fApprSts")[0], {val: "code", text: "value"});
	ds_fApprTpCd.bind($("#fApprTp")[0], {val: "code", text: "value"});

//	ds_fApprDiv.bind($("#fApprDiv")[0], {val: "code", text: "value"});
//	ds_fFlowSts.bind($("#fFlowSts")[0], {val: "code", text: "value"});
//	ds_fFlowTran.bind($("#fFlowTran")[0], {val: "code", text: "value"});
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
	   gf_ContextMenu(af0301List, "수신문서") ;
	   gf_ContextMenu(af0301SubList, "결재라인리스트") ;

	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#af0301Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#af0301Retrieve").click(function(){
		cf_RetrieveAF0301List();
	});

	$("#af0301Confirm").click(function(){
		if(!ds_AF0301List.isUpdate()){
			gf_ToastMsg('확인대상이 없습니다.', 'danger', 'N') ;
		} else {
			cf_ConfirmAF0301List();
		}

	});

	//문서 그리드 이벤트
	af0301List.setEvents({
		body: {
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				if ( obj.dindex > -1) {
				   cf_RetrieveAf0301SubList(obj.item.apprNo);
				}
	    	}
		}
	});

}

/**
* @class When Form Onload - Form Init
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
	var CONST_FILTER_EMPTY = {code: "", value: ""};
	gf_GetCommCds("APPR_STS",  ds_ApprStsCd , function () {
		ds_ApprStsCd.insert(0, CONST_FILTER_EMPTY);
    });

	gf_GetCommCds("APPR_TP",  ds_ApprTpCd , function () {
		ds_ApprTpCd.insert(0, CONST_FILTER_EMPTY);
    });

	gf_GetCommCds("APPR_STS",  ds_fApprStsCd);
	gf_GetCommCds("APPR_TP",  ds_fApprTpCd);

//	gf_GetCommCds("APPR_DIV",  ds_fApprDiv);
//	gf_GetCommCds("FLOW_STS",  ds_fFlowSts);
//	gf_GetCommCds("FLOW_TRAN",  ds_fFlowTran);


	$('#fApprSts').multipleSelect({width: 200});
	$('#fApprTp').multipleSelect({width: 200});
//	$('#fApprDiv').multipleSelect({width: 200});
//	$('#fFlowSts').multipleSelect({width: 200});
//	$('#fFlowTran').multipleSelect({width: 200});


	if(v_flowSts != '' && v_apprDiv != '' &&  v_flowTran != '') {
//		$("#fApprDiv").val(v_apprDiv);
//		$("#fFlowSts").val(v_flowSts);
//		$("#fFlowTran").val(v_flowTran);
//		$('#fApprDiv').multipleSelect({width: 200});
//		$('#fFlowSts').multipleSelect({width: 200});
//		$('#fFlowTran').multipleSelect({width: 200});

		$("#af0301Retrieve").trigger("click");

	}



}


/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveAF0301List(){

	var fApprSts = gf_MultiSelectParam($("#fApprSts").val());
	var fApprTp = gf_MultiSelectParam($("#fApprTp").val());

	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{fApprSts  : fApprSts},
			{fApprTp   : fApprTp},
			{fCheckR : $("input:radio[name=fCheckR]:checked").val()},
			{userId    : gv_userId },
			{companyCd    : gv_companyCd }
	);

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_AF0301_LIST", "/pw/af/retrieveAF0301List.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveAf0301SubList(apprNo){

	var params = {
			companyCd : gv_companyCd,
			apprNo : apprNo
	};

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_AF0301_LIST_SUB", "/pw/af/retrieveAF0301SubList.xpl", params, dataSets, "f_Callback", true);

}

function cf_ConfirmAF0301List(){
	var params = {};

	var dataSets = {
			ds_AF0301List : ds_AF0301List.getAllData("U")
	};
	gf_Transaction("CONFIRM_AF0301_LIST", "/pw/af/confirmAF0301List.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_AF0301_LIST" :
	  		ds_AF0301List.setAllData(resultData.ds_AF0301List);
	  		gf_SetSort(af0301List) ;
	  		if (ds_AF0301List.size() > 0) {
	  			ds_AF0301List.setPosition(0);
	        } else {
	        	ds_AF0301SubList.clear();
	        }
			break;
	  	case "RETRIEVE_AF0301_LIST_SUB" :
	  		ds_AF0301SubList.setAllData(resultData.ds_AF0301SubList);
	  		gf_SetSort(af0301SubList) ;
			break;
	  	case "CONFIRM_AF0301_LIST" :
	  		cf_RetrieveAF0301List();
            gf_ToastMsg("확인처리가 되었습니다.", 'primary', 'N') ;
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
//	for(var i=0 ; i < ds_EQ0301List.size(); i++){
//		row = i + 1 ;
//		if(ds_EQ0301List.getStatus(i) == 'NORMAL'||ds_EQ0301List.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_EQ0301List.get(i, "eqNo"), "")){
//			msg[k] = '[설비리스트] 설비ID1는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		if(!gf_Validate("required", ds_EQ0301List.get(i, "eqNm"), "")){
//			msg[k] = '[설비리스트] 설비ID2는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		if(!gf_Validate("required", ds_EQ0301List.get(i, "eqDiv"), "")){
//			msg[k] = '[설비리스트] 설비ID3는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		k = k + i ;
//	}
	return msg ;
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
    if(ds_AF0301List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}