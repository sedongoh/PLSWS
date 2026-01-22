var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_EnvMngP = new DataSet(["dutyCd", "menuCd", "gridId", "userId", "colSeq", "colKey", "colLabel", "colWidth", "colAlign", "colFormatter", "colSortable", "colFrozen", "colColspan", "colGroup", "colSummary", "mergeCells", "colHidden", "useYn", "sortSeq"]);
var ds_EnvMngS = new DataSet(["dutyCd", "menuCd", "rptObj", "objTitle", "rptCondition", "rptConditionTp", "useYn", "arrayOrd", "userId"]);
var ds_trueFalse = new DataSet(["code", "value"]);
var ds_align = new DataSet(["code", "value"]);
var ds_summary = new DataSet(["code", "value"]);
var ds_UseYn = new DataSet(["code", "value"]);
var ds_GridId = new DataSet(["code", "value"]);
var ds_Init =  new DataSet(["menuCd", "gridId", "userId"]);
var ds_SubInit =  new DataSet(["menuCd", "userId"]);
var ds_SortDiv = new DataSet(["code", "value"]);
var ds_rptConditionTp = new DataSet(["code", "value"]);
var v_ColMove = "N" ;

$(function () {
    cf_InitParam();
    cf_SetComponents();
    cf_SetEventListener();
    cf_SetBinding();
    cf_InitForm();
    fn_MlangSet();
});

function cf_InitParam() {
    v_CallbackFunc = gf_IsNull(datas.callbackFunc) ? "" : datas.callbackFunc;
    v_FstLvlPop = gf_IsNull(datas.fstLvlPop) ? v_FstLvlPop : eval(datas.fstLvlPop);
    v_IsModal = gf_IsNull(datas.isModal) ? v_IsModal : eval(datas.isModal);
}

function cf_SetComponents() {
	envMngPList = new ax5.ui.grid({
        target: $('#envMngPList'),
		fixedWidth: true,
        columns: [
                  {key: "dutyCd", label: "업무", width: 0, hidden:true},
                  {key: "menuCd", label: "메뉴코드", width: 0, align: "left"}, //, hidden:true},
                  {key: "gridId", label: "그리드ID", width: 0, align: "left"}, //, hidden:true},
                  {key: "userId", label: "사용자ID", width: 80, align: "left", hidden:true}, //, hidden:true},
                  {key: "colSeq", label: "순서", width: 50, align: "center"},
                  {key: "colKey", label: "컬럼ID", width: 100, align: "left", hidden:true},
                  {key: "colLabel", label: "컬럼명", width: 100, align: "left"},
                  {key: "colWidth", label: "너비", width: 80, align: "right", editor: {type: "number"}},
                  {key: "colAlign", label: "글자정렬", width: 80, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_align }}},
                  {key: "colFormatter", label: "컬럼포멧", width: 80, hidden:true},
                  {key: "colSortable", label: "정렬방법", width: 80, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_SortDiv }}},
                  {key: "sortSeq", label: "정렬순서", width: 80, align: "center", editor: {type: "text"}},
                  {key: "colFrozen", label: "컬럼고정", width: 80, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_UseYn }}},
                  {key: "colGroup", label: "소계여부", width: 80, hidden:true},
                  {key: "colSummary", label: "소계/합계유형", hidden:true},
                  {key: "colColspan", label: "헤더병합", hidden:true},
                  {key: "mergeCells", label: "Row병합", width: 80, hidden:true},
                  {key: "colHidden", label: "히든", width: 50, align: "center", editor: {type: "checkbox", config: {trueValue: "true", falseValue: "false"}}},
//                  {key: "colHidden", label: "히든", width: 80, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_trueFalse }}},
                  {key: "useYn", label: "사용유무", hidden:true}
        ]
	});

	envMngSList = new ax5.ui.grid({
        target: $('#envMngSList'),
		fixedWidth: true,
        columns: [
        	{key: "dutyCd", label: "업무", hidden:true},
        	{key: "userId", label: "사용자ID", hidden:true}, //, hidden:true},
            {key: "menuCd", label: "메뉴코드", hidden:true},
            {key: "rptObj", label: "조건ID", width: 100, align: "left"},
            {key: "objTitle", label: "조건Title", width: 150, align: "left", editor: {type: "text"}},
            {key: "rptCondition", label: "WHERE 조건", hidden:true},
            {key: "rptConditionTp", label: "조건유형", hidden:true},
            {key: "useYn", label: "사용유무", width: 50, align: "center", editor: {type: "checkbox", config: {trueValue: "Y", falseValue: "N"}}},
            {key: "arrayOrd", label: "정렬순서", width: 50, align: "center"}
        ]
	});
}

