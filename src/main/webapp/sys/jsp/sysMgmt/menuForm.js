/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/

/*Menu Dataset */
var ds_MenuFormList = new DataSet(["menuId", "hgrMenuId", "sysCd", "subSysCd", "menuNm", "menuCd", "menuLvl", "arrayOrd"
                                   , "qryYn", "useYn", "menuVar", "menuUrl", "menuExpl", "menuTp", "helpUri", "menuSysDiv"]);
//var ds_MenuFormTree = new DataSet(["menuId", "hgrMenuId", "sysCd", "subSysCd", "menuNm", "menuCd", "menuLvl", "arrayOrd"]);
var ds_MenuFormTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "sysCd", "subSysCd", "menuLvl", "menuId", "hgrMenuId", "menuNm"]);
var treeName = "menuFormTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수


/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);
var ds_MenuSysDiv = new DataSet(["code", "value"]);

/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var v_ExCol = 'P';

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason Park
* @since 2017-03-08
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
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Init
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{
	//Menu list Grid
	menuFormList = new ax5.ui.grid({
        target: $('#menuFormList'),
        columns: [
                  {key: "arrayOrd", label: "정렬순서", width: 70, align: "center", editor: {type: "text"}, sortable:true},
                  {key: "menuCd", label: "메뉴코드", width: 100, align: "center", editor: {type: "text"}, sortable:true},
                  {key: "menuNm", label: "메뉴명", width: 200, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "menuUrl", label: "URL", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "useYn", label: "사용유무", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "qryYn", label: "조회유무", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "menuVar", label: "파라메터", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "menuExpl", label: "설명", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "menuId", label: "메뉴ID", width: 100, align: "left"}
        ]
	});


	menuFormList = eval(gf_EnvGrid(menuFormList)) ;

	$("#treeTabs").tabs({
		active : 0
	});
}

