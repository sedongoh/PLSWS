﻿﻿﻿/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/
/*Menu Dataset */
var ds_KC0101ChartData = new DataSet(["symptmDesc","symptmCd","symptmCount"]);
var ds_ResultList = new DataSet(["companyCd", "symptmCd", "symptmDesc", "woMngNo", "workRegionCd", "failCd", "reprCd", "cmmnt", "woNo", "failDesc", "reprDesc", "symptmCmmnt", "reprCmmnt", "failCmmnt"]);

var ds_fWoTpCdDs = new DataSet(["code", "value"]);
var ds_fRepairTp = new DataSet(["code", "value"]);

var series_data = [];
/*Selector box to be used for grid system list, a list of Local */

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author pochul2423
* @since 2019-07-18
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
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Init
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{
	resultList = new ax5.ui.grid({
		target : $('#resultList'),
		columns : [ ]
		});

	resultList = eval(gf_EnvGrid(resultList)) ;
}

/**
* @class When Form Onload - DataSet Binding
* @author pochul2423
* @since 2017-03-08
*
*
*
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid (the Menu) in the data set (Menu) to bind to.*/
	ds_ResultList.bind(resultList);

	ds_fWoTpCdDs.bind($("#fWoTp")[0], {val: "code", text: "value"});
	ds_fRepairTp.bind($("#fRepairTp")[0], {val: "code", text: "value"});
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SetEventListener()
{
	/* Menu to be viewed. */
	$("#kc0101Retrieve").click(function(){
		cf_RetrieveKC0101ChartData();
	});
}

/**
* @class When Form Onload - Form Init
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
	gf_GetCommCds("WO_TP",  ds_fWoTpCdDs);
	gf_GetCommCds("REPAIR_TP",  ds_fRepairTp);

	$('#fWoTp').multipleSelect({width: 200});
	$('#fRepairTp').multipleSelect({width: 200});

	cf_RetrieveKC0101ChartData();
}


/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveKC0101ChartData(){
	var fWoTp = gf_MultiSelectParam($("#fWoTp").val());
	var fRepairTp = gf_MultiSelectParam($("#fRepairTp").val());

	var params ={
		fWoTp : fWoTp,
		fRepairTp : fRepairTp
	};

	var dataSets ={
	};

	gf_Transaction("RETRIEVE_CHART_DATA", "/pw/kc/retrieveKC0101ChartData.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveKC0101ChartDetail(symptmCd){
	var params ={
		companyCd : gv_companyCd,
		symptmCd : symptmCd
	};

	var dataSets ={
	};

	gf_Transaction("RETRIEVE_CHART_DETAIL", "/pw/kc/retrieveKC0101ChartDetail.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_CHART_DATA" :
	  		series_data = [];

	  		if(resultData.ds_KC0101ChartData.length > 0){
	  			f_Series_data(resultData.ds_KC0101ChartData);

	  			cf_RetrieveKC0101ChartDetail(resultData.ds_KC0101ChartData[0].symptmCd);
	  		}

			break;
		case "RETRIEVE_CHART_DETAIL" :
			ds_ResultList.clear();

			if(resultData.ds_KC0101ChartDetail.length > 0){
				ds_ResultList.setAllData(resultData.ds_KC0101ChartDetail);
			}

			break;
	  	default :
	  		break;
	  }
}

function f_Series_data(ds_KC0101ChartData){

	var total = 0;

	// 백분율을 위한 전체 카운트 총합 구하기
	ds_KC0101ChartData.forEach(function(data) {
		total += data.symptmCount;
	});

	for (var i = 0; i < ds_KC0101ChartData.length; i++) {


		if(i == 0){
			series_data.push(
				{
					"name" : ds_KC0101ChartData[i].symptmDesc,
					"code" : ds_KC0101ChartData[i].symptmCd,
					"y" : Number(((ds_KC0101ChartData[i].symptmCount / total)*100).toFixed(2)),
					"sliced" : true,
					"selected" : true
				}
			);
		}else{
			series_data.push(
				{
					"name" : ds_KC0101ChartData[i].symptmDesc,
					"code" : ds_KC0101ChartData[i].symptmCd,
					"y" : Number(((ds_KC0101ChartData[i].symptmCount / total)*100).toFixed(2)),
					"sliced" : false,
					"selected" : false
				}
			);
		}
	}

	Highcharts.chart('container', {
	    chart: {
	        plotBackgroundColor: null,
	        plotBorderWidth: null,
	        plotShadow: false,
	        type: 'pie'
	    },
	    title: {
	        text: '고장설계 통계',
	        align: 'center'
	    },
	    tooltip: {
	        pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
	    },
	    accessibility: {
	        point: {
	            valueSuffix: '%'
	        }
	    },
	    plotOptions: {
	        pie: {
	            allowPointSelect: true,
	            cursor: 'pointer',
	            dataLabels: {
	                enabled: true,
	                format: '<b>{point.name}</b>: {point.percentage:.1f} %'
	            },
	            events: {
		        	click: function(e) {
					    cf_RetrieveKC0101ChartDetail(e.point.code);
					}
		        }
	        }
	    },
	    series: [{
	        name: 'Brands',
	        colorByPoint: true,
	        data: series_data
	    }]
	});
}