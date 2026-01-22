/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/
/*Menu Dataset */
var ds_PT1901List = new DataSet([ "plantCode", "plantNm", "factoryCode", "factoryNm", "itemId", "itemNm", "itemNmZh", "itemNmEn", "matGrpCd", "matTpCd", "itemSpec", "matUnitCd", "prodStepId", "validDrawNo",
                                  "primaryBandCd", "primaryPlatformCd", "primaryPgmCd", "primaryModelCd", "evalClassCd", "procurementTpCd", "matSymbolCd", "item1", "item2", "item3", "weightUnit",
                                  "oldItemId", "netWeight", "useYn", "remark" ]);

var fds_ChkTp = new DataSet([ "code", "value" ]); // 점검구분-검색조건

var ds_ChkTp = new DataSet([ "code", "value" ]); // 점검구분
var ds_CycleTp = new DataSet([ "code", "value" ]); // 주기유형
var ds_InputTp = new DataSet([ "code", "value" ]); // 입력형태
var ds_WeekCd = new DataSet([ "code", "value" ]); // 입력형태
var ds_CalenderCd = new DataSet(["code", "value"]); //캘린더
var ds_RevSts = new DataSet(["code", "value"]);	// 리비전상태
var ds_PlantCode = new DataSet([ "code", "value" ]); // 사업장코드
var ds_FactoryCode  = new DataSet(["code", "value", "refCd1"]); // 사업부코드


var newDate = new Date();
/* Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;

var CdRowNum = 0 ;

var v_GetPisition = 0; ;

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

	pt1901List = new ax5.ui.grid({
		target : $('#pt1901List'),
		fixedWidth : false,
		columns : [{}]
	});

	pt1901List = eval(gf_EnvGrid(pt1901List));

}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_PT1901List.bind(pt1901List);

	// 상세화면
	ds_PT1901List.bind($("#pt1901Form")[0]);

	parent.gds_PlantCode.bind($("#plantCodeS")[0], {val: "code", text: "value"});
	parent.gds_FactoryCode.bind($("#factoryCodeS")[0], {val: "code", text: "value"});

	//ds_PlantCode.bind($("select[name=plantCodeS]")[0], {val: "code", text: "value"});
	//ds_FactoryCode.bind($("select[name=factoryCodeS]")[0], {val: "code", text: "value"});


/*
	fds_ChkTp.bind($("#fchkTp")[0], {val : "code",text : "value"});
	ds_ChkTp.bind($("select[name=chkTp]")[0], {val: "code", text: "value"});
	ds_ChkTp.bind($("select[name=chkTp]")[1], {val: "code", text: "value"});

	ds_CycleTp.bind($("select[name=cycleTp]")[0], {val: "code", text: "value"});
	ds_CycleTp.bind($("select[name=cycleTp]")[1], {val: "code", text: "value"});

	ds_WeekCd.bind($("select[name=dayWeek]")[0], {val: "code", text: "value"});
	ds_WeekCd.bind($("select[name=dayWeek]")[1], {val: "code", text: "value"});

	ds_CalenderCd.bind($("select[name=calCd]")[0], {val: "code", text: "value"});
	ds_CalenderCd.bind($("select[name=calCd]")[1], {val: "code", text: "value"});
*/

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

	// 점검항목작성 그리드 이벤트
	pt1901List.setEvents({
		body : {
			// Row 변경시 이벤트
			onRowChanged : function(obj) {
				if(obj.dindex == -1) {
					CdRowNum = obj.dindex ;
				}
			}
		}
	});

	$("#plantCodeS").on("change", function() {
		parent.gds_FactoryCode.filter("") ;
		parent.gds_FactoryCode.filter("refCd1 == '" + $("#plantCodeS").val() + "'") ;
		$("#factoryCodeS").multipleSelect({width: 350});
	});

	$("#formRetrieve").click(function() {
		cf_RetrievePT1901List();
	});

	// 엑셀 다운로드
	gf_ContextMenu(pt1901List, "제품관리");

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

	$("#factoryCodeS").multipleSelect({width: 300});
	var findRow = parent.gds_FactoryCode.get(parent.gds_FactoryCode.find("refCd2", "Y"));		//주사업장 찾야서 체크해줌
	$("#factoryCodeS").val(findRow.code);
	$("#factoryCodeS").multipleSelect({width: 250});

}


function cf_RetrievePT1901List() {

	//var plantCodeS = gf_MultiSelectParam($("#plantCodeS").val());
	var factoryCodeS = gf_MultiSelectParam($("#factoryCodeS").val());

	var params = {
			         plantCode   : $("#plantCodeS").val()
				   , factoryCode : factoryCodeS
	               , itemNm      : $("#fitemNm").val()
	};

	v_GetPisition = ds_PT1901List.getPosition() ;

	gf_Transaction("RETRIEVE_PT1901", "/pw/pt/retrievePT1901List.xpl", params, {}, "f_Callback", true);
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
	case "RETRIEVE_PT1901":
		ds_PT1901List.setAllData(resultData.ds_PT1901List);
		gf_SetSort(pt1901List);
		if (ds_PT1901List.size() > 0) {
			ds_PT1901List.setPosition(v_GetPisition);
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
	if (ds_PT1901List.isUpdate() ) {
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}
