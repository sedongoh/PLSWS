/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_PM0201List = new DataSet([ "tid", "thingId", "thingNm", "thingValue", "thingSts", "thingUseDiv", "eqNo", "eqNm", "dataCycle", "eventTime" ]);

var ds_ThingUseDiv = new DataSet([ "code", "value" ]); // THING구분
var ds_ThingSts = new DataSet([ "code", "value" ]); // THING상태

var newDate = new Date();
/* Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;

var CdRowNum = 0 ;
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

	pm0201List = new ax5.ui.grid({
		target : $('#pm0201List'),
		fixedWidth : false,
		columns : [{}]
	});

	pm0201List = eval(gf_EnvGrid(pm0201List));

    $('#fStartDate').ax5picker({direction: "top", content: {type: 'date'}});
    $('#fEndDate').ax5picker({direction: "top", content: {type: 'date'}});
	//picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date

}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_PM0201List.bind(pm0201List);

}

/**
 * @class When Form Onload - Element/Component Event Init.
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetEventListener() {
	$("#searchForm").on("submit", function() {
		return false;
	}).delegate("input", "keypress", function(e) {
		code = e.keyCode ? e.keyCode : e.which;
		if (code.toString() == 13)
			$("#formRetrieve").trigger("click");
	});


	// 점검항목작성 그리드 이벤트
	pm0201List.setEvents({
		body : {

		}
	});

	$("#feqNoBtn").on("click", function(event) {
		event.preventDefault();
		var datas = {
			 eqNo : $("#feqNo").val()
		   , revNo : gv_revNo
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
			$("#feqNoDesc").val(data["eqNm"]);
		});
	});

	$("#feqNo").on("keyup", function() {
		if ($("#feqNo").val() === "") {
			$("#feqNoDesc").val("");
		}
	});

	$("#formRetrieve").click(function() {
		cf_RetrievePM0201List();
	});

	$('#fStartTime, #fEndTime').mouseleave(function() {
		if(this.value == '') {
			this.value = '00:00:00';
		}
	});

	// 엑셀 다운로드
	gf_ContextMenu(pm0201List, "자료전송내역");

}

/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {
	var CONST_FILTER_FIRST_OPTION = {
		code : "",
		value : ""
	};
	var CONST_FILTER_EMPTY = {
		code : "",
		value : ""
	};

	gf_GetCommCds("THING_USE_DIV" , ds_ThingUseDiv);

	gf_GetCommCds("THING_STS", ds_ThingSts);

    var date1 = new Date();
	date1.setDate(date1.getDate() - 7);

	$("#fStartDate").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));
	$("#fEndDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

	$("#startTimeGrp").datetimepicker({
        format: 'HH:mm:ss'
    });

	$("#endTimeGrp").datetimepicker({
        format: 'HH:mm:ss'
    });

	if ( v_ThingId != '' ){
		$("#fStartDate").val(v_StartDate);
		$("#fEndDate").val(v_EndDate);
		$("#fStartTime").val(v_StartTime);
		$("#fEndTime").val(v_EndTime);
		cf_RetrievePM0201List();
	}

}


function cf_RetrievePM0201List() {

	var params = {
			revNo : gv_revNo,
			thingId    : v_ThingId,
			fStartDate : $("#fStartDate").val() + ' ' + $("#fStartTime").val(),
			fEndDate   : $("#fEndDate").val() + ' ' + $("#fEndTime").val(),
			feqNo      : $("#feqNo").val(),
			fthingNm   : $("#fthingNm").val()
	};

	gf_Transaction("RETRIEVE_PM0201", "/pw/pm/retrievePM0201.xpl", params, {}, "f_Callback", true);
}


/**
 * @class Transaction Callback Function
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function f_Callback(strSvcId, resultData) {
	if (!gf_ChkTransaction(strSvcId, resultData, true)) {
		return;
	}

	switch (strSvcId) {
	case "RETRIEVE_PM0201":
		ds_PM0201List.setAllData(resultData.ds_PM0201List);
		gf_SetSort(pm0201List);
		if (ds_PM0201List.size() > 0) {
			ds_PM0201List.setPosition(0);
		}

		break;
	default:
		break;
	}
}

// Grid환경설정후 Call Back
function cf_GridReSet() {
	location.reload(); // 적용후 프레임 새로고침
}

/**
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	if (ds_PM0201List.isUpdate()) {
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}
