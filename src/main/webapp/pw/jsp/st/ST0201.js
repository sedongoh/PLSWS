var ds_ST0201List = new DataSet([ "chartCd", "chartNm", "count1", "count2", "count3",
		"count4", "count5", "count6", "count7", "count8",
		"count9", "count10", "count11", "count12","totalCount"]);

var ds_ST0201ListChart = new DataSet([ "chartNm", "count1", "count2", "count3",
	"count4", "count5", "count6", "count7", "count8",
	"count9", "count10", "count11", "count12"]);
var ds_St0201SubList = new DataSet([ "eqNo", "eqNm", "reqNo", "reqNm", "woTp",
	"woReqSts", "reqYmd", "planOrgNm", "reqUserNm", "planUserNm",
	"reqStartYmd", "reqEndYmd", "woNo", "woNm"]);


/* Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var v_ExCol = 'P';
var rowIndex = 0, colIndex = 0;
var ds_WoTpCdDs = new DataSet(["code", "value"]);

var CdRowNum;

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
	st0201List = new ax5.ui.grid({
		target : $('#st0201List'),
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

//	st0201List = eval(gf_EnvGrid(st0201List)) ;

	st0201SubList = new ax5.ui.grid({
		target : $('#st0201SubList'),
		fixedWidth : false,
		columns : [ {key : "eqNo", label : "설비번호", width: 80, align : "center" },
            {key : "eqNm", label : "설비명", width: 180, align : "left"},
            {key : "reqNo", label : "Req.No", width: 100, align : "center" },
            {key : "reqNm", label : "요청명", width: 200, align : "center" },
            {key : "woTp", label : "작업구분", width: 100, align : "center" },
            {key : "woReqSts", label : "요청상태", width: 100, align : "center" },
            {key : "reqYmd", label : "요청일자", width: 100, align : "center" },
            {key : "planOrgNm", label : "계획부서", width: 100, align : "center" },
            {key : "reqUserNm", label : "요청자", width: 100, align : "center" },
            {key : "planUserNm", label : "계획자", width: 100, align : "center" },
            {key : "reqStartYmd", label : "요청작업기간", width: 100, align : "center" },
            {key : "reqEndYmd", label : "요청작업기간", width: 100, align : "center" },
            {key : "woNo", label : "W/O No", width: 100, align : "center" },
            {key : "woNm", label : "작업명", width: 200, align : "center" }
          ]
	});

	st0201SubList = eval(gf_EnvGrid(st0201SubList)) ;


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

	ds_ST0201List.bind(st0201List);
	ds_St0201SubList.bind(st0201SubList);
	ds_WoTpCdDs.bind($("#fwoTp")[0], {val: "code", text: "value"});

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
	st0201List.setEvents({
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
                     	       fChartCd    : obj.item.chartCd,
                     	       fReqYm   : flabel,
                     	       fcon     : $("input:radio[name=fcon]:checked").val()

                            };

                        gf_Transaction("RETRIEVE_ST0201_LIST_SUB", "/pw/st/retrieveST0201SubList.xpl", params, {}, "f_Callback", true);
        		 } else {
        			 ds_St0201SubList.clear();
        		 }
             }
		}
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveST0201Chart();
		cf_RetrieveST0201();
	});

	$("input:radio[name=fcon]").click(function() {
		if($("input:radio[name=fcon]:checked").val() == 'C') {
			$('#finputNo').show();
			$('#finputBtn').show();
			$('#finputDesc').show();
		} else {
			$('#finputNo').hide();
			$('#finputBtn').hide();
			$('#finputDesc').hide();
			$('#finputNo').val("");
			$('#finputDesc').val("");
		}
	});

	$("#finputBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			 eqNo : $("#finputNo").val()
		   , revNo : gv_revNo
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#finputNo").val(data["eqNo"]);
        	$("#finputDesc").val(data["eqNm"]);
		});
	});

	gf_ContextMenu(st0201List, "작업요청서추이분석");
	gf_ContextMenu(st0201SubList, "작업요청서추이분석") ;

	$("#fEndDate").on("change", function(){
		$("#fStartDate").val(ax5.util.date($("#fEndDate").val(), {add:{y:-1},  return:'yyyy-MM'}));
	});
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
    //var fEndDate = date.getFullYear() + "-" + ("0"+(date.getMonth()+1)).slice(-2);
    //$("#fEndDate").val(fEndDate);
	//var fStartDate = date.getFullYear() -1 + "-" + ("0"+(date.getMonth()+1)).slice(-2);
	//$("#fStartDate").val(fStartDate);

    $("#fStartDate").val(ax5.util.date(new Date(), {add:{y:-1},  return:'yyyy-MM'}));
    $("#fEndDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM'}));

	gf_GetCommCds("WO_TP", ds_WoTpCdDs, function () {
		ds_WoTpCdDs.insert(0, CONST_FILTER_EMPTY);
    });

    if( v_mainDiv == "MAIN") {
    	$("#formRetrieve").trigger("click") ;
    	v_mainDiv = "" ; //넘어온 파라미터값 초기화
    }

}

function cf_RetrieveST0201Chart() {
	var params = {
			revNo : gv_revNo,
			fStartDate : $("#fStartDate").val(),
			fEndDate   : $("#fEndDate").val(),
			fcon       : $("input:radio[name=fcon]:checked").val(),
			fwoTp	   : $('#fwoTp').val(),
			finputNo   : $("#finputNo").val()
		};

	gf_Transaction("RETRIEVE_ST0201_CHART_LIST", "/pw/st/retrieveST0201Chart.xpl", params, {}, "f_Callback", true);
}


function cf_RetrieveST0201() {
	var params = {
			revNo : gv_revNo,
			fStartDate : $("#fStartDate").val().substr(0,7),
			fEndDate   : $("#fEndDate").val().substr(0,7),
			fcon       : $("input:radio[name=fcon]:checked").val(),
			fwoTp	   : $('#fwoTp').val(),
			finputNo   : $('#finputNo').val()
		};

	gf_Transaction("RETRIEVE_ST0201_LIST", "/pw/st/retrieveST0201List.xpl", params, {}, "f_Callback", true);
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
	case "RETRIEVE_ST0201_LIST":
		ds_St0201SubList.clear();
		ds_ST0201List.setAllData(resultData.ds_ST0201List);

		if($("input:radio[name=fcon]:checked").val() == 'C') {
			st0201List.updateColumn({key: "chartNm", align : "left", label: "설비명"}, 1);
		}
		if(resultData.ds_ST0201List != null ) {
			st0201List.updateColumn({key: "count1", align : "center", label: resultData.ds_ST0201List[0].date1}, 2);
			st0201List.updateColumn({key: "count2", align : "center", label: resultData.ds_ST0201List[0].date2}, 3);
			st0201List.updateColumn({key: "count3", align : "center", label: resultData.ds_ST0201List[0].date3}, 4);
			st0201List.updateColumn({key: "count4", align : "center", label: resultData.ds_ST0201List[0].date4}, 5);
			st0201List.updateColumn({key: "count5", align : "center", label: resultData.ds_ST0201List[0].date5}, 6);
			st0201List.updateColumn({key: "count6", align : "center", label: resultData.ds_ST0201List[0].date6}, 7);
			st0201List.updateColumn({key: "count7", align : "center", label: resultData.ds_ST0201List[0].date7}, 8);
			st0201List.updateColumn({key: "count8", align : "center", label: resultData.ds_ST0201List[0].date8}, 9);
			st0201List.updateColumn({key: "count9", align : "center", label: resultData.ds_ST0201List[0].date9}, 10);
			st0201List.updateColumn({key: "count10", align : "center", label: resultData.ds_ST0201List[0].date10}, 11);
			st0201List.updateColumn({key: "count11", align : "center", label: resultData.ds_ST0201List[0].date11}, 12);
			st0201List.updateColumn({key: "count12", align : "center", label: resultData.ds_ST0201List[0].date12}, 13);
		}

		break;
	case "RETRIEVE_ST0201_LIST_SUB":
		ds_St0201SubList.setAllData(resultData.ds_St0201SubList);
		break;
	case "RETRIEVE_ST0201_CHART_LIST":
		var _dataResult = resultData["ds_ST0201ListChart"];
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
	gf_PasteData(ds_ST0201List, rowIndex, colIndex);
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
	//ds_ST0201List.saveRow();
	if ( ds_ST0201List.isUpdate() ) {
		return gf_ConfirmMsg("bqs.cfm.tabClosed");
	}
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