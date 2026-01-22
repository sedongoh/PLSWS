var ds_MT0201List = new DataSet([]);

var ds_MT0201ListTemp = new DataSet([]);

var fds_CycleTp = new DataSet(["code", "value"]); //주기유형-검색

var gOldStartDate = "";
var gOldEndDate = "";

var newDate = new Date();
var picker = new ax5.ui.picker();

/**
 * @class After completion of the loading screen, perform the initial work
 *        required. 1. Parameter Init 2. Component Init 3. Event Listener Init
 *        4. Program Inside Form Object Init 5. MultiLanguage
 * @author jason Park
 * @since 2017-02-27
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
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitParam() {
}

/**
 * @class When Form Onload - Component Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_SetComponents() {
	//점검마스터 작성
	mt0201List = new ax5.ui.grid({
		target : $('#mt0201List'),
		//fixedWidth: true,
		frozenColumnIndex: 6,
		columns : [ {key : "eqNo", label : "설비번호", width: 80, align : "center", sortable: true , sortSeq: "" },
		            {key : "eqNm", label : "설비명", width: 150, align : "left", sortable: true , sortSeq: "" },
		            {key : "pmNo", label : "PM No", width: 80, align : "center", sortable: true , sortSeq: "" },
		            {key : "pmNm", label : "정비명", width: 150, align : "left", sortable: true , sortSeq: "" },
		            {key : "orgCdDesc", label : "부서명", width: 150, align : "left", sortable: true , sortSeq: "" },
		            {key : "cycleDesc", label : "주기", width: 60, align : "center", sortable: true , sortSeq: "" },
		          ]});

    picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date


}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_MT0201List.bind(mt0201List);

	fds_CycleTp.bind($("#fcycleTp")[0], {val: "code", text: "value"});

}

/**
 * @class When Form Onload - Element/Component Event Init.
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetEventListener() {
	//점검일정마스터  그리드 이벤트
	mt0201List.setEvents({
		body: {
			onDblClick: function (obj) {
                if(obj.colIndex > 5){
                   f_openMonthpopup(
                	   obj.item.pmNo,
                	   obj.column.key
                   );
                }
			}
		}
	});

	$("#searchForm").on("submit", function() {
		return false;
	}).delegate("input", "keypress", function(e) {
		code = e.keyCode ? e.keyCode : e.which;
		if (code.toString() == 13)
			$("#formRetrieve").trigger("click");
	});

	$("#forgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			orgCd : $("#forgCd").val(),
			orgNm : $("#forgNm").val()
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#forgCd").val(data["orgCd"]);
        	$("#forgNm").val(data["orgNm"]);
		});
	});

	$("#forgCd").on("keyup", function(){
        if ($("#forgCd").val() === "") {
            $("#forgNm").val("");
        }
	});

	$("#feqNoBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			 eqNo : $("#feqNo").val()
		   , revNo : gv_revNo
		   , treeOrgCd : gv_treeOrgCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
        	$("#feqNm").val(data["eqNm"]);
		});
	});

	$("#feqNo").on("keyup", function(){
        if ($("#feqNo").val() === "") {
            $("#feqNm").val("");
        }
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveMT0201();
	});

	$("#createRowSave").click(function(){
		cf_CreateRowSave();
	});

	$("#moveDay").click(function(){
		cf_MoveDay();
	});

	$("#moveDayMinus").click(function(){
		cf_MoveDayMinus();
	});

	$("#moveDayPlus").click(function(){
		cf_MoveDayPlus();
	});

	gf_ContextMenu(mt0201List, "예방정비일정") ;

}

function f_openMonthpopup(pmNo, planYmd){
	planYmd = planYmd.substring(1,7);
	var startDate = $("#fStartDate").val().replace("-", "");
	var endDate = $("#fEndDate").val().replace("-", "");

	var planYmdStart = planYmd + "01";
	var planYmdEnd = planYmd + "31";

	if (startDate.substring(0.6) == planYmd){
		planYmdStart = startDate;
	}

	if (endDate.substring(0.6) == planYmd){
		planYmdEnd = endDate;
	}

	event.preventDefault();
	var datas = {
		pmNo : pmNo,
		companyCd : gv_companyCd,
		planYmdStart : gf_str2Date2(planYmdStart),
		planYmdEnd : gf_str2Date2(planYmdEnd)
	};
	var newWin = gf_PostOpen("/pw/jsp/common/popup/planYmdListPop.jsp", "planYmdListPop", "toolbar=no,scrollbars=no,width=700,height=550", datas, false, true, function(data){
		cf_FindPopUpData(pmNo);
	});
}

/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {
	var CONST_FILTER_FIRST_OPTION = {code: "", value: "전체조회"};
    var CONST_FILTER_EMPTY = {code: "", value: ""};

    gf_GetCommCds("PERIOD_TYPE", fds_CycleTp, function () {
    	fds_CycleTp.insert(0, CONST_FILTER_EMPTY);
    });

    var today = new Date();
    var date1 = new Date(today.setFullYear(today.getFullYear(),0,1));
    var date2 = new Date(today.setFullYear(today.getFullYear(),12,0));
	//date1.setDate(date1.getDate() - 7);

	//$("#fStartDate").datepicker("setDate", date1);
	//$("#fEndDate").datepicker("setDate",date2);

	$("#fStartDate").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));
	$("#fEndDate").val(ax5.util.date(date2,{ return:'yyyy-MM-dd'}));

	gOldStartDate = $("#fStartDate").val().replace("-", "");

	gOldEndDate = $("#fEndDate").val().replace("-", "");

	var startYear = parseInt(gOldStartDate.substring(0, 4));
	var startMonth = parseInt(gOldStartDate.substring(4, 6));

    var endYear = parseInt(gOldEndDate.substring(0, 4));
    var endMonth = parseInt(gOldEndDate.substring(4, 6));

    for(year=startYear, month=startMonth; (year==endYear && month<=endMonth) || (year<endYear) ; month++)
    {
    	mt0201List.addColumn({key: "A"+String(year)+String(month<10?"0"+month:month), label: String(year)+String(month<10?"0"+month:month), sortable: true , sortSeq: "" });

    	if(month==12){
    		year++;
    		month=0;
    	}
    };

	cf_RetrieveMT0201();
}

function cf_RetrieveMT0201() {
	var childYn = "";

    if ($("#fchildYn").prop("checked")) {
    	childYn = "Y";
    } else {
    	childYn = "N";
    }

//	var params = {
	var params =  $.extend(
		$("#searchForm").serializeObject(),
	    {revNo : gv_revNo},
		{fchildYn : childYn},
		{companyCd : gv_companyCd},
		{ppmNo  : v_pmNo}
	);

	gf_Transaction("RETRIEVE_MT0201", "/pw/mt/retrieveMT0201.xpl", params, {}, "f_Callback", true);
}

function cf_MoveDay(){
	var selectRows = ds_MT0201List.getSelectedRows();
	if ($("#inputDays").val() == "") {
		gf_ToastMsg('일수를 입력후 작업하시기 바랍니다.', 'danger', 'N') ;
		return ;
	}
	if ($("#inputDays").val() > 10) {
		gf_ToastMsg('계획일 변경은 10일 이상 작업하실 수 없습니다.', 'danger', 'N') ;
		return ;
	}
	if ($("#inputDays").val() < -10) {
		gf_ToastMsg('계획일 변경은 -10일 이상 작업하실 수 없습니다.', 'danger', 'N') ;
		return ;
	}
	gf_ToastMsg('작업 OK', 'danger', 'N') ;
	return ;

	if(selectRows.length === 0){
		gf_ToastMsg('bqs.inf.noSelectData', 'danger', 'N') ;
	} else {
		for(var i = 0; i < selectRows.length; i++){
	    	var row =  selectRows[i];

		    var pmNo = ds_MT0201List.get(row,"pmNo");

	        var params = {
	                revNo : gv_revNo,
	        	    pmNo       : pmNo,
	        	    companyCd  : gv_companyCd,
	        	    inputDays  : $("#inputDays").val(),
	        		fStartDate : $("#fStartDate").val(),
	        		fEndDate   : $("#fEndDate").val()
			    };
            gf_Transaction("MOVE_DAY_MINUS", "/pw/mt/moveDayMT0201.xpl", params, {}, "f_Callback", true);

	    }
	}
}

function cf_MoveDayMinus(){
	var selectRows = ds_MT0201List.getSelectedRows();
	var moveDaysCondStart = "CONVERT(VARCHAR,DATEADD(dd, -" + $("#moveDays").val() + ", PLAN_START_YMD),23)" ;
	var moveDaysCondEnd = "CONVERT(VARCHAR,DATEADD(dd, -" + $("#moveDays").val() + ", PLAN_END_YMD),23)" ;

	if(selectRows.length === 0){
		gf_ToastMsg('bqs.inf.noSelectData', 'danger', 'N') ;
	} else {
		for(var i = 0; i < selectRows.length; i++){
	    	var row =  selectRows[i];

		    var pmNo = ds_MT0201List.get(row,"pmNo");

	        var params = {
	                revNo : gv_revNo,
	        	    pmNo      : pmNo,
	        	    companyCd : gv_companyCd,
	        		fStartDate : $("#fStartDate").val(),
	        		fEndDate   : $("#fEndDate").val(),
	        		moveDaysFrom   : moveDaysCondStart,
	        		moveDaysTo   : moveDaysCondEnd
			    };
            gf_Transaction("MOVE_DAY_MINUS", "/pw/mt/moveDayMinusMT0201.xpl", params, {}, "f_Callback", true);

	    }
	}
}
function cf_MoveDayPlus(){

	var selectRows = ds_MT0201List.getSelectedRows();
	var moveDaysCondStart = "CONVERT(VARCHAR,DATEADD(dd, " + $("#moveDays").val() + ", PLAN_START_YMD),23)" ;
	var moveDaysCondEnd = "CONVERT(VARCHAR,DATEADD(dd, " + $("#moveDays").val() + ", PLAN_END_YMD),23)" ;

	if(selectRows.length === 0){
		gf_ToastMsg('bqs.inf.noSelectData', 'danger', 'N') ;
	} else {
		for(var i = 0; i < selectRows.length; i++){
	    	var row =  selectRows[i];

		    var pmNo = ds_MT0201List.get(row,"pmNo");

	        var params = {
	                revNo : gv_revNo,
	        		pmNo       : pmNo,
	        		companyCd  : gv_companyCd,
	        		fStartDate : $("#fStartDate").val(),
	        		fEndDate   : $("#fEndDate").val(),
	        		moveDaysFrom   : moveDaysCondStart,
	        		moveDaysTo   : moveDaysCondEnd
			    };
            gf_Transaction("MOVE_DAY_PLUS", "/pw/mt/moveDayPlusMT0201.xpl", params, {}, "f_Callback", true);

	    }
	}
}


function cf_FindPopUpData(pmNo){
	var params = {
	  revNo : gv_revNo,
	  companyCd : gv_companyCd,
	  fpmNo : pmNo,
	  fStartDate : gf_str2Date2(gOldStartDate.replace("-", "")),
	  fEndDate : gf_str2Date2(gOldEndDate.replace("-", ""))
  	};

    gf_Transaction("RETRIEVE_MT0201_POPUP", "/pw/mt/retrieveMT0201.xpl", params, {}, "f_Callback", true);
}

function cf_CreateRowSave(){

	var selectRows = ds_MT0201List.getSelectedRows();
	var pmNoArr = [];
	var rowCnt = 0;
	var pmNoS = "";

	for(var i = 0; i < selectRows.length; i++){
    	var row =  selectRows[i];
    	pmNoArr[i] = ds_MT0201List.get(row,"pmNo");
    }

    if(selectRows.length === 0){
		rowCnt = ds_MT0201List.size();
	} else {
		rowCnt = selectRows.length ;
		pmNoS = gf_MultiSelectParam(pmNoArr);
	}
	if (confirm(rowCnt + '건의 일정을 생성 하시겠습니까?')) {
		var childYn = "";

	   	if ($("#fchildYn").prop("checked")) {
	   		childYn = "Y";
	   	} else {
	   		childYn = "N";
	   	}

		var params = {
		    revNo : gv_revNo,
			fStartDate : $("#fStartDate").val(),
			fEndDate   : $("#fEndDate").val(),
			fpmNo      : $("#fpmNo").val(),
			feqNo      : $("#feqNo").val(),
			forgCd     : $("#forgCd").val(),
			fcycleCd   : $("#fcycleCd").val(),
			fcycleTp   : $("#fcycleTp").val(),
			companyCd  : gv_companyCd,
			fchildYn   : childYn,
			pmNoS      : pmNoS
		}

		gf_Transaction("CREATE_MT0201", "/pw/mt/createMT0201List.xpl", params, {}, "f_Callback", true);
	}

}

/**
 * @class Transaction Callback Function
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function f_Callback(strSvcId,  resultData) {

	// transaction determines whether the normal processing.
	if (!gf_ChkTransaction(strSvcId, resultData, true)) {
		return;
	}

	switch (strSvcId) {
	case "RETRIEVE_MT0201":
		var newStartDate = $("#fStartDate").val().replace("-", "");
		var newEndDate = $("#fEndDate").val().replace("-", "");

		//기존에 점검일자랑 현재 점검일자가 다른경우 기존에 생성된 컬럼을 지우고 다시 생성
		if ( gOldStartDate != newStartDate || gOldEndDate != newEndDate){
			var startYear = parseInt(gOldStartDate.substring(0, 4));
			var startMonth = parseInt(gOldStartDate.substring(4, 6));

	        var endYear = parseInt(gOldEndDate.substring(0, 4));
	        var endMonth = parseInt(gOldEndDate.substring(4, 6));
	        for(year=startYear, month=startMonth; (year==endYear && month<=endMonth) || (year<endYear) ; month++){
	        	mt0201List.removeColumn(6);
	        	if(month==12){
	        		year++;
	        		month=0;
	        	}
	        }

			var startYear = parseInt(newStartDate.substring(0, 4));
			var startMonth = parseInt(newStartDate.substring(4, 6));

	        var endYear = parseInt(newEndDate.substring(0, 4));
	        var endMonth = parseInt(newEndDate.substring(4, 6));

	        for(year=startYear, month=startMonth; (year==endYear && month<=endMonth) || (year<endYear) ; month++)
	        {
	        	mt0201List.addColumn({key: "A" +String(year)+String(month<10?"0"+month:month), label: String(year)+String(month<10?"0"+month:month)});

	        	if(month==12){
	        		year++;
	        		month=0;
	        	}
	        }

	        gOldStartDate = newStartDate;
	        gOldEndDate = newEndDate;
		}

		ds_MT0201List.setAllData(resultData.ds_MT0201List);
  		gf_SetSort(mt0201List) ;
		//$("#mt0201Cnt1").text("[" + ds_MT0201List.size() + "]");
        if (ds_MT0201List.size() > 0) {
        	ds_MT0201List.setPosition(0);
        }

		break;
	case "RETRIEVE_MT0201_POPUP":
		ds_MT0201ListTemp.setAllData(resultData.ds_MT0201List);
		var row = ds_MT0201List.find("pmNo", ds_MT0201ListTemp.get(0, "pmNo"));

		for (var i= 6 ; i < mt0201List.columns["length"]; i++){
			ds_MT0201List.set(row, mt0201List.columns[i].key, ds_MT0201ListTemp.get(0, mt0201List.columns[i].key));
		}
		mt0201List.repaint();

		break;
	case "CREATE_MT0201":
//		mt0201List.repaint();
		cf_RetrieveMT0201();
		break;
	case "MOVE_DAY_MINUS":
		gf_ToastMsg('bqs.suc.update', 'danger', 'N') ;
		cf_RetrieveMT0201();
		break;
	case "MOVE_DAY_PLUS":
		gf_ToastMsg('bqs.suc.update', 'danger', 'N') ;
		cf_RetrieveMT0201();
		break;
	default:
		break;
	}
}
/**
* @class Input Data Check gf_ValChk() 함수에서 호출함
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
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	ds_MT0201List.saveRow();
	if (ds_MT0201List.isUpdate() ){
		return gf_ToastMsg('gw.cfm.tabClosed', 'danger', 'Y') ;
	}
}

