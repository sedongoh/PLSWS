/**
* @class Global variables can be used in the program as described below.
* @author Jason
* @since 2020-10-14
* @version 1.0
*/
/*Organization Dataset */
var ds_CO0502List = new DataSet(["actCls", "actCd", "actNm", "prntActCd", "prntActNm", "cmmnt", "arrayOrd", "useYn"]);	//CO0501 List DataSet
var ds_CO0502Sub01List = new DataSet(["actCls", "actCd", "actNm", "prntActCd", "prntActNm", "cmmnt", "arrayOrd", "useYn"]);	//CO0501 List DataSet

var ds_CO0502Tree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2"]);
var CdRowNum = 0 ;
var treeName = "co0502Tree" ;
var eqClsDiv = "CO0502";	// 화면 시작 시 먼저 열리는 탭 종류

/*Select List Dataset Declaration*/
var ds_UseYn = new DataSet(["code", "value"]);
var ds_fUseYn = new DataSet(["code", "value"]);
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수

var CdRowNumF = 0 ;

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

	//co0502List Grid
	co0502List = new ax5.ui.grid({
        target: $('#co0502List'),
        columns: [
		 			{key : "",	label : ""}
        ]
	});
	co0502List = eval(gf_EnvGrid(co0502List)) ;
	
	//co0502Sub01List Grid
	co0502Sub01List = new ax5.ui.grid({
        target: $('#co0502Sub01List'),
        columns: [
		 			{key : "",	label : ""}
        ]
	});
	co0502Sub01List = eval(gf_EnvGrid(co0502Sub01List)) ;
	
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
	ds_CO0502List.bind(co0502List);
	ds_CO0502Sub01List.bind(co0502Sub01List);
	ds_CO0502List.bind($("#co0502Form")[0]);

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
	gf_ContextMenu(co0502List, "현상코드목록") ;
	
	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#co0502Retrieve").trigger("click");
	});

	/* Retrieve */
	$("#co0502Retrieve").click(function(){
		cf_RetrieveCO0502List();
	});
	/* Save */
	$("#co0502Save").click(function(){
		ds_CO0502List.saveRow();
		cf_SaveCO0502();
	});

	/* Add Row  */
	$("#addRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_CO0502List, co0502List) ;
		ds_CO0502List.set(row, "useYn", "Y");
		$("#allYn").attr("checked", false);
		if(clsCdOne != "") {
			ds_CO0502List.set(CdRowNumF, "prntActCd", clsCdOne);
			if(clsCdOne == "S") {
				ds_CO0502List.set(CdRowNumF, "prntActNm", "ALL");
			} else {
				
				ds_CO0502List.set(CdRowNumF, "prntActNm", clsNmOne);
			}
			  
		}
		
	});
	/* Delete Row  */
	$("#delRowSave").click(function(){
		ds_CO0502List.removeAtSelectedRows();
	});
	
	/* Undo Before Save */
	$("#cancelBtnSave").click(function(){
		gf_InitObj(co0502List) ;
		gf_DataSetCancRow(ds_CO0502List) ;
	});
	
	// 설비종류 버튼 이벤트
	$("#prntActSBtn").on("click",function(event){
		if (ds_CO0502List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}

		if(ds_CO0502List.getAllData().length != 0) {
			event.preventDefault();

			var position = ds_CO0502List.getPosition();
			var datas = {
			};
			
			var newWin = gf_PostOpen("/pw/jsp/common/popup/prntActSPop.jsp", "prntActSPop", "toolbar=no,scrollbars=no,width=500,height=550", datas, false, true, function(data){
				ds_CO0502List.set(position, "prntActCd", data["code"]);
	        	ds_CO0502List.set(position, "prntActNm", data["refCd1"]);
	        	$("#allYn").attr("checked", false);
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
		
		co0502List.repaint();
		co0502Sub01List.repaint();
	});
	
	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");
		
		co0502List.repaint();
		co0502Sub01List.repaint();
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
	co0502List.setEvents({
		body: {
			onDblClick : function(obj){
				// 현상코드 그리드 더블 클릭 시 원인코드 메뉴로 이동
				if(obj.column.key == "actCd" || obj.column.key == "actNm") {
					if(obj.item.actCls != "") {
						var selectRows = ds_CO0502List.getAllData()[CdRowNumF] ;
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
				if(obj.item.actCls != '') {
					$("#prntActSBtn").hide();
					$("#allYn").hide();
					$("#allTxt").hide();
					$("#allYn").attr("checked", false);
					fActCdF = obj.item.actCd ;
					if(fActCdF != "") {
						cf_RetrieveCO0503List() ;
					}
				} else {
					$("#prntActSBtn").show();
					$("#allYn").show();
					$("#allTxt").show(); 
					ds_CO0502Sub01List.clear() ;
				}
	    	}
		}
	});
	
	// 현상코드 전체 선택 여부
	$("#allYn").click(function() {
		if($("#allYn").prop("checked")) {
			ds_CO0502List.set(CdRowNumF, "prntActCd", "S");
			ds_CO0502List.set(CdRowNumF, "prntActNm", "ALL");
		} else {
			ds_CO0502List.set(CdRowNumF, "prntActCd", "");
			ds_CO0502List.set(CdRowNumF, "prntActNm", "");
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
	gf_InitObj(co0502List) ;

	//사용유무 공통코드 가져오기
	gf_GetCommCds("SM009",  ds_UseYn);
	gf_GetCommCds("SM009",  ds_fUseYn, function(){
		ds_fUseYn.insert(0, {
			code: "",
			value : "전체"
		});
	});
	
	cf_RetrieveCO0502Tree();
	
	if(v_prntActCd != "") {
		clsCdOne = v_prntActCd ;
		cf_RetrieveCO0502List() ;
	}
	
	$('a[href="#treeTabs-CO0502"]').tab('show');
}

function cf_RetrieveCO0502Tree(){
	var params = {
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_CO0502_TREE", "/pw/co/retrieveCO0502Tree.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Organization Retrieve(List).
* @author Jason PARK
* @since 2020-09-07
* @version 1.0
*/
function cf_RetrieveCO0502List(){
	var params = {
			 revNo : gv_revNo
			,fPrntActCd : clsCd
			,fActCd : clsCdOne 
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
function cf_SaveCO0502(){
	if(!ds_CO0502List.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	if (!gf_ValChk('co0502List')) {
		return false ;
	}
	
	v_GetPisition = ds_CO0502List.getPosition() ;
	ds_CO0502List.set(v_GetPisition, "actCls", "F");

	var params = {
	};
	var dataSets = {
			ds_CO0502List : ds_CO0502List.getAllData("U")
	};
	
	gf_Transaction("SAVE_CO0502", "/pw/co/saveCO0502.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_CO0502_LIST" :
	  		ds_CO0502List.setAllData(resultData.ds_CO0502List);
	  		if(ds_CO0502List.size() > 0 ) {
	  			ds_CO0502List.setPosition(0);
	  		}
			break;
		case "RETRIEVE_CO0503_LIST" :
	  		ds_CO0502Sub01List.setAllData(resultData.ds_CO0503List);
	  		if(ds_CO0502Sub01List.size() > 0 ) {
	  			ds_CO0502Sub01List.setPosition(0);
	  		}
			break;
	  	case "SAVE_CO0502" :
	  		ds_CO0502List.setAllData(resultData.ds_CO0502List);
	  		ds_CO0502List.apply();
	  		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
	  		cf_RetrieveCO0502List() ;

			break;
		case "RETRIEVE_CO0502_TREE" :
	  		ds_CO0502Tree.setAllData(resultData.ds_CO0502Tree);
	  		ds_CO0502List.clearData();
	  		
	  		f_RetrieveTree();
	  		
			break;
			
	  	default :
	  		break;
	  }
}


function f_RetrieveTree() {
	var treeId = ['co0502Tree'];
	var treeDataset = [ds_CO0502Tree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset 
	                , oldNode : null
	                , listDataSet : ds_CO0502List
	                , funcName : cf_RetrieveCO0502List
	                , root : ""
	                , chkboxTypeY : "p"
            		, chkboxTypeN : "s"
	                  }
	cf_treeRender(treeParams);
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
function cf_GridReSet(obj) {
	obj = eval(gf_EnvGrid(obj)) ;
}

/**
* @class Close Check
* @author
* @since 2020-09-07
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_CO0502List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
