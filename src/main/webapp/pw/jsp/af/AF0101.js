/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_AF0101List = new DataSet(["companyCd", "apprYmd", "apprNo","title", "apprSts","apprStsNm", "apprTp", "apprTpNm", "dutyNo", "apprFlowNo","cmmnt"]);
var ds_AF0101SubList = new DataSet(["companyCd", "apprSeqNo", "flowSts", "apprYmd", "apprDiv", "flowUserInfo", "userId", "apprDesc", "apprFlowNo"]);

/*System Dataset, Dataset Local */
var ds_ApprStsCd = new DataSet(["code", "value"]);
var ds_ApprTpCd = new DataSet(["code", "value"]);
var ds_fFlowSts = new DataSet(["code", "value"]);

var ds_fApprStsCd = new DataSet(["code", "value"]);
var ds_fApprTpCd = new DataSet(["code", "value"]);


/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var v_ExCol = 'P';
var CdRowNum = 0 ;
var v_confirmFinish = "N" ;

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
	af0101List = new ax5.ui.grid({
        target: $('#af0101List'),
        columns: [
                  {key: "apprYmd", label: "기안일자", width: 100, align: "center", sortable:true},
                  {key: "apprNo", label: "결재번호", width: 200, align: "left"},
                  {key: "title", label: "제목", width: 300, align: "left", sortable:true},
                  {key: "apprStsNm", label: "결재상태", width: 100, align: "left",  sortable:true},
                  {key: "apprTpNm", label: "결재종류", width: 150, align: "left",  sortable:true},
                  {key: "dutyNo", label: "문서번호", width: 100, align: "left",  sortable:true}
        ]
	});

	af0101List = eval(gf_EnvGrid(af0101List)) ;

	af0101SubList = new ax5.ui.grid({
		target : $('#af0101SubList'),
		columns : [ {key : "apprSeqNo", label : "순번",width: 80, align : "center" },
			        {key : "flowSts", label : "처리상태",width: 100, align : "center" },
			        {key : "apprYmd", label : "결재일시",width: 150, align : "center" },
			        {key : "apprDiv", label : "결재구분",width: 100, align : "center" },
			        {key : "flowUserInfo", label : "결재자정보",width: 150, align : "center" },
			        {key : "apprDesc", label : "결재의견",width: 150, align : "center" }
		          ]});

	af0101SubList = eval(gf_EnvGrid(af0101SubList)) ;

