/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/
/*Menu Dataset */
var ds_ST0901List = new DataSet([ "eqLoc", "eqLocNm", "failureCnt", "repairHour", "brokenHour", "workHour", "mttr", "mtbf", "userAmt", "repairAmt"]);

var ds_PlantCode = new DataSet([ "code", "value" ]); // 사업장코드
var ds_FactoryCode  = new DataSet(["code", "value", "refCd1"]); // 사업부코드
var ds_WoTpCode  = new DataSet(["code", "value", "refCd1"]); // 작업구분


var newDate = new Date();
/* Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;

var CdRowNum = 0 ;

var v_GetPisition = 0; ;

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

	st0901List = new ax5.ui.grid({
		target : $('#st0901List'),
		fixedWidth : false,
		columns : [{}]
	});

	st0901List = eval(gf_EnvGrid(st0901List));

    $("#tabs").tabs({
		active : 0
	});
}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_ST0901List.bind(st0901List);

	ds_PlantCode.bind($("select[name=plantCodeS]")[0], {val: "code", text: "value"});
	ds_FactoryCode.bind($("select[name=factoryCodeS]")[0], {val: "code", text: "value"});
	ds_WoTpCode.bind($("select[name=woTpS]")[0], {val: "code", text: "value"});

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

	$("#formRetrieve").click(function() {
		cf_RetrieveST0901List();
	});

	// 엑셀 다운로드
	gf_ContextMenu(st0901List, "설비가동율");

	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date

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

	$('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');
	$('#tabs-3').attr('class','tab-pane');

	gf_GetCommCds("PLANT_CODE",  ds_PlantCode);
	gf_GetCommCds("FACTORY_CODE",  ds_FactoryCode);

	gf_GetCommCds("WO_TP",  ds_WoTpCode);
	//gf_GetCommCds("EQ_GRD",  ds_EqGrd);


	$("#plantCodeS").val(gv_plantCd);
	$("#factoryCode").val(gv_factoryCd);

	//$("#plantCodeS").multipleSelect({width: 250});
	//$("#factoryCodeS").multipleSelect({width: 250});
	$('#woTpS').multipleSelect({width: 200});


	var date1 = new Date();
	date1.setDate(date1.getDate() - 7);

	$("#fStartDate").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));
	$("#fEndDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

}


function cf_RetrieveST0901List() {

	//var plantCodeS = gf_MultiSelectParam($("#plantCodeS").val());
	//var factoryCodeS = gf_MultiSelectParam($("#factoryCodeS").val());
	//var eqGrdS = gf_MultiSelectParam($("#eqGrdS").val());

	var woTpS = gf_MultiSelectParam($("#woTpS").val());

	var params = {
			         plantCode   : $("#plantCodeS").val()
				   , factoryCode : $("#factoryCodeS").val()
			       , fStartDate  : $("#fStartDate").val()
			       , fEndDate    : $("#fEndDate").val()
			       , fWoTp       : woTpS
			     }


console.log(params);
	gf_Transaction("RETRIEVE_ST0901", "/pw/st/retrieveST0901List.xpl", params, {}, "f_Callback", true);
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
		case "RETRIEVE_ST0901":
			ds_ST0901List.setAllData(resultData.ds_ST0901List);
			if (ds_ST0901List.size() > 0) {
				ds_ST0901List.setPosition(v_GetPisition);
			}

			// 차트 만들기
			if (ds_ST0901List.size() > 0) {
				var _dataResult = resultData["ds_ST0901List"];
				var categoryList = [];
				var seriesValMttr = [];
				var seriesValMtbf = [];

				var dataValMttr = [];
				var dataValMtbf = [];

				if (_dataResult) {
        			_dataResult.forEach(function(obj,index) {
        			categoryList.push(obj.eqLocNm);

        			dataValMttr.push(parseFloat(obj.mttr));
        			dataValMtbf.push(parseFloat(obj.mtbf));
        			});
        		}

        		seriesValMttr.push({ type : 'column',  name: 'MTTR(M)' , data:dataValMttr } );
        		seriesValMtbf.push({ type : 'column',  name: 'MTBF(H)' , data:dataValMtbf } );

        		f_makeChartMttr(categoryList, seriesValMttr);
        		f_makeChartMtbf(categoryList, seriesValMtbf);
			}
		break;
	}
}

//MTTR 차트
function f_makeChartMttr(categoryList, seriesVal){
	chartMttrGrid = new Highcharts.Chart({
		chart: {
			renderTo: 'chartMttrGrid'
			//height : 670,
			//width : 1600
		},
	    title: {
	        text: ''
	    },
	    exporting: { enabled: false },
		credits: {
            enabled: false
        },
	    xAxis: {
	    	categories : categoryList
	    },
    	yAxis: {
    		min: 0,
        	title: {
            	text: 'MTTR(M)',
            	style: {
                	color: Highcharts.getOptions().colors[1]
            	}
        	},
        	stackLabels : {
				enabled : true
			}
    	},
	    legend: {
	        shadow: false
	    },
    	tooltip: {
        	shared: true
    	},
		exporting: {
	        enabled: true
	    },
		plotOptions : {
			column : {
				dataLabels : {
					enabled : true,
					color : (Highcharts.theme && Highcharts.theme.dataLabelsColor)

				}
			}
		},
	    series : seriesVal

	})
}

//MTBF 차트
function f_makeChartMtbf(categoryList, seriesVal){
	chartMtbfGrid = new Highcharts.Chart({
		chart: {
			renderTo: 'chartMtbfGrid'
			//height : 670,
			//width : 1600
		},
	    title: {
	        text: ''
	    },
	    exporting: { enabled: false },
		credits: {
            enabled: false
        },
	    xAxis: {
	    	categories : categoryList
	    },
    	yAxis: {
    		min: 0,
        	title: {
            	text: 'MTBF(H)',
            	style: {
                	color: Highcharts.getOptions().colors[1]
            	}
        	},
        	stackLabels : {
				enabled : true
			}
    	},
	    legend: {
	        shadow: false
	    },
    	tooltip: {
        	shared: true
    	},
		exporting: {
	        enabled: true
	    },
		plotOptions : {
			column : {
				dataLabels : {
					enabled : true,
					color : (Highcharts.theme && Highcharts.theme.dataLabelsColor)

				}
			}
		},
	    series : seriesVal

	})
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
	if (ds_ST0901List.isUpdate() ) {
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}
