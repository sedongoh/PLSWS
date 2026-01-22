﻿/**
* @class Write global variables used in program.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/

/*Menu Dataset */
var ds_AuthByMenuList = new DataSet(["sysCd", "privCd", "menuId", "menuNm", "menuLvl", "chk", "addBttnAbleYn", "scrnQryAbleYn"
                                     , "stoBttnAbleYn", "delBttnAbleYn", "mvBttnAbleYn", "prtBttnAbleYn", "dwldBttnAbleYn"
                                     , "upldBttnAbleYn", "apprBttnAbleYn", "etcBttn1AbleYn", "etcBttn2AbleYn", "etcBttn3AbleYn"
                                     , "etcBttn4AbleYn", "etcBttn5AbleYn", "useYn"]);
var ds_AuthByMenuTemp = new DataSet(["sysCd", "privCd", "menuId", "menuNm", "menuLvl", "addBttnAbleYn", "scrnQryAbleYn"
                                     , "stoBttnAbleYn", "delBttnAbleYn", "mvBttnAbleYn", "prtBttnAbleYn", "dwldBttnAbleYn"
                                     , "upldBttnAbleYn", "apprBttnAbleYn", "etcBttn1AbleYn", "etcBttn2AbleYn", "etcBttn3AbleYn"
                                     , "etcBttn4AbleYn", "etcBttn5AbleYn", "useYn"]);
var ds_AuthByMenuTree = new DataSet(["menuId", "hgrMenuId", "sysCd", "subSysCd", "menuNm", "menuCd", "menuLvl", "arrayOrd"]);


/*Dataset : System, Sub System, Authority  */
var ds_SysCd = new DataSet(["code", "value"]);
//var ds_SubSysCd = new DataSet(["code", "value"]);
var ds_PrivCd = new DataSet(["privCd", "privExpl", "privNm", "subSysCd"]);

/* Variable : System, Sub System */
var v_ExCol = 'P';

var zNodes = [];	//MenuTree Array
var selectNode = null;
var setting = {
		view: {
			dblClickExpand: false,
			showLine: true,
			selectedMulti: false
		},
		data: {
			simpleData: {
				enable:true,
				idKey: "menuId",
				pIdKey: "hgrMenuId",
				rootPId: ""
			},
			key: {
				name: "menuNm"
			}
		},
		callback: {
			beforeClick: function(treeId, treeNode) {
				if(selectNode == treeNode)
					return true;

				selectNode = treeNode;

				return true;
			}
		}
	};

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameters Init
*        2. Components Setting
*        3. Event Listener Setting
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
* @class Parameters Init
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Setting
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{
	//Menu List Grid
	authByMenuList = new ax5.ui.grid({
        target: $('#authByMenuList'),
        fixedWidth: true,
        columns: [
                  {key: "menuNm", label: "메뉴명", width: 200, align: "left", editor: {type: "text", disabled:function() {
                	  return this.item.menuNm != ''
                  	}}
                  , sortable:true,
					formatter: function(){
						var menuLvl = this.item.menuLvl;
						var menuNm = this.item.menuNm;
						var str = "";
						for(var i = 0 ; i < menuLvl; i++){
							str += "&nbsp;&nbsp;&nbsp;";
						}
						if(menuLvl == 1)
							str += "◎ ";
						else if(menuLvl == 2)
							str += "○ ";
						else if(menuLvl == 3)
							str += "● ";
						else
							str += "&nbsp;&nbsp;&nbsp;";

	  	   				var result = str + menuNm;
	  	   				return result;
				  }},
                  {key: "chk", label: '<span class="button head-chk">√</span>', width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "scrnQryAbleYn", label: "조회", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "addBttnAbleYn", label: "추가", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "stoBttnAbleYn", label: "저장", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "delBttnAbleYn", label: "삭제", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "mvBttnAbleYn", label: "이동", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "prtBttnAbleYn", label: "출력", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "dwldBttnAbleYn", label: "다운로드", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "upldBttnAbleYn", label: "업로드", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "apprBttnAbleYn", label: "결재", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                  {key: "useYn", label: "사용유무", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}}
        ]}) ;


//	authByMenuList = eval(gf_EnvGrid(authByMenuList)) ;
}
/**
* @class When Form Onload - DataSet Binding
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid Data Binding, editType Setting.*/
	ds_AuthByMenuList.bind(authByMenuList);

	/* Condition Combo box binding*/
	ds_SysCd.bind($("#sysCdS")[0], {val: "code", text: "value"});
	ds_PrivCd.bind($("#privCdS")[0], {val: "privCd", text: "privNm"});
}

