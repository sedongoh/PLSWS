/**
* @class Global variables can be used in the program as described below.
* @author Jason
* @since 2017-03-08
* @version 1.0
*/
var v_domain = "idr.com";
var v_IsExsit = "N";

/*Organization Dataset */
//var ds_OrgTree = new DataSet(["orgCd", "hgrOrgCd", "orgNm"]);	//Organization Tree DataSet
var ds_UserList = new DataSet(["companyCd", "userId", "orgCd", "orgNm", "userTpCd", "userNm", "pwd", "pwdChgDt", "email", "telno", "mphoneNo", "addr"
                               , "natCd", "userPositCd", "userRpswrkCd", "userJobspCd", "userDutyCd", "loclCd", "useYn", "decEmpNo", "decOrgCd", "msgUseYn", "tradeCd", "tradeNm"]);	//User List DataSet

var ds_OrgTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2"]);
var treeName = "orgTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수

/*Select List Dataset Declaration*/
var ds_EmpPop = new DataSet();
var ds_UserTpCd = new DataSet(["code", "value"]);
var ds_NatCd = new DataSet(["code", "value"]);
var ds_OrgDrop = new DataSet(["code", "value"]);
var ds_LoclCd = new DataSet(["code", "value"]);
var ds_UseYn = new DataSet(["code", "value"]);
var ds_TradeCd = new DataSet(["code", "value"]);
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
	userList = new ax5.ui.grid({
        target: $('#userList'),
        columns: [
                  {key: "userTpCd", label: "사용자유형", width: 200, formatter:"select", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_UserTpCd }}},
                  {key: "userId", label: "사용자ID", width: 100, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "userNm", label: "사용자명", width: 150, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "orgCd", label: "조직코드", width: 100, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "orgNm", label: "조직명", width: 150, align: "left", editor: {type: "text"}, sortable:true},
                  {key: "email", label: "E-mail", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "telno", label: "전화번호", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "mphoneNo", label: "모바일번호", width: 200, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "addr", label: "주소", width: 300, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "natCd", label: "국적", width: 200, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_NatCd }}},
                  {key: "loclCd", label: "언어", width: 200, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_LoclCd }}},
                  {key: "useYn", label: "사용유무", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}}
        ]
	});
	userList = eval(gf_EnvGrid(userList)) ;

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
	ds_UserList.bind(userList);
	ds_UserList.bind($("#userForm")[0]);

	/* Condition Combo box binding*/
	ds_CompanyCd.bind($("#companyCdS")[0], {val: "code", text: "value"});
	ds_CompanyCd.bind($("#companyCd")[0], {val: "code", text: "value"});
	ds_UserTpCd.bind($("#userTpCd")[0], {val: "code", text: "value"});
	ds_LoclCd.bind($("#loclCd")[0], {val: "code", text: "value"});
	ds_NatCd.bind($("#natCd")[0], {val: "code", text: "value"});
	ds_UseYn.bind($("#useYn")[0], {val: "code", text: "value"});
	ds_TradeCd.bind($("#tradeCd")[0], {val: "code", text: "value"});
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
		cf_RetrieveUserList();
	});
	/* User Save */
	$("#formSave").click(function(){
		cf_SaveUser();
	});
	/* User Save */
	$("#formConvSave").click(function(){
		cf_SaveConv();
	});

	$("#treeReset").click(function(){
		cf_RetrieveOrgTree();
	});

	/* User Add Row  */
	$("#addRowSave").click(function(){
		var row = gf_DataSetAddRow(ds_UserList) ;
		ds_UserList.set(row, "userTpCd", '01');
		ds_UserList.set(row, "natCd", "KR");
		ds_UserList.set(row, "useYn", "Y");
		ds_UserList.set(row, "companyCd", $("#companyCdS option:selected").val());
//		ds_UserList.set(row, "orgCd", selectNode.orgCd);
//		ds_UserList.set(row, "orgNm", selectNode.orgNm);

	});
	/* User Delete Row  */
	$("#delRowSave").click(function(){
		ds_UserList.removeAtSelectedRows();
	});
	/* User Undo Before Save */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_UserList) ;
	});

	$("#btnOrgPop").click(function(){
		var pos = ds_UserList.getPosition();
		if(pos < 0)
			return;

		var datas = {
			orgCd : ds_UserList.get(pos, "orgCd")
			, orgNm : ds_UserList.get(pos, "orgNm")
			, companyCd : $("#companyCdS option:selected").val()
			, openType : 'OPEN'	// 돋보기로 팝업 들어 갈 때 선택된 값이 하나 있어도 팝업창 유지
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			ds_UserList.set(pos, "orgCd", data["orgCd"]);
			ds_UserList.set(pos, "orgNm", data["orgNm"]);
		});
	});

	$("#orgNm").change(function(){
		var pos = ds_UserList.getPosition();
		if(pos < 0) return;
		if ($("#orgNm").val() == "" || ds_UserList.getStatus(pos) == "NORMAL") {	//신규상태이거나 해당 변경값이 없을경우는 팝업을 안뛰운다
			ds_UserList.set(pos, "orgCd", "");
			return ;
		} else {
			ds_UserList.set(pos, "orgNm", $("#orgNm").val());
		}

		var param = {
			  orgCd : ds_UserList.get(pos, "orgCd")
			, orgNm : ds_UserList.get(pos, "orgNm")
			, openType : 'CLOSE'
		};
		gf_CommOrgPop(true, true, param, "f_orgPopCallback");
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});

	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		userList.repaint();
	});

	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		userList.repaint();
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
		//Organization Combo List Retrieve
		cf_RetrieveOrgComboList() ;
		//Organization Tree Retrieve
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

	// Company Code
	gf_GetCommCds("COMPANY",  ds_CompanyCd);
	//User Type
	gf_GetCommCds("SM008",  ds_UserTpCd);

	//Locale Code
	gf_GetCommCds("SM001",  ds_LoclCd);

	//Nationality Code
	gf_GetCommCds("SM005",  ds_NatCd, function() {
		ds_NatCd.insert(0, {code:"", value:""});
	});
	gf_GetCommCds("CO0601M",  ds_TradeCd, function() {
		ds_TradeCd.insert(0, {code:"", value:""});
	});

	//Use Y/N
	gf_GetCommCds("SM009",  ds_UseYn);
