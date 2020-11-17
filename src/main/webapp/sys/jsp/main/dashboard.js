/**
 * @class 화면에서 사용될 전역변수를 아래에 기술함.
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */

//작업번호
//var ds_OrderCdList = new DataSet(["orderCd", "orderName"]);
//작업버전
//var ds_OrderVerList = new DataSet(["orderVer", "orderVerName"]);
//중공정 List
//var ds_LProcessCdList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "processName", "highProcessCd", "processDiv", "processLvl", "workCondition", "workConditionName",
//                                    "dtlCnt", "cmplCnt", "smatCnt", "mmatCnt", "ematCnt", "manCnt", "fileAtchId", "completeRate"]);
var ds_MainNotiList = new DataSet([ "notiNo", "notiNm"]);
var ds_chart1 = new DataSet([]);
var ds_chart2 = new DataSet([]);
var ds_weather = new DataSet([]);

var ds_WorkInfoCntList = new DataSet(["woReq", "woPlan", "wo", "pmi"]);
var ds_ApprInfoCntList = new DataSet([]);
var ds_NoticeList = new DataSet(["notiNo", "notiNm", "fstRegUser", "fstRegDt"]);
var ds_SafetyList = new DataSet(["notiNo", "notiNm", "fstRegUser", "fstRegDt"]);

var jsonData ;
var CdRowNum = 0 ;
var notiNo ;
var weatherChkSts = "PRCS" ;

var v_eqClsDiv ;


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

	 var date = new Date();
	    var d = date.getDate();
	    var m = date.getMonth();
	    var y = date.getFullYear();

	    var calendar = $('#calendar').fullCalendar({
	        header: {
	            left: 'prev,today,next,',
	            center: 'title',
	            right: 'month,agendaWeek,agendaDay'
	        },
	        selectable: true,
	        selectHelper: true,
	        select: function(start, end, allDay) {
	            var title = prompt('Event Title:');
	            if (title) {
	                calendar.fullCalendar('renderEvent',
	                        {
	                            title: title,
	                            start: start,
	                            end: end,
	                            allDay: allDay
	                        },
	                true // make the event "stick"
	                        );
	            }
	            calendar.fullCalendar('unselect');
	        },
	        editable: true,
	        events: [
	            {
	                title: 'All Day Event',
	                start: new Date(y, m, 1),
	                className: 'label label-success'
	            },
	            {
	                title: 'Long Event',
	                start: new Date(y, m, d - 5),
	                end: new Date(y, m, d - 2),
	                className: 'label label-info'
	            },
	            {
	                id: 999,
	                title: 'Repeating Event',
	                start: new Date(y, m, d - 3, 16, 0),
	                allDay: false,
	                className: 'label label-warning'
	            },
	            {
	                id: 999,
	                title: 'Repeating Event',
	                start: new Date(y, m, d + 4, 16, 0),
	                allDay: false,
	                className: 'label label-inverse'
	            },
	            {
	                title: 'Meeting',
	                start: new Date(y, m, d, 10, 30),
	                allDay: false,
	                className: 'label label-important'
	            },
	            {
	                title: 'Lunch',
	                start: new Date(y, m, d, 12, 0),
	                end: new Date(y, m, d, 14, 0),
	                allDay: false
	            },
	            {
	                title: 'Birthday Party',
	                start: new Date(y, m, d + 1, 19, 0),
	                end: new Date(y, m, d + 1, 22, 30),
	                allDay: false
	            },
	            {
	                title: 'Click for Google',
	                start: new Date(y, m, 28),
	                end: new Date(y, m, 29),
	                url: 'http://google.com/'
	            }
	        ]
	    });
}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

}

