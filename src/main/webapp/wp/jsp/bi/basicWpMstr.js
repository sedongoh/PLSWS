/**
 * @class 화면에서 사용될 전역변수를 아래에 기술함.
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
var ds_Revision = new DataSet([ "bizCd", "revisionCd", "revisionName", "processTp",
        "useYn", "retrieveYn", "rem" ]); // 리비전관리 DataSet
var ds_Process = new DataSet([ "bizCd", "revisionCd", "processCd", "processName",
		"highProcessCd", "processDiv", "processLvl", "useYn", "retrieveYn", "arrayOrd", "rem" ]); // 공정관리 DataSet
var ds_Material = new DataSet([ "bizCd", "materialTp", "materialCd", "materialName",
		"spec", "unit", "useYn", "retrieveYn", "arrayOrd", "rem" ]); // 자재관리 DataSet
var ds_Manpower = new DataSet([ "bizCd", "partnerCd", "partnerName", "businessName", "dutyCd", "gradeCd",
        "address", "email", "tel", "useYn", "retrieveYn", "arrayOrd", "rem", "rem1" ]); // 인력관리 DataSet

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
	revisionList = new ax5.ui.grid({
		target : $('#revisionList'),
		fixedWidth: true,
		columns : [ {key : "revisionCd", label : "리비전코드", align : "left", editor : { type : "text"}},
		            {key : "revisionName", label : "리비전명", align : "left", editor : { type : "text"}},
		            {key : "processTp", label : "공정유형", align : "left", editor : {	type : "text"}},
		            {key : "useYn", label : "사용유무", align : "center", 	editor : {type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
		            {key : "retrieveYn", label : "조회유무", align : "center", editor : {type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
		            {key : "rem", label : "비고", align : "left", editor : {type : "text"	}}
		          ]});

	processList = new ax5.ui.grid({
		target : $('#processList'),
		fixedWidth: true,
		columns : [ {key : "revisionCd", label : "리비전코드", align : "left", editor : { type : "text"}},
		            {key : "processCd",	label : "공정코드", align : "left", editor : {	type : "text"}},
		            {key : "processName", label : "공정명", align : "left", editor : {type : "text"}},
		            {key : "highProcessCd", label : "상위공정코드", align : "left", editor : {type : "text"}},
		            {key : "processDiv", label : "공정구분", align : "left", editor : {type : "text"}},
		            {key : "processLvl", label : "공정레벨", align : "left", editor : {type : "text"}},
		            {key : "useYn", label : "사용유무", align : "center", 	editor : {type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
		            {key : "retrieveYn", label : "조회유무", align : "center", editor : {type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
		            {key : "arrayOrd", label : "정렬순서", align : "left", editor : {type : "text"}},
		            {key : "rem", label : "비고", align : "left", editor : {type : "text"	}}
		          ]});

	materialList = new ax5.ui.grid({
		target : $('#materialList'),
		fixedWidth: true,
		columns : [ {key : "materialTp", label : "자재구분", align : "left", editor : {type : "text"}},
		            {key : "materialCd", label : "자재코드", align : "left", editor : {type : "text"}},
		            {key : "materialName", label : "자재명", align : "left", editor : {type : "text"}},
		            {key : "spec", label : "규격", align : "left", editor : {	type : "text"}},
		            {key : "unit", label : "단위", align : "left", editor : {	type : "text"}},
		            {key : "useYn", label : "사용유무", align : "center", editor : {type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
		            {key : "retrieveYn", label : "조회유무", align : "center", editor : {type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
		            {key : "arrayOrd", label : "정렬순서", align : "left", editor : {type : "text"}},
		            {key : "rem", label : "비고", align : "left", editor : {type : "text"	}}
		          ]});

	manpowerList = new ax5.ui.grid({
		target : $('#manpowerList'),
		fixedWidth: true,
		columns : [ {key : "partnerCd", label : "파트너코드", align : "left", editor : {type : "text"}},
		            {key : "partnerName", label : "파트너명", align : "left", editor : {type : "text"}},
		            {key : "dutyCd", label : "기술분야", align : "left", editor : { type : "text"}},
		            {key : "gradeCd", label : "기술등급", align : "left", editor : { type : "text"}},
		            {key : "address", label : "주소", align : "left", editor : {type : "text"	}},
		            {key : "email", label : "이메일", align : "left", editor : {type : "text"}},
		            {key : "tel", label : "전화번호", 	align : "left", editor : {type : "text"}},
		            {key : "useYn", label : "사용유무", align : "center", editor : {type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
		            {key : "retrieveYn", label : "조회유무", align : "center", editor : {type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
		            {key : "arrayOrd", label : "정렬순서", align : "left", editor : {type : "text"}},
		            {key : "rem", label : "비고", align : "left", editor : {type : "text"	}}
		          ]});

	$("#tabs").tabs({
		active : 0
	});

}

/**
 * @class When Form Onload - DataSet Binding
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_SetBinding() {
	ds_Revision.bind(revisionList);
	ds_Process.bind(processList);
	ds_Material.bind(materialList);
	ds_Manpower.bind(manpowerList);
}

/**
 * @class When Form Onload - Element/Component Event Init.
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_SetEventListener() {
	$("#tabs").tabs({
		activate : function(event, ui) {
			revisionList.repaint();
			processList.repaint();
			materialList.repaint();
			manpowerList.repaint();
		}
	});

	$("#searchForm").on("submit", function() {
		return false;
	}).delegate("input", "keypress", function(e) {
		code = e.keyCode ? e.keyCode : e.which;
		if (code.toString() == 13)
			$("#formRetrieve").trigger("click");
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveBasic();
	});
	/* Save. */
	$("#formSave").click(function() {
		ds_Revision.saveRow();
		ds_Process.saveRow();
		ds_Material.saveRow();
		ds_Manpower.saveRow();
		cf_Save();
	});

	$("#formReport").click(function(){
		var url = "woReqPrint.jsp" + "?woNo=1000108,";

		var popWidth = 1600;
		var popHeight = 800;

		//==================================================================
		// pop up이 중앙에 위치하게 한다.
		var TopPosition  = (screen.height/2 - popHeight/2);
		var LeftPosition = (screen.width/2 - popWidth/2);

		var pos = "width=" + popWidth + ",height=" + popHeight + "" +
		",top=" + TopPosition + "px,left=" + LeftPosition + "px" +
		",toolbar=no,scrollbars=yes,resizable=no";

		window.open(url, null, pos);
	});



	/* Add Row Revision. */
	$("#revisionAddRowSave").click(function() {
		ds_Revision.saveRow();
		var row = ds_Revision.insert(ds_Revision.getPosition() + 1);

		ds_Revision.set(row, "bizCd", gv_bizCd);
		ds_Revision.set(row, "useYn", "Y");
		ds_Revision.set(row, "retrieveYn", "Y");
	});

	/* Delete Row Revision. */
	$("#revisionDelRowSave").click(function() {
		gf_DataSetChkDel(ds_Revision);
	});
	/* Cancel Revision. */
	$("#revisionCancelBtnSave").click(function() {
		ds_Revision.reset();
		if (ds_Revision.size() > 0)
			ds_Revision.setPosition(0);
	});

	/* Add Row Process. */
	$("#processAddRowSave").click(function() {
		ds_Process.saveRow();
		var row = ds_Process.insert(ds_Process.getPosition() + 1);

		ds_Process.set(row, "bizCd", gv_bizCd);
		ds_Process.set(row, "useYn", "Y");
		ds_Process.set(row, "retrieveYn", "Y");
	});

	/* Delete Row Process. */
	$("#processDelRowSave").click(function() {
		gf_DataSetChkDel(ds_Process);
	});
	/* Cancel Process. */
	$("#processCancelBtnSave").click(function() {
		ds_Process.reset();
		if (ds_Process.size() > 0)
			ds_Process.setPosition(0);
	});

	/* Add Row material. */
	$("#materialAddRowSave").click(function() {
		ds_Material.saveRow();
		var row = ds_Material.insert(ds_Material.getPosition() + 1);
		ds_Material.set(row, "bizCd", gv_bizCd);
		ds_Material.set(row, "useYn", "Y");
		ds_Material.set(row, "retrieveYn", "Y");
	});
	/* Delete Row ds_Material. */
	$("#materialDelRowSave").click(function() {
		gf_DataSetChkDel(ds_Material);
	});
	/* Cancel ds_Material. */
	$("#materialCancelBtnSave").click(function() {
		ds_Material.reset();
		if (ds_Material.size() > 0)
			ds_Material.setPosition(0);
	});

	/* Add Row manpower. */
	$("#manpowerAddRowSave").click(function() {
		ds_Manpower.saveRow();
		var row = ds_Manpower.insert(ds_Manpower.getPosition() + 1);
		ds_Manpower.set(row, "bizCd", gv_bizCd);
		ds_Manpower.set(row, "useYn", "Y");
		ds_Manpower.set(row, "retrieveYn", "Y");
	});
	/* Delete Row ds_Manpower. */
	$("#manpowerDelRowSave").click(function() {
		gf_DataSetChkDel(ds_Manpower);
	});
	/* Cancel ds_Manpower. */
	$("#manpowerCancelBtnSave").click(function() {
		ds_Manpower.reset();
		if (ds_Manpower.size() > 0)
			ds_Manpower.setPosition(0);
	});
}

