/**
* @class Global variables can be used in the program as described below.
* @author Jason
* @since 2020-10-14
* @version 1.0
*/
/*Organization Dataset */
var ds_CO0501List = new DataSet(["actCls", "actCd", "actNm", "prntActCd", "prntActNm", "cmmnt", "arrayOrd", "useYn"]);	//CO0501 List DataSet
var ds_CO0501Sub01List = new DataSet(["actCls", "actCd", "actNm", "prntActCd", "prntActNm", "cmmnt", "arrayOrd", "useYn"]);	//CO0501 List DataSet
var ds_CO0501Sub02List = new DataSet(["actCls", "actCd", "actNm", "prntActCd", "prntActNm", "cmmnt", "arrayOrd", "useYn"]);	//CO0501 List DataSet

var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2"]);
var CdRowNumS = 0 ;
var CdRowNumF = 0 ;
var treeName = "tpTree" ;
var eqClsDiv = "EQ_TP";	// 화면 시작 시 먼저 열리는 탭 종류
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수

/*Select List Dataset Declaration*/
var ds_UseYn = new DataSet(["code", "value"]);
var ds_fUseYn = new DataSet(["code", "value"]);

var fActCdS ;
var fActCdF ;

var v_GetPisition ;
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

	//co0501List Grid
	co0501List = new ax5.ui.grid({
        target: $('#co0501List'),
        columns: [
		 			{key : "",	label : ""}
        ]
	});
	co0501List = eval(gf_EnvGrid(co0501List)) ;

	co0501Sub01List = new ax5.ui.grid({
        target: $('#co0501Sub01List'),
        columns: [
		 			{key : "",	label : ""}
        ]
	});
	co0501Sub01List = eval(gf_EnvGrid(co0501Sub01List)) ;

	co0501Sub02List = new ax5.ui.grid({
        target: $('#co0501Sub02List'),
        columns: [
		 			{key : "",	label : ""}
        ]
	});
	co0501Sub02List = eval(gf_EnvGrid(co0501Sub02List)) ;

	$("#treeTabs").tabs({
		active : 0
	});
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
	ds_CO0501List.bind(co0501List);
	ds_CO0501Sub01List.bind(co0501Sub01List);
	ds_CO0501Sub02List.bind(co0501Sub02List);
	ds_CO0501List.bind($("#co0501Form")[0]);

	/* Condition Combo box binding*/
	ds_fUseYn.bind($("#fUseYn")[0], {val: "code", text: "value"});
	ds_UseYn.bind($("#useYn")[0], {val: "code", text: "value"});
}