//	gf_GetCommCds("SM009",  ds_MsgUseYn);
//
//	gf_GetCommCds("HR003",  ds_JobspCd, function(){		//Job Title
//		ds_JobspCd.insert(0, {code: "",value:""});
//	});
//	gf_GetCommCds("HR005",  ds_PositCd, function(){		//Position
//		ds_PositCd.insert(0, {code: "",value:""});
//	});
//	gf_GetCommCds("HR025",  ds_DutyCd, function(){		//Duty
//		ds_DutyCd.insert(0, {code: "",value:""});
//	});

	//Organization Combo List Retrieve
	cf_RetrieveOrgComboList() ;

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
* @class Organization Combo List Retrieve.
* @author Jason PARK
* @since 2013-12-18
* @version 1.0
*/
function cf_RetrieveOrgComboList(params){
	params  = typeof(params) != "undefined"? params: {};
	var dataSets ={
		companyCd : $("#companyCdS option:selected").val()
	};
	gf_Transaction("RETRIEVE_ORG_COMBO", "/sys/userMgmt/user/retrieveOrgDrop.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Organization Retrieve(List).
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveUserList(){

	var params = {
			userNm : $("#userNmS").val()
		  , companyCd : $("#companyCdS option:selected").val()
		  , orgCd : clsCd
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_USER_LIST", "/sys/userMgmt/user/retrieveUserList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Organization Retrieve(Save).
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveUser(){
	if(!ds_UserList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	if (!gf_ValChk('userList')) {
		return false ;
	}

	var params = {
	};
	var dataSets = {
			ds_UserList : ds_UserList.getAllData("U")
	};
	v_GetPisition = ds_UserList.getPosition() ;
	gf_Transaction("SAVE_USER", "/sys/userMgmt/user/saveUser.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Barocon Data Conversion
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveConv(){
	var params = {

	};
	var dataSets = {
			ds_UserList : ds_UserList.getAllData("U")
	};

	gf_Transaction("SAVE_CONV", "/sys/userMgmt/user/spHrConv.xpl", params, dataSets, "f_Callback", true);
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
	  		ds_UserList.clear();

	  		f_RetrieveTree() ;
			break;
	  	case "RETRIEVE_USER_LIST" :
	  		ds_UserList.setAllData(resultData.ds_UserList);
	  		if(ds_UserList.size() > 0 ) {
	  			ds_UserList.setPosition(0);
	  		}

//	  		$("#userList").jqGrid('hideCol',["chk"]);
//	  		$("#deleteBtn").hide();
			break;
	  	case "RETRIEVE_ORG_COMBO" :
	  		ds_OrgDrop.setAllData(resultData.ds_OrgDrop);
			break;
	  	case "SAVE_USER" :
	  		ds_OrgTree.setAllData(resultData.ds_OrgTree);
	  		ds_UserList.apply();
	  		if(ds_UserList.size()) ds_UserList.setPosition(v_GetPisition);

//	  		$("#userList").jqGrid('hideCol',["chk"]);
//	  		$("#deleteBtn").hide();
			gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			break;
	  	case "SAVE_CONV" :

			break;
	  	case "RETRIEVE_EMAIL_CHK" :
			v_IsExsit = resultData.rsl[0].isExsit;
			if(v_IsExsit=="Y") {
				gf_AlertMsg('gw.warn.dupEmail') ;
				var pos = ds_UserList.getPosition();
//				ds_UserList.set(pos, "email", ds_UserList.getOrg(pos, "email"));
				return ;
			}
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
	                , funcName : cf_RetrieveUserList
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
	treeObj.expandNode(rootNode, true, false, true);

	if(selectNode != null){
		selectNode = treeObj.getNodeByParam("orgCd", selectNode.orgCd, null);
		treeObj.selectNode(selectNode);
		cf_RetrieveUserList();
	}else{
		selectNode = rootNode;
		treeObj.selectNode(selectNode);
		cf_RetrieveUserList();
	}
}
// 조직만
function f_orgPopCallback(ds_SelOrgList){
	var pos = ds_UserList.getPosition();
		ds_UserList.set(pos, "orgCd", ds_SelOrgList.orgCd);
		ds_UserList.set(pos, "orgNm", ds_SelOrgList.orgNm);
}
// 조직 and 사용자
function f_ds_orgEmpSPopCallback(ds_SelOrgEmpList){
	if(ds_SelOrgEmpList.size() > 0) {
		var list = ds_SelOrgEmpList.getAll();
		for(var i = 0 ; i < list.length ; i++)
			list[i] = $.extend({}, list[i]);

		ds_EmpPop.setAllData(list);
	}
}
/**
* @class Input Data Check
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function f_dataCheck(){
//	for(var i=0 ; i < ds_UserList.size(); i++){
//		if(ds_UserList.getStatus(i) == 'NORMAL'||ds_UserList.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_UserList.get(i, "userId"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('User ID')]);
//			return false;
//			break;
//		}
//		if(ds_UserList.get(i, "userTpCd") == "02") {
//			if(ds_UserList.get(i, "userId").length == 6){  // 6자리는 입력 안됌.
//				var userId = ds_UserList.get(i, "userId");
//				var num_check=/^[0-9]*$/;
//				if(num_check.test(userId))
//				{
//					gf_AlertMsg("bqs.err.length.userid");
//					return false;
//					break;
//				}
//			}
//		}
//
//		if(!gf_Validate("maxlength", ds_UserList.get(i, "userId"), "20")) {
//			gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('User ID'), "20"]);
//			return false;
//			break;
//		}
//
//		if(!gf_Validate("required", ds_UserList.get(i, "userNm"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('User Name')]);
//			return false;
//			break;
//		}
//
//		if(!gf_Validate("required", ds_UserList.get(i, "pwd"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Password')]);
//			return false;
//			break;
//		}
//
//		if(!gf_Validate("required", ds_UserList.get(i, "orgCd"), "")){
//			gf_AlertMsg("bqs.err.required", [gf_FindLang('Organization Code')]);
//			return false;
//			break;
//		}
//	}

	return true;
}

//function f_OrgNmFocusOut() {
//	var pos = ds_UserList.getPosition();
//	if(ds_UserList.get(pos, "orgCd") == "") {
//		gf_AlertMsg("돋보기 버튼을 누르신후 팝업을 뛰어서 조직코드를 선택하시기 바랍니다.");
//		return ;
//	}
//}
/**
* @class Close Check
* @author
* @since 2017-03-08
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_UserList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
