/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
var srcGrid ;
var ds_RptMngM = new DataSet([]);
var ds_RptMngD = new DataSet([]);
var ds_RptMngData = new DataSet([]);
var ds_rptDivRet = new DataSet(["code", "value"]);

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason Park
* @since 2017-03-08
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
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_InitParam()
{
}

/**
* @class When Form Onload - Component Init
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{
//	cf_RetrieveRptMngD();
	rptGrd = new ax5.ui.grid({
		target : $("#rptGrd"),
		fixedWidth: true,
		frozenColumnIndex: 1,
		columns : [
		 			{key : "",	label : ""}
		]
	});
}



/**
* @class When Form Onload - DataSet Binding
* @author Jason Park
* @since 2017-03-08
*
*
*
* @version 1.0
*/
function cf_SetBinding()
{
	ds_rptDivRet.bind($("#rptDiv")[0], {val: "code", text: "value"});
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SetEventListener()
{
//	gf_ContextMenu(rptGrd, "Excel") ;

	/* 세부공정 Delete */
	$("#rptDiv").change(function(){
		cf_RetrieveRptMngD();
		cf_RetrieveRptMngM();
	});

	/* Code group to be viewed. */
	$("#rptRetrieve").click(function(){
		if ($("#rptDiv").val() != '') {
			cf_RetrieveRptMngData();
		} else {
			gf_AlertMsg("레포트구분를 선택하신후 조회하시기 바랍니다.");
		}

	});

	/* Code group to be viewed. */
	$("#rptFilter").click(function(){
//		ds_RptMngData.insertRow(0);
		$("#srcGrid").css("visibility", "visible")
	});

//	rptGrid.selectAll({filter: function(){ return this["eqNo"] == "1000010";});
}


/**
* @class When Form Onload - Form Init
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
	gf_GetCommCds("RPT_DIV",  ds_rptDivRet, function(){
		ds_rptDivRet.insert(0, {
			code: "",
			value : ""
		});
	});
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveRptMngD(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={};

	gf_Transaction("RETRIEVE_RPT_MNG_D", "/sys/sysMgmt/rptMng/retrieveRptMngD.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveRptMngM(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={};

	gf_Transaction("RETRIEVE_RPT_MNG_M", "/sys/sysMgmt/rptMng/retrieveRptMngM.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveRptMngData(){
	var params = $("#searchForm").serializeObject();
	params.rptSql = ds_RptMngM._rows[0]._data.rptSqlHead + " " + ds_RptMngM._rows[0]._data.rptSqlTail ;
	var dataSets ={};

	gf_Transaction("RETRIEVE_RPT_DATA", "/sys/sysMgmt/rptMng/retrieveRptMngData.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Transaction Callback Function
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_RPT_MNG_D" :
	  		ds_RptMngD.setAllData(resultData.ds_RptMngD);
	  		srcGrid = gf_FlexGrid(ds_RptMngD) ;
	  		$("#srcGrid").val(srcGrid);
	  		rptGrd = eval(srcGrid);

			break;
	  	case "RETRIEVE_RPT_MNG_M" :
	  		ds_RptMngM.setAllData(resultData.ds_RptMngM);
			break;
	  	case "RETRIEVE_RPT_DATA" :
	  		ds_RptMngData.setAllData(resultData.ds_RptMngData);
	  		ds_RptMngData.bind(rptGrd);
			break;
	  	default :
	  		break;
	  }
}