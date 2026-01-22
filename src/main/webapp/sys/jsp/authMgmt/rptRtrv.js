/**
* @class Global variables can be used in the program as described below.
* @author Jason
* @since 2017-03-08
* @version 1.0
*/

var ds_RptGridList = new DataSet([]);
var ds_EnvMngMList = new DataSet(["dutyCd", "menuCd", "gridId", "sqlHead", "sqlTail", "cmmnt", "useYn", "arrayOrd", "clsDiv"]);
var gds_ConditoinList = new DataSet(["dutyCd", "menuCd", "rptKey", "rptObj", "rptCondition", "rptConditionNm", "rptConditionTp", "useYn", "objTitle", "objTitle","rptConditionCont"]);

var rptMenuCd = "" ;
var rptGridId = "" ;
var rptSqlHead = "" ;
var rptSqlTail = "" ;
var rptSqlCondition = "" ;
var findRow = -1 ;
var newDate = new Date();
var picker = new ax5.ui.picker();

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameters Init
*        2. Components Setting
*        3. Event Listener Setting
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
$(function() {
	cf_InitParam();				//Parameters Init.
	cf_SetComponents();			//Components Setting.
	cf_SetEventListener();		//Event Listener Setting.
	cf_SetBinding();			//Binding Setting.
	cf_InitForm();				//Form Init.
	fn_MlangSet();				//MultiLanguage.
	gf_PostSetInit();
});

/**
* @class Parameters Init
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_InitParam()
{
	if( gf_GetCurMenu().menuVar.substring(1) != "") {
		rptMenuCd = gf_GetCurMenu().menuVar.substring(1);
		parent.v_menuCd = rptMenuCd ;
		$("#rptGroup").hide();
	}

	//레포트 목록 조회
	cf_RetrieveRptList() ;
}

/**
* @class When Form Onload - Component Setting
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{
	//Make Report list Grid
	rptGridList = new ax5.ui.grid({
        target: $('#rptGridList'),
        fixedWidth: true,
        columns: [
                  {key: " ", label: " "}
        ]
	});
	rptGridList = eval(gf_RptGrid(rptGridList, $("#rptCdS").val())) ;

}

/**
* @class When Form Onload - DataSet Binding
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetBinding()
{
	/* Condition Combo box binding*/
	ds_EnvMngMList.bind($("#rptCdS")[0], {val: "menuCd", text: "cmmnt"});
}

/**
* @class When Form Onload - Element/Component Event Setting.
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetEventListener()
{
	gf_ContextMenu(rptGridList, "레포트") ;
	/* The all objects of condition-area are able to enter a query.	 */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#rptRetrieve").trigger("click");
	});

	/* Multi Language Retrieve */
	$("#rptRetrieve").click(function(){
		cf_RetrieverptGridList();
	});

	$('#rptCdS').on('change',function() {
		var findExpr = 'menuCd == "' + $('#rptCdS').val() + '"' ;
		findRow = ds_EnvMngMList.findExpr(findExpr) ;
		menuCd = ds_EnvMngMList.get(findRow, "sqlHead") ;
		rptSqlHead = ds_EnvMngMList.get(findRow, "sqlHead") ;
		rptSqlTail = ds_EnvMngMList.get(findRow, "sqlTail") ;
		rptMenuCd = ds_EnvMngMList.get(findRow, "menuCd") ;
		parent.v_menuCd = rptMenuCd ;
		rptGridId = ds_EnvMngMList.get(findRow, "gridId") ;
		rptGridList = eval(gf_RptGrid(rptGridList, $("#rptCdS").val())) ;
		gds_ConditoinList = gf_ConditionAppend("searchForm", rptMenuCd);
//		cf_RetrieveRptConditionList() ;				//조건조회 : 조건오브젝트생성, where절 생성,
	});
}

/**
* @class When Form Onload - Form Init
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
}
/**
* @class Report List Retrieve.
* @author Jason PARK
* @since 2020-07-10
* @version 1.0
*/
function cf_RetrieveRptList(){
	var clsDivS = "R" ;
	var params =  {clsDivS : clsDivS,
			     rptMenuCd : rptMenuCd} ;
	var dataSets ={};
	gf_Transaction("RETRIEVE_RPT_LIST", "/sys/authmgmt/envMng/retrieveEnvMngMList.xpl", params, dataSets, "f_Callback", true);
}
/**
* @class Multi Language Retrieve.
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieverptGridList(){
	var sqlCondition = gf_SQLCondition(gds_ConditoinList);
	var params = {sqlHead : rptSqlHead,
			sqlCondition : sqlCondition,
			sqlTail : rptSqlTail} ;

	var dataSets ={};

	gf_Transaction("RETRIEVE_LIST", "/sys/authmgmt/envMng/retrieveRptGridList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // Transaction Result Value
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_LIST" :
	  		ds_RptGridList.setAllData(resultData.ds_RptGridList);
	  		ds_RptGridList.bind(rptGridList);
			break;
	  	case "RETRIEVE_RPT_LIST" :
	  		ds_EnvMngMList.setAllData(resultData.ds_EnvMngMList);
	  		if(ds_EnvMngMList.size()) {
	  			ds_EnvMngMList.setPosition(0);
	  			findRow = 0 ;
				rptSqlHead = ds_EnvMngMList.get(findRow, "sqlHead") ;
				rptSqlTail = ds_EnvMngMList.get(findRow, "sqlTail") ;
				rptMenuCd = ds_EnvMngMList.get(findRow, "menuCd") ;
				parent.v_menuCd = rptMenuCd ;
				rptGridId = ds_EnvMngMList.get(findRow, "gridId") ;
				rptGridList = eval(gf_RptGrid(rptGridList, $("#rptCdS").val())) ;

				gds_ConditoinList = gf_ConditionAppend("searchForm", rptMenuCd);
//				cf_RetrieveRptConditionList() ;
	  		}
			break;
	  	default :
	  		break;
	  }
}

//Grid환경설정후 Call Back
function cf_GridReSet(obj) {
	location.reload();		// 적용후 프레임 새로고침
}
/**
* @class Close Check
* @author sj.lee
* @since 2013-12-26
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_RptGridList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
