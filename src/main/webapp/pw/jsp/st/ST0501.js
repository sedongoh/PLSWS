var ds_ST0501List = new DataSet([ "chartCd", "chartNm", "pub", "comp", "undecided", "canceled", "comrate" ]);
var ds_ST0501SubList = new DataSet(["companyCd", "woNo", "woNm", "woTp", "woSts", "reqOrgNm", "reqYmd", "planOrgNm","orgNm",
	"reqUserNm","planUserNm","workUserNm", "eqNo", "eqNm", "planStartYmd", "planEndYmd",
	"startYmd", "endYmd", "reqNo", "eqNo" ]);

var ds_ST0501ListChart = new DataSet([ "chartNm", "comp", "undecided", "canceled" ]);
var ds_LineCd = new DataSet(["code", "value"]);

var whereCon;

/* Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var v_ExCol = 'P';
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
	// 점검마스터 작성
	st0501List = new ax5.ui.grid({
		target : $('#st0501List'),
		fixedWidth : false,
		columns : [
		{label: "구분", align : "center",
	           columns : [{ key : "chartCd", label : "코드", width : 100, align : "center"},
                   { key : "chartNm", label : "명칭", width : 150, align : "center" }]
		}, {label: "계", align : "center",
	           columns : [{ key : "pub", label : "발행", width : 80, align : "center" },
	                      { key : "comp", label : "완료", width : 80, align : "center" },
	                      { key : "undecided", label : "미결", width : 80, align : "center" },
	                      { key : "canceled", label : "취소", width : 80, align : "center" },
	                      { key : "comrate", label : "처리율(%)", width : 100, align : "center" }]
		}]
	});

	st0501SubList = new ax5.ui.grid({
		target : $('#st0501SubList'),
		fixedWidth : false,
		columns : [ {key : "woNo", label : "W/O No", width: 80, align : "center" },
                    {key : "woNm", label : "작업명", width: 180, align : "center"},
                    {key : "woTp", label : "작업구분", width: 100, align : "center" },
                    {key : "woSts", label : "작업상태", width: 100, align : "center" },
                    {key : "reqOrgNm", label : "요청부서", width: 100, align : "center" },
                    {key : "reqYmd", label : "요청일자", width: 100, align : "center"},
                    {key : "planOrgNm", label : "계획부서", width: 80, align : "center"},
                    {key : "orgNm", label : "작업부서", width: 80, align : "center"},
                    {key : "reqUserNm", label : "요청자", width: 90, align : "cneter"},
                    {key : "planUserNm", label : "계획자", width: 90, align : "cneter"},
                    {key : "workUserNm", label : "작업담당", width: 90, align : "center"},
                    {key : "eqNo", label : "설비번호", width: 90, align : "center"},
                    {key : "eqNm", label : "설비명", width: 100, align : "center"},
                    {key : "planStartYmd", label : "계획작업기간", width: 100, align : "center"},
                    {key : "planEndYmd", label : "계획작업기간", width: 100, align : "center"},
                    {key : "startYmd", label : "작업기간", width: 100, align : "center"},
                    {key : "endYmd", label : "작업기간", width: 100, align : "center"},
                    {key : "reqNo", label : "Req.No", width: 100, align : "center"}
         ]});

	st0501SubList = eval(gf_EnvGrid(st0501SubList)) ;

//	$('#fStartDate').ax5picker({direction: "top", content: {type: 'date'}});
//	$('#fEndDate').ax5picker({direction: "top", content: {type: 'date'}});
	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date
}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_ST0501List.bind(st0501List);
	ds_ST0501SubList.bind(st0501SubList);
	ds_LineCd.bind($("select[name=flineCd]")[0], {val: "code", text: "value"});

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
	st0501List.setEvents({
	   body : {
			// Row 변경시 이벤트
			onRowChanged : function(obj) {

			},
	    	onDblClick : function(obj){
                colIndex = obj.colIndex ;
                rowIndex = obj.dindex ;
             },
             onClick: function(obj){
            	 if (obj.value !== 0) {
            		 var fstatus = "";
            		 if(obj.colIndex == 3) {
            			 fstatus = "comp";
            		 } else if(obj.colIndex == 4) {
            			 fstatus = "undecided";
            		 } else if(obj.colIndex == 5) {
            			 fstatus = "canceled";
            		 } else {
            			 fstatus = "";
            		 }
            		 var fStartDate = $("#fStartDate").val();
            		 var fEndDate = $("#fEndDate").val();

            		 var chartCd = obj.item.chartCd;
            		 if(obj.item.chartCd == "계") {
            			 chartCd = "";
            		 }

                     var params = {
        	                revNo : gv_revNo,
        	                companyCd : gv_companyCd,
                     	    fStartDate : fStartDate,
                     	    fEndDate   : fEndDate,
                     	    fstatus    : fstatus,
                     	    chartCd    : chartCd,
                     	    fcon       : $("input:radio[name=fcon]:checked").val()
                         };

                     gf_Transaction("RETRIEVE_ST0501_LIST_SUB", "/pw/st/retrieveST0501SubList.xpl", params, {}, "f_Callback", true);
             	} else {
             		ds_ST0501SubList.clear();
             	}
         	 }
 	   }
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveST0501Chart();
		cf_retrieveST0501();
	});

	$("input:radio[name=fcon]").click(function(event) {
		cf_ChkCon();
	});


	gf_ContextMenu(st0501List, "작업오더 진행현황");
	gf_ContextMenu(st0501SubList, "작업오더 진행현황");

}

/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {
    var date1 = new Date();
	date1.setDate(date1.getDate() - 30);

	$("#fStartDate").val(ax5.util.date(new Date(),{ add:{d:-30}, return:'yyyy-MM-dd'}));
	$("#fEndDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

	ajax(CONST.LINE, {}, function (_data) {
        var _dataResult = _data["ds_LineCd"];
        _dataResult.forEach(function (obj) {
        	ds_LineCd.add(obj);
        });
		$("#flineCd").multipleSelect({width: 350});
    });
    $("#flineCd").val("");
	$("#flineCd").multipleSelect({width: 350});
}

function cf_RetrieveST0501Chart() {
	var flineCd = gf_MultiSelectParam($("#flineCd").val());

	var params = {
        	revNo : gv_revNo,
        	companyCd : gv_companyCd,
			fStartDate : $("#fStartDate").val(),
			fEndDate   : $("#fEndDate").val(),
			fcon       : $("input:radio[name=fcon]:checked").val(),
			flineCd   : flineCd
		};

	gf_Transaction("RETRIEVE_ST0501_CHART_LIST", "/pw/st/retrieveST0501Chart.xpl", params, {}, "f_Callback", true);
}

function cf_retrieveST0501() {
	var flineCd = gf_MultiSelectParam($("#flineCd").val());
	var params = {
        	revNo : gv_revNo,
        	companyCd : gv_companyCd,
			fStartDate : $("#fStartDate").val(),
			fEndDate   : $("#fEndDate").val(),
			fcon       : $("input:radio[name=fcon]:checked").val(),
			flineCd   : flineCd
		};

	gf_Transaction("RETRIEVE_ST0501_LIST", "/pw/st/retrieveST0501List.xpl", params, {}, "f_Callback", true);
}

function cf_ChkCon() {
	if ($("input:radio[name=fcon]:checked").val() == "A") {
		$("#lineDiv").hide();
	} else if($("input:radio[name=fcon]:checked").val() == "B") {
		$("#lineDiv").hide();
	} else if($("input:radio[name=fcon]:checked").val() == "C") {
		$("#lineDiv").show();
	}
	cf_RetrieveST0501Chart();
	cf_retrieveST0501();
}

function cf_makeChartGrid(categoryList, seriesVal){
	chartGrid = new Highcharts.Chart({
		chart : {
			renderTo : 'chartGrid',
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
			},
			series : {
				pointWidth : 40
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
	case "RETRIEVE_ST0501_LIST":
		ds_ST0501SubList.clear();
		ds_ST0501List.setAllData(resultData.ds_ST0501List);
		break;
	case "RETRIEVE_ST0501_LIST_SUB":
		ds_ST0501SubList.setAllData(resultData.ds_ST0501SubList);
		break;
	case "RETRIEVE_ST0501_CHART_LIST":
		var _dataResult = resultData["ds_ST0501ListChart"];
		var categoryList = [];
		var seriesVal = [];

		var comp = [];
		var undecided = [];
		var canceled = [];

		if (_dataResult) {
		       _dataResult.forEach(function(obj) {

			   categoryList.push(obj.chartNm);

			   comp.push(parseInt(obj.comp));
			   undecided.push(parseInt(obj.undecided));
			   canceled.push(parseInt(obj.canceled));
	       });
		} else {
		   gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		}

		seriesVal.push({ name:'완료', data:comp });
		seriesVal.push({ name:'미결', data:undecided });
		seriesVal.push({ name:'취소', data:canceled });

		cf_makeChartGrid(categoryList, seriesVal);
		break;
	default:
		break;
	}
}

function cf_PasteData() {
	// 변수 : DataSet, onClick : rowIndex, colIndex
	gf_PasteData(ds_ST0501List, rowIndex, colIndex);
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
	//ds_ST0501List.saveRow();
	if ( ds_ST0501List.isUpdate() ) {
		return gf_ConfirmMsg("bqs.cfm.tabClosed");
	}
}
