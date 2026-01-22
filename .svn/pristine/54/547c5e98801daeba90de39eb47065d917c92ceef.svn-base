/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/
/*Menu Dataset */

var ds_ST1101List = new DataSet(["eqDiv", "eqNo", "eqNm", "mngRecNo", "eqLoc", "eqLine", "mon01", "mon02", "mon03", "mon04", "mon05", "mon06", "mon07", "mon08", "mon09", "mon10", "mon11", "mon12"]);
var ds_PlantCode = new DataSet([ "code", "value" ]); // 사업장코드
var ds_FactoryCode  = new DataSet(["code", "value", "refCd1"]); // 사업부코드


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

	st1101List = new ax5.ui.grid({
		target : $('#st1101List'),
		fixedWidth : false,
		columns : [{}]

	});

	st1101List = eval(gf_EnvGrid(st1101List));

}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_ST1101List.bind(st1101List);

	ds_PlantCode.bind($("select[name=plantCodeS]")[0], {val: "code", text: "value"});
	ds_FactoryCode.bind($("select[name=factoryCodeS]")[0], {val: "code", text: "value"});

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
		cf_RetrieveST1101List();
	});

	// 엑셀 다운로드
	gf_ContextMenu(st1101List, "예방점검계획대비실적현황");

	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date', config: {mode: "year", selectMode: "year" }}});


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


	gf_GetCommCds("PLANT_CODE",  ds_PlantCode);
	gf_GetCommCds("FACTORY_CODE",  ds_FactoryCode);

	$("#plantCodeS").val(gv_plantCd);
	$("#factoryCode").val(gv_factoryCd);

	$("#fYearDate").val(ax5.util.date(new Date(),{ return:'yyyy'}));

}


function cf_RetrieveST1101List() {

	var params = {
			         plantCode   : $("#plantCodeS").val()
				   , factoryCode : $("#factoryCodeS").val()
			       , fYearDate   : $("#fYearDate").val()
			       , revNo       : gv_revNo
			       , companyCd   : gv_companyCd
	};

	gf_Transaction("RETRIEVE_ST1101", "/pw/st/retrieveST1101List.xpl", params, {}, "f_Callback", true);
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
	case "RETRIEVE_ST1101":
		ds_ST1101List.setAllData(resultData.ds_ST1101List);
		if (ds_ST1101List.size() > 0) {
			ds_ST1101List.setPosition(v_GetPisition);
		}
		break;
	default:
		break;
	}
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
	if (ds_ST1101List.isUpdate() ) {
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}