function cf_SetBinding() {
	ds_EnvMngP.bind(envMngPList);
	ds_EnvMngS.bind(envMngSList);
	ds_GridId.bind($("#gridId")[0], {val: "code", text: "value"});
}

function cf_SetEventListener() {

    $("#searchForm").on("submit", function () {
        return false;
    }).delegate("input", "keypress", function (e) {
        var code = e.keyCode ? e.keyCode : e.which;
        if (code.toString() === '13')
        	cf_Retrieve();
    });

    $("#btnSave").on("click", function () {			//Grid 적용 버튼 클릭시
    	cf_Save();
    });

    $("#btnSubSave").on("click", function () {		//입력조건 적용 버튼 클릭시
    	cf_Sub_Save();
    });

    $("#btnRetrieve").on("click", function () {		//Grid 조회 버튼 클릭시
    	cf_Retrieve();
    });
    $("#btnSubRetrieve").on("click", function () {	//입력조건 조회 버튼 클릭시
    	cf_Sub_Retrieve();
    });

    $("#btnInit").on("click", function () {		//Grid 초기화 버튼 클릭시
    	cf_Init();
    });

    $("#btnSubInit").on("click", function () {	//입력조건 초기화 버튼 클릭시
    	cf_SubInit();
    });
    $("#btnClose").on("click", function () {
    	self.close();
    });

	/* Add a row to the code as a group. */
	$("#btnMoveUp").click(function(){
		v_ColMove = "Y" ;
		ds_EnvMngP.move(rowNum, rowNum-1);
	});

	/* Add a row to the code as a group. */
	$("#btnMoveDown").click(function(){
		v_ColMove = "Y" ;
		ds_EnvMngP.move(rowNum, rowNum+1);
	});

	/* Add a row to the code as a group. */
	$("#btnSubMoveUp").click(function(){
		ds_EnvMngS.move(rowNum, rowNum-1);
	});

	/* Add a row to the code as a group. */
	$("#btnSubMoveDown").click(function(){
		ds_EnvMngS.move(rowNum, rowNum+1);
	});

	/* Grid 선택시 */
	$("#gridId").change(function(){
		ds_EnvMngP.clearData();
		cf_Retrieve();
		cf_Sub_Retrieve();
	});

	//시스템관리 이벤트
	envMngPList.setEvents({
		body: {
			onRowChanged: function(rowId, status, e){
				rowNum = rowId.dindex ;
	    	}
		}
	});
	//조건리스트 이벤트
	envMngSList.setEvents({
		body: {
			onRowChanged: function(rowId, status, e){
				rowNum = rowId.dindex ;
			}
		}
	});
}

function cf_InitForm() {
	$("#userId").val(datas.userId);
	$("#menuCd").val(datas.menuCd);
	$("#gridId").val(datas.gridId);
//    $("#btnRetrieve").trigger("click");

	gf_GetCommCds("TRUEFALSE",  ds_trueFalse, function(){
		ds_trueFalse.insert(0, {
			code: "",
			value : ""
		});
	});
	gf_GetCommCds("ALIGN",  ds_align, function(){
		ds_align.insert(0, {
			code: "",
			value : ""
		});
	});
	gf_GetCommCds("SUMMARY",  ds_summary, function(){
		ds_summary.insert(0, {
			code: "",
			value : ""
		});
	});
	gf_GetCommCds("SM009",  ds_UseYn);
	gf_GetCommCds("SORT_DIV",  ds_SortDiv, function(){
		ds_SortDiv.insert(0, {
			code: "",
			value : ""
		});
	});
	gf_GetCommCds("RPT_CONDITION_TP",  ds_rptConditionTp, function(){
		ds_rptConditionTp.insert(0, {
			code: "",
			value : ""
		});
	});
    cf_RetrieveGrid() ;	//해당 메뉴의 그리드ID 가져온다
}

function cf_Retrieve(){
    var params = {
    		userId: $("#userId").val(),
    		menuCd: $("#menuCd").val(),
    		gridId: $("#gridId").val()
        };
	var dataSets ={};

	gf_Transaction("RETRIEVE_ENV_MNG_P_LIST", "/sys/authmgmt/envMng/retrieveEnvMngP.xpl", params, dataSets, "f_Callback", true);
}
function cf_Sub_Retrieve(){
	var params = {
			userId: $("#userId").val(),
			menuCd: $("#menuCd").val(),
			dutyCd: $("#dutyCd").val()
	};
	var dataSets ={};

	gf_Transaction("RETRIEVE_ENV_MNG_S_LIST", "/sys/authmgmt/envMng/retrieveEnvMngS.xpl", params, dataSets, "f_Callback", true);
}