/**
* @class When Form Onload - Element/Component Event Setting.
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_SetEventListener()
{
	// ContextMenu 생성 및 엑셀 제목
	gf_ContextMenu(co0501List, "현상코드목록") ;

	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#co0501Retrieve").trigger("click");
	});

	/* Retrieve */
	$("#co0501Retrieve").click(function(){
		cf_RetrieveCO0501List();
	});
	/* Save */
	$("#co0501Save").click(function(){
		ds_CO0501List.saveRow();
		cf_SaveCO0501();
	});

	/* Add Row  */
	$("#addRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_CO0501List, co0501List) ;
		ds_CO0501List.set(row, "useYn", "Y");
		ds_CO0501List.set(row, "prntActCd", "T");
		ds_CO0501List.set(row, "prntActNm", "ALL");
		ds_CO0501List.set(row, "actCls", "S");
		ds_CO0502List.set(row, "arrayOrd", row+1);
//		$("#allYn").attr("checked", false);
//		if(clsCdOne != "") {
//			ds_CO0501List.set(CdRowNumS, "prntActCd", clsCdOne) ;
//			if(clsCdOne == "T") {
//				ds_CO0501List.set(CdRowNumS, "prntActNm", "ALL") ;
//			} else {
//				ds_CO0501List.set(CdRowNumS, "prntActNm", clsNmOne) ;
//			}
//		}

	});
	/* Delete Row  */
	$("#delRowSave").click(function(){
		ds_CO0501List.removeAtSelectedRows();
	});

	/* Undo Before Save */
	$("#cancelBtnSave").click(function(){
		gf_InitObj(co0501List) ;
		gf_DataSetCancRow(ds_CO0501List) ;
	});

	// 설비종류 버튼 이벤트
	$("#eqTpBtn").on("click",function(event){
		if (ds_CO0501List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}

		if(ds_CO0501List.getAllData().length != 0) {
			event.preventDefault();

			var position = ds_CO0501List.getPosition();
			var datas = {
					fEqTpNm : ds_CO0501List.get(position,"prntActNm")
					,revNo : gv_revNo
					,companyCd : gv_companyCd
			};

			var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
				ds_CO0501List.set(position, "prntActCd", data["clsCd"]);
	        	ds_CO0501List.set(position, "prntActNm", data["clsNm"]);
//	        	$("#allYn").attr("checked", false);
			});
		}
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});

	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		co0501List.repaint();
		co0501Sub01List.repaint();
		co0501Sub02List.repaint();
	});

	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		co0501List.repaint();
		co0501Sub01List.repaint();
		co0501Sub02List.repaint();
	});

	//=================== Tree 찾기 기능 시작==============================//
	// 관련변수선언 : var findTreeIndx = 0;
	var findTreeIndx = 0;
	//Tree Keyenter 찾기
	$("#findTreeName").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13) {
        	if (oldFindTreeName != $("#findTreeName").val()) {
	    		nodeList = null ;
	    		$("#treeNext").trigger("click");
				oldFindTreeName = $("#findTreeName").val();
			} else {
	    		$("#treeNext").trigger("click");
				oldFindTreeName = $("#findTreeName").val();
			}
			$('#findTreeName').focus();
    	}
	});

	$("#findTreeName").on("keypress",function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13){
        	if (oldFindTreeName != $("#findTreeName").val()) {
	    		nodeList = null ;
	    		$("#treeNext").trigger("click");
				oldFindTreeName = $("#findTreeName").val();
			} else {
	    		$("#treeNext").trigger("click");
				oldFindTreeName = $("#findTreeName").val();
			}
			$('#findTreeName').focus();
		}
	});

	/*  Tree 초기화 */
	$("#treeInit").click(function(){
		$.fn.zTree.getZTreeObj(treeName).refresh();
	});

	//Tree다음찾기
	$("#treeNext").on("click",function(event){
		if(typeof(nodeList) == "undefined" || nodeList == null) {
			findTreeName = $("#findTreeName").val() ;
			var params = {
					  treeName : treeName
	                , findTreeName: findTreeName
			}

			nodeList = findTreeNode(params) ;
		} else {
			if (findTreeIndx >= nodeList.length -1)  {
				findTreeIndx = 0 ;
			} else {
				findTreeIndx = findTreeIndx + 1 ;
			}
			findTreeNodeNext(treeName, nodeList, findTreeIndx) ;
		}
	});

	//Tree이전찾기
	$("#treePrev").on("click",function(event){
		if(typeof(nodeList) == "undefined" || nodeList == null) {
			findTreeName = $("#findTreeName").val() ;
			var params = {
					  treeName : treeName
	                , findTreeName: findTreeName
			}

			nodeList = findTreeNode(params) ;
		} else {
			if (findTreeIndx == 0)  {
				findTreeIndx = nodeList.length -1 ;
			} else {
				findTreeIndx = findTreeIndx - 1 ;
			}
			findTreeNodeNext(treeName, nodeList, findTreeIndx) ;
		}
	});
	//=================== Tree 찾기 기능 끝==============================//

	//현상코드 그리드 이벤트
	co0501List.setEvents({
		body: {
			onDblClick : function(obj){
				// 현상코드 그리드 더블 클릭 시 원인코드 메뉴로 이동
				if(obj.column.key == "actCd" || obj.column.key == "actNm") {
					if(obj.item.actCls != "") {
						var selectRows = ds_CO0501List.getAllData()[CdRowNumS] ;
						var v_prntActCd = selectRows.actCd ;

						parent.$("#main").hide(0, function(){
							parent.$("#tabMain").show(0, function(){
							});
						});
						params = {
								v_prntActCd : v_prntActCd
						}
						parent.f_AddTab("CO0502", params) ;
					} else {

					}
				}
			},
			onRowChanged: function(obj){
				CdRowNumS = obj.dindex ;
				ds_CO0501Sub01List.clear() ;
				ds_CO0501Sub02List.clear() ;
				if(obj.item.actCls != '') {
					fActCdS = obj.item.actCd ;
					if (obj.dindex == -1) return ;
					if(fActCdS != "") {
						cf_RetrieveCO0502List() ;
					}
				}
	    	}
		}
	});

	// 설비종류 전체 선택 여부
	$("#allYn").click(function() {
		if($("#allYn").prop("checked")) {
			ds_CO0501List.set(CdRowNumS, "prntActCd", "T");
			ds_CO0501List.set(CdRowNumS, "prntActNm", "ALL");
		} else {
			ds_CO0501List.set(CdRowNumS, "prntActCd", "");
			ds_CO0501List.set(CdRowNumS, "prntActNm", "");
		}
	});

	co0501Sub01List.setEvents({
		body: {
			onDblClick : function(obj){
				// 현상코드 그리드 더블 클릭 시 원인코드 메뉴로 이동
				if(obj.column.key == "actCd" || obj.column.key == "actNm") {
					if(obj.item.actCls != "") {
						var selectRows = ds_CO0501Sub01List.getAllData()[CdRowNumF] ;
						var v_prntActCd = selectRows.actCd ;

						parent.$("#main").hide(0, function(){
							parent.$("#tabMain").show(0, function(){
							});
						});
						params = {
								v_prntActCd : v_prntActCd
						}
						parent.f_AddTab("CO0503", params) ;
					}
				}
			},
			onRowChanged: function(obj){
				CdRowNumF = obj.dindex ;
				if (obj.dindex == -1) return ;

				fActCdF = obj.item.actCd ;
				cf_RetrieveCO0503List() ;
	    	}
		}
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
	gf_InitObj(co0501List) ;

	//사용유무 공통코드 가져오기
	gf_GetCommCds("SM009",  ds_UseYn);
	gf_GetCommCds("SM009",  ds_fUseYn, function(){
		ds_fUseYn.insert(0, {
			code: "",
			value : "전체"
		});
	});

	//설비종류 Tree값
//	gf_GetCommCds("EQ_TP",  ds_TpTree);

	ds_TpTree = parent.gds_TpTree ;
	cf_RetrieveCO0501Tree();

//	$('a[href="#treeTabs-Tp"]').tab('show');
}

function cf_RetrieveCO0501Tree(){
	ds_CO0501List.clear();
	ds_CO0501Sub01List.clear();
	ds_CO0501Sub02List.clear();

	var treeId = ['tpTree'];
	var treeDataset = [ds_TpTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_CO0501List
	                , funcName : cf_RetrieveCO0501List
	                , root : ""
	                , chkboxTypeY : "p"
	                , chkboxTypeN : "s"
	                  }
	cf_treeRender(treeParams);
}

/**
* @class Organization Retrieve(List).
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_RetrieveCO0501List(){

	var params = {
		  revNo : gv_revNo
		, companyCd : gv_companyCd
		, fPrntActCd : clsCd
		, clsCdOne : clsCdOne
		, fActNm : $("#fActNm").val()
		, fUseYn : $("#fUseYn").val()
		, fActCls : "S"
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_CO0501_LIST", "/pw/co/retrieveCO0501List.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveCO0502List(){

	var params = {
			 revNo : gv_revNo
			,fActCd : fActCdS
			,fActNm : $("#fActNm").val()
			,fUseYn : $("#fUseYn").val()
			,fActCls : "F"
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_CO0502_LIST", "/pw/co/retrieveCO0502List.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveCO0503List(){

	var params = {
			 revNo : gv_revNo
			,fActCd : fActCdF
			,fActNm : $("#fActNm").val()
			,fUseYn : $("#fUseYn").val()
			,fActCls : "R"
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_CO0503_LIST", "/pw/co/retrieveCO0503List.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Organization Retrieve(Save).
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_SaveCO0501(){
	if(!ds_CO0501List.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	if (!gf_ValChk('co0501List')) {
		return false ;
	}

	v_GetPisition = ds_CO0501List.getPosition() ;
	if(v_GetPisition < 0) {	// 1행 데이터 삭제 후 저장시 에러 발생을 방지
		v_GetPisition = 0;
	}

	var params = {
	};
	var dataSets = {
			ds_CO0501List : ds_CO0501List.getAllData("U")
	};

	gf_Transaction("SAVE_CO0501", "/pw/co/saveCO0501.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_CO0501_LIST" :
	  		ds_CO0501List.setAllData(resultData.ds_CO0501List);
	  		if(ds_CO0501List.size() > 0 ) {
	  			ds_CO0501List.setPosition(0);
	  		}
			break;
		case "RETRIEVE_CO0502_LIST" :
	  		ds_CO0501Sub01List.setAllData(resultData.ds_CO0502List);
	  		if(ds_CO0501Sub01List.size() > 0 ) {
	  			ds_CO0501Sub01List.setPosition(0);
	  		}
			break;
		case "RETRIEVE_CO0503_LIST" :
	  		ds_CO0501Sub02List.setAllData(resultData.ds_CO0503List);
	  		if(ds_CO0501Sub02List.size() > 0 ) {
	  			ds_CO0501Sub02List.setPosition(0);
	  		}
			break;
	  	case "SAVE_CO0501" :
	  		ds_CO0501List.setAllData(resultData.ds_CO0501List);
	  		ds_CO0501List.apply();
	  		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			cf_RefreshCommCd() ;
			cf_RetrieveCO0501List() ;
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
    if(ds_CO0501List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}


function cf_RefreshCommCd(){
	gf_Transaction("REFRESH_COMM_CD", "/sys/sysMgmt/commCd/refreshCommCd.xpl", {}, {}, "f_Callback", true);
}