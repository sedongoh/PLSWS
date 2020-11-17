﻿/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
/*
var ds_EQ0401List = new DataSet(["prntClsCd", "prntClsNm", "clsCd", "clsNm", "oldClsCd", "eqCls"]);
var ds_EQ0401PrcsList = new DataSet(["prntClsCd", "prntClsNm", "clsCd", "clsNm", "oldClsCd", "eqCls"]);
var ds_EQ0401TpList = new DataSet(["prntClsCd", "prntClsNm", "clsCd", "clsNm", "oldClsCd", "eqCls"]);
var ds_EQ0401LocList = new DataSet(["prntClsCd", "prntClsNm", "clsCd", "clsNm", "oldClsCd", "eqCls"]);
*/

var ds_EQ0401List = new DataSet(["revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
                                 , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","constVndr","instYmd","cmmnt","eqPrcsNm","eqTp", "funcLoc", "tagNo", "eqLoc", "eqLocNm", "prntEqNo"]);
var ds_EQ0401PrcsList = new DataSet(["revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
                                 , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","constVndr","instYmd","cmmnt","eqPrcsNm","eqTp", "funcLoc", "tagNo", "eqLoc", "eqLocNm", "prntEqNo"]);
var ds_EQ0401TpList = new DataSet(["revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
                                 , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","constVndr","instYmd","cmmnt","eqPrcsNm","eqTp", "funcLoc", "tagNo", "eqLoc", "eqLocNm", "prntEqNo"]);
var ds_EQ0401LocList = new DataSet(["revNo", "itemNo", "eqNm", "eqSts", "eqPrcs", "eqTpNm", "eqGrd", "eqDiv", "mnfctrVndr", "fileAtchId"
                                 , "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","constVndr","instYmd","cmmnt","eqPrcsNm","eqTp", "funcLoc", "tagNo", "eqLoc", "eqLocNm", "prntEqNo"]);

var ds_EQ0401Move = new DataSet(["revNo", "revVer", "clsCd", "oldPrntClsCd", "prntClsCd", "prntEqNo", "eqCls", "eqDiv" ]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);

var ds_eqStsCdDs = new DataSet(["code", "value"]);
var ds_eqStsCdMDs = new DataSet(["code", "value"]);
var ds_eqGrdCdDs = new DataSet(["code", "value"]);
var ds_eqDivCdDs = new DataSet(["code", "value"]);
var ds_eqClsCdDs = new DataSet(["code", "value"]);
var ds_ChkTp = new DataSet(["code", "value"]);

/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var v_EqNo = "";
var v_ChkNo = "";

var CdRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var eqClsDiv = "EQ_PRCS";
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수

var newDate = new Date();
var picker = new ax5.ui.picker();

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
	eq0401List = new ax5.ui.grid({
        target: $('#eq0401List'),
        columns: [
                  {key: "prntClsCd", label: "상위코드", width: 80, align: "center", editor: {type: "text"}, sortable:true}
        ]
	});

	eq0401List = eval(gf_EnvGrid(eq0401List)) ;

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
	ds_EQ0401List.bind(eq0401List);
	ds_EQ0401List.bind(eq0401Form);

	ds_eqStsCdDs.bind($("#eqSts")[0], {val: "code", text: "value"});
	ds_eqGrdCdDs.bind($("#eqGrd")[0], {val: "code", text: "value"});
	ds_eqStsCdMDs.bind($("#filterEqStsS")[0], {val: "code", text: "value"});
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author pochul2423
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
    		$("#eq0401Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#eq0401Retrieve").click(function(){
		cf_RetrieveEQ0401List();
	});

	/* Menu for storing. */
	$("#eq0401Save").click(function(){
		cf_SaveEQ0401Move();
	});

	$("#eq0401Revision").click(function(){
		//alert("리비전 팝업");

		event.preventDefault();
		var datas = {
			revNo : gv_revNo
		};

		var newWin = gf_PostOpen("/pw/jsp/common/popup/revisionPop.jsp", "revisionPop", "toolbar=no,scrollbars=no,width=940,height=300", datas, false, true, function(data){
			//$("#forgCd").val(data["orgCd"]);
        	//$("#forgCdDesc").val(data["orgNm"]);
		});



		//cf_CreateEQ0401Revion();
	});

	/* To undo the work of the Menu. */
	$("#eq0401Init").click(function(){
		if(!gf_ConfirmMsg("지금까지 작업한 내용을 초기화 하시겠습니까?" + "  '예' 클릭시 초기화 됩니다.")){
			return false;
		}

		ds_EQ0401Move.clear();
		cf_RetrieveEQ0401Tree() ;
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});


	$("#btnOrgPop").click(function(){
		var pos = ds_EQ0401List.getPosition();
		if(pos < 0)
			return;

		var param = {
			  orgCd : ds_EQ0401List.get(pos, "mngOrgCd")
			, orgNm : ds_EQ0401List.get(pos, "mngOrgNm")
		};
		gf_CommOrgPop(true, true, param, "f_orgPopCallback");
	});

	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {		//공정 Tree
			eqClsDiv = "EQ_PRCS";
			ds_EQ0401List.setAllData(ds_EQ0401PrcsList.getAllData());
			ds_EQ0401List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_EQ0401List.setAllData(ds_EQ0401TpList.getAllData());
			ds_EQ0401List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_EQ0401List.setAllData(ds_EQ0401LocList.getAllData());
			ds_EQ0401List.setPosition(CdRowNumLoc);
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

		eq0401List.repaint();
	});


	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		eq0401List.repaint();
	});

	//설비 그리드 이벤트
	eq0401List.setEvents({
		body: {
			onExtendClick : function(obj){
            	 if(obj.key == "fileAtchId") {	//첨부파일
	   					var param = {
	  	   						fileAttach : obj.item.fileAtchId
	  	   						, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
	  	   					};
	  	   					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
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
					} else if(eqClsDiv == "EQ_MY") {
						if(CdRowNumMy > -1) {
							obj.dindex = CdRowNumMy ;
						}
					}
				}

				CdRowNum = obj.dindex ;
				v_EqNo = obj.list[obj.dindex].eqNo;
				parent.gv_eqNo = obj.list[obj.dindex].eqNo ;	//전역변수에 설비번호 넣기
				if(eqClsDiv == "EQ_PRCS") {
					CdRowNumPrcs = CdRowNum ;
				} else if(eqClsDiv == "EQ_TP") {
					CdRowNumTp = CdRowNum ;
				} else if(eqClsDiv == "EQ_LOC") {
					CdRowNumLoc = CdRowNum ;
				} else if(eqClsDiv == "EQ_MY") {
					CdRowNumMy = CdRowNum ;
				}

				if(v_EqNo != '') {
					$("#eqNo").attr("disabled","disabled");
					$("#eqDiv").attr("disabled","disabled");
				} else {
					$("#eqNo").removeAttr("disabled");
					$("#eqDiv").removeAttr("disabled");
				}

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
	ds_EQ0401List.set(ds_EQ0401List.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
}

function f_orgPopCallback(ds_SelOrgList){
	var pos = ds_EQ0401List.getPosition();
	ds_EQ0401List.set(pos, "mngOrgCd", ds_SelOrgList.orgCd);
	ds_EQ0401List.set(pos, "mngOrgNm", ds_SelOrgList.orgNm);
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

	ds_PrcsTree = parent.gds_PrcsTreeM
	ds_TpTree = parent.gds_TpTreeM
	ds_LocTree = parent.gds_LocTreeM

	gf_GetCommCds("EQ_STS",  ds_eqStsCdMDs);
	gf_GetCommCds("EQ_STS",  ds_eqStsCdDs, function(){
		ds_eqStsCdDs.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("EQ_GRD",  ds_eqGrdCdDs, function(){
		ds_eqGrdCdDs.insert(0, {
			code: "",
			value : ""
		});
	});

	$("#filterEqStsS").multipleSelect({width: 350});
	$('.ms-parent').width('100%');

	cf_RetrieveEQ0401Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

	$('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');

}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveEQ0401Tree(){
	ds_EQ0401List.clear();

	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_EQ0401List
	                , funcName : cf_RetrieveEQ0401List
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
function cf_RetrieveEQ0401List(){
	if (clsCd == 'N') return ;

	if(clsCd == '' && clsCdOne == '') {
		ds_EQ0401List.clearData();
		return false;
	}
	var filterEqSts = gf_MultiSelectParam($("#filterEqStsS").val());

	var params = {
			revNo : gv_revNo,
			eqNo : clsCd,					//Tree에서 선택한 설비번호
			eqCls : eqCls,
			eqNoS : $("#eqNoS").val(),		//조건에서 작성한 설비번호
			eqNmS : $("#eqNmS").val(),
			userId : gv_userId,
			filterEqSts :filterEqSts
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/eq/retrieveEQ0101List.xpl", params, dataSets, "f_Callback", true);
}

function cf_SaveEQ0401Move(){
	if(!ds_EQ0401Move.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	var params ={

	};

	var dataSets = {
			ds_EQ0401Move : ds_EQ0401Move.getAllData("U")
	};

	console.log(dataSets);

	gf_Transaction("SAVE_EQ_REVISON", "/pw/eq/saveEQ0401Move.xpl", params, dataSets, "f_Callback", true);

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
	  		ds_EQ0401List.clear() ;
	  		ds_EQ0401List.setAllData(resultData.ds_EQ0101List);

	  		if(eqClsDiv == "EQ_PRCS") {
	  			ds_EQ0401PrcsList.setAllData(resultData.ds_EQ0401List);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_EQ0401TpList.setAllData(resultData.ds_EQ0401List);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_EQ0401LocList.setAllData(resultData.ds_EQ0401List);
	  		}

	  		if (ds_EQ0401List.size() > 0) {
	  			ds_EQ0401List.setPosition(0);
	        }
			break;
	  	case "SAVE_EQ_REVISON" :
	  		ds_EQ0401Move.clear();
	  		gf_GetTreeData() ;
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
    if(ds_EQ0401List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}