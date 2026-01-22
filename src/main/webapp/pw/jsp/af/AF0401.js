/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_AF0401List = new DataSet(["companyCd", "userId","userNm", "userPosit", "orgCd", "orgCdNm", "userPositCd"]);
var ds_AF0401Flow = new DataSet(["companyCd", "flowNo","title","flowTp", "userId", "orgCd"]);

var ds_AF0401Line = new DataSet(["companyCd", "seqNo", "flowNo", "flowDtlNo", "apprDiv", "userId", "flowUserInfo"]);

var ds_AF0401Tree = new DataSet(["orgCd", "hgrOrgCd", "orgNm"]);

var ds_ApprDiv = new DataSet(["code", "value"]); //결재구분

/*Selector box to be used for grid system list, a list of Local */
var v_SelectedOrgCd;
var v_SysSelect;
var v_LoclSelect;
var v_ExCol = 'P';
var CdRowNum = 0 ;
var CdRowLineNum = 0 ;
var CdRowFlowNum = 0 ;
var zNodes = [];	//트리를 형성할 배열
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
				idKey: "orgCd",
				pIdKey: "hgrOrgCd",
				rootPId: ""
			},
			key: {
				name: "orgNm"
			}
		},
		callback: {
			// tree click 이벤트
			onClick: function(evt, treeId, treeNode, clickFlag) {
				v_SelectedOrgCd = treeNode.orgCd;
				v_SelectedLeaf = treeNode.isParent;
				cf_RetrieveAF0401List(v_SelectedOrgCd);
			},
			// tree double click event
			onDblClick: function ( evt, treeId, treeNode) {
//				f_MoveRight(v_SelectedOrgCd, v_SelectedLeaf);
				v_SelectedOrgCd = treeNode.orgCd;
				v_SelectedLeaf = treeNode.isParent;

				f_Confirm();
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
function cf_InitParam(){
	cf_FlowTp();
}

/**
* @class When Form Onload - Component Init
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{

	af0401List = new ax5.ui.grid({
		target : $("#af0401List"),
		fixedWidth: true,
		frozenColumnIndex: 1,
		columns : [
		 			{key : "userNm",	label : "사용자명",  width: 150, align: "left", sortable:true}
		]
	});
	af0401List = eval(gf_EnvGrid(af0401List)) ;

	af0401Flow = new ax5.ui.grid({
		target : $("#af0401Flow"),
		fixedWidth: true,
		frozenColumnIndex: 1,
		columns : [
			{key : "title",	label : "결재라인",  width: 150, align: "left", sortable:true , editor : { type : "text"}}
		]
	});
	af0401Flow = eval(gf_EnvGrid(af0401Flow)) ;

	af0401Line = new ax5.ui.grid({
		target : $("#af0401Line"),
		fixedWidth: true,

        columns: [
            {key: "seqNo", label: "순번", width: 100, align: "center"},
            {key: "apprDiv", label: "결재구분", width: 100, align: "left", editor: { type:"select"},
	            	config: {
	                    columnKeys: {
	                    optionValue: "code",
	                    optionText: "value"
	                },
	                options: ds_ApprDiv}
            },
            {key: "flowUserInfo", label: "결재자정보", width: 300, align: "left"}
        ]
	});

	af0401Line = eval(gf_EnvGrid(af0401Line)) ;
//	af0401Line = eval(gf_EnvGrid(af0401Line)) ;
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
	ds_AF0401List.bind(af0401List);
	ds_AF0401Flow.bind(af0401Flow);
	ds_AF0401Line.bind(af0401Line);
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
	   gf_ContextMenu(af0401Line, "결재선List") ;

	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
        	cf_RetrieveAF0401List(v_SelectedOrgCd);
    		//$("#af0401Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
//	$("#af0401Retrieve").click(function(){
//		cf_RetrieveAF0401List(v_SelectedOrgCd);
//		cf_RetrieveAF0401Flow($("input:radio[name=flowTp]:checked").val());
//	});

	/*  Tree 초기화 */
	$("#treeInit").click(function(){
		$.fn.zTree.getZTreeObj(treeName).refresh();
	});

	/* Menu for storing. */
	$("#af0401Save").click(function(){

		//ds_AF0401Flow.saveRow();
		cf_SaveAF0401();
	});

	$("input:radio[name=flowTp]").click(function(event) {
	    if(ds_AF0401Flow.isUpdate() || ds_AF0401Line.isUpdate() ){
    		if(!gf_ConfirmMsg("bqs.cfm.noSaveContinue")){
    			return false;
    		} else {
    			ds_AF0401Flow.reset();
    			ds_AF0401Line.reset();
    		}
	    }

	   cf_FlowTp();
	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){
	    if(ds_AF0401Line.isUpdate()){
    		if(!gf_ConfirmMsg("bqs.cfm.noSaveContinue")){
    			return false;
    		} else {
    			ds_AF0401Line.reset();
    		}
	    }

		var row = gf_DataSetAddRow(ds_AF0401Flow) ;

		fv_GvSingleData = gf_GetDBSequence("SQFLOW_NO_01");

		ds_AF0401Flow.set(row, "flowNo", fv_GvSingleData);
		ds_AF0401Flow.set(row, "flowTp", $("input:radio[name=flowTp]:checked").val());
		ds_AF0401Flow.set(row, "companyCd", gv_companyCd );
		ds_AF0401Flow.set(row, "userId", gv_userId );
		ds_AF0401Flow.set(row, "orgCd", gv_orgCd );

	});

	/* Menu row has been deleted. */
	$("#delRowSave").click(function(){
		ds_AF0401Flow.removeAtSelectedRows();
	});

	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_AF0401Flow) ;
	});

	$("#apprCancel").click(function(){
		gf_DataSetCancRow(ds_AF0401Line) ;
		//ds_AF0401Line.clear();
	});

	/* Menu row has been deleted. */
	$("#apprDel").click(function(){
		ds_AF0401Line.removeAtSelectedRows();
	});

	/* Add a row to the code as a group. */
	$("#apprMoveUp").click(function(){
		ds_AF0401Line.move(CdRowLineNum, CdRowLineNum-1);
		f_SetSeq() ;
	});

	/* Add a row to the code as a group. */
	$("#apprMoveDown").click(function(){
		ds_AF0401Line.move(CdRowLineNum, CdRowLineNum+1);
		f_SetSeq() ;
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		if (v_ExCol == 'P') {
			$("#treeExpand").text("접기");
			var treeObj = $.fn.zTree.getZTreeObj("eq0401Tree");
			var rootNode = treeObj.getNodeByParam("level", 0, null);
			treeObj.expandAll(true);
			v_ExCol = 'C' ;
		} else {
			$("#treeExpand").text("펼치기");
			var treeObj = $.fn.zTree.getZTreeObj("eq0401Tree");
			var rootNode = treeObj.getNodeByParam("level", 0, null);
			treeObj.expandAll(false);
			treeObj.expandNode(rootNode, true, false, true);
			v_ExCol = 'P' ;
		}
	});

	/*  Tree Collapse */
	$("#treeCollapse").click(function(){
		var treeObj = $.fn.zTree.getZTreeObj("eq0401Tree");
		var rootNode = treeObj.getNodeByParam("level", 0, null);
		treeObj.expandAll(false);
	});

  //그리드 이벤트
	af0401List.setEvents({
		body: {
			onExtendClick : function(obj){
            },
            onDblClick : function(obj){
            	if ( ds_AF0401Flow.size() > 0 ){
                	if( ds_AF0401Line.find("userId", obj.item.userId) === -1 ){
                		var row = gf_DataSetAddRow(ds_AF0401Line) ;
                		var CdRowNum = obj.dindex ;

                    	var userNm = ds_AF0401List.get(CdRowNum, "userNm");
                    	var userId = ds_AF0401List.get(CdRowNum, "userId");
                    	var orgCdNm = ds_AF0401List.get(CdRowNum, "orgCdNm");

            			//fv_GvSingleData = gf_GetDBSequence("SQFLOW_NO_01");

                    	ds_AF0401Line.set(row, "seqNo",row+1);
                    	ds_AF0401Line.set(row, "flowNo", ds_AF0401Flow.get(CdRowFlowNum, "flowNo"));
                    	ds_AF0401Line.set(row, "companyCd", gv_companyCd);
                    	ds_AF0401Line.set(row, "userId", userId);
                    	ds_AF0401Line.set(row, "flowUserInfo", userId + ' / ' + userNm + ' / ' + orgCdNm);
                    	ds_AF0401Line.set(row, "apprDiv", "AP");
                	} else {
                		gf_ToastMsg('이미 결재라인에 포함되어 있습니다.', 'danger', 'N') ;
                	}
	            } else {
	            	gf_ToastMsg('결자라인 List가 없는 상태입니다. 추가 후 진행하시기 바랍니다.', 'danger', 'N') ;
	            }

            },
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				CdRowNum = obj.dindex ;
	    	}
		},
	});

	af0401Flow.setEvents({
		body: {
    		//Row 변경시 이벤트
    		onRowChanged: function(obj){
    		    if(ds_AF0401Line.isUpdate()){
	        		if(!gf_ConfirmMsg("bqs.cfm.noSaveContinue")){
	        			return false;
	        		}
    		    }

				if (obj.dindex == -1) return ;
    			CdRowFlowNum = obj.dindex ;
    			cf_RetrieveAF0401Line();
        	}
		},
	});

	af0401Line.setEvents({
		body: {
			onRowChanged: function(rowId, status, e){
				CdRowLineNum = rowId.dindex ;
	    	}
		}
	});

}

