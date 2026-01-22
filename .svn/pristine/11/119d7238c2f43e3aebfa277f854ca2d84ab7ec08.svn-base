/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/
/*Menu Dataset */

var ds_ST1001List = new DataSet(["companyCd", "plantCode", "factoryCode", "confirmYear", "kpiDiv", "kpiDivNm", "mngStd", "mngStdNm", "yearPlan", "mon01", "mon02", "mon03", "mon04", "mon05", "mon06", "mon07", "mon08", "mon09", "mon10", "mon11", "mon12", "total"]);

var ds_ST1001Sub01List = new DataSet([ "gubunSeq", "gubunItem", "gubunDiv", "mon01", "mon02", "mon03", "mon04", "mon05", "mon06", "mon07", "mon08", "mon09", "mon10", "mon11", "mon12", "monTotal", "monAvg"]);

var ds_PlantCode = new DataSet([ "code", "value" ]); // 사업장코드
var ds_FactoryCode  = new DataSet(["code", "value", "refCd1"]); // 사업부코드


var newDate = new Date();
/* Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;

var CdRowNum = 0 ;

var v_GetPisition = 0; ;
var v_GetPisitionSub01 = 0; ;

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

	st1001List = new ax5.ui.grid({
		target : $('#st1001List'),
		fixedWidth : false,
		columns : [{}]
	});

	st1001List = eval(gf_EnvGrid(st1001List));

	st1001Sub01List = new ax5.ui.grid({
		target : $('#st1001Sub01List'),
		fixedWidth : false,
		columns : [{}]
	});

	st1001Sub01List = eval(gf_EnvGrid(st1001Sub01List));


}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_ST1001List.bind(st1001List);
	ds_ST1001Sub01List.bind(st1001Sub01List);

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
		cf_RetrieveST1001List();
	});

	//저장시
	$("#formSave").click(function() {
		cf_FormSave();
	});

	st1001List.setEvents({
		body: {
            onDataChanged: function(obj){
            	if(ds_ST1001List.get(obj.dindex, "kpiDiv") == "PM"){
            		var tmpYearPlan = Math.round((Number(ds_ST1001List.get(obj.dindex, "mon01")) + Number(ds_ST1001List.get(obj.dindex, "mon02")) + Number(ds_ST1001List.get(obj.dindex, "mon03")) + + Number(ds_ST1001List.get(obj.dindex, "mon04"))
				                 + Number(ds_ST1001List.get(obj.dindex, "mon05")) + Number(ds_ST1001List.get(obj.dindex, "mon06")) + Number(ds_ST1001List.get(obj.dindex, "mon07")) + Number(ds_ST1001List.get(obj.dindex, "mon08"))
				                 + Number(ds_ST1001List.get(obj.dindex, "mon09")) + Number(ds_ST1001List.get(obj.dindex, "mon10")) + Number(ds_ST1001List.get(obj.dindex, "mon11")) + Number(ds_ST1001List.get(obj.dindex, "mon12"))));
					ds_ST1001List.set(obj.dindex, "yearPlan", tmpYearPlan);
            	}else{
					var tmpYearPlan = Math.round((Number(ds_ST1001List.get(obj.dindex, "mon01")) + Number(ds_ST1001List.get(obj.dindex, "mon02")) + Number(ds_ST1001List.get(obj.dindex, "mon03")) + + Number(ds_ST1001List.get(obj.dindex, "mon04"))
				                 + Number(ds_ST1001List.get(obj.dindex, "mon05")) + Number(ds_ST1001List.get(obj.dindex, "mon06")) + Number(ds_ST1001List.get(obj.dindex, "mon07")) + Number(ds_ST1001List.get(obj.dindex, "mon08"))
				                 + Number(ds_ST1001List.get(obj.dindex, "mon09")) + Number(ds_ST1001List.get(obj.dindex, "mon10")) + Number(ds_ST1001List.get(obj.dindex, "mon11")) + Number(ds_ST1001List.get(obj.dindex, "mon12"))) / 12);
					ds_ST1001List.set(obj.dindex, "yearPlan", tmpYearPlan);
            	}
			}
		}
	});


	$("#loadChkCnt").click(function() {
		if(gf_ConfirmMsg("월별 예방점검 일수를 가져오시겠습니까?")) {
			var params = {
					companyCd   : gv_companyCd,
					fYearDate   : $("#fYearDate").val()
			};

			gf_Transaction("SAVE_MONTHLY_CNT", "/pw/st/saveMonthlyChkCnt.xpl", params, {}, "f_Callback", true);

		}


	});



	// 엑셀 다운로드
	gf_ContextMenu(st1001List, "KPI목표등록");
	gf_ContextMenu(st1001Sub01List, "KPI실적현황");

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

function cf_RetrieveST1001List() {

	var params = {
			         companyCd   : gv_companyCd
			       , plantCode   : $("#plantCodeS").val()
				   , factoryCode : $("#factoryCodeS").val()
			       , fYearDate   : $("#fYearDate").val()
	};

	gf_Transaction("RETRIEVE_ST1001", "/pw/st/retrieveST1001List.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveST1001Sub01List() {

	var params = {
			         companyCd   : gv_companyCd
			       , plantCode   : $("#plantCodeS").val()
				   , factoryCode : $("#factoryCodeS").val()
			       , fYearDate   : $("#fYearDate").val()
	};

	gf_Transaction("RETRIEVE_ST1001Sub01", "/pw/st/retrieveST1001Sub01List.xpl", params, {}, "f_Callback", true);
}

function cf_FormSave(){
	if(!ds_ST1001List.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	var params = {
	};

	var dataSets ={
		ds_ST1001List : ds_ST1001List.getAllData('U')
	};


	gf_Transaction("SAVE_ST1001Sub01", "/pw/st/saveST1001List.xpl", params, dataSets, "f_Callback", true);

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
	case "RETRIEVE_ST1001":
		ds_ST1001List.setAllData(resultData.ds_ST1001List);
		if (ds_ST1001List.size() > 0) {
			ds_ST1001List.setPosition(0);
		} else {
		    //조회되는 데이터가 없을경우 검색년도에 맞게 데이터 생성
		    //MTTR 추가
		    var row = gf_DataSetAddRow(ds_ST1001List, st1001List) ;
		    ds_ST1001List.set(row, "companyCd", gv_companyCd);
		    ds_ST1001List.set(row, "plantCode", gv_plantCd);
		    ds_ST1001List.set(row, "factoryCode", gv_factoryCd);
		    ds_ST1001List.set(row, "confirmYear", $("#fYearDate").val());
		    ds_ST1001List.set(row, "kpiDiv", "MTTR");
		    ds_ST1001List.set(row, "kpiDivNm", "MTTR(M)");
		    ds_ST1001List.set(row, "mngStd", "ACH_RATE");
		    ds_ST1001List.set(row, "mngStdNm", "달성율(%)");

		    //MTBF추가 하기
		    var row = gf_DataSetAddRow(ds_ST1001List, st1001List) ;
		    ds_ST1001List.set(row, "companyCd", gv_companyCd);
		    ds_ST1001List.set(row, "plantCode", gv_plantCd);
		    ds_ST1001List.set(row, "factoryCode", gv_factoryCd);
		    ds_ST1001List.set(row, "confirmYear", $("#fYearDate").val());
		    ds_ST1001List.set(row, "kpiDiv", "MTBF");
		    ds_ST1001List.set(row, "kpiDivNm", "MTBF(H)");
		    ds_ST1001List.set(row, "mngStd", "ACH_RATE");
		    ds_ST1001List.set(row, "mngStdNm", "달성율(%)");

		    //예방점검율추가 하기
		    var row = gf_DataSetAddRow(ds_ST1001List, st1001List) ;
		    ds_ST1001List.set(row, "companyCd", gv_companyCd);
		    ds_ST1001List.set(row, "plantCode", gv_plantCd);
		    ds_ST1001List.set(row, "factoryCode", gv_factoryCd);
		    ds_ST1001List.set(row, "confirmYear", $("#fYearDate").val());
		    ds_ST1001List.set(row, "kpiDiv", "PM");
		    ds_ST1001List.set(row, "kpiDivNm", "예방점검율");
		    ds_ST1001List.set(row, "mngStd", "ACH_RATE");
		    ds_ST1001List.set(row, "mngStdNm", "달성율(%)");

		    st1001List.repaint();

		}
		cf_RetrieveST1001Sub01List() ;
		break;
	case "RETRIEVE_ST1001Sub01":
		ds_ST1001Sub01List.setAllData(resultData.ds_ST1001Sub01List);
		if (ds_ST1001Sub01List.size() > 0) {
			ds_ST1001Sub01List.setPosition(0);
		}
		break;
	case "SAVE_ST1001Sub01":
        gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
		cf_RetrieveST1001List();
		break;
	case "SAVE_MONTHLY_CNT":
        gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
		cf_RetrieveST1001List();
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
	if (ds_ST1001List.isUpdate() ) {
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}

