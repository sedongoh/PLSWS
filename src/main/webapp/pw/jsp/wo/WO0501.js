/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_WO0501List = new DataSet(["woNo", "woNm","workUser", "reqDt","reqConfirm","planYmd", "planConfirm","startYmd","closeDt"]);

/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var v_ExCol = 'P';
var CdRowNum = 0 ;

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
	gds_ConditoinList = gf_ConditionAppend("searchForm");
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
	wo0501List = new ax5.ui.grid({
        target: $('#wo0501List'),
        columns: [
                  {key: "woNo", label: "W/O No", width: 100, align: "center", sortable:true},
                  {key: "woNm", label: "작업명", width: 300, align: "left", sortable:true},
                  {key: "workUser", label: "작업담당자", width: 120, align: "center", sortable:true},
                  {key: "reqDt", label: "작업요청", width: 100, align: "center", sortable:true, formatter: "dateRender"},
                  {key: "reqConfirm", label: "요청결재", width: 100, align: "center", sortable:true},
                  {key: "planYmd", label: "작업계획", width: 100, align: "center", sortable:true, formatter: "dateRender"},
                  {key: "planConfirm", label: "계획결재", width: 100, align: "center", sortable:true},
                  {key: "startYmd", label: "작업수행", width: 100, align: "center", sortable:true, formatter: "dateRender"},
                  {key: "closeDt", label: "수행완료", width: 100, align: "center", sortable:true}
        ]
	});

	wo0501List = eval(gf_EnvGrid(wo0501List)) ;

	$("#tabs").tabs({
		active : 0
	});

}

function dateRenderer(){

}

/**
* @class When Form Onload - DataSet Binding
* @author pochul2423
* @since 2017-03-08
*
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid (the Menu) in the data set (Menu) to bind to.*/
	ds_WO0501List.bind(wo0501List);
	//ds_WO0501List.bind(eq0501Form);

	//ds_WO0501List.bind($("#wo0501Form")[0]);

	/*Selector box (System) to the data set (the system) and to bind. Selector box (Local) in the data set (Local) to bind to.*/
	//ds_SysCd.bind($("#sysCd")[0], {val: "code", text: "value"});

//	ds_woStsCdDs.bind($("#fWoSts")[0], {val: "code", text: "value"});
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
	   gf_ContextMenu(wo0501List, "설비리스트") ;

	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#formRetrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#formRetrieve").click(function(){
		cf_RetrieveWO0501List();
	});

	$("#feqNo").on("keyup", function(){
        if ($("#feqNo").val() === "") {
            $("#feqNoDesc").val("");
        }
	});

	//문서 그리드 이벤트
	wo0501List.setEvents({
		body: {
			onExtendClick : function(obj){
            },
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				CdRowNum = obj.dindex ;

	    	}
		}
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

	gf_InitObj(wo0501List) ;
}


/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveWO0501List(){
	var sqlCondition = gf_SQLCondition(gds_ConditoinList);
	var params = {
			       sqlCondition : sqlCondition
			     , revNo : gv_revNo };

	gf_Transaction("RETRIEVE_REQ_LIST", "/pw/wo/retrieveWO0501List.xpl", params, {}, "f_Callback", true);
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
	  	case "RETRIEVE_REQ_LIST" :
	  		ds_WO0501List.setAllData(resultData.ds_WO0501List);
	  		gf_SetSort(wo0501List) ;
	  		if (ds_WO0501List.size() > 0) {
	  			ds_WO0501List.setPosition(0);
	        }
			break;
	  	default :
	  		break;
	  }
}


//Grid환경설정후 Call Back
function cf_GridReSet(obj) {
//	parent.location.reload();		// 프레임 전체 새로고침
	location.reload();				// 자기 자신만 새로고침
}


/**
* @class Close Check
* @author sj.lee
* @since 2013-12-26
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_WO0501List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}