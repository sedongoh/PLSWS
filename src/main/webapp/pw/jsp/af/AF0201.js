/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_AF0201List = new DataSet(["flowSts", "flowStsNm", "apprYmd","apprNo", "title", "apprSts", "apprStsNm", "apprTp", "apprTpNm", "dutyNo", "apprFlowNo","apprSumitYmd", "flowTran", "apprSeqNo"]);
var ds_AF0201SubList = new DataSet(["apprSeqNo", "flowSts", "apprYmd", "apprDiv", "flowUserInfo", "userId", "apprDesc", "apprFlowNo", "flowTran" ]);

/*System Dataset, Dataset Local */
var ds_ApprStsCd = new DataSet(["code", "value"]);
var ds_ApprTpCd = new DataSet(["code", "value"]);

var ds_fApprStsCd = new DataSet(["code", "value"]);
var ds_fApprTpCd = new DataSet(["code", "value"]);
var ds_fFlowSts = new DataSet(["code", "value"]);
var ds_fApprDiv = new DataSet(["code", "value"]);
var ds_fFlowTran = new DataSet(["code", "value"]);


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
	console.log("");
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
	af0201List = new ax5.ui.grid({
        target: $('#af0201List'),
        columns: [
                  {key: "flowStsNm", label: "처리상태", width: 80, align: "center", sortable:true},
                  {key: "apprYmd", label: "결재일자", width: 150, align: "center"},
                  {key: "apprNo", label: "결재번호", width: 80, align: "center", sortable:true},
                  {key: "title", label: "제목", width: 200, align: "left",  sortable:true},
                  {key: "apprStsNm", label: "결재상태", width: 80, align: "center",  sortable:true},
                  {key: "apprTpNm", label: "결재종류", width: 100, align: "center",  sortable:true},
                  {key: "dutyNo", label: "W/O No", width: 100, align: "center",  sortable:true},
                  {key: "apprSumitYmd", label: "기안일자", width: 150, align: "center",  sortable:true}
        ]
	});

	af0201List = eval(gf_EnvGrid(af0201List)) ;

	af0201SubList = new ax5.ui.grid({
		target : $('#af0201SubList'),
		columns : [ {key : "apprSeqNo", label : "순번",width: 80, align : "center" },
			        {key : "flowSts", label : "처리상태",width: 100, align : "center" },
			        {key : "apprYmd", label : "결재일시",width: 150, align : "center" },
			        {key : "apprDiv", label : "결재구분",width: 100, align : "center" },
			        {key : "flowUserInfo", label : "결재자정보",width: 150, align : "center" },
			        {key : "apprDesc", label : "결재의견",width: 150, align : "center" }
		          ]});

	af0201SubList = eval(gf_EnvGrid(af0201SubList)) ;

//	$('#apprStartYmd').ax5picker({direction: "top", content: {type: 'date'}});
//	$('#apprEndYmd').ax5picker({direction: "top", content: {type: 'date'}});
	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date
	picker.bind({target: $('[data-ax5picker="basic2"]'), direction: "top", content: {type: 'date'}}); // Multi date

