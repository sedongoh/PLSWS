/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_ST0801List = new DataSet(["eqNo","eqNm","totalCnt","totalTime","totalAmt","bmCnt","bmTime","bmAmt","cmCnt","cmTime",
	"cmAmt","pmCnt","pmTime","pmAmt","etcCnt","etcTime","etcAmt","eqNo"]);

var ds_ST0801SubList = new DataSet(["woNo", "woNm", "woTp", "orgNm", "startYmd","startTime","endYmd",
	"endTime","laborCost","etcCost","ptCost","totalCost","totalTime"]);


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
    		  {key : "eqNo", label: "설비번호", width : 100, align : "center"}
    		, {key : "eqNm", label: "설비명", width : 200, align : "center"}
    		, {label: "Total", align : "center",
					columns : [ { key : "totalCnt", label : "Count", width : 50, align : "center" },
								{ key : "totalTime", label : "Time", width : 50, align : "center" },
								{ key : "totalAmt", label : "Cost", width : 50, align : "center" }]
    		}, {label: "BM", align : "center",
					columns : [ { key : "bmCnt", label : "Count", width : 50, align : "center" },
								{ key : "bmTime", label : "Time", width : 50, align : "center" },
								{ key : "bmAmt", label : "Cost", width : 50, align : "center" }]
			}, {label: "CM", align : "center",
					columns : [ { key : "cmCnt", label : "Count", width : 50, align : "center" },
								{ key : "cmTime", label : "Time", width : 50, align : "center" },
								{ key : "cmAmt", label : "Cost", width : 50, align : "center" }]
			}, {label: "PM", align : "center",
					columns : [ { key : "pmCnt", label : "Count", width : 50, align : "center" },
								{ key : "pmTime", label : "Time", width : 50, align : "center" },
								{ key : "pmAmt", label : "Cost", width : 50, align : "center" }]
			}, {label: "ETC", align : "center",
					columns : [ { key : "etcCnt", label : "Count", width : 50, align : "center" },
								{ key : "etcTime", label : "Time", width : 50, align : "center" },
								{ key : "etcAmt", label : "Cost", width : 50, align : "center" }]
			}]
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
	    	onClick: function(obj){
                colIndex = obj.colIndex ;
                rowIndex = obj.dindex ;
             },
             onDblClick : function(obj){
            	 if (obj.value !== 0) {

            		 var fEqNo = obj.item.eqNo;
            		 var fWoTp = "";
            		 if(obj.colIndex == 5 || obj.colIndex == 6 || obj.colIndex == 7) {	//BM인 경우
            			 fWoTp = "WT01";
            		 }
            		 if(obj.colIndex == 8 || obj.colIndex == 9 || obj.colIndex == 10) {	//CM인 경우
            			 fWoTp = "WT02";
            		 }
            		 if(obj.colIndex == 11 || obj.colIndex == 12 || obj.colIndex == 13) {	//PM인 경우
            			 fWoTp = "WT03";
            		 }

            		 if(obj.item.eqNm == '') {
            			 fEqNo = "";
            		 }

                     var params = {
                    		 revNo : gv_revNo,
                    		 fEqNo : fEqNo,
                    		 fWoTp : fWoTp,
                 			 fStartDate : $('#fStartDate').val(),
                			 fEndDate : $('#fEndDate').val(),
                			 fOrgCd    : $('#fOrgCd').val()
                         };
                     gf_Transaction("RETRIEVE_ST0801_LIST_SUB", "/pw/st/retrieveST0801SubList.xpl", params, {}, "f_Callback", true);
             	} else {
             		ds_ST0801SubList.clear();
             	}
         	 }
 	   }
	});

	$("#fOrgCdBtn").click(function(){
		var datas = {
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$('#fOrgCd').val(data["orgCd"]);
			$('#fOrgNm').val(data["orgNm"]);
		});
	});

   //상세정보 설비종류 버튼 이벤트
	$("#fEqTpBtn").on("click",function(){
		var datas = {
				revNo    : gv_revNo
		};

		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$('#fEqTp').val(data["clsCd"]);
			$('#fEqTpNm').val(data["clsNm"]);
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
}



/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveST0801List(){
	var params = {
			revNo : gv_revNo,
			fEqTp : $('#fEqTp').val(),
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
