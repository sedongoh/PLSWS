var ds_ST0301List = new DataSet([ "chartCd", "chartNm", "etcWoCount", "etcWoRate", "etcCount", "etcRate", "totalCount" ]);
var ds_ST0301SubList = new DataSet([ "woNo", "woNm", "woTpNm", "woStsNm", "planOrgCdNm", "planUserNm", "eqNo", "eqNm", "planStartYmd", "planEndYmd", "startYmd", "endYmd", "reqNo", "eqNo" ]);

var ds_ST0301ListChart = new DataSet([ "chartNm", "etcWoCount", "OHCount", "etcCount" ]);

var whereCon;

/* Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var v_ExCol = 'P';
var rowIndex = 0, colIndex = 0;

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
	st0301List = new ax5.ui.grid({
		target : $('#st0301List'),
		fixedWidth : false,
		columns : [
		{label: "구분", align : "center",
	           columns : [{ key : "chartCd", label : "코드", width : 80, align : "center"},
                   { key : "chartNm", label : "명칭", width : 150, align : "center" }]
		}, {label: "W/O", align : "center",
	           columns : [{ key : "etcWoCount", label : "건", width : 45, align : "center" },
	                      { key : "etcWoRate", label : "비율(%)", width : 55, align : "center" }]
		}, {label: "W/O(외주)", align : "center",
               columns : [{ key : "etcCount", label : "건", width : 45, align : "center" },
                          { key : "etcRate", label : "비율(%)", width : 55, align : "center" }]
		}, {label: "계", align : "center",
               columns : [{ key : "totalCount", label : "건수", width : 45, align : "center" }]
	    }]
	});

	st0301SubList = new ax5.ui.grid({
		target : $('#st0301SubList'),
		fixedWidth : false,
		columns : [ {key : "woNo", label : "W/O No", width: 80, align : "center" },
                    {key : "woNm", label : "작업명", width: 180, align : "center"},
                    {key : "woTpNm", label : "작업구분", width: 100, align : "center" },
                    {key : "woStsNm", label : "작업상태", width: 100, align : "center" },
                    {key : "planOrgCdNm", label : "계획부서", width: 100, align : "center" },
                    {key : "planUserNm", label : "계획자", width: 100, align : "center"},
                    {key : "eqNo", label : "설비번호", width: 80, align : "center"},
                    {key : "eqNm", label : "설비명", width: 80, align : "center"},
                    {key : "planStartYmd", label : "계획작업기간", width: 90, align : "cneter"},
                    {key : "planEndYmd", label : "계획작업기간", width: 90, align : "cneter"},
                    {key : "startYmd", label : "작업기간", width: 90, align : "center"},
                    {key : "endYmd", label : "작업기간", width: 90, align : "center"},
                    {key : "reqNo", label : "Req.No", width: 100, align : "center"}
         ]});

	st0301SubList = eval(gf_EnvGrid(st0301SubList)) ;

	//$('#fStartDate').ax5picker({direction: "top", content: {type: 'date'}});
	//$('#fEndDate').ax5picker({direction: "top", content: {type: 'date'}});

	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date
}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_ST0301List.bind(st0301List);
	ds_ST0301SubList.bind(st0301SubList);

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
	st0301List.setEvents({
	   body : {
			// Row 변경시 이벤트
			onRowChanged : function(obj) {

			},
	    	onClick: function(obj){
                colIndex = obj.colIndex ;
                rowIndex = obj.dindex ;
             },
             onDblClick : function(obj){
         		if($("input:radio[name=fcon]:checked").val() == "A") {
         			whereCon = "S.REQ_ORG_CD";
         		} else if($("input:radio[name=fcon]:checked").val() == "B") {
         			whereCon = "X.PLAN_ORG_CD";
         		} else if($("input:radio[name=fcon]:checked").val() == "C") {
         			whereCon = "X.EQ_NO";
         		} else if($("input:radio[name=fcon]:checked").val() == "D") {
         			whereCon = "S.REQ_USER_ID";
         		}

            	 switch (obj.colIndex){
                    case 0:
                 	   if (obj.value !== 0) {
                            var params = {
								   revNo : gv_revNo,
                            	   fStartDate : $("#fStartDate").val(),
                         	       fEndDate   : $("#fEndDate").val(),
                         	       woTp       : "",
                         	       chartCd    : obj.item.chartCd,
                         	       whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0301_LIST_SUB", "/pw/st/retrieveST0301SubList.xpl", params, {}, "f_Callback", true);
                    	} else {
                    		ds_ST0301SubList.clear();
                    	}
                    	break;
                    case 1:
                  	   if (obj.value !== 0) {
                             var params = {
								   revNo : gv_revNo,
                             	   fStartDate : $("#fStartDate").val(),
                          	       fEndDate   : $("#fEndDate").val(),
                          	       woTp       : "",
                          	       chartCd    : obj.item.chartCd,
                          	       whereCon   : whereCon
                                 };

                             gf_Transaction("RETRIEVE_ST0301_LIST_SUB", "/pw/st/retrieveST0301SubList.xpl", params, {}, "f_Callback", true);
                     	} else {
                    		ds_ST0301SubList.clear();
                    	}
                     	break;
                    case 2 :
                    	if (obj.value !== 0) {
                            var params = {
								    revNo : gv_revNo,
                            	    fStartDate : $("#fStartDate").val(),
                            	    fEndDate   : $("#fEndDate").val(),
                            	    woTp       : "WT01",
                            	    chartCd    : obj.item.chartCd,
                            	    whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0301_LIST_SUB", "/pw/st/retrieveST0301SubList.xpl", params, {}, "f_Callback", true);
                    	} else {
                    		ds_ST0301SubList.clear();
                    	}
                    	break;
                    case 3 :
                    	if (obj.value !== 0) {
                            var params = {
								    revNo : gv_revNo,
                            	    fStartDate : $("#fStartDate").val(),
                            	    fEndDate   : $("#fEndDate").val(),
                            	    woTp       : "WT01",
                            	    chartCd    : obj.item.chartCd,
                            	    whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0301_LIST_SUB", "/pw/st/retrieveST0301SubList.xpl", params, {}, "f_Callback", true);
                    	} else {
                    		ds_ST0301SubList.clear();
                    	}
                    	break;
                    case 4:
                    	if (obj.value !== 0) {
                            var params = {
								    revNo : gv_revNo,
                            	    fStartDate : $("#fStartDate").val(),
                            	    fEndDate   : $("#fEndDate").val(),
                            	    woTp       : "WT02",
                            	    chartCd    : obj.item.chartCd,
                            	    whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0301_LIST_SUB", "/pw/st/retrieveST0301SubList.xpl", params, {}, "f_Callback", true);
                    	} else {
                    		ds_ST0301SubList.clear();
                    	}
                    	break;
                    case 5:
                    	if (obj.value !== 0) {
                            var params = {
								    revNo : gv_revNo,
                            	    fStartDate : $("#fStartDate").val(),
                            	    fEndDate   : $("#fEndDate").val(),
                            	    woTp       : "WT02",
                            	    chartCd    : obj.item.chartCd,
                            	    whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0301_LIST_SUB", "/pw/st/retrieveST0301SubList.xpl", params, {}, "f_Callback", true);
                    	} else {
                    		ds_ST0301SubList.clear();
                    	}
                    	break;
                    case 6:
                    	if (obj.value !== 0) {
                            var params = {
								    revNo : gv_revNo,
                            	    fStartDate : $("#fStartDate").val(),
                            	    fEndDate   : $("#fEndDate").val(),
                            	    woTp       : "WT03",
                            	    chartCd    : obj.item.chartCd,
                            	    whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0301_LIST_SUB", "/pw/st/retrieveST0301SubList.xpl", params, {}, "f_Callback", true);
                    	} else {
                    		ds_ST0301SubList.clear();
                    	}
                    	break;
                    case 7:
                    	if (obj.value !== 0) {
                            var params = {
								    revNo : gv_revNo,
                            	    fStartDate : $("#fStartDate").val(),
                            	    fEndDate   : $("#fEndDate").val(),
                            	    woTp       : "WT03",
                            	    chartCd    : obj.item.chartCd,
                            	    whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0301_LIST_SUB", "/pw/st/retrieveST0301SubList.xpl", params, {}, "f_Callback", true);
                    	} else {
                    		ds_ST0301SubList.clear();
                    	}
                    	break;
                    case 8:
                    	if (obj.value !== 0) {
                            var params = {
								    revNo : gv_revNo,
                            	    fStartDate : $("#fStartDate").val(),
                            	    fEndDate   : $("#fEndDate").val(),
                            	    woTp       : "WT04",
                            	    chartCd    : obj.item.chartCd,
                            	    whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0301_LIST_SUB", "/pw/st/retrieveST0301SubList.xpl", params, {}, "f_Callback", true);
                    	}else {
                    		ds_ST0301SubList.clear();
                    	}
                    	break;
                    case 9:
                    	if (obj.value !== 0) {
                            var params = {
								    revNo : gv_revNo,
                            	    fStartDate : $("#fStartDate").val(),
                            	    fEndDate   : $("#fEndDate").val(),
                            	    woTp       : "WT04",
                            	    chartCd    : obj.item.chartCd,
                            	    whereCon   : whereCon
                                };

                            gf_Transaction("RETRIEVE_ST0301_LIST_SUB", "/pw/st/retrieveST0301SubList.xpl", params, {}, "f_Callback", true);
                    	}else {
                    		ds_ST0301SubList.clear();
                    	}
                    	break;
                    case 10:
                  	   if (obj.value !== 0) {
                             var params = {
								   revNo : gv_revNo,
                             	   fStartDate : $("#fStartDate").val(),
                          	       fEndDate   : $("#fEndDate").val(),
                          	       woTp       : "",
                          	       chartCd    : obj.item.chartCd,
                          	     whereCon   : whereCon
                                 };

                             gf_Transaction("RETRIEVE_ST0301_LIST_SUB", "/pw/st/retrieveST0301SubList.xpl", params, {}, "f_Callback", true);
                     	} else {
                     		ds_ST0301SubList.clear();
                     	}
                     	break;
            	 }
         	 }
 	   }
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveST0301Chart();
		cf_retrieveST0301();
	});

	$("input:radio[name=fcon]").click(function(event) {
		cf_ChkCon();
	});

	$("#finputBtn").on("click",function(event){
		if($("input:radio[name=fcon]:checked").val() == "C") {
			event.preventDefault();
			var datas = {
				eqNo : $("#finputNo").val()
		   	  , revNo : gv_revNo
		   	  , treeOrgCd : gv_treeOrgCd
			};
			var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
				$("#finputNo").val(data["eqNo"]);
				$("#finputDesc").val(data["eqNm"]);
			});

		} else if($("input:radio[name=fcon]:checked").val() == "D") {
			event.preventDefault();
			var datas = {
				userId : $("#finputNo").val()
			};
			var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
				$("#finputNo").val(data["userId"]);
				$("#finputDesc").val(data["userNm"]);
			});
		}

		$("#finputNo").on("keyup", function(){
	        if ($("#finputNo").val() === "") {
	            $("#finputDesc").val("");
	        }
		});
	});


	gf_ContextMenu(st0301List, "작업요청서집계");
	gf_ContextMenu(st0301SubList, "작업요청서집계");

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
}

function cf_RetrieveST0301Chart() {
	var params = {
			revNo : gv_revNo,
			fStartDate : $("#fStartDate").val(),
			fEndDate   : $("#fEndDate").val(),
			fcon       : $("input:radio[name=fcon]:checked").val(),
			finputNo   : $("#finputNo").val()
		};

	gf_Transaction("RETRIEVE_ST0301_CHART_LIST", "/pw/st/retrieveST0301Chart.xpl", params, {}, "f_Callback", true);
}

function cf_retrieveST0301() {
	var params = {
			revNo : gv_revNo,
			fStartDate : $("#fStartDate").val(),
			fEndDate   : $("#fEndDate").val(),
			fcon       : $("input:radio[name=fcon]:checked").val(),
			finputNo   : $("#finputNo").val()
		};

	gf_Transaction("RETRIEVE_ST0301_LIST", "/pw/st/retrieveST0301List.xpl", params, {}, "f_Callback", true);
}

function cf_ChkCon() {
	if ($("input:radio[name=fcon]:checked").val() == "A") {
		$("#finputNm").hide();
		$("#finputNo").hide();
		$("#finputBtn").hide()
		$("#finputDesc").hide()
	} else if($("input:radio[name=fcon]:checked").val() == "B") {
		$("#finputNm").hide();
		$("#finputNo").hide();
		$("#finputBtn").hide()
		$("#finputDesc").hide()
	} else if($("input:radio[name=fcon]:checked").val() == "C") {
		$("#finputNm").text("설비 번호");
		$("#finputNm").show();
		$("#finputNo").show();
		$("#finputBtn").show();
		$("#finputDesc").show();
        $("#finputNo").val("");
        $("#finputDesc").val("");
	} else if($("input:radio[name=fcon]:checked").val() == "D") {
		$("#finputNm").text("요청자");
		$("#finputNm").show();
		$("#finputNo").show();
		$("#finputBtn").show();
		$("#finputDesc").show();
        $("#finputNo").val("");
        $("#finputDesc").val("");
	}
}

function cf_makeChartGrid(categoryList, seriesVal){
	chartGrid = new Highcharts.Chart({
		chart : {
			renderTo : 'chartGrid',
			type : 'column',
			height : 300,
			spacingBottom : 25
		},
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
	case "RETRIEVE_ST0301_LIST":
		ds_ST0301SubList.clear();
		ds_ST0301List.setAllData(resultData.ds_ST0301List);
		break;
	case "RETRIEVE_ST0301_LIST_SUB":
		ds_ST0301SubList.setAllData(resultData.ds_ST0301SubList);
		break;
	case "RETRIEVE_ST0301_CHART_LIST":
		var _dataResult = resultData["ds_ST0301ListChart"];
		var categoryList = [];
		var seriesVal = [];

		var etcWoCount = [];
		var etcCount = [];
		if (_dataResult) {
	       _dataResult.forEach(function(obj) {

		   categoryList.push(obj.chartNm);

		   etcWoCount.push(parseInt(obj.etcWoCount));
		   etcCount.push(parseInt(obj.etcCount));
		   });
		} else {
		   gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		}

		seriesVal.push({ name:'W/O', data:etcWoCount });
		seriesVal.push({ name:'W/O(외주)', data:etcCount });

		cf_makeChartGrid(categoryList, seriesVal);
		break;
	default:
		break;
	}
}

function cf_PasteData() {
	// 변수 : DataSet, onClick : rowIndex, colIndex
	gf_PasteData(ds_ST0301List, rowIndex, colIndex);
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
	//ds_ST0301List.saveRow();
	if ( ds_ST0301List.isUpdate() ) {
		return gf_ConfirmMsg("bqs.cfm.tabClosed");
	}
}