//	$('#apprSumitStartYmd').ax5picker({direction: "top", content: {type: 'date'}});
//	$('#apprSumitEndYmd').ax5picker({direction: "top", content: {type: 'date'}});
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
	ds_AF0201List.bind(af0201List);
	ds_AF0201SubList.bind(af0201SubList);

	ds_AF0201List.bind($("#af0201Form")[0]);

	ds_fApprStsCd.bind($("#fApprSts")[0], {val: "code", text: "value"});
	ds_fApprTpCd.bind($("#fApprTp")[0], {val: "code", text: "value"});
	ds_fFlowSts.bind($("#fFlowSts")[0], {val: "code", text: "value"});
	ds_fApprDiv.bind($("#fApprDiv")[0], {val: "code", text: "value"});	
	ds_fFlowTran.bind($("#fFlowTran")[0], {val: "code", text: "value"});

	ds_ApprStsCd.bind($("#apprSts")[0], {val: "code", text: "value"});
	ds_ApprTpCd.bind($("#apprTp")[0], {val: "code", text: "value"});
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
	   gf_ContextMenu(af0201List, "결재문서") ;
	   gf_ContextMenu(af0201SubList, "결재라인리스트") ;

	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#af0201Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#af0201Retrieve").click(function(){
		cf_RetrieveAF0201List();
	});

	$("#af0201ApprY").click(function(){
    	var selectRows = ds_AF0201List.getSelectedRows();

    	if( ds_AF0201List.getSelectedRows().length === 0  ){
    		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
    		return;
    	};
    	
    	var msg = "";
		var row = 0 ;
    	//validation 체크
    	for (var i = 0; i < selectRows.length; i++) {
    		row = i + 1 ;
//    		if ( ds_AF0201List.get(selectRows[i],"apprSts") != "APP01" ){
//    			msg = msg + '[결재승인불가] [' + ds_AF0201List.get(selectRows[i],"apprStsNm") + '] [' + ds_AF0201List.get(selectRows[i],"apprTpNm") + '] [' + ds_AF0201List.get(selectRows[i],"title") + '] [Row : ' + row + '] \n' ;
//			}
			if ( ds_AF0201List.get(selectRows[i],"flowTran") != "P" ){  
				//msg = msg + '[승인/반려를 할 수 없는 상태입니다.] [' + ds_AF0201List.get(selectRows[i],"title") + '] [Row : ' + row + '] \n' ;
				msg = msg + '[승인을 할 수 없는 상태입니다.] [결재상태가 승인상태입니다] [Row : ' + row + '] \n' ;
			}
	    }
	    if (msg != "") {
	    	gf_AlertMsg(msg);
	    	return false ;
	    }
    	for (var k = 0; k < selectRows.length; k++) {
    		if ( ds_AF0201List.get(selectRows[k],"flowTran") == "P" ){
	    		cf_AF0201ApprProcess(ds_AF0201List.get(selectRows[k],"apprNo"), ds_AF0201List.get(selectRows[k],"apprFlowNo"), ds_AF0201List.get(selectRows[k],"apprSeqNo"), ds_AF0201List.get(selectRows[k],"dutyNo"), ds_AF0201List.get(selectRows[k],"apprTp"), "C");
	    	}
    	}    	
	})


	$("#af0201ApprN").click(function(){
    	var selectRows = ds_AF0201List.getSelectedRows();

    	if( ds_AF0201List.getSelectedRows().length === 0  ){
    		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
    		return;
    	} 
    	    	
    	var msg = "";
		var row = 0 ;
    	//validation 체크
    	for (var i = 0; i < selectRows.length; i++) {
    		row = i + 1 ;
    		//if ( ds_AF0201List.get(selectRows[i],"apprSts") != "APP01" ){
    			//msg = msg + '[결재승인불가] [' + ds_AF0201List.get(selectRows[i],"apprStsNm") + '] [' + ds_AF0201List.get(selectRows[i],"apprTpNm") + '] [' + ds_AF0201List.get(selectRows[i],"title") + '] [Row : ' + row + '] \n' ;
			//}
			if ( ds_AF0201List.get(selectRows[i],"flowTran") != "P" ){  
				//msg = msg + '[승인/반려를 할 수 없는 상태입니다.] [' + ds_AF0201List.get(selectRows[i],"title") + '] [Row : ' + row + '] \n' ;
				msg = msg + '[반려를 할 수 없는 상태입니다.] [결재상태가 승인상태입니다] [Row : ' + row + '] \n' ;
			}
	    }
	    if (msg != "") {
	    	gf_AlertMsg(msg);
	    	return false ;
	    }
    	
    	for (var k = 0; k < selectRows.length; k++) {
    		if ( ds_AF0201List.get(selectRows[k],"flowTran") == "P" ){
	    		cf_AF0201ApprProcess(ds_AF0201List.get(selectRows[k],"apprNo"), ds_AF0201List.get(selectRows[k],"apprFlowNo"), ds_AF0201List.get(selectRows[k],"apprSeqNo"), ds_AF0201List.get(selectRows[k],"dutyNo"), ds_AF0201List.get(selectRows[k],"apprTp"), "D");
	    	}
    	}
    	
	});

	//문서 그리드 이벤트
	af0201List.setEvents({
		body: {
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				if ( obj.dindex > -1) {
				   cf_RetrieveAF0201SubList(obj.item.apprNo);
				}
	    	},
	    	onExtendClick : function(obj){
            	 if(obj.key == "dutyNo") {	//설비종류 팝업
  	            	var datas = {
  	            		dutyNo : obj.list[obj.dindex].dutyNo
  	        		};  
  	        		if(obj.list[obj.dindex].apprTp == "WOR") {
  	        			var newWin = gf_PostOpen("/pw/jsp/common/popup/wo0101DetailPop.jsp", "wo0101DetailPop", "toolbar=no,scrollbars=no,width=1310,height=400", datas, false, true, function(data){
	  	        			ds_AF0201List.set(obj.dindex, "dutyNo", data.dutyNo);
	  	        		});
  	        		}
  	        		if(obj.list[obj.dindex].apprTp == "WOC") {
  	        			var newWin = gf_PostOpen("/pw/jsp/common/popup/wo0301DetailPop.jsp", "wo0301DetailPop", "toolbar=no,scrollbars=no,width=1310,height=400", datas, false, true, function(data){
	  	        			ds_AF0201List.set(obj.dindex, "dutyNo", data.dutyNo);
	  	        		});
  	        		}
  	        		if(obj.list[obj.dindex].apprTp == "WOP") {  
  	        			var newWin = gf_PostOpen("/pw/jsp/common/popup/wo0201DetailPop.jsp", "wo0201DetailPop", "toolbar=no,scrollbars=no,width=1310,height=500", datas, false, true, function(data){
	  	        			ds_AF0201List.set(obj.dindex, "dutyNo", data.dutyNo);
	  	        		});
  	        		}
  	        		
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
	gf_GetCommCds("FLOW_STS",  ds_fFlowSts);
	gf_GetCommCds("APPR_DIV",  ds_fApprDiv);
	gf_GetCommCds("FLOW_TRAN",  ds_fFlowTran);

	$('#fApprSts').multipleSelect({width: 200});
	$('#fApprTp').multipleSelect({width: 200});
	$('#fFlowSts').multipleSelect({width: 200});
	$('#fApprDiv').multipleSelect({width: 200});
	$('#fFlowTran').multipleSelect({width: 200});

//    var date1 = new Date();
//	date1.setDate(date1.getDate() - 7);
//
//	$("#apprStartYmd").datepicker("setDate", date1);
//	$("#apprEndYmd").datepicker("setDate",new Date());
	
	if(v_flowSts != '' && v_flowTran != '') {
		$("#fFlowSts").val(v_flowSts);
		$('#fFlowSts').multipleSelect({width: 200});
		$("#fApprDiv").val(['AP','GR']);
		$('#fApprDiv').multipleSelect({width: 200});   
		$("#fFlowTran").val(v_flowTran);
		$('#fFlowTran').multipleSelect({width: 200});
		$("#af0201Retrieve").trigger("click");
	}

}


/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveAF0201List(){

	var fApprSts = gf_MultiSelectParam($("#fApprSts").val());
	var fApprTp = gf_MultiSelectParam($("#fApprTp").val());
	var fFlowSts = gf_MultiSelectParam($("#fFlowSts").val());
	var fApprDiv = gf_MultiSelectParam($("#fApprDiv").val());
	var fFlowTran = gf_MultiSelectParam($("#fFlowTran").val());

	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{fApprSts  : fApprSts},
			{fApprTp   : fApprTp},
			{fApprStsR : fFlowSts},
			{fFlowSts : fFlowSts},
			{userId    : gv_userId },
			{fApprDiv : fApprDiv },
			{fFlowTran : fFlowTran }
			
	);

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_AF0201_LIST", "/pw/af/retrieveAF0201List.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveAF0201SubList(apprNo){

	var params = {
			apprNo : apprNo
	};

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_AF0201_LIST_SUB", "/pw/af/retrieveAF0201SubList.xpl", params, dataSets, "f_Callback", true);

}

function cf_AF0201ApprProcess(apprNo, apprFlowNo, apprSeqNo, dutyNo, apprTp, flowSts){
	var params = {
			apprNo     : apprNo,
			apprFlowNo : apprFlowNo,
			apprSeqNo  : apprSeqNo,
			dutyNo     : dutyNo,
			apprTp     : apprTp,
			flowSts    : flowSts
	};

	var dataSets ={
	};
	gf_Transaction("APPR_PROCESS_AF0201_LIST", "/sys/userMgmt/apprReq/processAppr.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_AF0201_LIST" :
	  		ds_AF0201List.setAllData(resultData.ds_AF0201List);
	  		gf_SetSort(af0201List) ;
	  		if (ds_AF0201List.size() > 0) {
	  			ds_AF0201List.setPosition(0);
	        } else {
	        	ds_AF0201SubList.clear();
	        }
			break;
	  	case "RETRIEVE_AF0201_LIST_SUB" :
	  		ds_AF0201SubList.setAllData(resultData.ds_AF0201SubList);
	  		gf_SetSort(af0201SubList) ;
			break;
	  	case "APPR_PROCESS_AF0201_LIST" :
	  		cf_RetrieveAF0201List();
              gf_ToastMsg("결재처리가 완료되었습니다.", 'primary', 'N') ;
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
function cf_GridReSet(obj) {
	obj = eval(gf_EnvGrid(obj)) ;
}

/**
* @class Close Check
* @author sj.lee
* @since 2013-12-26
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_AF0201List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}