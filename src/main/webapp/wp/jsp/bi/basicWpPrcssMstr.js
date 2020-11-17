/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author jit13
* @since 2017-03-13
* @version 1.0
*/

/*Menu Dataset */
var ds_ProcessFormList = new DataSet([ "revisionCd", "processCd", "processName",
                       		"highProcessCd", "processDiv", "processLvl", "useYn", "retrieveYn", "arrayOrd", "rem", "bizCd" ]);
var ds_ProcessFormTree = new DataSet([ "revisionCd", "processCd", "processName", "highProcessCd", "processDiv", "processLvl" ]);
var ds_RevisionCd  = new DataSet(["bizCd", "revisionCd", "revisionName", "processTp",
                            "useYn", "retrieveYn", "rem"]); //리비전 DropList DataSet

var ds_RevisionList =  new DataSet(["bizCd", "revisionCd", "revisionCdCp", "revisionName", "processTp",
                                      "useYn", "retrieveYn", "rem"]);

/*Selector box to be used for grid system list, a list of Local */
var v_ExCol = 'P';
var copyRow = -1 ;

var zNodes = [];	//트리를 형성할 배열xcz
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
				idKey: "processCd",
				pIdKey: "highProcessCd",
				rootPId: ""
			},
			key: {
				name: "processName"
			}
		},
		callback: {
			beforeClick: function(treeId, treeNode) {
				if(selectNode == treeNode)
					return true;

	        	if(ds_ProcessFormTree.isUpdate()){
	        		if(!gf_ConfirmMsg("gw.cfm.noSaveContinue")){
	        			return false;
	        		}
	        	}

				selectNode = treeNode;

				cf_RetrieveProcessFormList();

				return true;
			}
		}
	};

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author jit13
* @since 2017-03-13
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
* @author jit13
* @since 2017-03-13
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Init
* @author jit13
* @since 2017-03-13
* @version 1.0
*/
function cf_SetComponents(){
	//Menu list Grid
	processFormList = new ax5.ui.grid({
        target: $('#processFormList'),
        fixedWidth: true,
        columns : [ /*{key : "revisionCd", label : "리비전코드", align : "left", editor : { type : "text"}},*/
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

	revisionList = new ax5.ui.grid({
        target: $('#revisionList'),
        fixedWidth: true,
        columns : [ {key : "revisionCd", label : "리비전코드", align : "left", editor : { type : "text"}},
                    {key : "revisionName", label : "리비전명", align : "left", editor : {type : "text"}},
                    {key : "processTp", label : "공정유형", align : "left", editor : {type : "text"}},
                    {key : "useYn", label : "사용유무", align : "center", 	editor : {type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                    {key : "retrieveYn", label : "조회유무", align : "center", editor : {type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}},
                    {key : "rem", label : "비고", align : "left", editor : {type : "text"	}}
                  ]});
}
/**
* @class When Form Onload - DataSet Binding
* @author ji13
* @since 2017-03-13
* @version 1.0
*/
function cf_SetBinding()
{
	ds_ProcessFormList.bind(processFormList);
	ds_RevisionList.bind(revisionList)

	ds_RevisionCd.bind($("#revisionCd")[0], {val: "revisionCd", text: "revisionName"});
	ds_RevisionCd.bind($("#revisionCdTemp")[0], {val: "revisionCd", text: "revisionName"});
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author jit13
* @since 2017-03-13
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

	/* Menu to be viewed. */
	$("#formRetrieve").click(function(){
//		cf_RetrieveRevisionCdList();
		cf_RetrieveProcessFormTree();

	});
	/* 저장 */
	$("#formSave").click(function(){
		if (ds_ProcessFormList.isUpdate()){
			ds_ProcessFormList.saveRow();
			cf_SaveProcessForm();
		} else if (ds_RevisionList.isUpdate()){
			//리비전 저장
			ds_RevisionList.saveRow();
			cf_SaveRevision();
		} else {
			gf_AlertMsg("gw.err.noSaveData");
			return;
		}

	});

//	/* 리비전 체인지 이벤트 */
//	$("#revisionCdTemp").change(function(){
//		ds_RevisionList.set(copyRow, "revisionCdCp", $("#revisionCdTemp").val())
//	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){
		if(selectNode != null){
			var row = gf_DataSetInsRow(ds_ProcessFormList) ;
			ds_ProcessFormList.set(row, "bizCd", gv_bizCd)
			ds_ProcessFormList.set(row, "revisionCd", selectNode.revisionCd)
			ds_ProcessFormList.set(row, "highProcessCd", selectNode.processCd)
			ds_ProcessFormList.set(row, "useYn", "Y")
			ds_ProcessFormList.set(row, "retrieveYn", "Y")
			switch(selectNode.processDiv) {
			case "M" :
				ds_ProcessFormList.set(row, "processDiv", "S")
				ds_ProcessFormList.set(row, "processLvl", "3")
				break;
			case "L" :
				ds_ProcessFormList.set(row, "processDiv", "M")
				ds_ProcessFormList.set(row, "processLvl", "2")
				break;
			case "" :
				ds_ProcessFormList.set(row, "processDiv", "L")
				ds_ProcessFormList.set(row, "processLvl", "1")
				break;

			default :
				break;
			}
		}
	});
	/* Menu row has been deleted. */
	$("#delRowSave").click(function(){
		gf_DataSetChkDel(ds_ProcessFormList) ;
	});
	/* To undo the work of the Menu. */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_ProcessFormList) ;
	});


	/* 리비전 복사 버튼 이벤트 */
	$("#revisionAddRowCopy").click(function(){
		f_revisionCopy();
	});

	/* Add a row to the revision. */
	$("#revisionAddRowSave").click(function(){
		ds_RevisionList.saveRow();
		var row = ds_RevisionList.insert(ds_RevisionList.getPosition() + 1);

		ds_RevisionList.set(row, "bizCd", gv_bizCd);
		ds_RevisionList.set(row, "useYn", "Y");
		ds_RevisionList.set(row, "retrieveYn", "Y");
	});

	/* To undo the work of the revision. */
	$("#revisionCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_RevisionList) ;
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		if (v_ExCol == 'P') {
			$("#treeExpand").text("접기");
			var treeObj = $.fn.zTree.getZTreeObj("processFormTree");
			var rootNode = treeObj.getNodeByParam("level", 0, null);
			treeObj.expandAll(true);
			v_ExCol = 'C' ;
		} else {
			$("#treeExpand").text("펼치기");
			var treeObj = $.fn.zTree.getZTreeObj("processFormTree");
			var rootNode = treeObj.getNodeByParam("level", 0, null);
			treeObj.expandAll(false);
			treeObj.expandNode(rootNode, true, false, true);
			v_ExCol = 'P' ;
		}
	});

	/*  Tree Collapse */
	$("#treeCollapse").click(function(){
		var treeObj = $.fn.zTree.getZTreeObj("processFormTree");
		var rootNode = treeObj.getNodeByParam("level", 0, null);
		treeObj.expandAll(false);
	});
}

