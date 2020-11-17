﻿/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_EQ0201List = new DataSet(["revNo", "prntClsCd", "prntClsNm", "clsCd", "clsNm", "oldClsCd", "eqCls"]);
var ds_EQ0201PrcsList = new DataSet(["revNo", "prntClsCd", "prntClsNm", "clsCd", "clsNm", "oldClsCd", "eqCls"]);
var ds_EQ0201TpList = new DataSet(["revNo", "prntClsCd", "prntClsNm", "clsCd", "clsNm", "oldClsCd", "eqCls"]);
var ds_EQ0201LocList = new DataSet(["revNo", "prntClsCd", "prntClsNm", "clsCd", "clsNm", "oldClsCd", "eqCls"]);

var ds_EQ0201Move = new DataSet(["clsCd", "prntClsCd", "revNo"]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);

/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var CdRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var eqClsDiv = "EQ_PRCS";
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author pochul2423
* @since 2019-07-18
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
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Init
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{
	//Eq list Grid
	eq0201List = new ax5.ui.grid({
        target: $('#eq0201List'),
        columns: [
                  {key: "prntClsCd", label: "상위코드", width: 80, align: "center", editor: {type: "text"}, sortable:true}
        ]
	});

	eq0201List = eval(gf_EnvGrid(eq0201List)) ;

	$("#treeTabs").tabs({
		active : 0
	});

}



/**
* @class When Form Onload - DataSet Binding
* @author pochul2423
* @since 2017-03-08
*
*
*
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid (the Menu) in the data set (Menu) to bind to.*/
	ds_EQ0201List.bind(eq0201List);
	ds_EQ0201List.bind(eq0201Form);


	/*Selector box (System) to the data set (the system) and to bind. Selector box (Local) in the data set (Local) to bind to.*/
	//ds_SysCd.bind($("#sysCd")[0], {val: "code", text: "value"});

}

