var ds_IN0301List = new DataSet([]);
var ds_IN0301TotalList = new DataSet([]);
var ds_IN0301SubList = new DataSet([]);

var ds_IN0301ListTemp = new DataSet([]);

var ds_ChkTp = new DataSet(["code", "value"]);   //점검구분
var ds_fCycleTp = new DataSet(["code", "value"]); //
var ds_feqGrd =  new DataSet(["code", "value"]); //설비등급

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
	in0301List = new ax5.ui.grid({
		target : $('#in0301List'),
		//fixedWidth: true,
		frozenColumnIndex: 8,
		sortable: true,
		multiSort: true,
		columns : [ {key : "eqLine", label : "라인코드", width: 80, align : "center", sortable: true , sortSeq: "" },
		            {key : "eqLineNm", label : "라인명", width: 150, align : "center", sortable: true , sortSeq: "" },
		            {key : "eqNo", label : "설비번호", width: 80, align : "center", sortable: true , sortSeq: "" },
		            {key : "eqNm", label : "설비명", width: 150, align : "left" , sortable: true , sortSeq: "" },
		            {key : "chkNo", label : "점검번호", width: 80, align : "center" , sortable: true , sortSeq: "" },
		            {key : "chkNm", label : "점검명", width: 150, align : "left" , sortable: true , sortSeq: "" },
/*
		            {key : "chkTp", label : "점검구분", width: 150, align : "left", editor: { type:"select"},
		            	config: {
		                    columnKeys: {
		                    optionValue: "code",
		                    optionText: "value"
		                },
		                options: ds_ChkTp}
		            },
*/
		            {key : "eqGrd", label : "설비등급", width: 80, align : "center" },
		            {key : "cycleDesc", label : "주기", width: 60, align : "center" }
		          ]

		});
	in0301TotalList = new ax5.ui.grid({
		target : $('#in0301TotalList'),
		//fixedWidth: true,
		sortable: false,
		multiSort: false,
		columns : [
					{key : "total", label : "합계", width: 100, align : "center"},
		          ],
		});
	in0301SubList = new ax5.ui.grid({
		target : $('#in0301SubList'),
		//fixedWidth: true,
		sortable: true,
		multiSort: true,
		columns : [
					{key : "userNm", label : "담당자", width: 100, align : "center", sortable: true , sortSeq: "" },
		          ],
		});

	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date

}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_IN0301List.bind(in0301List);
	ds_IN0301TotalList.bind(in0301TotalList);
	ds_IN0301SubList.bind(in0301SubList);

	ds_feqGrd.bind($("#feqGrd")[0], {val: "code", text: "value"});

}

