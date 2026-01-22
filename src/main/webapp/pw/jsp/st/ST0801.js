/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_ST0801List = new DataSet(["eqNo","eqNm","totalCnt","totalTime","totalAmt","emCnt","emTime","emAmt","bmCnt","bmTime",
	"bmAmt","pmCnt","pmTime","pmAmt","cmCnt","cmTime","cmAmt","gmCnt","gmTime","gmAmt","eqNo"]);

var ds_ST0801SubList = new DataSet(["companyCd", "woNo", "woNm", "woTp", "orgNm", "startYmd","startTime","endYmd",
	"endTime","laborCost","etcCost","ptCost","totalCost","totalTime"]);

var ds_LineCd = new DataSet(["code", "value"]);
/*Selector box   to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var v_ExCol = 'P';
var CdRowNum = 0 ;
var newDate = new Date();
var picker = new ax5.ui.picker();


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
//	st0801List.bind("contextmenu", function (e, grid) {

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
	//Eq list Grid
	st0801List = new ax5.ui.grid({
        target: $('#st0801List'),
        columns : [
    		  {key : "eqNo", label: "라인코드", hidden : true}
    		, {key : "eqNm", label: "라인명", width : 200, align : "center", styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}
			}, {label: "Total", align : "center",
					columns : [ { key : "totalCnt", label : "건수", width : 50, align : "center" , styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}},
								{ key : "totalTime", label : "시간(분)", width : 80, align : "center" , styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}},
								{ key : "totalAmt", label : "비용", width : 100, formatter: "money", align : "right" , styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}}]
    		}, {label: "EM", align : "center",
					columns : [ { key : "emCnt", label : "건수", width : 50, align : "center" , styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}},
								{ key : "emTime", label : "시간(분)", width : 80, align : "center" , styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}},
								{ key : "emAmt", label : "비용", width : 100, formatter: "money", align : "right" , styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}}]
			}, {label: "BM", align : "center",
					columns : [ { key : "bmCnt", label : "건수", width : 50, align : "center" , styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}},
								{ key : "bmTime", label : "시간(분)", width : 80, align : "center" , styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}},
								{ key : "bmAmt", label : "비용", width : 100, formatter: "money", align : "right" , styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}}]
			}, {label: "PM", align : "center",
					columns : [ { key : "pmCnt", label : "건수", width : 50, align : "center" , styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}},
								{ key : "pmTime", label : "시간(분)", width : 80, align : "center" , styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}},
								{ key : "pmAmt", label : "비용", width : 100, formatter: "money", align : "right" , styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}}]
			}, {label: "CM", align : "center",
					columns : [ { key : "cmCnt", label : "건수", width : 50, align : "center" , styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}},
								{ key : "cmTime", label : "시간(분)", width : 80, align : "center" , styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					}},
								{ key : "cmAmt", label : "비용", width : 100, formatter: "money", align : "right", styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					} }]
			}, {label: "GM", align : "center",
					columns : [ { key : "gmCnt", label : "건수", width : 50, align : "center", styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					} },
								{ key : "gmTime", label : "시간(분)", width : 80, align : "center", styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					} },
								{ key : "gmAmt", label : "비용", width : 100, formatter: "money", align : "right", styleClass: function () {
						return (this.item.eqNm === "합계") ? "grid-cell-total" : "grid-cell-white";
					} }]
			}],
			footSum: [
	            [
	                {label: "합계", colspan: 1, align: "center"},
	                {key: "totalCnt", collector: "sum", formatter: "money", align: "center"},
	                {key: "totalTime", collector: "sum", formatter: "money", align: "center"},
	                {key: "totalAmt", collector: "sum", formatter: "money", align: "center"},
	               	{key: "emCnt", collector: "sum", formatter: "money", align: "center"},
	                {key: "emTime", collector: "sum", formatter: "money", align: "center"},
	                {key: "emAmt", collector: "sum", formatter: "money", align: "center"},
	                {key: "bmCnt", collector: "sum", formatter: "money", align: "center"},
	                {key: "bmTime", collector: "sum", formatter: "money", align: "center"},
	                {key: "bmAmt", collector: "sum", formatter: "money", align: "center"},
	                {key: "pmCnt", collector: "sum", formatter: "money", align: "center"},
	                {key: "pmTime", collector: "sum", formatter: "money", align: "center"},
	                {key: "pmAmt", collector: "sum", formatter: "money", align: "center"},
	                {key: "cmCnt", collector: "sum", formatter: "money", align: "center"},
	                {key: "cmTime", collector: "sum", formatter: "money", align: "center"},
	                {key: "cmAmt", collector: "sum", formatter: "money", align: "center"},
	                {key: "gmCnt", collector: "sum", formatter: "money", align: "center"},
	                {key: "gmTime", collector: "sum", formatter: "money", align: "center"},
	                {key: "gmAmt", collector: "sum", formatter: "money", align: "center"}
	            ]
	       	]
	});

	st0801SubList = new ax5.ui.grid({
		target : $('#st0801SubList'),
		fixedWidth : false,
		columns : [ {key : "woNo", label : "W/O 번호", width: 80, align : "center" },
                    {key : "woNm", label : "작업명", width: 180, align : "center"},
                    {key : "woTp", label : "작업구분", width: 150, align : "center" },
                    {key : "orgNm", label : "작업부서", width: 130, align : "center" },
                    {key : "startYmd", label : "시작일자", width: 100, align : "center" },
                    {key : "startTime", label : "시작시간", width: 100, align : "center"},
                    {key : "endYmd", label : "종료일자", width: 80, align : "center"},
                    {key : "endTime", label : "종료시간", width: 80, align : "center"},
                    {key : "laborCost", label : "작업자 Cost", width: 90, align : "center"},
                    {key : "etcCost", label : "외주비 Cost", width: 100, align : "center"},
                    {key : "ptCost", label : "자재 Cost", width: 100, align : "center"},
                    {key : "totalCost", label : "Total Cost", width: 100, align : "center"},
                    {key : "totalTime", label : "Total Time", width: 100, align : "center"}
         ]});

	st0801SubList = eval(gf_EnvGrid(st0801SubList)) ;

//	$('#fStartDate').ax5picker({direction: "top", content: {type: 'date'}});
//	$('#fEndDate').ax5picker({direction: "top", content: {type: 'date'}});
	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date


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
	ds_ST0801List.bind(st0801List);
	ds_ST0801SubList.bind(st0801SubList);

	ds_LineCd.bind($("select[name=flineCd]")[0], {val: "code", text: "value"});

}

/**
* @class When Form Onload - Element/Component Event Init.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SetEventListener()
{
	// ContextMenu 생성 및 엑셀 제목
	gf_ContextMenu(st0801List, "설비리스트") ;

	// 점검항목작성 그리드 이벤트
	st0801List.setEvents({
	   body : {
			// Row 변경시 이벤트
			onRowChanged : function(obj) {

			},
	    	onDblClick: function(obj){
                colIndex = obj.colIndex ;
                rowIndex = obj.dindex ;
             },
             onClick : function(obj){

        		 var fEqNo = obj.item.eqNo;
        		 var fWoTp = "";
        		 if(obj.column.key == "emCnt" || obj.column.key == "emTime" || obj.column.key == "emAmt") {	//EM인 경우
        			 fWoTp = "WT01";
        		 }
        		 if(obj.column.key == "bmCnt" || obj.column.key == "bmTime" || obj.column.key == "bmAmt") {	//BM인 경우
        			 fWoTp = "WT02";
        		 }
        		 if(obj.column.key == "pmCnt" || obj.column.key == "pmTime" || obj.column.key == "pmAmt") {	//PM인 경우
        			 fWoTp = "WT03";
        		 }
        		 if(obj.column.key == "cmCnt" || obj.column.key == "cmTime" || obj.column.key == "cmAmt") {	//CM인 경우
        			 fWoTp = "WT04";
        		 }
        		 if(obj.column.key == "gmCnt" || obj.column.key == "gmTime" || obj.column.key == "gmAmt") {	//GM인 경우
        			 fWoTp = "WT05";
        		 }

        		 if(obj.item.eqNm == '') {
        			 fEqNo = "";
        		 }

                 var params = {
                		 revNo : gv_revNo,
                		 companyCd : gv_companyCd,
                		 fEqNo : fEqNo,
                		 fWoTp : fWoTp,
             			 fStartDate : $('#fStartDate').val(),
            			 fEndDate : $('#fEndDate').val(),
            			 fOrgCd    : $('#fOrgCd').val()
                     };
                 gf_Transaction("RETRIEVE_ST0801_LIST_SUB", "/pw/st/retrieveST0801SubList.xpl", params, {}, "f_Callback", true);
         	 }
 	   }
	});

	$("#fOrgCdBtn").click(function(){
		var datas = {
			companyCd : gv_companyCd
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$('#fOrgCd').val(data["orgCd"]);
			$('#fOrgNm').val(data["orgNm"]);
		});
	});

	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#st0801Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#st0801Retrieve").click(function(){
		cf_RetrieveST0801List();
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



/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveST0801List(){
	var flineCd = gf_MultiSelectParam($("#flineCd").val());
	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			flineCd : flineCd,
			fStartDate : $('#fStartDate').val(),
			fEndDate : $('#fEndDate').val(),
			fOrgCd    : $('#fOrgCd').val()
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_ST0801_LIST", "/pw/st/retrieveST0801List.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_ST0801_LIST" :
	  		ds_ST0801SubList.clear();
	  		ds_ST0801List.setAllData(resultData.ds_ST0801List);
			break;
	  	case "RETRIEVE_ST0801_LIST_SUB" :
	  		ds_ST0801SubList.setAllData(resultData.ds_ST0801SubList);
	  		break;
	  	default :
	  		break;
	  }
}

/**
* @class Close Check
* @author sj.lee
* @since 2013-12-26
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_ST0801List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