/**
* @class When Form Onload - Element/Component Event Setting.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SetEventListener()
{
	/* The all objects of condition-area are able to enter a query.	 */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#authByMenuRetrieve").trigger("click");
	});

	//All Authority Or Sub System Code Depandence
	$("#chkAll").change(function(e){
		var chkAll = $("#chkAll:checked");
		if(chkAll.length == 1){	//checked true
			// filter Cancel
			ds_PrivCd.filter(null);
		}else{
			subSysCd = "" ;
			ds_PrivCd.filter(
				function (DataSetRow) {
					if ( DataSetRow.get("subSysCd").toUpperCase().indexOf(subSysCd) >= 0 ) {
						return true;
					}
					return false;
				}
			);
		}
		cf_RetrieveAuthByMenuList();
	});

	/* Menu Tree Retrieve */
	$("#authByMenuRetrieve").click(function(){
		cf_RetrieveAuthByMenuTree();
	});
	/* Menu Tree Save */
	$("#authByMenuSave").click(function(){
		ds_AuthByMenuList.saveRow();
		cf_SaveAuthByMenu();
	});

	/* Addrow Menu. */
	$("#addRowSave").click(function(){
		cf_RetrieveAuthByMenuInsert();
	});
	/* DeleteRow Menu */
	$("#delRowSave").click(function(){
		ds_AuthByMenuList.removeAtSelectedRows();
		ds_AuthByMenuList.setPosition(0) ;
	});
	/* Undo Menu */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_AuthByMenuList) ;
	});

	$("#sysCdS").change(function(e){
	});
	$("#subSysCd").change(function(e){
		var chkAll = $("#chkAll:checked");
	});
	$(function () {
	    var oldData;

	    $("#privCdS").focus(function(){
	    	oldData = this.value;
	    }).change(function() {
	        if(ds_AuthByMenuList.isUpdate()){
        		if(!gf_ConfirmMsg("bqs.cfm.noSaveContinue")){
        			$("#privCdS").val(oldData);
        			return;
        		}
	        }
		        oldData = this.value;
				cf_RetrieveAuthByMenuList();
	    });
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		if (v_ExCol == 'P') {
			$("#treeExpand").text("접기");
			var treeObj = $.fn.zTree.getZTreeObj("authByMenuTree");
			var rootNode = treeObj.getNodeByParam("level", 0, null);
			treeObj.expandAll(true);
			v_ExCol = 'C' ;
		} else {
			$("#treeExpand").text("펼치기");
			var treeObj = $.fn.zTree.getZTreeObj("authByMenuTree");
			var rootNode = treeObj.getNodeByParam("level", 0, null);
			treeObj.expandAll(false);
			treeObj.expandNode(rootNode, true, false, true);
			v_ExCol = 'P' ;
		}
	});

	/*  Tree Collapse */
	$("#treeCollapse").click(function(){
		var treeObj = $.fn.zTree.getZTreeObj("menuFormTree");
		var rootNode = treeObj.getNodeByParam("level", 0, null);
		treeObj.expandAll(false);
	});

	authByMenuList.setEvents({
		body: {
            onDataChanged: function(obj){
        		if(obj.key == "chk") {
        			var columns = authByMenuList.columns;

        			for (var i=0, l = columns.length; i < l; i++) {
        				var key = columns[i].key;
        				if(key.indexOf("Yn") > -1){
        					ds_AuthByMenuList.set(obj.dindex, key, obj.value) ;
        				}
        			}
        		}
            },
            onClick: function(obj){
            	console.log(obj);
            }
		}
	});
}