/**
* @class Grid Attach File Popup Callback
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_gridFilePopCallback(ds_FileAttach){
	ds_AF0401List.set(ds_AF0401List.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
}

function f_orgPopCallback(ds_SelOrgList){
	var pos = ds_AF0401List.getPosition();
	ds_AF0401List.set(pos, "mngOrgCd", ds_SelOrgList.orgCd);
	ds_AF0401List.set(pos, "mngOrgNm", ds_SelOrgList.orgNm);
}

/**
* @class When Form Onload - Form Init
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
	gf_GetCommCds("APPR_DIV", ds_ApprDiv);

	cf_RetrieveAF0401Tree();
}

function cf_FlowTp(){
	if ($("input:radio[name=flowTp]:checked").val() == "U") {
		cf_RetrieveAF0401Flow("U");
	} else if($("input:radio[name=flowTp]:checked").val() == "D") {
		cf_RetrieveAF0401Flow("D");
	}
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveAF0401Tree(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={
		companyCd : gv_companyCd
	};

	gf_Transaction("RETRIEVE_AF_TP", "/pw/af/retrieveAF0401Tree.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveAF0401List(orgCd){
	var params = {
			orgCd : orgCd,
			companyCd : gv_companyCd,
			fUserId : $("#fUserId").val(),
			fUserNm : $("#fUserNm").val()
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_AF_LIST", "/pw/af/retrieveAF0401List.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveAF0401Flow(flowTp){

	var params = {
			flowTp : flowTp,
			companyCd : gv_companyCd,
			orgCd  : gv_orgCd,
			userId : gv_userId
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_AF_FLOW", "/pw/af/retrieveAF0401Flow.xpl", params, dataSets, "f_Callback", true);
}


function cf_RetrieveAF0401Line(flowNo){

	var params = {
			companyCd : gv_companyCd,
			flowNo : ds_AF0401Flow.get(CdRowFlowNum, "flowNo")
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_AF_LINE", "/pw/af/retrieveAF0401Line.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Menu for storing.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveAF0401(){
	if(!ds_AF0401Flow.isUpdate() && !ds_AF0401Line.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('af0401Flow')) {
		return false ;
	}

	f_SetSeq() ;

	var params = {
	};
	var dataSets = {
			ds_AF0401Flow : ds_AF0401Flow.getAllData("U"),
			ds_AF0401Line : ds_AF0401Line.getAllData("U")
	};

	gf_Transaction("SAVE_AF_FORM", "/pw/af/saveAF0401.xpl", params, dataSets, "f_Callback", true);
}

function f_SetSeq(){
	for(var i=0 ; i < ds_AF0401Line.size(); i++){
		row = i + 1 ;
		ds_AF0401Line.set(i, "seqNo", row);

		if (ds_AF0401Line.getStatus(i) == "NOMAL" ){
			ds_AF0401Line.setStatus(i, "UPDATE") ;
		}


	}
	return true;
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
	  	case "RETRIEVE_AF_TP" :
	  		ds_AF0401Tree.setAllData(resultData.ds_AF0401Tree);
	  		ds_AF0401List.clear();
	  		f_TreeRender(null);
			break;
	  	case "RETRIEVE_AF_LIST" :
	  		ds_AF0401List.setAllData(resultData.ds_AF0401List);
	  		gf_SetSort(af0401List) ;
	  		if (ds_AF0401List.size() > 0) {
	  			ds_AF0401List.setPosition(0);
	        }
			break;
	  	case "RETRIEVE_AF_FLOW" :
	  		ds_AF0401Flow.setAllData(resultData.ds_AF0401Flow);
	  		gf_SetSort(af0401Flow) ;
	  		if (ds_AF0401Flow.size() > 0) {
	  			ds_AF0401Flow.setPosition(0);
	        } else {
	        	ds_AF0401Line.clear();
	        }
			break;
	  	case "RETRIEVE_AF_LINE" :
	  		ds_AF0401Line.clear();
	  		ds_AF0401Line.setAllData(resultData.ds_AF0401Line);
	  		gf_SetSort(af0401Line) ;
	  		if (ds_AF0401Line.size() > 0) {
	  			ds_AF0401Line.setPosition(0);
	        }
			break;
	  	case "SAVE_AF_FORM" :
	  		ds_AF0401Flow.clear();
	  		ds_AF0401Line.clear();
	  		cf_RetrieveAF0401Flow($("input:radio[name=flowTp]:checked").val());

	  		//ds_AF0401Tree.setAllData(resultData.ds_AF0401Tree);
	  		//ds_AF0401List.clear();
	  		//f_TreeRender(selectNode);
			break;
	  	default :
	  		break;
	  }
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_TreeRender(oldNode){
	selectNode = oldNode;
	zNodes = [];
	$.each(ds_AF0401Tree.view(), function(i, row){
		zNodes.push(row.get());
	});

	var $eq0401Tree = $("#eq0401Tree");
	$eq0401Tree = $.fn.zTree.init($eq0401Tree, setting, zNodes);

	var treeObj = $.fn.zTree.getZTreeObj("eq0401Tree");
	var rootNode = treeObj.getNodeByParam("level", 0, null);
	treeObj.expandNode(rootNode, true, false, true);

	if(selectNode != null){
		selectNode = treeObj.getNodeByParam("menuId", selectNode.menuId, null);
		treeObj.selectNode(selectNode);
		cf_RetrieveAF0401List();
	}
}

/**
* @class Input Data Check gf_ValChk() 함수에서 호출함 / 필수및 길이 이외의 Valildation만 체크함
* @author
* @since
* @version 1.0
*/
function cf_dataCheck(){
	var msg = [] ;
//	var grdNm = [] ;
//	var k = 0 ;
//	var row = 0 ;
//	for(var i=0 ; i < ds_EQ0101List.size(); i++){
//		row = i + 1 ;
//		if(ds_EQ0101List.getStatus(i) == 'NORMAL'||ds_EQ0101List.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_EQ0101List.get(i, "eqNo"), "")){
//			msg[k] = '[설비리스트] 설비ID1는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		if(!gf_Validate("required", ds_EQ0101List.get(i, "eqNm"), "")){
//			msg[k] = '[설비리스트] 설비ID2는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		if(!gf_Validate("required", ds_EQ0101List.get(i, "eqDiv"), "")){
//			msg[k] = '[설비리스트] 설비ID3는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		k = k + i ;
//	}
	return msg ;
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
    if(ds_AF0401List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}