/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {

	cf_RetrieveBasic();
}

/**
 * @class 조건에 맞는 사용통계 목록을 조회한다.
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_RetrieveBasic() {
	var params = {
		basicNm : $("#basicNm").val()
	};
	gf_Transaction("RETRIEVE_BASIC", "/wp/bi/retrieveWpBasic.xpl", params, {},
			"f_Callback", true);
}

/**
 * @class 기준젇보(공정, 자재, 작업, 인력) Save.
 * @author Jason PARK
 * @since 2017-02-28
 * @version 1.0
 */
function cf_Save() {
	var params = {};
	var dataSets = null;

	if (!ds_Revision.isUpdate() && !ds_Process.isUpdate() && !ds_Material.isUpdate()
			&& !ds_Manpower.isUpdate()) {
		gf_AlertMsg("gw.err.noSaveData"); // There is no data to be saved.
		return;
	}
	// if(!f_dataCheck()){ //Mandatory Column Digit Check
	// return false;
	// }

	dataSets = {
		ds_Revision : ds_Revision.getAllData("U") // Modified 리비전 DataSet. Option : "U"
											// - Only modify data
		,
		ds_Process : ds_Process.getAllData("U") // Modified 공정 DataSet. Option : "U"
											// - Only modify data
		,
		ds_Material : ds_Material.getAllData("U") // Modified 자재 DataSet. Option : "U"
											// - Only modify data
		,
		ds_Manpower : ds_Manpower.getAllData("U") // Modified 인력 DataSet. Option : "U"
		                                    // - Only modify data
	};
	gf_Transaction("SAVE_BASIC", "/wp/bi/saveBasicWpMgmtAll.xpl", params,
			dataSets, "f_Callback", true);
}

/**
 * @class Transaction Callback Function
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function f_Callback(strSvcId,  resultData) {

	// transaction determines whether the normal processing.
	if (!gf_ChkTransaction(strSvcId, resultData, true)) {
		return;
	}

	switch (strSvcId) {
	case "RETRIEVE_BASIC":
		ds_Revision.setAllData(resultData.ds_Revision);
		ds_Process.setAllData(resultData.ds_Process);
		ds_Material.setAllData(resultData.ds_Material);
		ds_Manpower.setAllData(resultData.ds_Manpower);

		break;

	case "SAVE_BASIC":
		ds_Revision.apply();
		ds_Process.apply();
		ds_Material.apply();
		ds_Manpower.apply();
		gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
		break;
	default:
		break;
	}
}

/**
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	ds_Revision.saveRow();
	ds_Process.saveRow();
	ds_Material.saveRow();
	ds_Manpower.saveRow();
	if (ds_Revision.isUpdate() || ds_Process.isUpdate() || ds_Material.isUpdate() || ds_Manpower.isUpdate()){
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}