/**
* @class When Form Onload - Element/Component Event Init.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SetEventListener()
{
	// ContextMenu 생성 및 엑셀 제목
	   gf_ContextMenu(eq0201List, "분류리스트") ;

	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#eq0201Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#eq0201Retrieve").click(function(){
//		cf_RetrieveEQ0201Tree();
		cf_RetrieveEQ0201List();
	});

	/* Menu for storing. */
	$("#eq0201Save").click(function(){
		ds_EQ0201List.saveRow();
		cf_SaveEQ0201();
	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){
		if( clsCd.split(",").length > 1 ) {
			gf_ToastMsg('1개의 노드만 선택하세요.', 'danger', 'N') ;
		} else {
			var row = gf_DataSetAddRow(ds_EQ0201List) ;
			if(selectNode != null){
				ds_EQ0201List.set(row, "prntClsCd", selectNode.code);
				ds_EQ0201List.set(row, "prntClsNm", selectNode.refCd1);
			} else {
				ds_EQ0201List.set(row, "clsCd", "");
				ds_EQ0201List.set(row, "clsNm", "");
				ds_EQ0201List.set(row, "prntClsCd", "");
				ds_EQ0201List.set(row, "prntClsNm", "");
			}

			if(eqClsDiv == "EQ_PRCS") {
				ds_EQ0201List.set(row, "eqCls", "EQ_PRCS");
			  } else if(eqClsDiv == "EQ_TP") {
				  ds_EQ0201List.set(row, "eqCls", "EQ_TP");
			  } else if(eqClsDiv == "EQ_LOC") {
				  ds_EQ0201List.set(row, "eqCls", "EQ_LOC");
			  }

			  //ds_EQ0201List.set(row, "eqCls", refCd2);
			ds_EQ0201List.set(row, "revNo", gv_revNo);
		}

	});



	/* Menu row has been deleted. */
	$("#delRowSave").click(function(){
		ds_EQ0201List.removeAtSelectedRows();
	});
	/* To undo the work of the Menu. */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_EQ0201List) ;
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});

	$("#btnOrgPop").click(function(){
		var pos = ds_EQ0201List.getPosition();
		if(pos < 0)
			return;

		var param = {
			  orgCd : ds_EQ0201List.get(pos, "mngOrgCd")
			, orgNm : ds_EQ0201List.get(pos, "mngOrgNm")
		};
		gf_CommOrgPop(true, true, param, "f_orgPopCallback");
	});

	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {		//공정 Tree
			eqClsDiv = "EQ_PRCS";
			ds_EQ0201List.setAllData(ds_EQ0201PrcsList.getAllData());
			ds_EQ0201List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_EQ0201List.setAllData(ds_EQ0201TpList.getAllData());
			ds_EQ0201List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_EQ0201List.setAllData(ds_EQ0201LocList.getAllData());
			ds_EQ0201List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else {
			eqClsDiv = "";
		}
		oldFindTreeName = "" ;
	    nodeList = null ;
	});

	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		eq0201List.repaint();
	});


	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		eq0201List.repaint();
	});

	//종류 그리드 이벤트
	eq0201List.setEvents({
		body: {
			onExtendClick : function(obj){
            }
		},
		//Row 변경시 이벤트
			onRowChanged: function(obj){

				if(obj.dindex == -1) {
					if(eqClsDiv == "EQ_PRCS") {
						if(CdRowNumPrcs > -1) {
							obj.dindex = CdRowNumPrcs ;
						}
					} else if(eqClsDiv == "EQ_TP") {
						if(CdRowNumTp > -1) {
							obj.dindex = CdRowNumTp ;
						}
					} else if(eqClsDiv == "EQ_LOC") {
						if(CdRowNumLoc > -1) {
							obj.dindex = CdRowNumLoc ;
						}
					}
				}
				CdRowNum = obj.dindex ;
				if(eqClsDiv == "EQ_PRCS") {
					CdRowNumPrcs = CdRowNum ;
				} else if(eqClsDiv == "EQ_TP") {
					CdRowNumTp = CdRowNum ;
				} else if(eqClsDiv == "EQ_LOC") {
					CdRowNumLoc = CdRowNum ;
				}
	    	}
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

}

/**
* @class Grid Attach File Popup Callback
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_gridFilePopCallback(ds_FileAttach){
	ds_EQ0201List.set(ds_EQ0201List.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
}

function f_orgPopCallback(ds_SelOrgList){
	var pos = ds_EQ0201List.getPosition();
	ds_EQ0201List.set(pos, "mngOrgCd", ds_SelOrgList.orgCd);
	ds_EQ0201List.set(pos, "mngOrgNm", ds_SelOrgList.orgNm);
}

/**
* @class When Form Onload - Form Init
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
	//System Code
	gf_GetCommCds("SYSCD",  ds_SysCd);
	//Sub System Code
	gf_GetCommCds("bpls",  ds_SubSysCd);

//	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
//	gf_GetCommCds("EQ_TP",  ds_TpTree);
//	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;

	cf_RetrieveEQ0201Tree();

	//$('a[href="#treeTabs-Tp"]').tab('show');
	//$('#treeTabs-Loc').attr('class','tab-pane');

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveEQ0201Tree(){
	ds_EQ0201List.clear();

	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_EQ0201List
	                , funcName : cf_RetrieveEQ0201List
	                , root : ""
	                , editYn : true
	                  }

	cf_treeRender(treeParams);

}


/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveEQ0201List(){
	if (clsCd == 'N') return ;

	if( $("#fclsCd").val() == '' && $("#fclsNm").val() == '' && clsCd == '' && clsCdOne == '') {
		ds_EQ0201List.clear();
		return false;
	}

	var params = {
			revNo : gv_revNo,
			clsCd : clsCd,						//Tree 체크했을떄의 설비번호들
			clsCdOne : clsCdOne,				//Tree 클릭했을떄의 설비번호
			filterClsCd : $("#fclsCd").val(),
			clsNm : $("#fclsNm").val(),
			eqClsDiv : eqClsDiv
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/eq/retrieveEQ0201List.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Menu for storing.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveEQ0201(){
	if(!ds_EQ0201List.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	if (!gf_ValChk('eq0201List')) {
		return false ;
	}

	var params = {
			revNo : gv_revNo
	};
	var dataSets = {
			ds_EQ0201List : ds_EQ0201List.getAllData("U")
	};

	gf_Transaction("SAVE_EQ_FORM", "/pw/eq/saveEQ0201.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_EQ_LIST" :
	  		ds_EQ0201List.setAllData(resultData.ds_EQ0201List);
	  		if(eqClsDiv == "EQ_PRCS") {
	  			ds_EQ0201PrcsList.setAllData(resultData.ds_EQ0201List);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_EQ0201TpList.setAllData(resultData.ds_EQ0201List);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_EQ0201LocList.setAllData(resultData.ds_EQ0201List);
	  		}
	  		gf_SetSort(eq0201List) ;
	  		if (ds_EQ0201List.size() > 0) {
	  			ds_EQ0201List.setPosition(0);
	        }
			break;
	  	case "SAVE_EQ_FORM" :

	  		ds_EQ0201List.apply();
	  		parent.f_GetTreeData() ;

	  		//ds_PrcsTree.setAllData(resultData.ds_PrcsTree);
	  		//ds_TpTree.setAllData(resultData.ds_TpTree);
	  		//ds_LocTree.setAllData(resultData.ds_LocTree);

			//cf_RetrieveEQ0201Tree();
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	case "SAVE_EQ_TREE" :
	  		ds_EQ0201Move.clear();
	  		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}



//Grid환경설정후 Call Back
function cf_GridReSet() {
	location.reload();		// 적용후 프레임 새로고침
}

/**
* @class Close Check
* @author sj.lee
* @since 2013-12-26
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_EQ0201List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}