/**
* @class When Form Onload - Form Init
* @author jit13
* @since 2017-03-13
* @version 1.0
*/
function cf_InitForm()
{
	//리비전 Combo List Retrieve
	cf_RetrieveRevisionCdList();

}

/**
* @class Viewed as a Menu to meet the criteria.
* @author jit13
* @since 2017-03-13
* @version 1.0
*/
function cf_RetrieveProcessFormTree(){
	var params = {
			bizCd : gv_bizCd,
			revisionCd : $("#revisionCd").val(),
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PROCESS_FORM_TREE", "/wp/bi/retrieveProcessFormTree.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Viewed as a Menu to meet the criteria.
* @author jit13
* @since 2017-03-13
* @version 1.0
*/
function cf_RetrieveProcessFormList(){
	var params = {
			bizCd : gv_bizCd,
			revisionCd : selectNode.revisionCd,
			processCd : selectNode.processCd
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PROCESS_FORM_LIST", "/wp/bi/retrieveProcessFormList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 리비전 리스트박스조회
* @author jit13
* @since 2017-03-13
* @version 1.0
*/
function cf_RetrieveRevisionCdList(){
	var params = {
			bizCd : gv_bizCd
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_REVISION_LIST", "/wp/bi/retrieveRevisionList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 저장버튼 이벤트
* @author jit13
* @since 2017-03-13
* @version 1.0
*/
function cf_SaveProcessForm(){
	if(!ds_ProcessFormList.isUpdate()){
		gf_AlertMsg("gw.err.noSaveData");
		return;
	}
	if(!f_dataCheck()){
		return false;
	}

	var params = {
			bizCd : gv_bizCd,
			revisionCd : selectNode.revisionCd
	};
	var dataSets = {
			ds_ProcessFormList : ds_ProcessFormList.getAllData("U")
	};

	gf_Transaction("SAVE_PROCESS_FORM", "/wp/bi/saveProcessForm.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 리비전 저장버튼 이벤트
* @author jit13
* @since 2017-03-13
* @version 1.0
*/
function cf_SaveRevision(){
	if(!ds_RevisionList.isUpdate()){
		gf_AlertMsg("gw.err.noSaveData");
		return;
	}
	if(!f_dataCheck()){	//Mandatory Column Digit Check
		return false;
	}

	var params = {
			bizCd : gv_bizCd,

	};
	var dataSets = {
			ds_RevisionList : ds_RevisionList.getAllData("U")
	};

	gf_Transaction("SAVE_REVISION_LIST", "/wp/bi/saveRevisionList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 리비전 버전 올려서 row추가
* @author jit13
* @since 2017-03-13
* @version 1.0
*/
function f_revisionCopy(){
//	copyRow = ds_RevisionList.insert(ds_RevisionList.getPosition() + 1);
	copyRow = ds_RevisionList.insert(0);
	var oldRowNum = 0;
	oldRowNum = ds_RevisionList.find("revisionCd",$("#revisionCdTemp").val());

	ds_RevisionList.set(copyRow, "bizCd", ds_RevisionList.get(oldRowNum,"bizCd"));
	ds_RevisionList.set(copyRow, "revisionCd", parseInt(ds_RevisionList.get(oldRowNum,"revisionCd")) + 1);   //신규리비전코드
	ds_RevisionList.set(copyRow, "revisionCdCp", ds_RevisionList.get(oldRowNum,"revisionCd"));   //기존리비전코드
	ds_RevisionList.set(copyRow, "revisionName", ds_RevisionList.get(oldRowNum,"revisionName") + "_copy" );
	ds_RevisionList.set(copyRow, "processTp", ds_RevisionList.get(oldRowNum,"processTp"));
	ds_RevisionList.set(copyRow, "useYn", ds_RevisionList.get(oldRowNum,"useYn"));
	ds_RevisionList.set(copyRow, "retrieveYn", ds_RevisionList.get(oldRowNum,"retrieveYn"));
	ds_RevisionList.set(copyRow, "rem", ds_RevisionList.get(oldRowNum,"rem"));
}

/**
* @class Transaction Callback Function
* @author jit13
* @since 2017-03-13
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_REVISION_LIST" :
	  		ds_RevisionCd.setAllData(resultData.ds_RevisionList);
	  		ds_RevisionList.setAllData(resultData.ds_RevisionList);

	  		if(ds_RevisionList.size() > -1) {
//	  			ds_RevisionList.setPosition(0);
	  			cf_RetrieveProcessFormTree();
	  		}
	  		break;
	  	case "RETRIEVE_PROCESS_FORM_TREE" :
	  		ds_ProcessFormTree.setAllData(resultData.ds_ProcessFormTree);
	  		ds_ProcessFormList.clear();
	  		f_TreeRender(null);
			break;
	  	case "RETRIEVE_PROCESS_FORM_LIST" :
	  		ds_ProcessFormList.setAllData(resultData.ds_ProcessFormList);
			break;
	  	case "SAVE_PROCESS_FORM" :
	  		ds_ProcessFormTree.setAllData(resultData.ds_ProcessFormTree);
	  		ds_ProcessFormList.clear();
	  		f_TreeRender(selectNode);
	  		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			break;
	  	case "SAVE_REVISION_LIST" :
//	  		ds_RevisionList.apply();
	  		cf_RetrieveRevisionCdList();
	  		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
	  	    break;
	  	default :
	  		break;
	  }
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author jit13
* @since 2017-03-13
* @version 1.0
*/
function f_TreeRender(oldNode){
	selectNode = oldNode;
	zNodes = [];
	$.each(ds_ProcessFormTree.view(), function(i, row){
		zNodes.push(row.get());
	});

	var $processFormTree = $("#processFormTree");
	$processFormTree = $.fn.zTree.init($processFormTree, setting, zNodes);

	var treeObj = $.fn.zTree.getZTreeObj("processFormTree");
	var rootNode = treeObj.getNodeByParam("level", 0, null);
	treeObj.expandNode(rootNode, true, false, true);

	if(selectNode != null){
		selectNode = treeObj.getNodeByParam("processCd", selectNode.processCd, null);
		treeObj.selectNode(selectNode);
		cf_RetrieveProcessFormList();
	}
}
/**
* @class Input Data Check
* @author jit13
* @since 2017-03-13
* @version 1.0
*/
function f_dataCheck(){
	for(var i=0 ; i < ds_ProcessFormList.size(); i++){
		if(ds_ProcessFormList.getStatus(i) == 'NORMAL'||ds_ProcessFormList.getStatus(i) == 'DELETE') continue ;
		if(!gf_Validate("required", ds_ProcessFormList.get(i, "revisionCd"), "")){
			gf_AlertMsg("gw.err.required", [gf_FindLang('Revision Code')]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_ProcessFormList.get(i, "processCd"), "")){
			gf_AlertMsg("gw.err.required", [gf_FindLang('Process Code')]);
			return false;
			break;
		}
		if(!gf_Validate("maxlength", ds_ProcessFormList.get(i, "processCd"), "20")) {
			gf_AlertMsg("gw.err.maxLength1", [gf_FindLang('Process Code'), "20"]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_ProcessFormList.get(i, "processName"), "")){
			gf_AlertMsg("gw.err.required", [gf_FindLang('Process Name')]);
			return false;
			break;
		}
		if(!gf_Validate("maxlength", ds_ProcessFormList.get(i, "processName"), "300")) {
			gf_AlertMsg("gw.err.maxLength1", [gf_FindLang('Process Name'), "300"]);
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
    if(ds_ProcessFormList.isUpdate() || ds_RevisionList.isUpdate()){
    	return gf_ConfirmMsg("gw.cfm.tabClosed");
    }
}

