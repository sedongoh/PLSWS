/**
* @class Global variables can be used in the program as described below.
* @author Jason
* @since 2020-09-07
* @version 1.0
*/

/*Organization Dataset */
var ds_PT0101MList = new DataSet(["companyCd", "plantCode", "factoryCode", "partCd", "partNm", "partTypeCd", "partTypeNm", "partKindCd", "spec", "modelNo"
, "minStockQty", "maxStockQty", "unitCd", "unitNm", "largeTypeCd", "middleTypeCd", "smallTypeCd"
, "unitCost", "deliveryPeriod", "useYn"
, "manufacturer", "manufacturerNm", "cmmnt", "largeTypeNm", "middleTypeNm", "smallTypeNm"
, "currencyCd", "partSts", "materialTp"]);


/*Select List Dataset Declaration*/
var ds_UseYn = new DataSet(["code", "value"]);		// 사용여부 selectbox
var ds_PartType = new DataSet(["code", "value"]);	// 자재종류 selectbox
var ds_PartTypeS = new DataSet(["code", "value"]);	// 자재종류 selectbox

var ds_LargeType = new DataSet(["code", "value"]);	// 대분류 selectbox
var ds_MiddleType = new DataSet(["code", "value", "hgrCommCd"]);	// 중분류 selectbox
var ds_SmallType = new DataSet(["code", "value", "hgrCommCd"]);	// 소분류 selectbox
var ds_TargetYn = new DataSet(["code", "value"]);	// 대상여부 selectbox
var ds_fTargetYn = new DataSet(["code", "value"]);	// 대상여부 selectbox(검색조건)
var ds_PlantCode = new DataSet(["code", "value"]);	// 사업부 selectbox
var ds_FactoryCode = new DataSet(["code", "value"]);	// 사업장 selectbox
var ds_MonetaryUnit = new DataSet([ "code", "value" ]); // 화폐단위 selectbox
var ds_PartSts = new DataSet([ "code", "value" ]); // 자재상태 selectbox
//var ds_PartKindCds = new DataSet([ "code", "value" ]); // 자재종류(사용안함) selectbox
var ds_MaterialTpS = new DataSet([ "code", "value" ]); // 자재종류 selectbox
var ds_MaterialTp = new DataSet([ "code", "value" ]); // 자재종류 selectbox
var ds_PartChange = new DataSet([ "code", "value" ]); //관리대상 전환

var CdRowNum = 0 ;
var v_GetPisition = 0;
/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameters Init
*        2. Components Setting
*        3. Event Listener Setting
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason PARK
* @since 2020-09-07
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
* @class Parameters Init
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Setting
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_SetComponents()
{

	//자재 List Grid
	pt0101mList = new ax5.ui.grid({
        target: $('#pt0101mList'),
        columns: [{}]
	});
	pt0101mList = eval(gf_EnvGrid(pt0101mList)) ;

}

/**
* @class When Form Onload - DataSet Binding
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid Data Binding, editType Setting.*/
	ds_PT0101MList.bind(pt0101mList);
	ds_PT0101MList.bind($("#pt0101mForm")[0]);

	/* Condition Combo box binding*/
	ds_UseYn.bind($("#useYn")[0], {val: "code", text: "value"});
	ds_PartType.bind($("select[name=partTypeCd]")[0], {val: "code", text: "value"});
	ds_PartTypeS.bind($("select[name=partTypeCdS]")[0], {val: "code", text: "value"});

	ds_LargeType.bind($("#largeTypeCd")[0], {val: "code", text: "value"});
	ds_MiddleType.bind($("#middleTypeCd")[0], {val: "code", text: "value"});
	ds_SmallType.bind($("#smallTypeCd")[0], {val: "code", text: "value"});
	ds_MonetaryUnit.bind($("select[name=currencyCd]")[0], {val: "code", text: "value"});

	ds_PlantCode.bind($("select[name=plantCode]")[0], {val: "code", text: "value"});
	ds_FactoryCode.bind($("select[name=factoryCode]")[0], {val: "code", text: "value"});
	parent.gds_PlantCode.bind($("#plantCodeS")[0], {val: "code", text: "value"});
	parent.gds_FactoryCode.bind($("#factoryCodeS")[0], {val: "code", text: "value"});

	ds_PartSts.bind($("select[name=partSts]")[0], {val: "code", text: "value"});
	ds_PartSts.bind($("select[name=partStsS]")[0], {val: "code", text: "value"});
	//ds_PartKindCds.bind($("select[name=partKindCd]")[0], {val: "code", text: "value"});
	//ds_PartKindCds.bind($("select[name=partKindCd]")[0], {val: "code", text: "value"});
	ds_MaterialTpS.bind($("select[name=materialTpS]")[0], {val: "code", text: "value"});
	ds_MaterialTp.bind($("select[name=materialTp]")[0], {val: "code", text: "value"});

}

