/**
 * @class 화면에서 사용될 전역변수를 아래에 기술함.
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
var ds_WorkInfoList = new DataSet([ "bizCd", "revisionCd", "revisionName", "orderVer", "orderCd", "orderName", "processTp", "processTpName", "workCharge",
                                  "repairCharge", "safeCharge", "qualityCharge", "workPlace", "fileAtchId", "rem"]); // 작업기본정보 DataSet

var ds_WorkInfoListVer = new DataSet([ "bizCd", "revisionCd", "revisionName", "orderVer", "orderCd", "orderName", "processTp", "processTpName", "workCharge",
                                  "repairCharge", "safeCharge", "qualityCharge", "workPlace", "fileAtchId", "rem"]); // 작업기본정보 DataSet

var ds_ProcessTp = new DataSet(["code", "value"]);

var CdRowNum = 0 ;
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
	workInfoList = new ax5.ui.grid({
		target : $('#workInfoList'),
		fixedWidth: true,
		columns : [ {key : "revisionName", label : "리비전", width: 200, align : "left", align: "left", formatter: "textButton", sortable: false},
		            {key : "processTp", label : "공정유형", width: 150, align : "left", editor: { type: "select"}, config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_ProcessTp }},
		            {key : "orderVer", label : "작업버전", width: 150, align : "center"},
		            {key : "orderCd", label : "작업코드", width: 200, align : "center", editor : {	type : "text"} },
		            {key : "orderName", label : "작업명", width: 300, align : "left", editor : {	type : "text"}},
		            {key : "workCharge", label : "작업책임자", width: 150, align : "left", editor : {	type : "text"}},
		            {key : "repairCharge", label : "정비책임자", width: 150, align : "left", editor : {	type : "text"}},
		            {key : "safeCharge", label : "안전책임자", width: 150, align : "left", editor : {	type : "text"}},
		            {key : "qualityCharge", label : "품질책임자", width: 150, align : "left", editor : {	type : "text"}},
		            {key : "workPlace", label : "작업장", width: 200, align : "left", editor : {	type : "text"}},
	                {key: "fileAtchId", label: "File", width: 70, align: "center", formatter: "attchButton", sortable: false},
		            {key : "rem", label : "비고", width: 100, align : "left", editor : {type : "text"	}}
		          ]});
	//파일 업로드 다운로드 컴포넌트
//	gf_InitFileUploadComponent();
}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {
	ds_WorkInfoList.bind(workInfoList);
	ds_WorkInfoList.bind(workInfoForm);

	ds_ProcessTp.bind($("#processTp")[0], {val: "code", text: "value"});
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

	/* 절차서 기본 으로 이동 */
	$("#formMove").click(function(){
		var params = {
//			orderCd : $("#orderCd").val()
//			, orderVer : $("#orderVer").val()
		} ;
		/* 받는쪽 jsp에 변수 선언
		<script type="text/javascript">
			var orderCd = ${param.orderCd};
			var orderVer = ${param.orderVer};
		</script>
		 */
		parent.f_AddTab("WP02", params);
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveBasic();
	});
	/* Save WorkBaseList. */
	$("#formSave").click(function() {
		cf_Save();
	});

	//작업절차서 그리드 이벤트
	workInfoList.setEvents({
		body: {
			onExtendClick : function(obj){
            	if(obj.key == "revisionName") {	//리비전 팝업
	            	var datas = {
	            			bizCd: gv_bizCd
	        		};
	        		var newWin = gf_PostOpen("/wp/jsp/common/popup/revisionPop.jsp", "revisionPop", "toolbar=no,scrollbars=no,width=600,height=600", datas, false, true, function(data){
	        			ds_WorkInfoList.set(obj.dindex, "revisionCd", data.revisionCd);
	        			ds_WorkInfoList.set(obj.dindex, "revisionName", data.revisionName);
	        			ds_WorkInfoList.set(obj.dindex, "processTp", data.processTp);
	        			ds_WorkInfoList.set(obj.dindex, "processTpName", data.processTpName);
	        		});
            	}else if(obj.key == "fileAtchId") {	//첨부파일
	   					var param = {
	  	   						fileAttach : obj.item.fileAtchId
	  	   						, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
	  	   					};
	  	   					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
            	}
            },
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				CdRowNum = obj.dindex ;
//				gf_retrieveFileList(ds_WorkInfoList.get(CdRowNum,"fileAtchId"));
//				gds_FileList.clearData() ;
	    	},
		}
	});

	/* Ver Row WorkBaseList. */
	$("#verRowSave").click(function() {
		f_SaveVer();
	});

	/* Add Row WorkBaseList. */
	$("#addRowSave").click(function() {
		var row = ds_WorkInfoList.insert(ds_WorkInfoList.getPosition() + 1);

		ds_WorkInfoList.set(row, "bizCd", gv_bizCd);
		ds_WorkInfoList.set(row, "orderVer", "1");
	});

	/* Delete Row WorkBaseList. */
	$("#delRowSave").click(function() {
		gf_DataSetChkDel(ds_WorkInfoList);
	});
	/* Cancel WorkBaseList. */
	$("#cancelBtnSave").click(function() {
		ds_WorkInfoList.reset();
		if (ds_WorkInfoList.size() > 0)
			ds_WorkInfoList.setPosition(0);
	});

	$("#btnRevisionPop").click(function(){
		var pos = ds_WorkInfoList.getPosition();
		if(pos < 0)
			return;

		var param = {
			revisionCd : ds_WorkInfoList.get(pos, "revisionCd")
			, revisionName : ds_WorkInfoList.get(pos, "revisionName")
		};
//		gf_CommOrgPop(true, true, param, "f_orgPopCallback");
	});

	$("#btnfileAtchPop").click(function(){
		var pos = ds_WorkInfoList.getPosition();
		var param = {
					fileAttach : ds_WorkInfoList.get(pos, "fileAtchId")
					, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
				};
				gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
	});

	gf_SetUploadCallback("cf_Save");
}

