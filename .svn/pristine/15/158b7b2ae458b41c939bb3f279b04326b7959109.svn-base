var ds_ST1401List1 = new DataSet([ "workUserNm", "emCnt", "bmCnt", "pmCnt", "cmCnt", "gmCnt", "totalCnt", "workMinuteDiff", "userCost", "workHour", "workRate" ]);
var ds_ST1401List2 = new DataSet([ "weekend", "emCnt", "bmCnt", "cmCnt", "pmCnt", "totalCnt" ]);

var ds_ST1401Chart3 = new DataSet([ "hour", "emCnt", "bmCnt", "cmCnt", "pmCnt", "totalCnt" ]);
var ds_ST1401List3 = new DataSet([ "woTp", "hour07", "hour08", "hour09", "hour10", "hour11", "hour12", "hour13", "hour14", "hour15", "hour16", "hour17"
                     , "hour18", "hour19", "hour20", "hour21", "hour22", "hour23", "hour00", "hour01", "hour02", "hour03", "hour04", "hour05", "hour06", "totalCnt" ]);
var ds_WoTp = new DataSet(["code", "value"]);

/* Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var rowIndex = 0, colIndex = 0;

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
   cf_ChkCon();
}

/**
 * @class When Form Onload - Component Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_SetComponents() {
	// 담당자볍 W/O 현황 리스트
	st1401List1 = new ax5.ui.grid({
		target : $('#st1401List1'),
		fixedWidth : false,
		columns : [
			{key: "workUserNm", label: "구분", width: 100, align: "center", sortable: true , sortSeq: "" },
			{key: "emCnt", label: "긴급보전(EM)", width: 150, align: "right", sortable: true , sortSeq: "" },
			{key: "bmCnt", label: "사후보전(BM)", width: 150, align: "right", sortable: true , sortSeq: "" },
			{key: "pmCnt", label: "계획보전(PM)", width: 150, align: "right", sortable: true , sortSeq: "" },
			{key: "cmCnt", label: "개조/개선(CM)", width: 150, align: "right", sortable: true , sortSeq: "" },
			{key: "gmCnt", label: "일반작업(GM)", width: 150, align: "right", sortable: true , sortSeq: "" },
			{key: "totalCnt", label: "총 건수", width: 100, align: "right", sortable: true , sortSeq: "" },
			{key: "workMinuteDiff", label: "작업시간(M)", width: 150, align: "right", sortable: true , sortSeq: "" },
			{key: "userCost", label: "인건비", width: 100, formatter: "money", align: "right", sortable: true , sortSeq: "" },
			{key: "workHour", label: "근무시간(H)", width: 150, align: "right", sortable: true , sortSeq: "" },
			{key: "workRate", label: "1인당작업율(%)", width: 150, align: "right", sortable: true , sortSeq: "" }
		],
		footSum: [
                [
                    {label: "합계", colspan: 1, align: "center"},
                    {key: "emCnt", collector: "sum", formatter: "money", align: "right"},
                    {key: "bmCnt", collector: "sum", formatter: "money", align: "right"},
                    {key: "pmCnt", collector: "sum", formatter: "money", align: "right"},
                    {key: "cmCnt", collector: "sum", formatter: "money", align: "right"},
                    {key: "gmCnt", collector: "sum", formatter: "money", align: "right"},
                    {key: "totalCnt", collector: "sum", formatter: "money", align: "right"},
                    {key: "workMinuteDiff", collector: "sum", formatter: "money", align: "right"},
                    {key: "userCost", collector: "sum", formatter: "money", align: "right"},
                    {key: "workHour", collector: "sum", formatter: "money", align: "right"}
                ]]
	});
	// 요일볍 W/O 현황 리스트
	st1401List2 = new ax5.ui.grid({
		target : $('#st1401List2'),
		fixedWidth : false,
		columns : [
			{key: "weekend", label: "구분", width: 100, align: "center", sortable: false , sortSeq: "" },
			{key: "emCnt", label: "긴급보전(EM)", width: 200, align: "right", sortable: true , sortSeq: "" },
			{key: "bmCnt", label: "사후보전(BM)", width: 200, align: "right", sortable: true , sortSeq: "" },
			{key: "pmCnt", label: "계획보전(PM)", width: 200, align: "right", sortable: true , sortSeq: "" },
			{key: "cmCnt", label: "개조/개선(CM)", width: 200, align: "right", sortable: true , sortSeq: "" },
			{key: "totalCnt", label: "합계", width: 200, align: "right", sortable: true , sortSeq: "" }
		],
		footSum: [
                [
                    {label: "합계", colspan: 1, align: "center"},
                    {key: "emCnt", collector: "sum", formatter: "money", align: "right"},
                    {key: "bmCnt", collector: "sum", formatter: "money", align: "right"},
                    {key: "pmCnt", collector: "sum", formatter: "money", align: "right"},
                    {key: "cmCnt", collector: "sum", formatter: "money", align: "right"},
                    {key: "totalCnt", collector: "sum", formatter: "money", align: "right"}
                ]]
	});
	// 시간볍 W/O 현황 리스트
	st1401List3 = new ax5.ui.grid({
		target : $('#st1401List3'),
		fixedWidth : false,
		columns : [
			{key: "woTp", label: "구분", width: 100, align: "center", sortable: false , sortSeq: "" },
			{key: "hour07", label: "07", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour08", label: "08", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour09", label: "09", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour10", label: "10", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour11", label: "11", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour12", label: "12", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour13", label: "13", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour14", label: "14", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour15", label: "15", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour16", label: "16", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour17", label: "17", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour18", label: "18", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour19", label: "19", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour20", label: "20", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour21", label: "21", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour22", label: "22", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour23", label: "23", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour00", label: "00", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour01", label: "01", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour02", label: "02", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour03", label: "03", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour04", label: "04", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour05", label: "05", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "hour06", label: "06", width: 80, align: "right", sortable: true , sortSeq: "" },
			{key: "totalCnt", label: "합계", width: 200, align: "right", sortable: true , sortSeq: "" }
		],
		footSum: [
                [
                    {label: "합계", colspan: 1, align: "center"},
                    {key: "hour07", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour08", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour09", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour10", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour11", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour12", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour13", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour14", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour15", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour16", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour17", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour18", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour19", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour20", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour21", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour22", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour23", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour00", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour01", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour02", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour03", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour04", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour05", collector: "sum", formatter: "money", align: "right"},
                    {key: "hour06", collector: "sum", formatter: "money", align: "right"},
                    {key: "totalCnt", collector: "sum", formatter: "money", align: "right"}
                ]]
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

	ds_ST1401List1.bind(st1401List1);
	ds_ST1401List2.bind(st1401List2);
	ds_ST1401List3.bind(st1401List3);

	ds_WoTp.bind($("#fWoTp")[0], {val: "code", text: "value"});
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
	st1401List2.setEvents({
	   body : {
			// Row 변경시 이벤트
			onRowChanged : function(obj) {

			}
 	   }
	});

	$("#formRetrieve").click(function() {
		cf_ChkCon();
	});

	$("input:radio[name=fcon]").click(function(event) {
		cf_ChkCon();
	});

	gf_ContextMenu(st1401List1, "담당자별 W/O 현황");
	gf_ContextMenu(st1401List2, "요일별 W/O 현황");
	gf_ContextMenu(st1401List3, "시간별 W/O 현황");

}

/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {
    var date1 = new Date();
	date1.setDate(date1.getDate() - 1);
	$("#fStartDate").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));
	$("#fEndDate").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));

	gf_GetCommCds("WO_TP",  ds_WoTp);
	$('#fWoTp').multipleSelect({width: 200});

	$("#fcon1").trigger("click");
	cf_RetrieveST1401Chart1();

}

function cf_RetrieveST1401Chart1() {
	if($("#fStartDate").val() == "" || $("#fEndDate").val() == "") {
		gf_AlertMsg("담당자별 현황 조회 시 조회기간은 필수입력 입니다");
		return;
	}
	var fWoTp = gf_MultiSelectParam($("#fWoTp").val());
	var params = {
		companyCd : gv_companyCd,
		fStartDate : $("#fStartDate").val(),
		fEndDate   : $("#fEndDate").val(),
		fWoTp     : fWoTp
	};

	gf_Transaction("RETRIEVE_ST1401_CHART_LIST1", "/pw/st/retrieveST1401Chart1.xpl", params, {}, "f_Callback", true);
}
function cf_RetrieveST1401Chart2() {
	var fWoTp = gf_MultiSelectParam($("#fWoTp").val());
	var params = {
		companyCd : gv_companyCd,
		fStartDate : $("#fStartDate").val(),
		fEndDate   : $("#fEndDate").val(),
		fWoTp     : fWoTp
	};

	gf_Transaction("RETRIEVE_ST1401_CHART_LIST2", "/pw/st/retrieveST1401Chart2.xpl", params, {}, "f_Callback", true);
}
function cf_RetrieveST1401Chart3() {
	var fWoTp = gf_MultiSelectParam($("#fWoTp").val());
	var params = {
		companyCd  : gv_companyCd,
		fStartDate : $("#fStartDate").val(),
		fEndDate   : $("#fEndDate").val(),
		fWoTp     : fWoTp
	};

	gf_Transaction("RETRIEVE_ST1401_CHART_LIST3", "/pw/st/retrieveST1401Chart3.xpl", params, {}, "f_Callback", true);
}


function cf_ChkCon() {
	if ($("input:radio[name=fcon]:checked").val() == "A") {
		cf_RetrieveST1401Chart1();
		$("#board1").show();
		$("#board2").hide();
		$("#board3").hide();
	} else if($("input:radio[name=fcon]:checked").val() == "B") {
		cf_RetrieveST1401Chart2();
		$("#board1").hide();
		$("#board2").show();
		$("#board3").hide();
	} else if($("input:radio[name=fcon]:checked").val() == "C") {
		cf_RetrieveST1401Chart3();
		$("#board1").hide();
		$("#board2").hide();
		$("#board3").show();
	}
}

// 담당자별 W/O현황 차트 그리는 함수
function cf_makeChartGrid1(categoryList, seriesVal){
	chartGrid1 = new Highcharts.Chart({
		chart : {
			renderTo : 'chartGrid1',
			type : 'column',
			height : 300,
			spacingBottom : 25
		},
		exporting: { enabled: false },
		credits : {
			enabled : false
		},
		title : {
			text : ''
		},
		xAxis: {
			categories: categoryList
		},
		yAxis : {
			min : 0,
			title : {
				text : ''
			},
			stackLabels : {
				enabled : true,
				style : {
					fontWeight : 'bold',
					color : (Highcharts.theme && Highcharts.theme.textColor)
							|| 'gray'
				}
			}
		},
		legend : {
			align : 'center',
			x : -100,
			verticalAlign : 'bottom',
			y : 30,
			floating : true,
			backgroundColor : (Highcharts.theme && Highcharts.theme.legendBackgroundColorSolid)
					|| 'white',
			borderColor : '#CCC',
			borderWidth : 1,
			shadow : false
		},
		tooltip : {
			formatter : function() {
				return '<b>' + this.x + '</b><br/>' + this.series.name
						+ ': ' + this.y + '<br/>';
			}
		},
		plotOptions : {
			column : {
				dataLabels : {
					enabled : true,
					color : (Highcharts.theme && Highcharts.theme.dataLabelsColor),
				}
			},
			series : {
				pointWidth : 10
			}
		},
		series : seriesVal
	});
}

// 요일별 W/O현황 차트 그리는 함수
function cf_makeChartGrid2(categoryList, seriesVal){
	chartGrid2 = new Highcharts.Chart({
		chart : {
			renderTo : 'chartGrid2',
			type : 'column',
			height : 300,
			spacingBottom : 25
		},
		exporting: { enabled: false },
		credits : {
			enabled : false
		},
		title : {
			text : ''
		},
		xAxis: {
			categories: categoryList
		},
		yAxis : {
			min : 0,
			title : {
				text : ''
			},
			stackLabels : {
				enabled : true,
				style : {
					fontWeight : 'bold',
					color : (Highcharts.theme && Highcharts.theme.textColor)
							|| 'gray'
				}
			}
		},
		legend : {
			align : 'center',
			x : -100,
			verticalAlign : 'bottom',
			y : 30,
			floating : true,
			backgroundColor : (Highcharts.theme && Highcharts.theme.legendBackgroundColorSolid)
					|| 'white',
			borderColor : '#CCC',
			borderWidth : 1,
			shadow : false
		},
		tooltip : {
			formatter : function() {
				return '<b>' + this.x + '</b><br/>' + this.series.name
						+ ': ' + this.y + '<br/>';
			}
		},
		plotOptions : {
			column : {
				dataLabels : {
					enabled : true,
					color : (Highcharts.theme && Highcharts.theme.dataLabelsColor),
				}
			},
			series : {
				pointWidth : 10
			}
		},
		series : seriesVal
	});
}
// 시간별 W/O현황 차트 그리는 함수
function cf_makeChartGrid3(categoryList, seriesVal){
	chartGrid3 = new Highcharts.Chart({
		chart : {
			renderTo : 'chartGrid3',
			type : 'column',
			height : 300,
			spacingBottom : 25
		},
		exporting: { enabled: false },
		credits : {
			enabled : false
		},
		title : {
			text : ''
		},
		xAxis: {
			 categories: categoryList
		},
		yAxis : {
			min : 0,
			title : {
				text : ''
			},
			stackLabels : {
				enabled : true,
				style : {
					fontWeight : 'bold',
					color : (Highcharts.theme && Highcharts.theme.textColor)
							|| 'gray'
				}
			}
		},
		legend : {
			align : 'center',
			x : -100,
			verticalAlign : 'bottom',
			y : 30,
			floating : true,
			backgroundColor : (Highcharts.theme && Highcharts.theme.legendBackgroundColorSolid)
					|| 'white',
			borderColor : '#CCC',
			borderWidth : 1,
			shadow : false
		},
		tooltip : {
			formatter : function() {
				return '<b>' + this.x + '시</b><br/>' + this.series.name
						+ ': ' + this.y + '<br/>' + 'Total: '
						+ this.point.stackTotal;
			}
		},
		plotOptions : {
			column : {
				stacking : 'normal',
				dataLabels : {
					enabled : true,
					color : (Highcharts.theme && Highcharts.theme.dataLabelsColor)

				}
			}
		},
		series : seriesVal
	});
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
	case "RETRIEVE_ST1401_CHART_LIST1":
		ds_ST1401List1.setAllData(resultData.ds_ST1401ListChart1);
		var _dataResult = resultData["ds_ST1401ListChart1"];
		var categoryList = [];
		var seriesVal = [];

		var emCount = [];
		var bmCount = [];
		var pmCount = [];
		var cmCount = [];
		var gmCount = [];
		if (_dataResult) {
	       _dataResult.forEach(function(obj) {

		   categoryList.push(obj.workUserNm);

		   emCount.push(parseInt(obj.emCnt));
		   bmCount.push(parseInt(obj.bmCnt));
		   pmCount.push(parseInt(obj.pmCnt));
		   cmCount.push(parseInt(obj.cmCnt));
		   gmCount.push(parseInt(obj.gmCnt));
		   });
		}

		seriesVal.push({ name:'긴급보전(EM)', data:emCount });
		seriesVal.push({ name:'사후보전(BM)', data:bmCount });
		seriesVal.push({ name:'계획보전(PM)', data:pmCount });
		seriesVal.push({ name:'개조/개선(CM)', data:cmCount });
		seriesVal.push({ name:'일반작업', data:gmCount });

		cf_makeChartGrid1(categoryList, seriesVal);
		break;
	case "RETRIEVE_ST1401_CHART_LIST2":
		ds_ST1401List2.setAllData(resultData.ds_ST1401ListChart2);
		var _dataResult = resultData["ds_ST1401ListChart2"];
		var categoryList = [];
		var seriesVal = [];

		var emCount = [];
		var bmCount = [];
		var pmCount = [];
		var cmCount = [];
		if (_dataResult) {
	       _dataResult.forEach(function(obj) {

		   categoryList.push(obj.weekend);

		   emCount.push(parseInt(obj.emCnt));
		   bmCount.push(parseInt(obj.bmCnt));
		   pmCount.push(parseInt(obj.pmCnt));
		   cmCount.push(parseInt(obj.cmCnt));
		   });
		} else {
		   gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		}

		seriesVal.push({ name:'긴급보전(EM)', data:emCount });
		seriesVal.push({ name:'사후보전(BM)', data:bmCount });
		seriesVal.push({ name:'계획보전(PM)', data:pmCount });
		seriesVal.push({ name:'개조/개선(CM)', data:cmCount });

		cf_makeChartGrid2(categoryList, seriesVal);
		break;
	case "RETRIEVE_ST1401_CHART_LIST3":
		ds_ST1401Chart3.setAllData(resultData.ds_ST1401Chart3);
		ds_ST1401List3.setAllData(resultData.ds_ST1401List3);
		var _dataResult = resultData["ds_ST1401Chart3"];
		var categoryList = [];
		var seriesVal = [];

		var emCount = [];
		var bmCount = [];
		var pmCount = [];
		var cmCount = [];
		if (_dataResult) {
	       _dataResult.forEach(function(obj) {

		   categoryList.push(obj.hour);

		   emCount.push(parseInt(obj.emCnt));
		   bmCount.push(parseInt(obj.bmCnt));
		   pmCount.push(parseInt(obj.pmCnt));
		   cmCount.push(parseInt(obj.cmCnt));
		   });
		} else {
		   gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		}

		seriesVal.push({ name:'긴급보전(EM)', data:emCount });
		seriesVal.push({ name:'사후보전(BM)', data:bmCount });
		seriesVal.push({ name:'계획보전(PM)', data:pmCount });
		seriesVal.push({ name:'개조/개선(CM)', data:cmCount });

		cf_makeChartGrid3(categoryList, seriesVal);
		break;
	default:
		break;
	}
}

function cf_PasteData() {
	// 변수 : DataSet, onClick : rowIndex, colIndex
//	gf_PasteData(ds_ST1401List2, rowIndex, colIndex);
}

// Grid환경설정후 Call Back
function cf_GridReSet() {
	location.reload(); // 적용후 프레임 새로고침
}

/**
 * @class Input Data Check gf_ValChk() 함수에서 호출함 / 필수및 길이 이외의 Valildation만 체크함
 * @author
 * @since
 * @version 1.0
 */

/**
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	//ds_ST1401List2.saveRow();
	if ( ds_ST1401List2.isUpdate() ) {
		return gf_ConfirmMsg("bqs.cfm.tabClosed");
	}
}
