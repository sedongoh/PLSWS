var ds_ST0401List = new DataSet([ "chartCd", "chartNm", "count1", "count2", "count3",
		"count4", "count5", "count6", "count7", "count8",
		"count9", "count10", "count11", "count12","totalCount"]);

var ds_ST0401ListChart = new DataSet([ "chartNm", "count1", "count2", "count3",
	"count4", "count5", "count6", "count7", "count8",
	"count9", "count10", "count11", "count12"]);
var ds_ST0401SubList = new DataSet([ "woNo", "woNm", "woTp", "woSts", "reqOrgNm",
	"reqYmd", "planOrgNm", "reqUserNm", "planUserNm", "eqNo",
	"eqNm", "reqStartYmd", "planStartYmd", "planEndYmd", "outsrcYn"]);

/* Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var v_ExCol = 'P';
var rowIndex = 0, colIndex = 0;
var ds_WoTpCdDs = new DataSet(["code", "value"]);

var CdRowNum;
var st0401List;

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
	// 점검마스터 작성
	st0401List = new ax5.ui.grid({
		target : $('#st0401List'),
		fixedWidth : false,
		columns : [ {key : "chartCd", label : "코드", width: 80, align : "center" },
            {key : "chartNm", label : "부서명", width: 200, align : "center"},
            {key : "count1", label : "1", width: 100, align : "center" },
            {key : "count2", label : "2", width: 100, align : "center" },
            {key : "count3", label : "3", width: 100, align : "center" },
            {key : "count4", label : "4", width: 100, align : "center" },
            {key : "count5", label : "5", width: 100, align : "center" },
            {key : "count6", label : "6", width: 100, align : "center" },
            {key : "count7", label : "7", width: 100, align : "center" },
            {key : "count8", label : "8", width: 100, align : "center" },
            {key : "count9", label : "9", width: 100, align : "center" },
            {key : "count10", label : "10", width: 100, align : "center" },
            {key : "count11", label : "11", width: 100, align : "center" },
            {key : "count12", label : "12", width: 100, align : "center" },
            {key : "totalCount", label : "계", width: 100, align : "center" }

          ]
	});

	st0401SubList = new ax5.ui.grid({
		target : $('#st0401SubList'),
		fixedWidth : false,
		columns : [ {key : "woNo", label : "W/O No", width: 80, align : "center" },
            {key : "woNm", label : "작업명", width: 180, align : "left"},
            {key : "woTp", label : "작업구분", width: 100, align : "center" },
            {key : "woSts", label : "작업상태", width: 200, align : "center" },
            {key : "reqOrgNm", label : "요청부서", width: 100, align : "center" },
            {key : "reqYmd", label : "요청일자", width: 100, align : "center" },
            {key : "planOrgNm", label : "계획부서", width: 100, align : "center" },
            {key : "reqUserNm", label : "요청자", width: 100, align : "center" },
            {key : "planUserNm", label : "계획자", width: 100, align : "center" },
            {key : "eqNo", label : "설비번호", width: 100, align : "center" },
            {key : "eqNm", label : "설비명", width: 100, align : "center" },
            {key : "reqStartYmd", label : "요청작업기간", width: 100, align : "center" },
            {key : "reqEndYmd", label : "요청작업기간", width: 100, align : "center" },
            {key : "planStartYmd", label : "계획작업기간", width: 100, align : "center" },
            {key : "planEndYmd", label : "계획작업기간", width: 100, align : "center" },
            {key : "outsrcYn", label : "외주", width: 100, align : "center" }
          ]
	});

	st0401SubList = eval(gf_EnvGrid(st0401SubList)) ;

    $('#fEndDate').ax5picker({direction: "top", content: {type: 'date' , config: {
        mode: "month", selectMode: "month" }
         }
    });

}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_ST0401List.bind(st0401List);
	ds_ST0401SubList.bind(st0401SubList);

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
	st0401List.setEvents({
		body : {
			// Row 변경시 이벤트
			onRowChanged : function(obj) {

			},
	    	onClick: function(obj){
	    		colIndex = obj.colIndex ;
                rowIndex = obj.dindex ;
             },
             onDblClick : function(obj){
            	 if (obj.value !== 0) {
            		 var flabel = obj.column.label;
            		 flabel = flabel.replace( '-', '' );
            		 if(obj.colIndex == 0 || obj.colIndex == 1 || obj.colIndex == 14) {
            			 flabel = "";
            		 }
        			 var params = {
        			           revNo : gv_revNo,
                         	   fStartDate : $("#fStartDate").val(),
                 	           fEndDate   : $("#fEndDate").val(),
                     	       fChartCd   : obj.item.chartCd,
                     	       fReqYm     : flabel,
                     	       fcon       : $("input:radio[name=fcon]:checked").val()

                            };

                        gf_Transaction("RETRIEVE_ST0401_LIST_SUB", "/pw/st/retrieveST0401SubList.xpl", params, {}, "f_Callback", true);
        		 } else {
        			 ds_ST0401SubList.clear();
        		 }
             }
		}
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveST0401Chart();
		cf_RetrieveST0401();
	});

	$("input:radio[name=fcon]").click(function() {
		if($("input:radio[name=fcon]:checked").val() == 'C') {
			$('#feqNo').show();
			$('#feqNoBtn').show();
			$('#feqNoDesc').show();
		} else {
			$('#feqNo').hide();
			$('#feqNoBtn').hide();
			$('#feqNoDesc').hide();
			$('#feqNo').val("");
			$('#feqNoDesc').val("");
		}
	});

	$("#feqNoBtn").on("click",function(event){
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

	gf_ContextMenu(st0401List, "점검마스터");

	$("#fEndDate").on("change", function(){
		$("#fStartDate").val(ax5.util.date($("#fEndDate").val(), {add:{y:-1},  return:'yyyy-MM'}));
	});
}

function changeStartDate() {
	var t = $('#fEndDate').val();
	var temp1 = parseInt(t.substr(0,4));
	var temp2 =  t.substr(4);

	if(!isNaN(temp1)){
		temp1--;
		if(temp2!=''&& !isNaN(temp2)){
			t = temp1 +temp2;
		}else{
			t = temp1;
		}
	}

	$('#fStartDate').val(t);
}
/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {
	var CONST_FILTER_EMPTY = {code: "", value: "전체"};
    var date = new Date();
//    var fEndDate = date.getFullYear() + "-" + ("0"+(date.getMonth()+1)).slice(-2);
//	$("#fEndDate").val(fEndDate);
//	var fStartDate = date.getFullYear() -1 + "-" + ("0"+(date.getMonth()+1)).slice(-2);
//	$("#fStartDate").val(fStartDate);
    $("#fStartDate").val(ax5.util.date(new Date(), {add:{y:-1},  return:'yyyy-MM'}));
    $("#fEndDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM'}));

	gf_GetCommCds("WO_TP", ds_WoTpCdDs, function () {
		ds_WoTpCdDs.insert(0, CONST_FILTER_EMPTY);
    });

}

function cf_RetrieveST0401Chart() {
	if($('input:checkbox[id="fIsLtsa"]').is(":checked"))  {
		$('#fIsLtsa').val('Y');
	} else {
		$('#fIsLtsa').val('');
	}

	var params = {
        	revNo : gv_revNo,
			fStartDate : $("#fStartDate").val(),
			fEndDate   : $("#fEndDate").val(),
			fcon       : $("input:radio[name=fcon]:checked").val(),
			feqNo   : $("#feqNo").val(),
			fIsLtsa	   : $('#fIsLtsa').val()
		};

	gf_Transaction("RETRIEVE_ST0401_CHART_LIST", "/pw/st/retrieveST0401Chart.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveST0401() {
	if($('input:checkbox[id="fIsLtsa"]').is(":checked"))  {
		$('#fIsLtsa').val('Y');
	} else {
		$('#fIsLtsa').val('');
	}

	var params = {
        	revNo : gv_revNo,
			fStartDate : $("#fStartDate").val().substr(0,7),
			fEndDate   : $("#fEndDate").val().substr(0,7),
			fcon       : $("input:radio[name=fcon]:checked").val(),
			feqNo	   : $('#feqNo').val(),
			fIsLtsa	   : $('#fIsLtsa').val()
		};

	gf_Transaction("RETRIEVE_ST0401_LIST", "/pw/st/retrieveST0401List.xpl", params, {}, "f_Callback", true);
}


function cf_RetrieveSub() {
	var chartCd="";
	if(ds_ST0401List.get(CdRowNum, "chartCd")!=null)
	{
		chartCd=ds_ST0401List.get(CdRowNum, "chartCd");
	}

	var params = {
        	revNo : gv_revNo,
			fStartDate : $("#fStartDate").val().substr(0,7),
			fEndDate   : $("#fEndDate").val().substr(0,7),
			fcon       : $("input:radio[name=fcon]:checked").val(),
			feqNo	   : $('#feqNo').val(),
			chartCd : chartCd
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_ST0401_SUB_LIST", "/pw/st/retrieveST0401SubList.xpl", params, {}, "f_Callback", true);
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
	case "RETRIEVE_ST0401_LIST":
		ds_ST0401SubList.clear();
		ds_ST0401List.setAllData(resultData.ds_ST0401List);

		if($("input:radio[name=fcon]:checked").val() == 'C') {
			st0401List.updateColumn({key: "chartNm", align : "left", label: "설비명"}, 1);
		}
		if(resultData.ds_ST0401List != null) {
			st0401List.updateColumn({key: "count1", align : "center", label: resultData.ds_ST0401List[0].date1}, 2);
			st0401List.updateColumn({key: "count2", align : "center", label: resultData.ds_ST0401List[0].date2}, 3);
			st0401List.updateColumn({key: "count3", align : "center", label: resultData.ds_ST0401List[0].date3}, 4);
			st0401List.updateColumn({key: "count4", align : "center", label: resultData.ds_ST0401List[0].date4}, 5);
			st0401List.updateColumn({key: "count5", align : "center", label: resultData.ds_ST0401List[0].date5}, 6);
			st0401List.updateColumn({key: "count6", align : "center", label: resultData.ds_ST0401List[0].date6}, 7);
			st0401List.updateColumn({key: "count7", align : "center", label: resultData.ds_ST0401List[0].date7}, 8);
			st0401List.updateColumn({key: "count8", align : "center", label: resultData.ds_ST0401List[0].date8}, 9);
			st0401List.updateColumn({key: "count9", align : "center", label: resultData.ds_ST0401List[0].date9}, 10);
			st0401List.updateColumn({key: "count10", align : "center", label: resultData.ds_ST0401List[0].date10}, 11);
			st0401List.updateColumn({key: "count11", align : "center", label: resultData.ds_ST0401List[0].date11}, 12);
			st0401List.updateColumn({key: "count12", align : "center", label: resultData.ds_ST0401List[0].date12}, 13);
		}

		break;
	case "RETRIEVE_ST0401_LIST_SUB":
		ds_ST0401SubList.setAllData(resultData.ds_ST0401SubList);
		break;
	case "RETRIEVE_ST0401_CHART_LIST":
		var _dataResult = resultData["ds_ST0401ListChart"];
		var categoryList = [];
		var seriesVal = [];

		var chartNm = [];
		var count1  = [];
		var count2  = [];
		var count3  = [];
		var count4  = [];
		var count5  = [];
		var count6  = [];
		var count7  = [];
		var count8  = [];
		var count9  = [];
		var count10 = [];
		var count11 = [];
		var count12 = [];

		var countArr = [];

		//시작달
		var startMonth = parseInt($("#fStartDate").val().substr(5,2),10);
		//챠트달에 넣을 배열
		var month = [];

		var j = 0;

		for(i= startMonth; i<13; i++)
		{
			month.push(startMonth + j);
			j++;
		}

		for(i= 1; i<startMonth; i++)
		{
			month.push(i);
		}

		if (_dataResult) {
			   _dataResult.forEach(function(obj) {


				   chartNm.push(obj.chartNm);

				   count1.push(parseInt(obj.count1));
				   count2.push(parseInt(obj.count2));
				   count3.push(parseInt(obj.count3));
				   count4.push(parseInt(obj.count4));
				   count5.push(parseInt(obj.count5));
				   count6.push(parseInt(obj.count6));
				   count7.push(parseInt(obj.count7));
				   count8.push(parseInt(obj.count8));
				   count9.push(parseInt(obj.count9));
				   count10.push(parseInt(obj.count10));
				   count11.push(parseInt(obj.count11));
				   count12.push(parseInt(obj.count12));

			   });
			} else {
				gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
			}

			if(_dataResult != null ) {
				for(var i=0;i < _dataResult.length; i++) {
					var datas = [count1[i],count2[i],count3[i],count4[i],count5[i],count6[i],count7[i],count8[i],count9[i],count10[i],count11[i],count12[i]];
					seriesVal.push({ name:chartNm[i], data:datas });

				}
			}

			cf_makeChartGrid(categoryList, seriesVal, month);
		break;
	default:
		break;
	}
}

function cf_makeChartGrid(categoryList, seriesVal, month){
	chartGrid = new Highcharts.Chart({
		chart: {
			renderTo: 'chartGrid',
			type: 'line',
			marginRight: 180,
			marginBottom: 25,
			height : 300
		},
		title: {
			text: ''
		},
		credits: {
            enabled: false
        },
		xAxis: {
			categories: month,
			width:800
		},
		yAxis: {
			title: {
				text: ''
			},
			plotLines: [{
				value: 0,
				width: 1,
				color: '#808080'
			}]
		},
		tooltip: {
			formatter: function() {
					return '<b>'+ this.series.name +'</b><br/>'+
					this.x +': '+ this.y;
			}
		},
		legend: {
			layout: 'vertical',
			align: 'right',
			verticalAlign: 'top',
			x:-20,
			y: 100,
			borderWidth: 0
		},
		plotOptions : {
			column : {
				stacking : 'normal',
				dataLabels : {
					enabled : true,
					color : (Highcharts.theme && Highcharts.theme.dataLabelsColor)
							|| 'white'
				}
			},
			series : {
				pointWidth : 40
			}

		},
		series: seriesVal
	});
}

function cf_PasteData() {
	// 변수 : DataSet, onClick : rowIndex, colIndex
	gf_PasteData(ds_ST0401List, rowIndex, colIndex);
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
	//ds_ST0401List.saveRow();
	if ( ds_ST0401List.isUpdate() ) {
		return gf_ConfirmMsg("bqs.cfm.tabClosed");
	}
}