/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {
	gf_GetCommCds("WP006",  ds_ProcessTp);

	cf_RetrieveBasic();
}

/**
 * @class 조건에 맞는 목록을 조회한다.
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_RetrieveBasic() {
	var params = {
		bizCd : gv_bizCd,
		infoNm : $("#infoNm").val()
	};
	gf_Transaction("RETRIEVE_WORK_INFO", "/wp/wk/retrieveWorkInfo.xpl", params, {}, "f_Callback", true);
}

/**
 * @class 작업기본정보 Save.
 * @author Jason PARK
 * @since 2017-03-14
 * @version 1.0
 */
function cf_Save() {
	var params = {};
	var dataSets = null;

//	if(!gf_IsNull(fileAtchId) && gds_FileList.size() != 0) {
//		ds_WorkInfoList.set(curRow, "fileAtchId", fileAtchId);
//	}

	if (!ds_WorkInfoList.isUpdate()) {
		gf_AlertMsg("gw.err.noSaveData"); // There is no data to be saved.
		return;
	}

	// if(!f_dataCheck()){ //Mandatory Column Digit Check
	// return false;
	// }

	dataSets = {
		ds_WorkInfoList : ds_WorkInfoList.getAllData("U") // Modified 작업기본정보 DataSet. Option : "U" // - Only modify data
	};

	gf_Transaction("SAVE_WORK_INFO", "/wp/wk/saveWorkInfo.xpl", params, dataSets, "f_Callback", true);
}

/**
 * @class 작업기본정보 Version 올려서 Save.
 * @author Jason PARK
 * @since 2017-03-14
 * @version 1.0
 */
function f_SaveVer() {

	if(gf_ConfirmMsg("작업 버전을 추가하시겠습니까 ?")){

		var params = {
				bizCd : ds_WorkInfoList.get(CdRowNum,"bizCd"),
				orderVer : ds_WorkInfoList.get(CdRowNum,"orderVer"),
				orderCd : ds_WorkInfoList.get(CdRowNum,"orderCd")
			};
		var dataSets = null;

		//선택된 자료 Copy
		ds_WorkInfoListVer.add(ds_WorkInfoList.get(CdRowNum)) ;
		dataSets = {
			ds_WorkInfoListVer : ds_WorkInfoListVer.getAllData("U")
		};

		gf_Transaction("SAVE_WORK_INFO_VER", "/wp/wk/saveWorkInfoVer.xpl", params, dataSets, "f_Callback", true);
	}
	return false;
}

/**
 * @class Transaction Callback Function
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function f_Callback(strSvcId,  resultData) {



	// transaction determines whether the normal processing.
	if (!gf_ChkTransaction(strSvcId, resultData, true)) {
		return;
	}

	switch (strSvcId) {
	case "RETRIEVE_WORK_INFO":
		ds_WorkInfoList.setAllData(resultData.ds_WorkInfoList);
		break;

	case "SAVE_WORK_INFO":
		ds_WorkInfoList.apply();
		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
		break;

	case "SAVE_WORK_INFO_VER":
		ds_WorkInfoListVer.clearData() ;
		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
		cf_RetrieveBasic() ;
		break;
	default:
		break;
	}
}

/**
* @class Grid Attach File Popup Callback
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function f_gridFilePopCallback(ds_FileAttach){
	ds_WorkInfoList.set(ds_WorkInfoList.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
}

/**
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	ds_WorkInfoList.saveRow();
	if (ds_WorkInfoList.isUpdate()){
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}
