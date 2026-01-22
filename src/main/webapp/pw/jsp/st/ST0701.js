/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_ST0701List = new DataSet(["lineCd", "lineNm", "eqNo","eqNm","total","s001","s002","s003","s004","s005","s006","s007",
	"s008","s009","s010","s011","s012","s013","s014","s015","s016","s017","s018","s019"
	,"s020","s021","s022","s023","s024","s025","s026","s027","s028","s029"
	,"s030","s031","s032","s033","s034","s035","s036","s037","s038","s039"
	,"s040","s041","s042","s043","s044","s045","s046","s047","s048","s049"
	,"s050","s051","s052","s053","s054","s055","s056","s057"]);

var ds_ST0701SubList = new DataSet(["companyCd", "woNo", "woNm", "woSts", "eqNo", "eqNm","startYmd","endYmd","orgNm","workUserNm","symptmNm"]);

var ds_LineCd = new DataSet(["code", "value"]);

/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;

var CdRowNum = 0 ;

var symptmCd = "";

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
//	st0701List.bind("contextmenu", function (e, grid) {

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
	st0701List = new ax5.ui.grid({
        target: $('#st0701List'),
        columns: [
        	{key: "eqNo", label: "설비번호", width: 100, align: "center"},
        	{key: "eqNm", label: "설비명", width: 150, align: "center"},
        	{key: "total", label: "계", width: 80, align: "center"},
        	{key: "s001", label: "균열", width: 80, align: "center"},
        	{key: "s002", label: "누설", width: 80, align: "center"},
        	{key: "s003", label: "단선", width: 80, align: "center"},
        	{key: "s004", label: "마모", width: 80, align: "center"},
        	{key: "s005", label: "막힘", width: 80, align: "center"},
        	{key: "s006", label: "변형", width: 80, align: "center"},
        	{key: "s007", label: "부식", width: 80, align: "center"},
        	{key: "s008", label: "소음", width: 80, align: "center"},
        	{key: "s009", label: "압력불량", width: 80, align: "center"},
        	{key: "s010", label: "장력불량", width: 80, align: "center"},
        	{key: "s011", label: "작동불량", width: 80, align: "center"},
        	{key: "s012", label: "진동", width: 80, align: "center"},
        	{key: "s013", label: "탈락", width: 80, align: "center"},
        	{key: "s014", label: "파손", width: 80, align: "center"}
        ]
	});

	st0701List = eval(gf_EnvGrid(st0701List)) ;

	st0701SubList = new ax5.ui.grid({
		target : $('#st0701SubList'),
		fixedWidth : false,
		columns : [ {key : "reqNo", label : "Req.No", width: 80, align : "center" },
                    {key : "reqNm", label : "요청명", width: 150, align : "center"},
                    {key : "woReqSts", label : "요청상태", width: 100, align : "center" },
                    {key : "eqNo", label : "설비번호", width: 100, align : "center" },
                    {key : "eqNm", label : "설비명", width: 180, align : "center" },
                    {key : "reqYmd", label : "요청일자", width: 100, align : "center"},
                    {key : "reqOrgNm", label : "요청부서", width: 130, align : "center"},
                    {key : "reqUserNm", label : "요청자", width: 100, align : "center"},
                    {key : "planOrgNm", label : "계획부서", width: 130, align : "center"},
                    {key : "woNo", label : "W/O No", width: 100, align : "center"},
                    {key : "symptmNm", label : "증상", width: 100, align : "center"}
         ]});

	st0701SubList = eval(gf_EnvGrid(st0701SubList));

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
	ds_ST0701List.bind(st0701List);
	ds_ST0701SubList.bind(st0701SubList);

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
	gf_ContextMenu(st0701List, "작업요청 현상별 집계") ;

	// 점검항목작성 그리드 이벤트
	st0701List.setEvents({
	   body : {
			// Row 변경시 이벤트
			onRowChanged : function(obj) {
				CdRowNum = obj.dindex ;
				parent.gv_eqNo = obj.list[obj.dindex].eqNo ;	//전역변수에 설비번호 넣기

			},
	    	onDblClick: function(obj){
                colIndex = obj.colIndex ;
                rowIndex = obj.dindex ;
             },
             onClick : function(obj){
            	 symptmCd = '';
            	 if (obj.item.total !== 0) {

            		 if(obj.colIndex == 3) {
            			 symptmCd = '001';
            		 } else if(obj.colIndex == 4) {
            			 symptmCd = '002';
            		 } else if(obj.colIndex == 5) {
            			 symptmCd = '003';
            		 } else if(obj.colIndex == 6) {
            			 symptmCd = '004';
            		 } else if(obj.colIndex == 7) {
            			 symptmCd = '005';
            		 } else if(obj.colIndex == 8) {
            			 symptmCd = '006';
            		 } else if(obj.colIndex == 9) {
            			 symptmCd = '007';
            		 } else if(obj.colIndex == 10) {
            			 symptmCd = '008';
            		 } else if(obj.colIndex == 11) {
            			 symptmCd = '009';
            		 } else if(obj.colIndex == 12) {
            			 symptmCd = '010';
            		 } else if(obj.colIndex == 13) {
            			 symptmCd = '011';
            		 } else if(obj.colIndex == 14) {
            			 symptmCd = '012';
            		 } else if(obj.colIndex == 15) {
            			 symptmCd = '013';
            		 } else if(obj.colIndex == 16) {
            			 symptmCd = '014';
            		 }

                     var params = {
                    		revNo      : gv_revNo,
                    		companyCd  : gv_companyCd,
                     	    fStartDate : $("#fStartDate").val(),
                     	    fEndDate   : $("#fEndDate").val(),
                     	    fEqNo      : obj.item.eqNo,
                     	    fReqOrgCd  : $('#fReqOrgCd').val(),
                     	    fPlanOrgCd : $('#fPlanOrgCd').val(),
                     	    symptmCd   : symptmCd
                         };

                     gf_Transaction("RETRIEVE_ST0701_LIST_SUB", "/pw/st/retrieveST0701SubList.xpl", params, {}, "f_Callback", true);
             	} else {
             		ds_ST0701SubList.clear();
             	}
         	 }
 	   }
	});

	$("#fReqOrgBtn").click(function(){
		var datas = {
			companyCd : gv_companyCd
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$('#fReqOrgCd').val(data["orgCd"]);
			$('#fReqOrgNm').val(data["orgNm"]);
		});

	});
	$("#fPlanOrgBtn").click(function(){
		var datas = {
			companyCd : gv_companyCd
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$('#fPlanOrgCd').val(data["orgCd"]);
			$('#fPlanOrgNm').val(data["orgNm"]);
		});
	});

	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#st0701Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#st0701Retrieve").click(function(){
		cf_RetrieveST0701List();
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
function cf_RetrieveST0701List(){

	var filterEqSts = gf_MultiSelectParam($("#filterEqStsS").val());
	var flineCd = gf_MultiSelectParam($("#flineCd").val());

	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			fReqOrgCd : $('#fReqOrgCd').val(),
			fPlanOrgCd : $('#fPlanOrgCd').val(),
			fStartDate : $('#fStartDate').val(),
			fEndDate : $('#fEndDate').val(),
			filterEqSts :filterEqSts,
			flineCd :flineCd
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_ST0701_LIST", "/pw/st/retrieveST0701List.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_ST0701_LIST" :
	  		ds_ST0701SubList.clear();
	  		ds_ST0701List.setAllData(resultData.ds_ST0701List);
	  		gf_SetSort(st0701List) ;
	  		if (ds_ST0701List.size() > 0) {
	  			ds_ST0701List.setPosition(0);
	        }
			break;
	  	case "RETRIEVE_ST0701_LIST_SUB" :
	  		ds_ST0701SubList.setAllData(resultData.ds_ST0701SubList);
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
    if(ds_ST0701List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}