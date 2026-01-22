/**
* @class Global variables can be used in the program as described below.
* @author Jason
* @since 2017-03-08
* @version 1.0
*/
/*Organization Dataset */
//var ds_OrgTree = new DataSet(["orgCd", "hgrOrgCd", "orgNm"]);
var ds_OrgList = new DataSet(["companyCd", "orgCd", "hgrOrgCd", "orgNm", "natCd", "addr", "useYn","orgTp"]);

var ds_OrgTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2"]);
var treeName = "orgTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수

/*Select List Dataset Declaration*/
var ds_UseYn = new DataSet(["code", "value"]);
var ds_NatCd = new DataSet(["code", "value"]);
var ds_CompanyCd = new DataSet(["code", "value"]);

var v_GetPisition ;
var v_ExCol = 'C' ;

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameters Init
*        2. Components Setting
*        3. Event Listener Setting
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason PARK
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
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Setting
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{

	//User List Grid
	orgList = new ax5.ui.grid({
        target: $('#orgList'),
        columns: [
                  {key: "orgCd", label: "조직코드", width: 100, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "orgNm", label: "조직명", width: 150, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "hgrOrgCd", label: "상위코드", width: 100, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "addr", label: "주소", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "natCd", label: "국적", width: 200, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_NatCd }}},
                  {key: "useYn", label: "사용유무", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}}
        ]
	});
	orgList = eval(gf_EnvGrid(orgList)) ;

	$("#treeTabs").tabs({
		active : 0
	});
}

/**
* @class When Form Onload - DataSet Binding
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid Data Binding, editType Setting.*/
	ds_OrgList.bind(orgList);
	ds_OrgList.bind(orgForm);

	/* Condition Combo box binding*/
	ds_CompanyCd.bind($("#companyCdS")[0], {val: "code", text: "value"});
	ds_CompanyCd.bind($("#companyCd")[0], {val: "code", text: "value"});
	ds_UseYn.bind($("#useYn")[0], {val: "code", text: "value"});
}

/**
* @class When Form Onload - Element/Component Event Setting.
* @author Jason PARK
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
    		$("#formRetrieve").trigger("click");
	});

	/* User Retrieve */
	$("#formRetrieve").click(function(){
		cf_RetrieveOrgTree();
	});
	/* User Save */
	$("#formSave").click(function(){
		cf_SaveOrg();
	});

	/* User Add Row  */
	$("#addRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_OrgList) ;
		ds_OrgList.set(row, "natCd", "KR");
		ds_OrgList.set(row, "useYn", "Y");
		ds_OrgList.set(row, "companyCd", $("#companyCdS option:selected").val());
		ds_OrgList.set(row, "hgrOrgCd", selectNode.orgCd);
	});
	/* User Delete Row  */
	$("#delRowSave").click(function(){
		ds_OrgList.removeAtSelectedRows();
	});
	/* User Undo Before Save */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_OrgList) ;
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});

	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		orgList.repaint();
	});

	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		orgList.repaint();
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

	$("#companyCdS").change(function(){
		cf_RetrieveOrgTree();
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

	gf_GetCommCds("COMPANY",  ds_CompanyCd);
	//Use Y/N
	gf_GetCommCds("SM009",  ds_UseYn);

	//Nationality Code
	gf_GetCommCds("SM005",  ds_NatCd, function() {
		ds_NatCd.insert(0, {code:"", value:""});
	});
	//Organization Tree Retrieve
	cf_RetrieveOrgTree();

	$('a[href="#treeTabs-ORG"]').tab('show');
}

/**
* @class Organization Retrieve(Tree).
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveOrgTree(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={
		companyCd : $("#companyCdS option:selected").val()
	};

	gf_Transaction("RETRIEVE_ORG_TREE", "/sys/userMgmt/org/retrieveOrgTree.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Organization Retrieve(List).
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveOrgList(){

	var params = {
		  companyCd : $("#companyCdS option:selected").val()
		, orgCd : clsCd
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_ORG_LIST", "/sys/userMgmt/org/retrieveOrgList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Organization Retrieve(Save).
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveOrg(){
	if(!ds_OrgList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('orgList')) {
		return false ;
	}

	var params = {
			orgCd: selectNode.orgCd
	};
	var dataSets = {
			ds_OrgList : ds_OrgList.getAllData("U")
	};
	v_GetPisition = ds_OrgList.getPosition() ;
	gf_Transaction("SAVE_ORG", "/sys/userMgmt/org/saveOrg.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	// Transaction Result Value
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_ORG_TREE" :
	  		ds_OrgTree.setAllData(resultData.ds_OrgTree);
	  		ds_OrgList.clear();

	  		f_RetrieveTree() ;
			break;
	  	case "RETRIEVE_ORG_LIST" :
	  		ds_OrgList.setAllData(resultData.ds_OrgList);
	  		if(ds_OrgList.size() > 0) {
	  			ds_OrgList.setPosition(0);
  			}
  			break;
	  	case "SAVE_ORG" :
	  		ds_OrgTree.setAllData(resultData.ds_OrgTree);
	  		ds_OrgList.apply();
	  		if(ds_OrgList.size()) ds_OrgList.setPosition(v_GetPisition);
	  		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}


function f_RetrieveTree() {

	var treeId = ['orgTree'];
	var treeDataset = [ds_OrgTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_OrgTree
	                , funcName : cf_RetrieveOrgList
	                , root : ""
	                  }
	cf_treeRender(treeParams);

}
/**
* @class Organization Tree Renderring.
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function f_TreeRender(oldNode){
	selectNode = oldNode;
	zNodes = [];
	$.each(ds_OrgTree.view(), function(i, row){
		zNodes.push(row.get());
	});

	var $orgTree = $("#orgTree");
	$orgTree = $.fn.zTree.init($orgTree, setting, zNodes);

	var treeObj = $.fn.zTree.getZTreeObj("orgTree");
	var rootNode = treeObj.getNodeByParam("level", 0, null);
//	treeObj.expandNode(0, true, false, true);

	treeObj.expandAll(true);
//	treeObj.expandNode(rootNode, true, false, true);

	if(selectNode != null){
		selectNode = treeObj.getNodeByParam("orgCd", selectNode.orgCd, null);
		treeObj.selectNode(selectNode);
		cf_RetrieveOrgList();
	}else{
		selectNode = rootNode;
		treeObj.selectNode(selectNode);
		cf_RetrieveOrgList();
	}
}
/**
* @class Input Data Check
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function f_dataCheck(){
//	for(var i=0 ; i < ds_OrgList.size(); i++){
//		if(ds_OrgList.getStatus(i) == 'NORMAL'||ds_OrgList.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_OrgList.get(i, "orgCd"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('조직코드')]);
//			return false;
//			break;
//		}
//
//		if(!gf_Validate("required", ds_OrgList.get(i, "orgNm"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('조직명')]);
//			return false;
//			break;
//		}
//
//		if(!gf_Validate("maxlength", ds_OrgList.get(i, "orgCd"), 5)) {
//			gf_AlertMsg("bqs.err.maxLength", [gf_FindLang('조직코드'), "5"]);
//			return false;
//			break;
//		}
//	}

	return true;
}
/**
* @class Close Check
* @author
* @since 2017-03-08
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_OrgList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