/**
* @class Parameters Init
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
	//System Code
	gf_GetCommCds("SYSCD",  ds_SysCd);

	cf_RetrieveAuthByMenuTree();
	cf_RetrieveAuthByMenuPriv();
}

/**
* @class Authority By Menu Retrieve.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveAuthByMenuPriv(){
	var params = {
			subSysCd : $("#sysCdS").val()
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_AUTH_BY_MENU_PRIV", "/sys/authMgmt/authByMenu/retrieveAuthByMenuPriv.xpl", params, dataSets, "f_Callback", false);
}

/**
* @class Menu Tree Retrieve.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveAuthByMenuTree(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_AUTH_BY_MENU_TREE", "/sys/authMgmt/authByMenu/retrieveAuthByMenuTree.xpl", params, dataSets, "f_Callback", false);
}


/**
* @class Authority By Menu Retrieve.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveAuthByMenuList(){
	var params = {
			sysCd : selectNode.sysCd,
			subSysCd : "",
			menuId : selectNode.menuId,
			privCd : $("#privCdS").val()
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_AUTH_BY_MENU_LIST", "/sys/authMgmt/authByMenu/retrieveAuthByMenuList.xpl", params, dataSets, "f_Callback", true);
}
/**
* @class Auth By Menu Retrieve after Inserted
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveAuthByMenuInsert(){
	var params = {
			sysCd : selectNode.sysCd,
			subSysCd : "",
			menuId : selectNode.menuId,
			privCd : $("#privCdS").val()
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_AUTH_BY_MENU_INSERT", "/sys/authMgmt/authByMenu/retrieveAuthByMenuInsert.xpl", params, dataSets, "f_Callback", true);
}
/**
* @class Auth By Menu Retrieve after deleted
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveAuthByMenuDelete(){
	var pos = ds_AuthByMenuList.getPosition();
	var params = {
			sysCd : ds_AuthByMenuList.get(pos, "sysCd"),
			menuId : ds_AuthByMenuList.get(pos, "menuId"),
			privCd : $("#privCdS").val()
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_AUTH_BY_MENU_DELETE", "/sys/authMgmt/authByMenu/retrieveAuthByMenuDelete.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Auth By Menu Save.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveAuthByMenu(){
	var params = {
			sysCd: selectNode.sysCd
			, subSysCd : ""
	};
	var dataSets = {
			ds_AuthByMenuList : ds_AuthByMenuList.getAllData("U")
	};

	if(!ds_AuthByMenuList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	gf_Transaction("SAVE_AUTH_BY_MENU", "/sys/authMgmt/authByMenu/saveAuthByMenu.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_AUTH_BY_MENU_PRIV" :
	  		ds_PrivCd.setAllData(resultData.ds_AuthByMenuPriv);

	  		subSysCd = "" ;
	  		$("#chkAll").trigger("change");

			break;
	  	case "RETRIEVE_AUTH_BY_MENU_TREE" :
	  		ds_AuthByMenuTree.setAllData(resultData.ds_AuthByMenuTree);
	  		$("#listCnt1").text("["+ds_AuthByMenuTree.size()+"]");
	  		f_TreeRender(null);
			break;
	  	case "RETRIEVE_AUTH_BY_MENU_LIST" :
	  		ds_AuthByMenuList.setAllData(resultData.ds_AuthByMenuList);
	  		$("#listCnt2").text("["+ds_AuthByMenuList.size()+"]");
			break;
	  	case "RETRIEVE_AUTH_BY_MENU_INSERT" :
	  		var insertRows = resultData.ds_AuthByMenuInserts;

	  		for(var i = 0; i < insertRows.length ; i++){
	  			var pos = ds_AuthByMenuList.find("menuId", insertRows[i].menuId);
	  			if(pos == -1)
	  				ds_AuthByMenuList.add(insertRows[i]);
	  		}

			break;
	  	case "SAVE_AUTH_BY_MENU" :
	  		cf_RetrieveAuthByMenuList();
			break;
	  	default :
	  		break;
	  }
}

/**
* @class Tree make
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function f_TreeRender(oldNode){
	selectNode = oldNode;
	zNodes = [];
	$.each(ds_AuthByMenuTree.view(), function(i, row){
		zNodes.push(row.get());
	});


	var $authByMenuTree = $("#authByMenuTree");
	$authByMenuTree = $.fn.zTree.init($authByMenuTree, setting, zNodes);

	var treeObj = $.fn.zTree.getZTreeObj("authByMenuTree");
	var rootNode = treeObj.getNodeByParam("level", 0, null);
	treeObj.expandNode(rootNode, true, false, true);

	if(selectNode == null)
		selectNode = rootNode;
	selectNode = treeObj.getNodeByParam("menuId", selectNode.menuId, null);
	treeObj.selectNode(selectNode);

}
/**
* @class Close Check
* @author
* @since 2017-03-08
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_AuthByMenuList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}