/**
 * @class When Form Onload - Element/Component Event Init.
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetEventListener() {

	$("#toggleBtn0").click(function(){
		if($("#collapseBtn").attr('class') == "svg-inline--fa fa-angle-down fa-w-10"  ) {
			for(var i=4; i < ds_weather.size(); i++ ) {
				$("#col_" + ds_weather.get(i, "eqNo")).show();
			}
			$("#collapseBtn").attr("class","fa fa-angle-up") ;
		}

		if($("#collapseBtn").attr('class') == "svg-inline--fa fa-angle-up fa-w-10"  ) {
			for(var i=4; i < ds_weather.size(); i++ ) {
				$("#col_" + ds_weather.get(i, "eqNo")).hide();
			}
			$("#collapseBtn").attr("class","fa fa-angle-down") ;
		}
	});

	$("#toggleBtn1,#toggleBtn2,#toggleBtn3,#toggleBtn4,#toggleBtn5,#toggleBtn6,#toggleBtn7").click(function(){
		if( $(this).attr("aria-expanded") == "true" ) {
			 $(this).find('svg').attr('class','svg-inline--fa fa-angle-down fa-w-10');
		}

		if( $(this).attr("aria-expanded") == "false" ) {
			$(this).find('svg').attr('class','svg-inline--fa fa-angle-up fa-w-10');
		}

	});

	// 공지사항 더보기 버튼
	$("#notiGoAdd").click(function() {
		f_moveNoti("", "SM0601");
	});

	// 안전속보 더보기 버튼
	$("#safetyGoAdd").click(function() {
		f_moveNoti("", "SM0801");
	});

	$("#notiList").on("click", "[id^='noti_']" , function(){
		var notiId = $(this).attr("id");
		notiNo = notiId.substring(5) ;

		cf_RetrieveNoti(notiNo,"notice");

	});

	$("#safetyList").on("click", "[id^='safe_']" , function(){
		var safeId = $(this).attr("id");
		notiNo = safeId.substring(5) ;

		cf_RetrieveNoti(notiNo,"safety");

	});

	$("#modalNotiGo").on("click", function(){
		var menuCd = "";
		if($("#notiDivVal").val() == "notice") {
			menuCd = "SM0601"
		}
		if($("#notiDivVal").val() == "safety") {
			menuCd = "SM0801"
		}
		f_moveNoti(notiNo,menuCd);

	});

	$('#fileAtchImg').on('click',function() {
		var param = {
				fileAttach : $('#fileAtchId').val(),
				saveYn : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
		};
		gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
	});


	$('#woReq').on('click',function() {
		f_moveWorkOrder("", "WO0101","AA");
	});

	$('#woPlan').on('click',function() {
		f_moveWorkOrder("", "WO0201","BA");
	});

	$('#wo').on('click',function() {
		f_moveWorkOrder("", "WO0301","CA");
	});

	$('#pmi').on('click',function() {
		f_moveCheckResult("", "IN0401");
	});

	$('#appCount').on('click',function() {
		var params = {
			flowSts : 'Z',
			flowTran : 'P'
		};
		f_moveAppr(params, "AF0201");

	});

	$('#reqCount').on('click',function() {
		var params = {
			flowSts : 'A',
			userId : gv_userId,
			paramType : 'REQ'
		};
		f_moveAppr(params, "AF0101");

	});

	$('#compCount').on('click',function() {
		var params = {
			flowSts : 'A',
			userId : gv_userId,
			paramType : 'COMP'
		};
		f_moveAppr(params, "AF0101");

	});

	$('#notCount').on('click',function() {
		var params = {
			flowSts : 'Z',
			apprDiv : 'NT',
			flowTran : 'P'
		};

		f_moveAppr(params, "AF0301");

	});

	$("#weather").on("click", ".fair_bottom [id^='weather_']" , function(){
		var weatherId = $(this).attr('id').substring(8);
		if($("#woCnt_"+weatherId).val() == 0 && $("#totCnt_"+weatherId).val() == 0) {
			gf_ToastMsg('조회 데이터가 없습니다', 'danger', 'N') ;
		} else {
			f_moveWorkOrder(weatherId, "WO0201","");
		}
	});

	$("#prcsWeather").on('click',function() {
		$("#prcsWeather").css('background-color','#000');
		$("#prcsWeather").css('color','#fff');
		$("#prcsWeather").css('font-weight','bold');
		$("#tpWeather").css('background-color','');
		$("#tpWeather").css('color','');
		$("#tpWeather").css('font-weight','');
		$("#locWeather").css('background-color','');
		$("#locWeather").css('color','');
		$("#locWeather").css('font-weight','');
		weatherChkSts = "PRCS" ;

		retrieveWeatherPrcsMT() ;
	});
	$("#tpWeather").on('click',function() {
		$("#tpWeather").css('background-color','#000');
		$("#tpWeather").css('color','#fff');
		$("#tpWeather").css('font-weight','bold');
		$("#prcsWeather").css('background-color','');
		$("#prcsWeather").css('color','');
		$("#prcsWeather").css('font-weight','');
		$("#locWeather").css('background-color','');
		$("#locWeather").css('color','');
		$("#locWeather").css('font-weight','');
		weatherChkSts = "TP" ;

		retrieveWeatherTpMT() ;
	});
	$("#locWeather").on('click',function() {
		$("#locWeather").css('background-color','#000');
		$("#locWeather").css('color','#fff');
		$("#locWeather").css('font-weight','bold');
		$("#prcsWeather").css('background-color','');
		$("#prcsWeather").css('color','');
		$("#prcsWeather").css('font-weight','');
		$("#tpWeather").css('background-color','');
		$("#tpWeather").css('color','');
		$("#tpWeather").css('font-weight','');
		weatherChkSts = "LOC" ;

		retrieveWeatherLocMT() ;
	});

	$("#btnSync").on('click',function() {
		if(weatherChkSts == "PRCS") {
			retrieveWeatherPrcsMT() ;
		} else if(weatherChkSts == "TP") {
			retrieveWeatherTpMT() ;
		} else if(weatherChkSts == "LOC") {
			retrieveWeatherLocMT() ;
		}

	});



}

/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {
	retrieveWeatherPrcsMT();
	retrieveWorkInfoCntList();
	retrieveApprInfoCntList();
	retrieveNotiList();
	retrieveSafetyList();
	retrieveWeekInspectionChart();
	retrieveWorkOrderAnalysisChart();
	//f_makeChart2();
}

/**
 * @class Transaction Callback Function
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function f_Callback(strSvcId,  resultData) {

	if (!gf_ChkTransaction(strSvcId, resultData, true)) {
		return;
	}

	switch(strSvcId) {
	  	case "RETRIEVE_WORKORDERCNTLIST" :
	  		$("#woReq").empty();
	  		$("#woPlan").empty();
	  		$("#wo").empty();
	  		$("#pmi").empty();

	  		ds_WorkInfoCntList.setAllData(resultData.ds_WorkInfoCntList);

	  		$('#woReq').append('<a>' + resultData.ds_WorkInfoCntList[0].woReq  + '건</a>' );
	  		$('#woPlan').append('<a style="cursor: pointer;">' + resultData.ds_WorkInfoCntList[0].woPlan + '건</a>');
	  		$('#wo').append('<a style="cursor: pointer;">' + resultData.ds_WorkInfoCntList[0].wo + '건</a>');
	  		$('#pmi').append('<a style="cursor: pointer;">' + resultData.ds_WorkInfoCntList[0].pmi + '건</a>');

			break;
	  	case "RETRIEVE_APPRINFOCNTLIST" :
	  		$("#appCount").empty();
	  		$("#notCount").empty();
	  		$("#reqCount").empty();
	  		$("#compCount").empty();
	  		ds_ApprInfoCntList.setAllData(resultData.ds_ApprInfoCntList);

	  		$('#appCount').append('<a style="cursor: pointer;">' + resultData.ds_ApprInfoCntList[0].appcount + '건</a>');
	  		$('#reqCount').append('<a style="cursor: pointer;">' + resultData.ds_ApprInfoCntList[0].reqcount + '건</a>');
	  		$('#compCount').append('<a style="cursor: pointer;">' + resultData.ds_ApprInfoCntList[0].compcount + '건</a>');
	  		$('#notCount').append('<a style="cursor: pointer;">' + resultData.ds_ApprInfoCntList[0].notcount + '건</a>');

			break;
	  	case "RETRIEVE_NOTICELIST" :
	  		$("#notiList").empty();
	  		ds_NoticeList.setAllData(resultData.ds_NoticeList);

	  		for(var i = 0; i < resultData.ds_NoticeList.length; i++ ) {
	  			var j = i+1;
	  			$('#notiList').append('<tr><td style="text-align:center;">' + j + '</td><td style="text-align:left;"><a style="cursor: pointer;" id="noti_' + resultData.ds_NoticeList[i].notiNo +'">' + resultData.ds_NoticeList[i].notiNm + '</a></td><td style="text-align:center;">' + resultData.ds_NoticeList[i].fstRegDt + ' / ' + resultData.ds_NoticeList[i].fstRegUser + '</td></tr>');
	  		}

			break;
	  	case "RETRIEVE_SAFETYLIST" :
	  		$("#safetyList").empty();
	  		ds_SafetyList.setAllData(resultData.ds_SafetyList);
	  		for(var i = 0; i < resultData.ds_SafetyList.length; i++ ) {
	  			var j = i+1;
	  			$('#safetyList').append('<tr><td style="text-align:center;">' + j + '</td><td style="text-align:left;"><a style="cursor: pointer;" id="safe_' + resultData.ds_SafetyList[i].notiNo +'">' + resultData.ds_SafetyList[i].notiNm + '</a></td><td style="text-align:center;">' + resultData.ds_SafetyList[i].fstRegDt + ' / ' + resultData.ds_SafetyList[i].fstRegUser + '</td></tr>');
	  		}

			break;

		case "RETRIEVE_NOTI" :
	  		if(resultData.ds_NotiFormList.length == 0) return;
	  		if($(window)[0].innerWidth < 1000) {
	  			$('#notiModal').css('top',Math.max(0,(($('#notiDiv').offset().top)*0.9))+'px');
	  		} else {
	  			$('#notiModal').css('top','0px');
	  		}
	 		 $("#notiModal").modal('show');
	 		 if(resultData.ds_NotiFormList[0].notiDiv == 'notice') {
	 		 	$("#modalNotiGo").html("공지사항이동");
	 		 	$("#notiDivVal").val("notice");
	 		 }
	 		 if(resultData.ds_NotiFormList[0].notiDiv == 'safety') {
	 		 	$("#modalNotiGo").html("안전속보이동");
	 		 	$("#notiDivVal").val("safety");
	 		 }

	 		 if(resultData.ds_NotiFormList[0].fileAtchId != null) {
	 			 $('#fileAtchId').val(resultData.ds_NotiFormList[0].fileAtchId);
	 			 $('#fileAtchDiv').show();
	 		 }
		     $("#notiModalTitle").text(" " + resultData.ds_NotiFormList[0].notiNm);
		     $("#notiModalUser").text(resultData.ds_NotiFormList[0].fstRegDt + " / " + resultData.ds_NotiFormList[0].userNm);
			 $("#notiModalContent").text(resultData.ds_NotiFormList[0].cmmnt);
			break;

		case "RETRIEVE_WEEKINSPECTIONCHART" :
	  		ds_chart1.setAllData(resultData.ds_chart1);
	  		f_makeChart1();
			break;

		case "RETRIEVE_WORKORDERANALYSISCHART" :
			var currentDay = new Date();
			var theYear = currentDay.getFullYear();
			var theMonth = currentDay.getMonth()+1;
			theMonth = String(theMonth).length === 1 ? '0' + theMonth : theMonth;

			var currentDate = theYear + "-" + theMonth;

	  		var _dataResult = resultData["ds_chart2"];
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
			var startMonth = parseInt(currentDate.substr(5,2),10);
			//챠트달에 넣을 배열
			var month = [];

			var j = 0;

			for(i= startMonth; i<13; i++)
			{
				month.push(startMonth + j+"월");
				j++;
			}

			for(i= 1; i<startMonth; i++)
			{
				month.push(i+"월");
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
			}
			//else {
			//	gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
			//}

			if(_dataResult != null ) {
				for(var i=0;i < _dataResult.length; i++) {
					var datas = [count1[i],count2[i],count3[i],count4[i],count5[i],count6[i],count7[i],count8[i],count9[i],count10[i],count11[i],count12[i]];
					seriesVal.push({ name:chartNm[i], data:datas });

				}
			}

			f_makeChart2(categoryList, seriesVal, month);

		break;
	case "RETRIEVE_WEATHER" :
  		ds_weather.setAllData(resultData.ds_weather);
  		makeWeaterMT() ;
		break;
	default:
		break;
	}
}

function f_ProcessClick(processCd) {
	gf_AlertMsg("gw.err.noSaveData");
}

/**
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	ds_WorkInfoList.saveRow();
	if (ds_WorkInfoList.isUpdate()){
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}

function retrieveWorkInfoCntList(){
	var params = {
		orgCd : gv_orgCd
	};

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_WORKORDERCNTLIST", "/sys/sysMgmt/main/retrieveWorkInfoCntList.xpl", params, dataSets, "f_Callback", true);
}

function retrieveApprInfoCntList(){

	var currentDay = new Date();
	var theYear = currentDay.getFullYear();
	var theMonth = currentDay.getMonth();
	var theDate  = currentDay.getDate();
	var theDayOfWeek = currentDay.getDay();

	var thisWeek = '';

	var resultDay = new Date(theYear, theMonth, theDate + (0 - theDayOfWeek));
	var yyyy = resultDay.getFullYear();
	var mm = Number(resultDay.getMonth()) + 1;
	var dd = resultDay.getDate();

	mm = String(mm).length === 1 ? '0' + mm : mm;
	dd = String(dd).length === 1 ? '0' + dd : dd;

	startWeekDay = yyyy + '-' + mm + '-' + dd;



	var params = {
		userId : gv_userId,
		fstRegDt : startWeekDay
	};

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_APPRINFOCNTLIST", "/sys/sysMgmt/main/retrieveApprInfoCntList.xpl", params, dataSets, "f_Callback", true);
}

function retrieveNotiList(){
	gf_Transaction("RETRIEVE_NOTICELIST", "/sys/sysMgmt/main/retrieveNotiList.xpl", {}, {}, "f_Callback", true);
}

function retrieveSafetyList(){
	gf_Transaction("RETRIEVE_SAFETYLIST", "/sys/sysMgmt/main/retrieveSafetyList.xpl", {}, {}, "f_Callback", true);
}


function retrieveWeekInspectionChart(){

	var currentDay = new Date();
	var theYear = currentDay.getFullYear();
	var theMonth = currentDay.getMonth();
	var theDate  = currentDay.getDate();
	var theDayOfWeek = currentDay.getDay();

	var thisWeek = [];

	for(var i=0; i<7; i++) {
	  var resultDay = new Date(theYear, theMonth, theDate + (i - theDayOfWeek));
	  var yyyy = resultDay.getFullYear();
	  var mm = Number(resultDay.getMonth()) + 1;
	  var dd = resultDay.getDate();

	  mm = String(mm).length === 1 ? '0' + mm : mm;
	  dd = String(dd).length === 1 ? '0' + dd : dd;

	  thisWeek[i] = yyyy + '-' + mm + '-' + dd;
	}

	var params = {
		sunday     : thisWeek[0],
		monday     : thisWeek[1],
		tuesday    : thisWeek[2],
		wednesday  : thisWeek[3],
		thursday   : thisWeek[4],
		friday     : thisWeek[5],
		saturday   : thisWeek[6]

	};

	var dataSets ={
	};
	 gf_Transaction("RETRIEVE_WEEKINSPECTIONCHART", "/sys/sysMgmt/main/retrieveWeekInspectionChart.xpl", params, dataSets, "f_Callback", true);
}

function f_moveAppr(param, menuCd) {
	parent.$('body').addClass("sidebar-left-hidden");
	parent.$("#main").hide(0, function(){
		parent.$("#tabMain").show(0, function(){
		});
	});

	var params = param;

	parent.f_TopMenu(menuCd.substring(0,2));
	$("#menu1").click();
	parent.f_AddTab(menuCd, params) ;	//공지사항 화면 오픈
}

function f_moveMT0201(params, menuCd) {
	parent.$('body').addClass("sidebar-left-hidden");
	parent.$("#main").hide(0, function(){
		parent.$("#tabMain").show(0, function(){
		});
	});

	parent.f_TopMenu(menuCd.substring(0,2));
	$("#menu1").click();
	parent.f_AddTab(menuCd, params) ;	//공지사항 화면 오픈
}

function f_moveWorkOrder(param, menuCd,woSts) {
	parent.$('body').addClass("sidebar-left-hidden");
	parent.$("#main").hide(0, function(){
		parent.$("#tabMain").show(0, function(){
		});
	});

	if(weatherChkSts == 'PRCS') {
		v_eqClsDiv = 'EQ_PRCS' ;
	} else if(weatherChkSts == 'TP') {
		v_eqClsDiv = 'EQ_TP' ;
	} else if(weatherChkSts == 'LOC') {
		v_eqClsDiv = 'EQ_LOC' ;
	}

	var params = {
		woSts : woSts,
		orgCdDesc : gv_orgNm,
		orgCd : gv_orgCd,
		clsCdOne : param,
		eqClsDiv : v_eqClsDiv
	};

	parent.f_TopMenu(menuCd.substring(0,2));
	$("#menu1").click();
	parent.f_AddTab(menuCd, params) ;	//공지사항 화면 오픈
}

function f_moveCheckResult(param, menuCd) {
	parent.$('body').addClass("sidebar-left-hidden");
	parent.$("#main").hide(0, function(){
		parent.$("#tabMain").show(0, function(){
		});
	});

	var currentDay = new Date();
	var theYear = currentDay.getFullYear();
	var theMonth = currentDay.getMonth()+1;
	var theDate  = currentDay.getDate();
	theMonth = String(theMonth).length === 1 ? '0' + theMonth : theMonth;
	theDate = String(theDate).length === 1 ? '0' + theDate : theDate;

	var fDate = theYear + "-" + theMonth + "-" + theDate;

	var params = {
		fDate : fDate,
		orgCdDesc : gv_orgNm,
		orgCd : gv_orgCd
	};

	parent.f_TopMenu(menuCd.substring(0,2));
	$("#menu1").click();
	parent.f_AddTab(menuCd, params) ;	//공지사항 화면 오픈
}

function f_moveNoti(param, menuCd) {
	parent.$('body').addClass("sidebar-left-hidden");
	parent.$("#main").hide(0, function(){
		parent.$("#tabMain").show(0, function(){
		});
	});

	var params = {
		notiNo:param
	};

	parent.f_TopMenu(menuCd.substring(0,2));
	$("#menu1").click();
	parent.f_AddTab(menuCd, params) ;	//공지사항 화면 오픈
}

function cf_RetrieveNoti(notiNo, notiDiv){
	var params = {
		notiNo : notiNo,
		notiDiv : notiDiv
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_NOTI", "/sys/sysMgmt/notiForm/retrieveNotiFirst.xpl", params, dataSets, "f_Callback", true);
}

function retrieveWorkOrderAnalysisChart(){

	var currentDay = new Date();
	var theYear = currentDay.getFullYear();
	var theMonth = currentDay.getMonth()+1;
	theMonth = String(theMonth).length === 1 ? '0' + theMonth : theMonth;

	var currentDate = theYear + "-" + theMonth;

	var params = {
		currentDate : currentDate
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WORKORDERANALYSISCHART", "/sys/sysMgmt/main/retrieveWorkOrderAnalysisChart.xpl", params, dataSets, "f_Callback", true);
}

function f_makeChart1() {
	var planData = [ds_chart1.getAllData()[0].sundayplan, ds_chart1.getAllData()[0].mondayplan, ds_chart1.getAllData()[0].tuesdayplan, ds_chart1.getAllData()[0].wednesdayplan, ds_chart1.getAllData()[0].thursdayplan, ds_chart1.getAllData()[0].fridayplan, ds_chart1.getAllData()[0].saturdayplan];
	var resultData = [ds_chart1.getAllData()[0].sundayresult, ds_chart1.getAllData()[0].mondayresult, ds_chart1.getAllData()[0].tuesdayresult, ds_chart1.getAllData()[0].wednesdayresult, ds_chart1.getAllData()[0].thursdayresult, ds_chart1.getAllData()[0].fridayresult, ds_chart1.getAllData()[0].saturdayresult];
	var dateData = [ds_chart1.getAllData()[0].sunday, ds_chart1.getAllData()[0].monday, ds_chart1.getAllData()[0].tuesday, ds_chart1.getAllData()[0].wednesday, ds_chart1.getAllData()[0].thursday, ds_chart1.getAllData()[0].friday, ds_chart1.getAllData()[0].saturday]

	Highcharts.chart('container1', {
	    chart: {
	        type: 'column',
	        height : 300,
	        width : 480
	    },
	    title: {
	        text: ''
	    },
	    xAxis: {
	        categories: [
	           '일',
		       '월',
		       '화',
		       '수',
		       '목',
		       '금',
		       '토',
	        ]
	    },
	    yAxis: [{
	        min: 0,
	        title: {
	            text: ''
	        }
	    }],
	    legend: {
	        shadow: false
	    },
	    tooltip: {
	        shared: true
	    },
	    plotOptions: {
	        column: {
	            grouping: false,
	            shadow: false,
	            borderWidth: 0
	        }
	    },
	    series: [{
	        name: '계획',
	        color: 'rgba(165,170,217,1)',
	        data: planData,
	        pointDate : dateData,
	        pointPadding: 0.2,
	        pointPlacement: 0,
            point: {
                events: {
                    click: function () {
                    	var params = {
                    		actlYmd : this.series.userOptions.pointDate[this.index],
                    		cmpltYn : 'A'

                    	}
                        f_moveMT0201(params, "IN0401","");
                    }
                }
            }
	    }, {
	        name: '실적',
	        color: 'rgba(126,86,134,.9)',
	        data: resultData,
	        pointDate : dateData,
	        pointPadding: 0.3,
	        pointPlacement: 0,
	        point: {
                events: {
                    click : function () {
                    	var params = {
                    		cmplYmd : this.series.userOptions.pointDate[this.index],
                    		cmpltYn : 'Y'

                    	}
                        f_moveMT0201(params, "IN0401","");
                    }
                }
            }
	    }],
	    credits : {
			enabled : false
		}
	});
}

function f_makeChart2(categoryList, seriesVal, month){
	chartGrid = new Highcharts.Chart({
		chart: {
			renderTo: 'container2',
			type: 'line',
			height : 300,
			width : 480
		},
		title: {
			text: ''
		},
		credits: {
            enabled: false
        },
		xAxis: {
			categories: month,
			width:400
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
			align: 'right',
			verticalAlign: 'bottom',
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
				point: {
					events: {
						click: function () {
							var params = {
								moveDiv : 'MAIN'
							}
							f_moveMT0201(params, "ST0201","");
						}
					}
				},
				pointWidth : 40
			}
		},
		series: seriesVal
	});
}

function retrieveWeatherPrcsMT(){
	var params = {

	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WEATHER", "/sys/sysMgmt/main/retrieveWeatherPrcsMT.xpl", params, dataSets, "f_Callback", true);
}

function retrieveWeatherTpMT(){
	var params = {

	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WEATHER", "/sys/sysMgmt/main/retrieveWeatherTpMT.xpl", params, dataSets, "f_Callback", true);
}


function retrieveWeatherLocMT(){
	var params = {

	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_WEATHER", "/sys/sysMgmt/main/retrieveWeatherLocMT.xpl", params, dataSets, "f_Callback", true);
}


function makeWeaterMT() {

	var ds_weatherSize = ds_weather.size() ;
	var weather = $("#weather");
	var weatherImg ;


	var template = [];

	template.push('    <div class="col-lg-3" id="col_#{eqNo}">  		                                                      ');
	template.push('        <div class="row_fair">                                                                             ');
	template.push('            <div class="fair_top">                                                                         ');
	template.push('                <img id="weatherImg_#{eqNo}" src="/images/btn/sun.png"          >                          ');
	template.push('            </div>                                                                                         ');
	template.push('            <div class="fair_bottom">                                                                      ');
	template.push('                <div style="text-align:center; padding: 15px 0px;">                   ');
	template.push('                    <a class="hoverclass" id="weather_#{eqNo}" href="#"><input type="hidden" id="woCnt_#{eqNo}" value="#{woCnt}"><input type="hidden" id="totCnt_#{eqNo}" value="#{totCnt}"><label style="cursor:pointer;">#{eqNm}</label><br><label style="cursor:pointer;">(긴급고장 #{totCnt}회 / 조치 #{woCnt}회)</label></a>              ');
	template.push('                </div>                                                                                      ');
	template.push('            </div>                                                                                          ');
	template.push('        </div>                                                                                              ');
	template.push('    </div>                                                                                                  ');


	weather = weather.find("ul");
	$("#weatherUl *").remove();
	for(var i = 0 ; i < ds_weather.size(); i++){
		var eqNo = ds_weather.get(i, "eqNo");
		var eqNm = ds_weather.get(i, "eqNm");
		var totCnt = ds_weather.get(i, "totCnt");
		var woCnt = ds_weather.get(i, "woCnt");
		var woPer = ds_weather.get(i, "woPer");

		var templated = template.join("");
		templated = templated.replace( /#\{eqNo\}/g, eqNo ).replace( /#\{eqNm\}/g, eqNm ).replace( /#\{totCnt\}/g, totCnt ).replace( /#\{woCnt\}/g, woCnt );

		weather.append(templated);

		if(ds_weather.getAllData()[i].totCnt == 0) {
			$('#weatherImg_' +eqNo).attr('src','/images/btn/sun.png');
		} else if(ds_weather.getAllData()[i].totCnt > 0 && ds_weather.getAllData()[i].totCnt < 3 ) {
			if(ds_weather.getAllData()[i].woPer >= 50) {
				$('#weatherImg_' +eqNo).attr('src','/images/btn/cloud-sun.png');
			} else {
				$('#weatherImg_' +eqNo).attr('src','/images/btn/cloud.png');
			}
		} else if(ds_weather.getAllData()[i].totCnt > 2) {
			if(ds_weather.getAllData()[i].woPer >= 50) {
				$('#weatherImg_' +eqNo).attr('src','/images/btn/cloud-sun.png');
			} else {
				$('#weatherImg_' +eqNo).attr('src','/images/btn/rain.png');
			}
		}
	}

	$(window).trigger("resize");

	if(ds_weatherSize > 4 ) {
		for(var i=4; i < ds_weatherSize; i++ ) {
			$("#col_"+ds_weather.get(i, "eqNo")).hide();
		}
		$("#toggleBtn0").show();
	} else {
		$("#toggleBtn0").hide();
	}

}