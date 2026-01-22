var ds_ST0101List = new DataSet([ "chartCd", "chartNm", "totalCnt" , "emCnt", "emRate", "bmCnt", "bmRate", "cmCnt", "cmRate", "pmCnt", "pmRate", "gmCnt", "gmRate"]);
var ds_ST0101SubList = new DataSet([ "eqNo", "eqNm", "reqNo", "reqNm", "woTp", "woReqSts", "reqYmd", "planOrgCd", "reqUserId", "planUserId", "woNo", "woNm" ]);

var ds_ST0101ListChart = new DataSet([ "chartNm", "emCnt", "bmCnt", "cmCnt", "pmCnt", "gmCnt" ]);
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
	st0101List = new ax5.ui.grid({
		target : $('#st0101List'),
		fixedWidth : false,
		columns : [
		{label: "구분", align : "center",
	           columns : [{ key : "chartCd", label : "코드", width : 100, align : "center"},
                   { key : "chartNm", label : "명칭", width : 150, align : "center" }]
        }, {label: "계", align : "center",
               columns : [{ key : "totalCnt", label : "건수", width : 45, align : "center" }]
	    }, {label: "EM", align : "center",
        		columns : [{ key : "emCnt", label : "건", width : 45, align : "center" },
	                      { key : "emRate", label : "비율(%)", width : 55, align : "center" }]
		}, {label: "BM", align : "center",
	           columns : [{ key : "bmCnt", label : "건", width : 45, align : "center" },
	                      { key : "bmRate", label : "비율(%)", width : 55, align : "center" }]
		}, {label: "PM", align : "center",
               columns : [{ key : "pmCnt", label : "건", width : 45, align : "center" },
                          { key : "pmRate", label : "비율(%)", width : 55, align : "center" }]
		}, {label: "CM", align : "center",
               columns : [{ key : "cmCnt", label : "건", width : 45, align : "center" },
                          { key : "cmRate", label : "비율(%)", width : 55, align : "center" }]
 	    }, {label: "GM", align : "center",
               columns : [{ key : "gmCnt", label : "건", width : 45, align : "center" },
                          { key : "gmRate", label : "비율(%)", width : 55, align : "center" }]
 	    }],
       footSum: [[{label: "합계", colspan:2, align: "center"},
       {key : "totalCnt",	collector : "sum", formatter : "money", align : "center"},
       {key : "emCnt",	collector : "sum", formatter : "money", align : "center"},
       {key : "emRate",	collector : "", formatter : "money", align : "center"},
       {key : "bmCnt",	collector : "sum", formatter : "money", align : "center"},
       {key : "bmRate",	collector : "", formatter : "money", align : "center"},
       {key : "pmCnt",	collector : "sum", formatter : "money", align : "center"},
       {key : "pmRate",	collector : "", formatter : "money", align : "center"},
       {key : "cmCnt",	collector : "sum", formatter : "money", align : "center"},
       {key : "cmRate",	collector : "", formatter : "money", align : "center"},
       {key : "gmCnt",	collector : "sum", formatter : "money", align : "center"},
       {key : "gmRate",	collector : "", formatter : "money", align : "center"}]]
	});

