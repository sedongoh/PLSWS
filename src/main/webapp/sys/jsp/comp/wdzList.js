/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
var v_signbxNm = "";				//문서함 이름

var ds_WdzList = new DataSet();	//문서목록 DataSet
var ds_BoxCd = new DataSet();		//문서함 공통 코드
var ds_DutySys = new DataSet();		//업무시스템 공통 코드

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jun.
* @since 2013-04-04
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
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Init
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetComponents()
{

	//문서함 목록 JQGrid
	$("#wdzList").jqGrid({
		datatype: "local",
	   	colNames:[gf_FindLang('ID'),gf_FindLang('위젯명'), gf_FindLang('테마'), gf_FindLang('html'), gf_FindLang('script'),
	   	          gf_FindLang('데이터'),gf_FindLang('아이콘')],
	    colModel:[
	   	        {name:'wdzId',index:'wdzId', width:15, align:"center"},
				{name:'wdzName',index:'wdzName', width:50, align:"center"},
				{name:'theme',index:'theme', width:250},
		   		{name:'html',index:'html', width:100, formatter:function(val, gOpt, row){
  	   				return $("<div>").text(val).html();
	   				}},
		   		{name:'script',index:'script', width:100, formatter:function(val, gOpt, row){
  	   				return $("<div>").text(val).html();
   				}},
		   		{name:'baseData',index:'baseData', width:70, align:"center"},
		   		{name:'icons',index:'icons', width:50, align:"center"}
	   	],
	   	autowidth:true,
	   	height:440,
	   	sortname: 'id',
	    viewrecords: true,
	    sortorder: "desc",
	    rowNum:10000,
	    ondblClickRow: function(rowid, iRow, iCol, e){
			var menu = {
					menuCd : "WDZ_EDIT",
					parentCd : "0",
					menuNm : "WDZ Edit",
					menuUrl : gv_ContextPath + "/sys/jsp/comp/wdzEditor.jsp"
			};
			parent.f_AddTab(menu, {"datas" : JSON.stringify({"wdzList" : $("#wdzList").data(rowid).get() }) });
	     }
	});
	$("#wdzList").jqGrid('navGrid','#wdzPager',{edit:false,add:false,del:false});

}

/**
* @class When Form Onload - DataSet Binding
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetBinding()
{
	ds_WdzList.bind($("#wdzList"));
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetEventListener()
{
	
	$("#wdzCreate").click(function(){
		var menu = {
				menuCd : "WDZ_EDIT",
				parentCd : "0",
				menuNm : "WDZ Edit",
				menuUrl : gv_ContextPath + "/sys/jsp/comp/wdzEditor.jsp"
		};
		parent.f_AddTab(menu, {"datas" : JSON.stringify({"wdzList" : null}) });
	});
	$("#wdzSearch").click(function(){
		cf_RetrieveWdzList();
	});
}

/**
* @class When Form Onload - Form Init
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_InitForm()
{
	/*gf_GetCommCds("CO404", ds_BoxCd);

	//업무구분 Select Box 처리
	gf_GetCommCds("SG200", ds_DutySys, function(CommGrpCd, data){
		dsDutySubSys.insert(0, {code: 'ALL', value: '전체'});
	});*/
}


/**
* @class 조건에 맞는 결재문서 목록을 조회한다.
* @author BEQUS
* @since 2013-04-04
* @version 1.0
*/
function cf_RetrieveWdzList(){
	var params = {
			param1 : "val1",
			param2 : "val2"
	}
	var dataSets ={
		ds_WdzList : ds_WdzList.getAllData("U")
	}
	gf_Transaction("SELECT_DOC_LIST", "/sys/comp/comp/retrieveWdzList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "SELECT_DOC_LIST" :
	  		ds_WdzList.setAllData(resultData.ds_WdzList);
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}