//Grid 적용 또는 초기화후 Global DataSet gds_EnvGridInfo 적용을 위한 재조회
function cf_RetrieveReload(){
    var params = {
    		userId: $("#userId").val(),
    		menuCd: "",
    		gridId: "",
    		menuCdCol: $("#menuCd").val(),
    		gridIdCol: $("#gridId").val()
        };
	var dataSets ={};

	gf_Transaction("RETRIEVE_ENV_MNG_P_RELOAD", "/sys/authmgmt/envMng/retrieveEnvMngP.xpl", params, dataSets, "f_Callback", true);
}
//입력조건 적용 또는 초기화후 Global DataSet gds_EnvSearchInfo 적용을 위한 재조회
function cf_Sub_RetrieveReload(){
	var params = {
			userId: $("#userId").val(),
			menuCd: $("#menuCd").val(),
			dutyCd: ""
	};
	var dataSets ={};

	gf_Transaction("RETRIEVE_ENV_MNG_S_RELOAD", "/sys/authmgmt/envMng/retrieveEnvMngS.xpl", params, dataSets, "f_Callback", true);
}


function cf_RetrieveGrid(){
    var params = {
    		menuCd: $("#menuCd").val()
        };
	var dataSets ={};

	gf_Transaction("RETRIEVE_GRID_ID_LIST", "/sys/authmgmt/envMng/retrieveGridIdList.xpl", params, dataSets, "f_Callback", true);
}