//	st0101List = eval(gf_EnvGrid(st0101List)) ;


	st0101SubList = new ax5.ui.grid({
		target : $('#st0101SubList'),
		fixedWidth : false,
		columns : [ {key : "eqNo", label : "설비번호", width: 80, align : "center" },
                    {key : "eqNm", label : "정비명", width: 180, align : "left"},
                    {key : "reqNo", label : "Req.No", width: 80, align : "center" },
                    {key : "reqNm", label : "요청명", width: 180, align : "left" },
                    {key : "woTp", label : "작업구분", width: 100, align : "center" },
                    {key : "woReqSts", label : "요청상태", width: 100, align : "center"},
                    {key : "reqYmd", label : "요청일자", width: 80, align : "center"},
                    {key : "planOrgCd", label : "계획부서", width: 80, align : "center"},
                    {key : "reqUserId", label : "요청자", width: 90, align : "cneter"},
                    {key : "planUserId", label : "계획자", width: 90, align : "center"},
                    {key : "reqEndYmd", label : "요청작업기간", width: 100, align : "center"},
                    {key : "woNo", label : "W/O No", width: 100, align : "center"},
                    {key : "woNm", label : "작업명", width: 100, align : "left"}
         ]});

	st0101SubList = eval(gf_EnvGrid(st0101SubList)) ;

	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date
}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_ST0101List.bind(st0101List);
	ds_ST0101SubList.bind(st0101SubList);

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
	st0101List.setEvents({
	   body : {
			// Row 변경시 이벤트
			onDblClick  : function(obj) {

			},
	    	onRowChanged: function(obj){

            },
            onClick: function(obj){
            	colIndex = obj.colIndex ;
                rowIndex = obj.dindex ;
         		if($("input:radio[name=fcon]:checked").val() == "A") {
         			whereCon = "X.REQ_ORG_CD";
         		} else if($("input:radio[name=fcon]:checked").val() == "B") {
         			whereCon = "X.PLAN_ORG_CD";
         		} else if($("input:radio[name=fcon]:checked").val() == "C") {
         			whereCon = "DBO.FN_NAME(X.EQ_NO, 'EQ_LINE')";
         		} else if($("input:radio[name=fcon]:checked").val() == "D") {
         			whereCon = "X.REQ_USER_ID";
         		}

            	 switch (obj.colIndex){
                    case 0:
                 	   if (obj.value !== 0) {
                            var params = {
                                   revNo : gv_revNo,
                                   companyCd : gv_companyCd,
                            	   fStartDate : $("#fStartDate").val(),
                         	       fEndDate   : $("#fEndDate").val(),
                         	       woTp       : "",
                         	       chartCd    : obj.item.chartCd,
                         	       whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0101_LIST_SUB", "/pw/st/retrieveST0101SubList.xpl", params, {}, "f_Callback", true);
                    	} else {
                    		ds_ST0101SubList.clear();
                    	}
                    	break;
                    case 1:
                  	   if (obj.value !== 0) {
                             var params = {
                                   revNo : gv_revNo,
                                   companyCd : gv_companyCd,
                             	   fStartDate : $("#fStartDate").val(),
                          	       fEndDate   : $("#fEndDate").val(),
                          	       woTp       : "",
                          	       chartCd    : obj.item.chartCd,
                          	       whereCon   : whereCon
                                 };

                             gf_Transaction("RETRIEVE_ST0101_LIST_SUB", "/pw/st/retrieveST0101SubList.xpl", params, {}, "f_Callback", true);
                     	} else {
                    		ds_ST0101SubList.clear();
                    	}
                     	break;
                    case 2 :
                    	if (obj.value !== 0) {
                            var params = {
                                   revNo : gv_revNo,
                                   companyCd : gv_companyCd,
                            	   fStartDate : $("#fStartDate").val(),
                            	   fEndDate   : $("#fEndDate").val(),
                            	   woTp       : "WT01",
                            	   chartCd    : obj.item.chartCd,
                            	   whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0101_LIST_SUB", "/pw/st/retrieveST0101SubList.xpl", params, {}, "f_Callback", true);
                    	} else {
                    		ds_ST0101SubList.clear();
                    	}
                    	break;
                    case 3 :
                    	if (obj.value !== 0) {
                            var params = {
                                   revNo : gv_revNo,
                                   companyCd : gv_companyCd,
                            	   fStartDate : $("#fStartDate").val(),
                            	   fEndDate   : $("#fEndDate").val(),
                            	   woTp       : "WT01",
                            	   chartCd    : obj.item.chartCd,
                            	   whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0101_LIST_SUB", "/pw/st/retrieveST0101SubList.xpl", params, {}, "f_Callback", true);
                    	} else {
                    		ds_ST0101SubList.clear();
                    	}
                    	break;
                    case 4:
                    	if (obj.value !== 0) {
                            var params = {
                                   revNo : gv_revNo,
                                   companyCd : gv_companyCd,
                            	   fStartDate : $("#fStartDate").val(),
                            	   fEndDate   : $("#fEndDate").val(),
                            	   woTp       : "WT02",
                            	   chartCd    : obj.item.chartCd,
                            	   whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0101_LIST_SUB", "/pw/st/retrieveST0101SubList.xpl", params, {}, "f_Callback", true);
                    	} else {
                    		ds_ST0101SubList.clear();
                    	}
                    	break;
                    case 5:
                    	if (obj.value !== 0) {
                            var params = {
                                   revNo : gv_revNo,
                                   companyCd : gv_companyCd,
                            	   fStartDate : $("#fStartDate").val(),
                            	   fEndDate   : $("#fEndDate").val(),
                            	   woTp       : "WT02",
                            	   chartCd    : obj.item.chartCd,
                            	   whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0101_LIST_SUB", "/pw/st/retrieveST0101SubList.xpl", params, {}, "f_Callback", true);
                    	} else {
                    		ds_ST0101SubList.clear();
                    	}
                    	break;
                    case 6:
                    	if (obj.value !== 0) {
                            var params = {
                                   revNo : gv_revNo,
                                   companyCd : gv_companyCd,
                            	   fStartDate : $("#fStartDate").val(),
                            	   fEndDate   : $("#fEndDate").val(),
                            	   woTp       : "WT03",
                            	   chartCd    : obj.item.chartCd,
                            	   whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0101_LIST_SUB", "/pw/st/retrieveST0101SubList.xpl", params, {}, "f_Callback", true);
                    	} else {
                    		ds_ST0101SubList.clear();
                    	}
                    	break;
                    case 7:
                    	if (obj.value !== 0) {
                            var params = {
                                   revNo : gv_revNo,
                                   companyCd : gv_companyCd,
                            	   fStartDate : $("#fStartDate").val(),
                            	   fEndDate   : $("#fEndDate").val(),
                            	   woTp       : "WT03",
                            	   chartCd    : obj.item.chartCd,
                            	   whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0101_LIST_SUB", "/pw/st/retrieveST0101SubList.xpl", params, {}, "f_Callback", true);
                    	} else {
                    		ds_ST0101SubList.clear();
                    	}
                    	break;
                    case 8:
                    	if (obj.value !== 0) {
                            var params = {
                                   revNo : gv_revNo,
                                   companyCd : gv_companyCd,
                            	   fStartDate : $("#fStartDate").val(),
                            	   fEndDate   : $("#fEndDate").val(),
                            	   woTp       : "WT04",
                            	   chartCd    : obj.item.chartCd,
                            	   whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0101_LIST_SUB", "/pw/st/retrieveST0101SubList.xpl", params, {}, "f_Callback", true);
                    	}else {
                    		ds_ST0101SubList.clear();
                    	}
                    	break;
                    case 9:
                    	if (obj.value !== 0) {
                            var params = {
                                   revNo : gv_revNo,
                                   companyCd : gv_companyCd,
                            	   fStartDate : $("#fStartDate").val(),
                            	   fEndDate   : $("#fEndDate").val(),
                            	   woTp       : "WT04",
                            	   chartCd    : obj.item.chartCd,
                            	   whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0101_LIST_SUB", "/pw/st/retrieveST0101SubList.xpl", params, {}, "f_Callback", true);
                    	}else {
                    		ds_ST0101SubList.clear();
                    	}
                    	break;
                    case 10:
                    	if (obj.value !== 0) {
                            var params = {
                                   revNo : gv_revNo,
                                   companyCd : gv_companyCd,
                            	   fStartDate : $("#fStartDate").val(),
                            	   fEndDate   : $("#fEndDate").val(),
                            	   woTp       : "WT05",
                            	   chartCd    : obj.item.chartCd,
                            	   whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0101_LIST_SUB", "/pw/st/retrieveST0101SubList.xpl", params, {}, "f_Callback", true);
                    	}else {
                    		ds_ST0101SubList.clear();
                    	}
                    	break;
                    case 11:
                    	if (obj.value !== 0) {
                            var params = {
                                   revNo : gv_revNo,
                                   companyCd : gv_companyCd,
                            	   fStartDate : $("#fStartDate").val(),
                            	   fEndDate   : $("#fEndDate").val(),
                            	   woTp       : "WT05",
                            	   chartCd    : obj.item.chartCd,
                            	   whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0101_LIST_SUB", "/pw/st/retrieveST0101SubList.xpl", params, {}, "f_Callback", true);
                    	}else {
                    		ds_ST0101SubList.clear();
                    	}
                    	break;
                    case 12:
                  	   if (obj.value !== 0) {
                             var params = {
                                   revNo : gv_revNo,
                                   companyCd : gv_companyCd,
                             	   fStartDate : $("#fStartDate").val(),
                          	       fEndDate   : $("#fEndDate").val(),
                          	       woTp       : "",
                          	       chartCd    : obj.item.chartCd,
                          	     whereCon   : whereCon
                                 };

                             gf_Transaction("RETRIEVE_ST0101_LIST_SUB", "/pw/st/retrieveST0101SubList.xpl", params, {}, "f_Callback", true);
                     	} else {
                     		ds_ST0101SubList.clear();
                     	}
                     	break;
            	 }
         	 }
 	   }
	});

	$("#formRetrieve").click(function() {
		cf_ChkCon();
		//cf_RetrieveST0101Chart();
		//cf_RetrieveST0101();
	});

	$("input:radio[name=fcon]").click(function(event) {
		cf_ChkCon();
	});

	$("#finputBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
        	companyCd : gv_companyCd,
        	revNo : gv_revNo,
			userId : $("#finputNo").val()
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			$("#finputNo").val(data["userId"]);
			$("#finputDesc").val(data["userNm"]);
		});
	});


	gf_ContextMenu(st0101List, "라인별작업요청서집계");
	gf_ContextMenu(st0101SubList, "설비별작업요청서집계");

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

	$("#fStartDate").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));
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

function cf_RetrieveST0101Chart() {

	var flineCd = gf_MultiSelectParam($("#flineCd").val());

	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			fStartDate : $("#fStartDate").val(),
			fEndDate   : $("#fEndDate").val(),
			fcon       : $("input:radio[name=fcon]:checked").val(),
			finputNo   : $("#finputNo").val(),
			flineCd   : flineCd,
			sumCntS   : $("#sumCntS").val()
		};

	gf_Transaction("RETRIEVE_ST0101_CHART_LIST", "/pw/st/retrieveST0101Chart.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveST0101() {
	var flineCd = gf_MultiSelectParam($("#flineCd").val());
	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			fStartDate : $("#fStartDate").val(),
			fEndDate   : $("#fEndDate").val(),
			fcon       : $("input:radio[name=fcon]:checked").val(),
			finputNo   : $("#finputNo").val(),
			flineCd   : flineCd,
			sumCntS   : $("#sumCntS").val()
		};

	gf_Transaction("RETRIEVE_ST0101_LIST", "/pw/st/retrieveST0101List.xpl", params, {}, "f_Callback", true);
}

function cf_ChkCon() {
	if ($("input:radio[name=fcon]:checked").val() == "A") {
		$("#lineDiv").hide();
		$("#reqUserDiv").hide();
	} else if($("input:radio[name=fcon]:checked").val() == "B") {
		$("#lineDiv").hide();
		$("#reqUserDiv").hide();
	} else if($("input:radio[name=fcon]:checked").val() == "C") {
		$("#lineDiv").show();
		$("#reqUserDiv").hide();

	} else if($("input:radio[name=fcon]:checked").val() == "D") {
		$("#lineDiv").hide();
		$("#reqUserDiv").show();
	}

    cf_RetrieveST0101Chart();
    cf_RetrieveST0101();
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
	case "RETRIEVE_ST0101_LIST":
		ds_ST0101SubList.clear();
		ds_ST0101List.setAllData(resultData.ds_ST0101List);
		break;
	case "RETRIEVE_ST0101_LIST_SUB":
		ds_ST0101SubList.setAllData(resultData.ds_ST0101SubList);
		break;
	case "RETRIEVE_ST0101_CHART_LIST":
		var _dataResult = resultData["ds_ST0101ListChart"];
		var categoryList = [];
		var seriesVal = [];

		var emCount = [];
		var bmCount = [];
		var cmCount = [];
		var pmCount = [];
		var gmCount = [];
		if (_dataResult) {
	       _dataResult.forEach(function(obj) {

		   categoryList.push(obj.chartNm);

		   emCount.push(parseInt(obj.emCnt));
		   bmCount.push(parseInt(obj.bmCnt));
		   cmCount.push(parseInt(obj.cmCnt));
		   pmCount.push(parseInt(obj.pmCnt));
		   gmCount.push(parseInt(obj.gmCnt));
		   });
		} else {
		   gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		}

		seriesVal.push({ name:'EM', data:emCount });
		seriesVal.push({ name:'BM', data:bmCount });
		seriesVal.push({ name:'CM', data:cmCount });
		seriesVal.push({ name:'PM', data:pmCount });
		seriesVal.push({ name:'GM', data:gmCount });

		cf_makeChartGrid(categoryList, seriesVal);
		break;
	default:
		break;
	}
}

function cf_PasteData() {
	// 변수 : DataSet, onClick : rowIndex, colIndex
	gf_PasteData(ds_ST0101List, rowIndex, colIndex);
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
	//ds_ST0101List.saveRow();
	if ( ds_ST0101List.isUpdate() ) {
		return gf_ConfirmMsg("bqs.cfm.tabClosed");
	}
}