//	$('#apprStartYmd').ax5picker({direction: "top", content: {type: 'date'}});
//	$('#apprEndYmd').ax5picker({direction: "top", content: {type: 'date'}});
	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date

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
	ds_AF0101List.bind(af0101List);
	ds_AF0101SubList.bind(af0101SubList);

	ds_AF0101List.bind($("#af0101Form")[0]);

	ds_fApprStsCd.bind($("#fApprSts")[0], {val: "code", text: "value"});
	ds_fApprTpCd.bind($("#fApprTp")[0], {val: "code", text: "value"});

	ds_ApprStsCd.bind($("#apprSts")[0], {val: "code", text: "value"});
	ds_ApprTpCd.bind($("#apprTp")[0], {val: "code", text: "value"});
	ds_fFlowSts.bind($("#fFlowSts")[0], {val: "code", text: "value"});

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
	   gf_ContextMenu(af0101List, "결재요청문서") ;
	   gf_ContextMenu(af0101SubList, "결재라인리스트") ;

	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#af0101Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#af0101Retrieve").click(function(){
		cf_RetrieveAF0101List();
	});

	$("#af0101ApprCancel").click(function(){
    	if( ds_AF0101List.getSelectedRows().length === 0  ){
    		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
			return
    	}

		if(!gf_ConfirmMsg("결재요청을 취소 하시겠습니까 ?")){
			return false;
		}
    	var selectRows = ds_AF0101List.getSelectedRows();

   		var msg = "";
		var row = 0 ;
		//validation 체크
   		for (var i = 0; i < selectRows.length; i++) {
   			row = i + 1 ;
   			if ( ds_AF0101List.get(selectRows[i],"apprSts") != "APP01" ){
   				//msg = msg + '[결재요청취소불가] [' + ds_AF0101List.get(selectRows[i],"apprStsNm") + '] [' + ds_AF0101List.get(selectRows[i],"apprTpNm") + '] [' + ds_AF0101List.get(selectRows[i],"title") + '] [Row : ' + row + '] \n' ;
   				msg = msg + '[결재요청취소불가] [결재상태가 작성중이 아닙니다.] [Row : ' + row + '] \n' ;
			}
    	}

   		if (msg != "") {
	    	gf_AlertMsg(msg);
	    	return false ;
	    }

	    //결재취소 작업
    	for (var i = 0; i < selectRows.length; i++) {
	    	if ( ds_AF0101List.get(selectRows[i],"apprSts") == "APP01" ){
	              cf_AF0101ApprCancel(ds_AF0101List.get(selectRows[i],"apprNo"), ds_AF0101List.get(selectRows[i],"dutyNo"), ds_AF0101List.get(selectRows[i],"apprTp"));
	    	}
	    }
		v_confirmFinish = "Y" ;

	})

	//문서 그리드 이벤트
	af0101List.setEvents({
		body: {
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				if ( obj.dindex > -1) {
				   cf_RetrieveAf0101SubList(obj.item.apprNo);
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

	gf_GetCommCds("APPR_STS",  ds_fApprStsCd );
	gf_GetCommCds("APPR_TP",  ds_fApprTpCd );

	gf_GetCommCds("APPR_STS",  ds_ApprStsCd , function () {
		ds_ApprStsCd.insert(0, CONST_FILTER_EMPTY);
    });

	gf_GetCommCds("APPR_TP",  ds_ApprTpCd , function () {
		ds_ApprTpCd.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("FLOW_STS",  ds_fFlowSts );

	$('#fApprSts').multipleSelect({width: 200});
	$('#fApprTp').multipleSelect({width: 200});
	$('#fFlowSts').multipleSelect({width: 200});

    var date1 = new Date();
	date1.setDate(date1.getDate() - 7);

	$("#apprStartYmd").val(ax5.util.date($("#apprEndYmd").val(),{add:{d:-7}, return:'yyyy-MM-dd'}));
	$("#apprEndYmd").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

	$("#apprStartYmd").datepicker("setDate", date1);
	$("#apprEndYmd").datepicker("setDate",new Date());

	if(v_flowSts != '' && v_paramType != '') {
		if(v_paramType == 'REQ') {
			$('#fApprSts').val(['APP01','APP02']);
			$('#fApprSts').multipleSelect({width: 200});
			$('#apprStartYmd').val('');
		}

		if(v_paramType == 'COMP') {
			$('#fApprSts').val('APP03');
			$('#fApprSts').multipleSelect({width: 200});

			var currentDay = new Date();
			var theYear = currentDay.getFullYear();
			var theMonth = currentDay.getMonth();
			var theDate  = currentDay.getDate();
			var theDayOfWeek = currentDay.getDay();

			var thisWeek = '';

			var resultDay = new Date(theYear, theMonth, theDate + (0 - theDayOfWeek));
			var yyyy = resultDay.getFullYear();
			var mm = Number(resultDay.getMonth()) + 1;
			var dd = resultDay.getDate();

			mm = String(mm).length === 1 ? '0' + mm : mm;
			dd = String(dd).length === 1 ? '0' + dd : dd;

			startWeekDay = yyyy + '-' + mm + '-' + dd;




			$('#apprStartYmd').val(startWeekDay);
		}

		$('#fFlowSts').val(v_flowSts);
		$('#fFlowSts').multipleSelect({width: 200});
		$('#apprEndYmd').val('');

		$("#af0101Retrieve").trigger("click");
	}
}


/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveAF0101List(){

	var fApprSts = gf_MultiSelectParam($("#fApprSts").val());
	var fApprTp = gf_MultiSelectParam($("#fApprTp").val());
	var fFlowSts = gf_MultiSelectParam($("#fFlowSts").val());

	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{fApprSts  : fApprSts},
			{fApprTp   : fApprTp},
			{fFlowSts  : fFlowSts},
			{fUserId   : gv_userId},
			{companyCd : gv_companyCd}

	);

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_AF0101_LIST", "/pw/af/retrieveAF0101List.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveAf0101SubList(apprNo){

	var params = {
			companyCd : gv_companyCd,
			apprNo : apprNo
	};

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_AF0101_LIST_SUB", "/pw/af/retrieveAF0101SubList.xpl", params, dataSets, "f_Callback", true);

}

function cf_AF0101ApprCancel(apprNo, dutyNo, apprTp){
	var params = {
			companyCd : gv_companyCd,
			apprNo : apprNo,
			dutyNo : dutyNo,
			apprTp : apprTp
	};

	var dataSets ={
	};
	gf_Transaction("APPR_CANCEL_AF0101_LIST", "/sys/userMgmt/apprReq/cancelAppr.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_AF0101_LIST" :
	  		ds_AF0101List.setAllData(resultData.ds_AF0101List);
	  		gf_SetSort(af0101List) ;
	  		if (ds_AF0101List.size() > 0) {
	  			ds_AF0101List.setPosition(0);
	        } else {
	        	ds_AF0101SubList.clear();
	        }
	        v_userId = "";
			break;
	  	case "RETRIEVE_AF0101_LIST_SUB" :
	  		ds_AF0101SubList.setAllData(resultData.ds_AF0101SubList);
	  		gf_SetSort(af0101SubList) ;
			break;
	  	case "APPR_CANCEL_AF0101_LIST" :
	  		if (v_confirmFinish == "Y") {
	  			cf_RetrieveAF0101List();
				gf_ToastMsg("결재취소가 완료되었습니다.", 'primary', 'N') ;
				v_confirmFinish = "N" ;
			}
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
    if(ds_AF0101List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}