/**
* @class When Form Onload - Element/Component Event Setting.
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_SetEventListener()
{
	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#formRetrieve").trigger("click");
	});

	/* Wrhs Retrieve */
	$("#formRetrieve").click(function(){
		cf_RetrievePT0101MList();
	});

	/* Wrhs Save */
	$("#formSave").click(function(){
		var partCds = [];
		for(var i = 0; i < ds_PT0101MList.getAllData("U").length; i++) {
			if(Number(ds_PT0101MList.getAllData("U")[0].minStockQty) > Number(ds_PT0101MList.getAllData("U")[0].maxStockQty)) {
				partCds.push(ds_PT0101MList.getAllData("U")[0].partCd);
			}
		}

		if(partCds.length > 0) {
			gf_AlertMsg("bqs.warn.minOverThanMax", [gf_FindLang('['+partCds+']')]);
			return false;
		}

		cf_SavePT0101MList();
	});

/*  자재품목 등록
	$("#addRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_PT0101MList, pt0101mList) ;
		ds_PT0101MList.set(row, "plantCode", "CTR");
		ds_PT0101MList.set(row, "factoryCode", "10");
		ds_PT0101MList.set(row, "partTypeCd", "20");
		ds_PT0101MList.set(row, "partTypeNm", $("#partTypeCd option:selected").text());
		ds_PT0101MList.set(row, "currencyCd", "KRW");
		ds_PT0101MList.set(row, "useYn", "Y");

	});
*/
/*  자재품목 삭제
	$("#delRowSave").click(function(){
		ds_PT0101MList.removeAtSelectedRows();
	});
*/
	/* Wrhs Undo Before Save */
	$("#cancelBtnSave").click(function(){
		gf_InitObj(pt0101mList) ;
		gf_DataSetCancRow(ds_PT0101MList) ;
	});


	$("#largeTypeCd").on("change", function() {
		var largeType = $(this).val();
		if(largeType == "") { largeType = "N"}

		ds_MiddleType.filter("hgrCommCd=='" + largeType + "'") ;
		ds_SmallType.filter("hgrCommCd=='" + largeType + "'") ;
		ds_MiddleType.insert(0, {
		   code: "",
		   value : "선택"
    	});
    	ds_SmallType.insert(0, {
		   code: "",
		   value : "선택"
    	});
	});

	$("#middleTypeCd").on("change", function() {
		var middleType = $(this).val();
		if(middleType == "") { middleType = "N"}
		ds_SmallType.filter("hgrCommCd=='" + middleType + "'") ;
		ds_SmallType.insert(0, {
		   code: "",
		   value : "선택"
    	});
	});

	// 자재마스터 Grid 이벤트
	pt0101mList.setEvents({
		body: {
			onExtendClick : function(obj){
            	 if(obj.key == "unitCost") {	//첨부파일
  	            	var datas = {
            			partCdS : obj.item.partCd
            			,menuCd : ""
  	        		};
 	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/vendorPop.jsp", "vendorPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
					});
				}
            },
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				CdRowNum = obj.dindex ;
	    	}
		}
	});

	$("#plantCodeS").on("change", function() {
		parent.gds_FactoryCode.filter("") ;
		parent.gds_FactoryCode.filter("refCd1 == '" + $("#plantCodeS").val() + "'") ;
		$("#factoryCodeS").multipleSelect({width: 350});
	});
}