/**
* @class When Form Onload - DataSet Binding
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid (the Menu) in the data set (Menu) to bind to.*/
	ds_MenuFormList.bind(menuFormList);

	/*Selector box (System) to the data set (the system) and to bind. Selector box (Local) in the data set (Local) to bind to.*/
	ds_SysCd.bind($("#sysCdS")[0], {val: "code", text: "value"});
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author Jason Park
* @since 2017-03-08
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
    		$("#menuFormRetrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#menuFormRetrieve").click(function(){
		cf_RetrieveMenuFormTree();
	});
	/* Menu for storing. */
	$("#menuFormSave").click(function(){
		ds_MenuFormList.saveRow();
		cf_SaveMenuForm();
	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){
		if(selectNode != null){
			var row = gf_DataSetAddRow(ds_MenuFormList) ;
			ds_MenuFormList.set(row, "sysCd", selectNode.sysCd);
			selectNode.subSysCd;
			ds_MenuFormList.set(row, "hgrMenuId", selectNode.menuId);
			ds_MenuFormList.set(row, "menuLvl", Number(selectNode.menuLvl) + 1);
			if (selectNode.subSysCd == "AF"
			  ||selectNode.subSysCd == "CO"
			  ||selectNode.subSysCd == "SM" ) {		//공통, 시스템, 결재면  전체
				ds_MenuFormList.set(row, "menuSysDiv", "ALL");
			} else if (selectNode.subSysCd == "JM"
			  ||selectNode.subSysCd == "JF"
			  ||selectNode.subSysCd == "CY"
			  ||selectNode.subSysCd == "JA"
			  ||selectNode.subSysCd == "JB"
			  ||selectNode.subSysCd == "TI"
			  ||selectNode.subSysCd == "JC" ) {		//TMS 업무구분이면 TMS
				ds_MenuFormList.set(row, "menuSysDiv", "TMS");
			} else {
				ds_MenuFormList.set(row, "menuSysDiv", "EMS");
			}
			ds_MenuFormList.set(row, "useYn", "Y");
			ds_MenuFormList.set(row, "qryYn", "Y");
		}
	});
	/* Menu row has been deleted. */
	$("#delRowSave").click(function(){
		ds_MenuFormList.removeAtSelectedRows();
	});
	/* To undo the work of the Menu. */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_MenuFormList) ;
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});

	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		menuFormList.repaint();
	});

	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		menuFormList.repaint();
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
* @class When Form Onload - Form Init
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
	//System Code
	gf_GetCommCds("SYSCD",  ds_SysCd);
	//Sub System Code
	gf_GetCommCds("bpls",  ds_SubSysCd);

	//System Code
	gf_GetCommCds("MENU_SYS_DIV",  ds_MenuSysDiv);
	cf_RetrieveMenuFormTree();

	$('a[href="#treeTabs-MENU"]').tab('show');
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveMenuFormTree(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_MENU_FORM_TREE", "/sys/sysMgmt/menuForm/retrieveMenuFormTree.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Viewed as a Menu to meet the criteria.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveMenuFormList(){
	var params = {
			sysCd : $("#sysCdS option:selected").val(),
			subSysCd : "",
			menuId : clsCd
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_MENU_FORM_LIST", "/sys/sysMgmt/menuForm/retrieveMenuFormList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Menu for storing.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveMenuForm(){
	if(!ds_MenuFormList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}
	if (!gf_ValChk('menuFormList')) {
		return false ;
	}

	var params = {
			sysCd: selectNode.sysCd
			, subSysCd : ""
	};
	var dataSets = {
			ds_MenuFormList : ds_MenuFormList.getAllData("U")
	};

	gf_Transaction("SAVE_MENU_FORM", "/sys/sysMgmt/menuForm/saveMenuForm.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_MENU_FORM_TREE" :
	  		ds_MenuFormTree.setAllData(resultData.ds_MenuFormTree);
	  		ds_MenuFormList.clear();
	  		f_RetrieveTree() ;
			break;
	  	case "RETRIEVE_MENU_FORM_LIST" :
	  		ds_MenuFormList.setAllData(resultData.ds_MenuFormList);
			break;
	  	case "SAVE_MENU_FORM" :
	  		ds_MenuFormTree.setAllData(resultData.ds_MenuFormTree);
	  		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
	  		//ds_MenuFormList.clear();
	  		//f_TreeRender(selectNode);
			break;
	  	default :
	  		break;
	  }
}

function f_RetrieveTree() {

	var treeId = ['menuFormTree'];
	var treeDataset = [ds_MenuFormTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_MenuFormTree
	                , funcName : cf_RetrieveMenuFormList
	                , root : ""
	                  }
	cf_treeRender(treeParams);

}
/**
* @class Viewed as a Menu to meet the criteria.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function f_TreeRender(oldNode){
	selectNode = oldNode;
	zNodes = [];
	$.each(ds_MenuFormTree.view(), function(i, row){
		zNodes.push(row.get());
	});

	var $menuFormTree = $("#menuFormTree");
	$menuFormTree = $.fn.zTree.init($menuFormTree, setting, zNodes);

	var treeObj = $.fn.zTree.getZTreeObj("menuFormTree");
	var rootNode = treeObj.getNodeByParam("level", 0, null);
	treeObj.expandNode(rootNode, true, false, true);

	if(selectNode != null){
		selectNode = treeObj.getNodeByParam("menuId", selectNode.menuId, null);
		treeObj.selectNode(selectNode);
		cf_RetrieveMenuFormList();
	}
}
/**
* @class Input Data Check
* @author Jason PARK
* @since 2013-01-06
* @version 1.0
*/
function f_dataCheck(){
	for(var i=0 ; i < ds_MenuFormList.size(); i++){
		if(ds_MenuFormList.getStatus(i) == 'NORMAL'||ds_MenuFormList.getStatus(i) == 'DELETE') continue ;
		if(!gf_Validate("required", ds_MenuFormList.get(i, "sysCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('System Code')]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_MenuFormList.get(i, "menuCd"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('Menu Code')]);
			return false;
			break;
		}
		if(!gf_Validate("maxlength", ds_MenuFormList.get(i, "menuCd"), "20")) {
			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('Menu Code'), "20"]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_MenuFormList.get(i, "menuNm"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('Menu Name')]);
			return false;
			break;
		}
		if(!gf_Validate("maxlength", ds_MenuFormList.get(i, "menuNm"), "300")) {
			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('Menu Code'), "300"]);
			return false;
			break;
		}

	}
	return true;
}
/**
* @class Close Check
* @author sj.lee
* @since 2013-12-26
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_MenuFormList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}