/**
 * @class When Form Onload - Element/Component Event Init.
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetEventListener() {
	//점검일정마스터  그리드 이벤트
	in0301List.setEvents({
		body: {
			onDblClick: function (obj) {
                if(obj.colIndex > 5){
                   f_openMonthpopup(
                	   obj.item.chkNo,
                	   obj.column.key
                   );
                }
                if(obj.column.key == "eqNo"){
                	f_openCycleUpdate(
                		obj.item.chkNo
                	   , obj.item.cycleCd
                	   , obj.item.cycleTp
                	   , obj.item.dayWeek
                	   , obj.item.chkStdMd
                	   , obj.item.chkRevNo
                	   , gv_userId
                	);

                }
			}
			,onRowChanged : function (obj) {
				cf_RetrieveIN0301Total();
				cf_RetrieveIN0301Sub();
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

	$("#feqNoBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			eqNo : $("#feqNo").val()
		  , revNo : gv_revNo
		  , treeOrgCd : gv_treeOrgCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
        	$("#feqNoDesc").val(data["eqNm"]);
		});
	});

	$("#feqNo").on("keyup", function(){
        if ($("#feqNo").val() === "") {
            $("#feqNoDesc").val("");
        }
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveIN0301();
	});

	$("#createRowSave").click(function(){
		cf_CreateRowSave();
	});

	$("#moveDayMinus").click(function(){
		cf_MoveDayMinus();
	});

	$("#moveDayPlus").click(function(){
		cf_MoveDayPlus();
	});

	gf_ContextMenu(in0301List, "점검일정 생성") ;

}

function f_openMonthpopup(chkNo, atclYmd){
	atclYmd = atclYmd.substring(1,7);
	var startDate = $("#fStartDate").val().replace("-", "");
	var endDate = $("#fEndDate").val().replace("-", "");

	var actlYmdStart = atclYmd + "01";
	var actlYmdEnd = atclYmd + "31";

	if (startDate.substring(0.6) == atclYmd){
		actlYmdStart = startDate;
	}

	if (endDate.substring(0.6) == atclYmd){
		actlYmdEnd = endDate;
	}

	event.preventDefault();

	var sYear = actlYmdStart.substring(0,4);
	var sMonth = actlYmdStart.substring(4,6);
	var sDay = actlYmdStart.substring(6,8);
	actlYmdStart = sYear+"-"+sMonth+"-"+sDay;

	var eYear = actlYmdEnd.substring(0,4);
	var eMonth = actlYmdEnd.substring(4,6);
	var eDay = actlYmdEnd.substring(6,8);
	actlYmdEnd = eYear+"-"+eMonth+"-"+eDay;
	var datas = {
		chkNo : chkNo,
		companyCd : gv_companyCd,
		actlYmdStart : actlYmdStart,
		actlYmdEnd : actlYmdEnd
	};
	var newWin = gf_PostOpen("/pw/jsp/common/popup/actlYmdListPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=600,height=440", datas, false, true, function(data){
		cf_FindPopUpData(chkNo);
	});
}

function f_openCycleUpdate(chkNo, cycleCd, cycleTp, dayWeek, chkStdMd, chkRevNo, userId){

	var datas = {
		 chkNo : chkNo
	   , cycleCd : cycleCd
	   , cycleTp : cycleTp
	   , dayWeek : dayWeek
	   , chkStdMd : chkStdMd
	   , chkRevNo : chkRevNo
	   , loginId : userId
	   , companyCd : gv_companyCd
	};
	var newWin = gf_PostOpen("/pw/jsp/common/popup/cycleUpdatePop.jsp", "cycleUpdatePop", "toolbar=no,scrollbars=no,width=600,height=650", datas, false, true, function(data){
		cf_RetrieveIN0301();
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

    gf_GetCommCds("CHECK_TYPE", ds_ChkTp, function () {
    	ds_ChkTp.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("PERIOD_TYPE", ds_fCycleTp, function () {
    	ds_fCycleTp.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("EQ_GRD",  ds_feqGrd);
    $("#feqGrd").multipleSelect({width: 200});

    var today = new Date();
    var date1 = new Date(today.setFullYear(today.getFullYear(),0,1));

    var date2 = new Date(today.setFullYear(today.getFullYear(),12,0));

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
    	in0301List.addColumn({key: "A"+String(year)+String(month<10?"0"+month:month), label: String(year)+String(month<10?"0"+month:month), sortable: true , sortSeq: "" });

    	if(month==12){
    		year++;
    		month=0;
    	}
    };


	cf_RetrieveIN0301();
}

function cf_RetrieveIN0301() {
	if($("#fStartDate").val() == "" ) {
		gf_ToastMsg('점검 시작일을 입력하세요.', 'danger', 'N') ;
		return true;
	}

	if($("#fEndDate").val() == "" ) {
		gf_ToastMsg('점검 종료일을 입력하세요.', 'danger', 'N') ;
		return true;
	}
	var childYn = "";

    if ($("#fchildYn").prop("checked")) {
    	childYn = "Y";
    } else {
    	childYn = "N";
    }
    var feqGrd = gf_MultiSelectParam($("#feqGrd").val());

	var params = {
	    revNo : gv_revNo,
	    companyCd : gv_companyCd,
		fStartDate : $("#fStartDate").val(),
		fEndDate   : $("#fEndDate").val(),
		fchkNo     : $("#fchkNo").val(),
		feqGrd      : feqGrd,
		fchildYn   : childYn
	}

	gf_Transaction("RETRIEVE_IN0301", "/pw/in/retrieveIN0301.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveIN0301Total() {
	if($("#fStartDate").val() == "" ) {
		gf_ToastMsg('점검 시작일을 입력하세요.', 'danger', 'N') ;
		return true;
	}

	if($("#fEndDate").val() == "" ) {
		gf_ToastMsg('점검 종료일을 입력하세요.', 'danger', 'N') ;
		return true;
	}
	var childYn = "";

    if ($("#fchildYn").prop("checked")) {
    	childYn = "Y";
    } else {
    	childYn = "N";
    }

    var feqGrd = gf_MultiSelectParam($("#feqGrd").val());


	var params = {
	    revNo : gv_revNo,
	    companyCd : gv_companyCd,
		fStartDate : $("#fStartDate").val(),
		fEndDate   : $("#fEndDate").val(),
		fchkNo     : $("#fchkNo").val(),
		feqGrd      : feqGrd,
		fchildYn   : childYn
	}

	gf_Transaction("RETRIEVE_IN0301_TOTAL", "/pw/in/retrieveIN0301Total.xpl", params, {}, "f_Callback", true);
}
function cf_RetrieveIN0301Sub() {
	if($("#fStartDate").val() == "" ) {
		gf_ToastMsg('점검 시작일을 입력하세요.', 'danger', 'N') ;
		return true;
	}

	if($("#fEndDate").val() == "" ) {
		gf_ToastMsg('점검 종료일을 입력하세요.', 'danger', 'N') ;
		return true;
	}
	var childYn = "";

    if ($("#fchildYn").prop("checked")) {
    	childYn = "Y";
    } else {
    	childYn = "N";
    }

    var feqGrd = gf_MultiSelectParam($("#feqGrd").val());


	var params = {
	    revNo : gv_revNo,
	    companyCd : gv_companyCd,
		fStartDate : $("#fStartDate").val(),
		fEndDate   : $("#fEndDate").val(),
		fchkNo     : $("#fchkNo").val(),
		feqGrd     : feqGrd,
		fchildYn   : childYn
	}

	gf_Transaction("RETRIEVE_IN0301_SUB", "/pw/in/retrieveIN0301Sub.xpl", params, {}, "f_Callback", true);
}

function cf_MoveDayMinus(){
	var selectRows = ds_IN0301List.getSelectedRows();
	var moveDaysCond = "CONVERT(VARCHAR,DATEADD(dd, -" + $("#moveDays").val() + ", ACTL_YMD),23)" ;		//UPDATE용 sql문

	if(selectRows.length === 0){
		gf_ToastMsg('bqs.inf.noSelectData', 'danger', 'N') ;
	} else {
		for(var i = 0; i < selectRows.length; i++){
	    	var row =  selectRows[i];

		    var chkNo = ds_IN0301List.get(row,"chkNo");

	        var params = {
	                revNo : gv_revNo,
	                companyCd : gv_companyCd,
	        	    chkNo      : chkNo,
	        		fStartDate : $("#fStartDate").val(),
	        		fEndDate   : $("#fEndDate").val(),
	        		moveDays   : moveDaysCond
			    };
            gf_Transaction("MOVE_DAY_MINUS", "/pw/in/moveDayMinusIN0301.xpl", params, {}, "f_Callback", true);

	    }
	}
}

function cf_MoveDayPlus(){
	var selectRows = ds_IN0301List.getSelectedRows();
	var moveDaysCond = "CONVERT(VARCHAR,DATEADD(dd, " + $("#moveDays").val() + ", ACTL_YMD),23)" ;

	if(selectRows.length === 0){
		gf_ToastMsg('bqs.inf.noSelectData', 'danger', 'N') ;
	} else {
		for(var i = 0; i < selectRows.length; i++){
	    	var row =  selectRows[i];

		    var chkNo = ds_IN0301List.get(row,"chkNo");

	        var params = {
	                revNo : gv_revNo,
	                companyCd  : gv_companyCd,
	        		chkNo      : chkNo,
	        		fStartDate : $("#fStartDate").val(),
	        		fEndDate   : $("#fEndDate").val(),
	        		moveDays   : moveDaysCond
			    };
            gf_Transaction("MOVE_DAY_PLUS", "/pw/in/moveDayPlusIN0301.xpl", params, {}, "f_Callback", true);

	    }
	}
}

function cf_FindPopUpData(chkNo){
	var params = {
	  revNo : gv_revNo,
	  companyCd : gv_companyCd,
	  fchkNo : chkNo,
	  fStartDate : gf_str2Date2(gOldStartDate.replace("-", "")),
	  fEndDate : gf_str2Date2(gOldEndDate.replace("-", ""))
  	};

   gf_Transaction("RETRIEVE_IN0301_POPUP", "/pw/in/retrieveIN0301.xpl", params, {}, "f_Callback", true);
}

function cf_CreateRowSave(){
	var selectRows = ds_IN0301List.getSelectedRows();
	var chkNoArr = [];
	var rowCnt = 0;
	var chkNoS = "";
	var today = new Date();
	var date1 = new Date(today.setFullYear(today.getFullYear(),0,1));
	var date2 = new Date(today.setFullYear(today.getFullYear(),12,0));
	var startDate = ax5.util.date(date1,{ return:'yyyy-MM-dd'}) ;
	var endDate = ax5.util.date(date2,{ return:'yyyy-MM-dd'}) ;
	var year = today.getFullYear();

	for(var i = 0; i < selectRows.length; i++){
    	var row =  selectRows[i];
    	chkNoArr[i] = ds_IN0301List.get(row,"chkNo");
    }
	if(selectRows.length === 0){
		rowCnt = ds_IN0301List.size();
	} else {
		rowCnt = selectRows.length ;
		chkNoS = gf_MultiSelectParam(chkNoArr);
	}
	if (confirm(rowCnt + '건의 일정을 생성 하시겠습니까?')) {
		var childYn = "";

	   	if ($("#fchildYn").prop("checked")) {
	   		childYn = "Y";
	   	} else {
	    	childYn = "N";
	    }

		var params = {
			companyCd  : gv_companyCd,
			fStartDate : startDate,
			fEndDate   : endDate,
			fchildYn   : childYn,
			chkNoS     : chkNoS,
			targetYear : year
		}

		gf_Transaction("RETRIEVE_IN0301_CREATE", "/pw/in/createScheduleList.xpl", params, {}, "f_Callback", true);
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
	case "RETRIEVE_IN0301":
		var newStartDate = $("#fStartDate").val().replace("-", "");
		var newEndDate = $("#fEndDate").val().replace("-", "");

		//기존에 점검일자랑 현재 점검일자가 다른경우 기존에 생성된 컬럼을 지우고 다시 생성
		if ( gOldStartDate != newStartDate || gOldEndDate != newEndDate){
			var startYear = parseInt(gOldStartDate.substring(0, 4));
			var startMonth = parseInt(gOldStartDate.substring(4, 6));

	        var endYear = parseInt(gOldEndDate.substring(0, 4));
	        var endMonth = parseInt(gOldEndDate.substring(4, 6));
	        for(year=startYear, month=startMonth; (year==endYear && month<=endMonth) || (year<endYear) ; month++){
	        	in0301List.removeColumn();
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
	        	in0301List.addColumn({key: "A"+String(year)+String(month<10?"0"+month:month), label: String(year)+String(month<10?"0"+month:month), align : "center"});

	        	if(month==12){
	        		year++;
	        		month=0;
	        	}
	        }

	        gOldStartDate = newStartDate;
	        gOldEndDate = newEndDate;
		}

		ds_IN0301List.setAllData(resultData.ds_IN0301List);
  		gf_SetSort(in0301List) ;
        if (ds_IN0301List.size() > 0) {
        	ds_IN0301List.setPosition(0);
        }

		break;

	case "RETRIEVE_IN0301_TOTAL":
		ds_IN0301TotalList.setAllData(resultData.ds_IN0301TotalList);
		var newStartDate = $("#fStartDate").val().replace("-", "");
		var newEndDate = $("#fEndDate").val().replace("-", "");

		//기존에 점검일자랑 현재 점검일자가 다른경우 기존에 생성된 컬럼을 지우고 다시 생성
		var startYear = parseInt(gOldStartDate.substring(0, 4));
		var startMonth = parseInt(gOldStartDate.substring(4, 6));

        var endYear = parseInt(gOldEndDate.substring(0, 4));
        var endMonth = parseInt(gOldEndDate.substring(4, 6));
        var orginColumsLen = in0301TotalList.columns.length;
        for(var i = 1; i < orginColumsLen; i++) {
        	in0301TotalList.removeColumn(1);
        }

		var startYear = parseInt(newStartDate.substring(0, 4));
		var startMonth = parseInt(newStartDate.substring(4, 6));

        var endYear = parseInt(newEndDate.substring(0, 4));
        var endMonth = parseInt(newEndDate.substring(4, 6));

        for(year=startYear, month=startMonth; (year==endYear && month<=endMonth) || (year<endYear) ; month++)
        {
        	in0301TotalList.addColumn({key: "A"+String(year)+String(month<10?"0"+month:month), label: String(year)+String(month<10?"0"+month:month), align : "center"});

        	if(month==12){
        		year++;
        		month=0;
        	}
        }

        gOldStartDate = newStartDate;
        gOldEndDate = newEndDate;

  		gf_SetSort(in0301TotalList) ;
        if (ds_IN0301TotalList.size() > 0) {
        	ds_IN0301TotalList.setPosition(0);
        }

		break;
	case "RETRIEVE_IN0301_SUB":
		ds_IN0301SubList.setAllData(resultData.ds_IN0301SubList);
		var newStartDate = $("#fStartDate").val().replace("-", "");
		var newEndDate = $("#fEndDate").val().replace("-", "");

		//기존에 점검일자랑 현재 점검일자가 다른경우 기존에 생성된 컬럼을 지우고 다시 생성
		var startYear = parseInt(gOldStartDate.substring(0, 4));
		var startMonth = parseInt(gOldStartDate.substring(4, 6));

        var endYear = parseInt(gOldEndDate.substring(0, 4));
        var endMonth = parseInt(gOldEndDate.substring(4, 6));
        var orginColumsLen = in0301SubList.columns.length;
        for(var i = 1; i < orginColumsLen; i++) {
        	in0301SubList.removeColumn(1);
        }

		var startYear = parseInt(newStartDate.substring(0, 4));
		var startMonth = parseInt(newStartDate.substring(4, 6));

        var endYear = parseInt(newEndDate.substring(0, 4));
        var endMonth = parseInt(newEndDate.substring(4, 6));

        for(year=startYear, month=startMonth; (year==endYear && month<=endMonth) || (year<endYear) ; month++)
        {
        	in0301SubList.addColumn({key: "A"+String(year)+String(month<10?"0"+month:month), label: String(year)+String(month<10?"0"+month:month), align : "center"});

        	if(month==12){
        		year++;
        		month=0;
        	}
        }

        for(var j = 0; j < ds_IN0301SubList.size(); j++) {
        	var cntSum = 0;
        	for(year=startYear, month=startMonth; (year==endYear && month<=endMonth) || (year<endYear) ; month++) {
        		cntSum = cntSum+ds_IN0301SubList.get(j,"A"+String(year)+String(month<10?"0"+month:month))
        		if(month==12){
	        		year++;
	        		month=0;
	        	}
        	}
        	ds_IN0301SubList.set(j,"cntSum",cntSum);
        }

        in0301SubList.addColumn({key: "cntSum", label: "합계", align : "center"});



        gOldStartDate = newStartDate;
        gOldEndDate = newEndDate;

  		gf_SetSort(in0301SubList) ;
        if (ds_IN0301SubList.size() > 0) {
        	ds_IN0301SubList.setPosition(0);
        }

		break;
	case "RETRIEVE_IN0301_POPUP":
		ds_IN0301ListTemp.setAllData(resultData.ds_IN0301List);
		var row = ds_IN0301List.find("chkNo", ds_IN0301ListTemp.get(0, "chkNo"));
		for (var i= 6 ; i < in0301List.columns["length"]; i++){
			ds_IN0301List.set(row, in0301List.columns[i].key, ds_IN0301ListTemp.get(0, in0301List.columns[i].key));
		}
		in0301List.repaint();

		break;
	case "RETRIEVE_IN0301_CREATE":
/*		ds_IN0301ListTemp.setAllData(resultData.ds_IN0301List);
		var row = ds_IN0301List.find("chkNo", ds_IN0301ListTemp.get(0, "chkNo"));
		for (var i= 6 ; i < in0301List.columns["length"]; i++){
			ds_IN0301List.set(row, in0301List.columns[i].key, ds_IN0301ListTemp.get(0, in0301List.columns[i].key));
		}
*/
		cf_RetrieveIN0301() ;
//		in0301List.repaint();
		break;
	case "MOVE_DAY_MINUS":
		gf_ToastMsg('bqs.suc.update', 'danger', 'N') ;
		cf_RetrieveIN0301();
		break;
	case "MOVE_DAY_PLUS":
		gf_ToastMsg('bqs.suc.update', 'danger', 'N') ;
		cf_RetrieveIN0301();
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
	ds_IN0301List.saveRow();
	if (ds_IN0301List.isUpdate() ){
		return gf_ToastMsg('gw.cfm.tabClosed', 'danger', 'Y') ;
	}
}