/**
* @class When Form Onload - Form Init
* @author Jason PARK
* @since 2013-12-11
* @version 1.0
*/
function cf_InitForm()
{
	gf_InitObj(pt0101mList) ;
	gf_GetCommCds("USE_YN",  ds_UseYn);
	gf_GetCommCds("PART_TYPE",  ds_PartType, function(){
		ds_PartType.insert(0, {
			   code: "",
			   value : "선택"
	    });
	});
	gf_GetCommCds("PART_TYPE",  ds_PartTypeS);

	gf_GetCommCds("LARGE_TYPE",  ds_LargeType, function(){
		ds_LargeType.insert(0, {
			   code: "",
			   value : "선택"
	    });
	});

	gf_GetCommCds("MIDDLE_TYPE",  ds_MiddleType, function(){
		ds_MiddleType.filter("hgrCommCd=='N'") ;
		ds_MiddleType.insert(0, {
		   code: "",
		   value : "선택"
    	});
	});

	gf_GetCommCds("SMALL_TYPE",  ds_SmallType, function(){
		ds_SmallType.filter("hgrCommCd=='N'") ;
		ds_SmallType.insert(0, {
		   code: "",
		   value : "선택"
    	});
	});

	gf_GetCommCds("TARGET_YN",  ds_TargetYn);
	gf_GetCommCds("MONETARY_UNIT",  ds_MonetaryUnit);
	gf_GetCommCds("PLANT_CODE",  ds_PlantCode);
	gf_GetCommCds("FACTORY_CODE",  ds_FactoryCode);
	gf_GetCommCds("PART_STS",  ds_PartSts);
//	gf_GetCommCds("PART_KIND_CD",  ds_PartKindCds);
	gf_GetCommCds("MATERIAL_TP",  ds_MaterialTp, function(){
		ds_MaterialTp.insert(0, {
			   code: "",
			   value : "선택"
	    });
	});

	gf_GetCommCds("TARGET_YN",  ds_fTargetYn, function(){
		ds_fTargetYn.insert(0, {
			   code: "",
			   value : "전체"
	    });
	});

	gf_GetCommCds("MATERIAL_TP",  ds_MaterialTpS);

	$("#partStsS").multipleSelect({width: 350});
//	$("#partKindCdS").multipleSelect({width: 350});
	$("#materialTpS").multipleSelect({width: 350});
	$("#partTypeCdS").multipleSelect({width: 350});

	$("#factoryCodeS").multipleSelect({width: 350});
	var findRow = parent.gds_FactoryCode.get(parent.gds_FactoryCode.find("refCd2", "Y"));		//주사업장 찾야서 체크해줌
	$("#factoryCodeS").val(findRow.code);
	$("#factoryCodeS").multipleSelect({width: 350});




	$("#materialTpS").val("STO2");
	$('#materialTpS').multipleSelect({width: 200});

	$("#partTypeCdS").val("10");
	$('#partTypeCdS').multipleSelect({width: 200});

	$('.ms-parent').width('100%');


}

/**
* @class Organization Retrieve(List).
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_RetrievePT0101MList(){

	var plantCodeS = $("#plantCodeS").val();
	var factoryCodeS = gf_MultiSelectParam($("#factoryCodeS").val());
	var partStsS = gf_MultiSelectParam($("#partStsS").val());
//	var partKindCdS = gf_MultiSelectParam($("#partKindCdS").val());
	var materialTpS = gf_MultiSelectParam($("#materialTpS").val());
	var partTypeCdS = gf_MultiSelectParam($("#partTypeCdS").val());

	var params = {
			plantCodeS : plantCodeS
		  , factoryCodeS : factoryCodeS
		  , partStsS : partStsS
		  , partNmS : $("#partNmS").val()
		  , specS : $("#specS").val()
//		  , partKindCdS : partKindCdS
		  , materialTpS : materialTpS
		  , partTypeCdS : partTypeCdS

	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PT0101M_LIST", "/pw/pt/retrievePT0101MList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Organization Retrieve(Save).
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_SavePT0101MList(){
	if(!ds_PT0101MList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	if (!gf_ValChk('pt0101mList')) {
		return false ;
	}

//	var unitCost = ds_PT0101MList.get(CdRowNum,"unitCost");
//	if(checkSpecial(unitCost)) {	//특수문자가 들어간 경우
//		unitCost = unitCost.replaceAll(",", "");
//		ds_PT0101MList.set(CdRowNum, "unitCost", unitCost);
//	}

	var params = {
	};
	var dataSets = {
			ds_PT0101MList : ds_PT0101MList.getAllData("U")
	};
	v_GetPisition = ds_PT0101MList.getPosition() ;
	gf_Transaction("SAVE_PT0101M", "/pw/pt/savePT0101M.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	// Transaction Result Value
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_PT0101M_LIST" :
	  		ds_PT0101MList.setAllData(resultData.ds_PT0101MList);
	  		if(ds_PT0101MList.size() > 0 ) {
	  			ds_PT0101MList.setPosition(v_GetPisition);
	  		}
			break;
	  	case "SAVE_PT0101M" :
	  		ds_PT0101MList.apply();
	  		cf_RetrievePT0101MList();
			gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			break;
	  	case "AUTO_PO_REQ" :
	  		cf_RetrievePT0101MList();
			gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			break;
	  	case "CREATE_REPAIR_PART" :
	  		cf_RetrievePT0101MList();
			gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}

/**
* @class Input Data Check
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function f_dataCheck(){
//	for(var i=0 ; i < ds_PT0101MList.size(); i++){
//		if(ds_PT0101MList.getStatus(i) == 'NORMAL'||ds_PT0101MList.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_PT0101MList.get(i, "pt0101mId"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Wrhs ID')]);
//			return false;
//			break;
//		}
//		if(!gf_Validate("maxlength", ds_PT0101MList.get(i, "pt0101mId"), "20")) {
//			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('Wrhs ID'), "20"]);
//			return false;
//			break;
//		}
//	}

	return true;
}

//Grid환경설정후 Call Back
function cf_GridReSet() {
	location.reload();		// 적용후 프레임 새로고침
}

/**
* @class Close Check
* @author
* @since 2020-09-07
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_PT0101MList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