function cf_Save(){
	var params = {};
	var dataSets = null;

	f_SetSeq() ;

	if(!ds_EnvMngP.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	if(!f_dataCheck()){	//Mandatory Column, Digit Check
		return false;
	}

	if(!gf_ConfirmMsg("적용  작업시 현재 작업중인 화면이 전체 닫힙니다. \n적용하시겠습니까 ?\n(변경사항은 재로그인 후 적용됩니다.)")){
		return false;
	}

	dataSets = {
			ds_EnvMngP : ds_EnvMngP.getAllData("U")
	};
	gf_Transaction("SAVE_ENV_MNG", "/sys/authmgmt/envMng/saveEnvMngP.xpl", params, dataSets, "f_Callback", true);
}

function cf_Sub_Save(){
	var params = {};
	var dataSets = null;

	f_SetArrayOrd() ;

	if(!ds_EnvMngS.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	if(!f_dataCheck()){	//Mandatory Column, Digit Check
		return false;
	}

	if(!gf_ConfirmMsg("적용  작업시 현재 작업중인 화면이 전체 닫힘니다. \n적용하시겠습니까 ?\n(적용 안하시려면 취소 버튼을누르십시요)")){
		return false;
	}

	dataSets = {
			ds_EnvMngS : ds_EnvMngS.getAllData("U")
	};
	gf_Transaction("SAVE_ENV_MNG_SUB", "/sys/authmgmt/envMng/saveEnvMngS.xpl", params, dataSets, "f_Callback", true);
}

function cf_Init(){
	var params = {};
	var dataSets = null;

	if(!gf_ConfirmMsg("초기화 작업시 개인적용 설정이 삭제되며 \n현재 작업중인 화면이 전체 닫힘니다. \n(작업중인 화면을 저장후 하십시요)\n초기화 하시겠습니까 ? \n(초기화시 최초 표준 상태로 돌아갑니다)")){
		return false;
	}
	gf_DataSetAddRow(ds_Init) ;
	ds_Init.set(0, "menuCd", $("#menuCd").val());
	ds_Init.set(0, "gridId", $("#gridId").val());
	ds_Init.set(0, "userId", $("#userId").val());

	dataSets = {
			ds_Init : ds_Init.getAllData("U")
	};
	gf_Transaction("SAVE_ENV_INIT", "/sys/authmgmt/envMng/saveInit.xpl", params, dataSets, "f_Callback", true);
}

function cf_SubInit(){
	var params = {};
	var dataSets = null;

	if(!gf_ConfirmMsg("초기화 작업시 개인적용 설정이 삭제되며 \n현재 작업중인 화면이 전체 닫힘니다. \n(작업중인 화면을 저장후 하십시요)\n초기화 하시겠습니까 ? \n(초기화시 최초 표준 상태로 돌아갑니다)")){
		return false;
	}
	gf_DataSetAddRow(ds_SubInit) ;
	ds_SubInit.set(0, "menuCd", $("#menuCd").val());
	ds_SubInit.set(0, "userId", $("#userId").val());

	dataSets = {
			ds_SubInit : ds_SubInit.getAllData("U")
	};
	gf_Transaction("SAVE_ENV_SUB_INIT", "/sys/authmgmt/envMng/saveSubInit.xpl", params, dataSets, "f_Callback", true);
}

function f_SetSeq(){
	if(v_ColMove == "Y") {		//컬럼이동했을 경우만 순번 새로 부여하고 Insert Status로 만들어 줌 (속도 문제 해결위해 추가함)
		for(var i=0 ; i < ds_EnvMngP.size(); i++){
			row = i + 1 ;
			ds_EnvMngP.set(i, "colSeq", row);
			ds_EnvMngP.setStatus(i, "INSERT") ;
		}
		v_ColMove == "N" ;
	}
	return true;
}
function f_SetArrayOrd(){
	for(var i=0 ; i < ds_EnvMngS.size(); i++){
		row = i + 1 ;
		ds_EnvMngS.set(i, "arrayOrd", row);
		ds_EnvMngS.setStatus(i, "INSERT") ;
	}
	return true;
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
	    case "RETRIEVE_ENV_MNG_P_LIST":						//Grid 설정 자료 조회
	    	ds_EnvMngP.setAllData(resultData.ds_EnvMngP);
	        if (ds_EnvMngP.size() > 0) {
	        	ds_EnvMngP.setPosition(0);
	        }
	        break;
	    case "RETRIEVE_ENV_MNG_S_LIST":						//입력조건 설정 자료 조회
	    	ds_EnvMngS.setAllData(resultData.ds_EnvMngS);
	    	if (ds_EnvMngS.size() > 0) {
	    		ds_EnvMngS.setPosition(0);
	    	} else {
	    		$('#envMngSRow').hide();
	    	}
	    	break;
	    case "RETRIEVE_GRID_ID_LIST":						//Grid List Select Box용
	    	ds_GridId.setAllData(resultData.ds_GridId);

	    	cf_Retrieve();
	    	cf_Sub_Retrieve();
	        break;
        case "SAVE_ENV_MNG":								//Grid 적용
	  		ds_EnvMngP.apply();
	  		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			cf_RetrieveReload() ;
			break;
        case "SAVE_ENV_MNG_SUB":							//입력조건 적용
        	ds_EnvMngS.apply();
			cf_Sub_RetrieveReload();
        	break;

        case "SAVE_ENV_INIT":								//Grid 초기화
			gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			cf_RetrieveReload() ;
			break;
        case "SAVE_ENV_SUB_INIT":							//입력조건 초기화
            gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			cf_Sub_RetrieveReload();
        	break;
	    case "RETRIEVE_ENV_MNG_P_RELOAD":						//Grid 설정 자료 재조회후 Global gds_EnvGridInfo에 자료를 넣어준다
//	    	gds_EnvGridInfo.setAllData(resultData.ds_EnvMngP);
			var params = {gridId : $("#gridId").val()
			                , gridData: resultData.ds_EnvMngP
			                , searchData : ""
			              }
	        if (!gf_IsNull(v_CallbackFunc)) {
	            opener.eval(v_CallbackFunc)(params);
	        }
	    	self.close();
	        break;
	    case "RETRIEVE_ENV_MNG_S_RELOAD":						//입력조건 설정 자료 조회
//			var params = {gridId : $("#gridId").val()
			var params = {gridId : ""
			                , gridData: ""
			                , searchData : resultData.ds_EnvMngS
			              }
	        if (!gf_IsNull(v_CallbackFunc)) {
	            opener.eval(v_CallbackFunc)(params);
	        }
	    	self.close();
	    	break;
        default :
            break;
    }
}

function f_dataCheck(){
	var returnTF = true ;
	var seq = 0 ;
	for(var i=0 ; i < ds_EnvMngP.size(); i++){
		if (ds_EnvMngP.get(i, "sortSeq") != "") {
            if (Number(seq) < Number(ds_EnvMngP.get(i, "sortSeq"))) {		//Sort 기준값중 가장큰값을 가져온다
            	seq = ds_EnvMngP.get(i, "sortSeq") ;
            }
		}
	}
	for(var k=0 ; k <= Number(seq); k++){
		for(var j=0 ; j < ds_EnvMngP.size(); j++){
			if (ds_EnvMngP.get(j, "sortSeq") != "") {
				if(k == Number(ds_EnvMngP.get(j, "sortSeq"))) {
					returnTF = true ;
					break ;
				} else {
					returnTF = false ;
				}
			}
		}
		if(returnTF == false) {
			break ;
		}
	}
	if (returnTF == false) {
		gf_AlertMsg('순번은 0부터 시작하며 중간에 빠진 숫자가 없어야 합니다.', 'primary', 'Y') ;
	}
	return returnTF ;
}