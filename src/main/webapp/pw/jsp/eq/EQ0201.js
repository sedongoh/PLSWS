
﻿﻿/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_EQ0201List = new DataSet(["companyCd", "clsRevNo", "prntClsCd", "prntClsNm", "clsCd", "clsNm", "oldClsCd", "eqCls", "mngOrgCd", "mngOrgNm", "plantCode", "factoryCode", "factoryCode"
								, "clsLvl", "eqClsDiv", "powerEfficient"]);

var ds_EQ0201Move = new DataSet(["companyCd", "clsCd", "prntClsCd", "revNo"]);

var ds_EQ0202MList = new DataSet(["companyCd", "clsRevNo", "clsRevStartYmd", "clsRevSts", "clsRevStsNm", "fstRegUserId", "fstRegDt", "eqCls"]);
var ds_EQ0202RList = new DataSet(["companyCd", "clsRevNo", "eqCls", "clsCd", "clsNm", "prntClsCd", "prntClsNm", "oldClsCd", "mngOrgCd", "mngOrgNm", "plantCode", "factoryCode"
								, "clsLvl", "eqClsDiv", "powerEfficient"]);

/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);
var ds_EqClsDiv = new DataSet(["code", "value"]);
var ds_PlantCode = new DataSet([ "code", "value" ]); // 사업부코드

var ds_EQ0201PrcsTree = new DataSet(["clsCd", "prntClsCd", "prntClsNm", "clsCdNm", "clsCapNm", "clsNm", "mngOrgCd", "mngOrgNm", "plantCode", "factoryCode"
									, "clsLvl", "eqClsDiv", "powerEfficient"]);
var ds_EQ0201TpTree = new DataSet(["clsCd", "prntClsCd", "prntClsNm", "clsCdNm", "clsCapNm", "clsNm", "mngOrgCd", "mngOrgNm", "plantCode", "factoryCode"
									, "clsLvl", "eqClsDiv", "powerEfficient"]);
var ds_EQ0201LocTree = new DataSet(["clsCd", "prntClsCd", "prntClsNm", "clsCdNm", "clsCapNm", "clsNm", "mngOrgCd", "mngOrgNm", "plantCode", "factoryCode"
									, "clsLvl", "eqClsDiv", "powerEfficient"]);

var eq0202mRow = 0 ;
var v_clsRevNo = "";
var CdRowNum = 0 ;
var clsCd = "";
var clsNm = "";
var prntClsCd = "";
var updateYn = "N";
var v_GetPisition = 0; ;
var v_EQ0201MPos = 0; ;
var createRev = "";
var createClsCd = "";

/*Selector box to be used for grid system list, a list of Local */
var eqClsDiv = "EQ_PRCS";
var zNodes = [];	//트리를 형성할 배열
var selectNode = null;
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수
var TREECOLOR = "#FF0000" ;
var TREECOLORORG = "#0000FF" ;

var setting = {
    view: {
        dblClickExpand: false,
        showLine: true,
        selectedMulti: false,
        expandSpeed : "fast"
    },
    data: {
		simpleData: {
			enable:true,
			idKey: "clsCd",
			pIdKey: "prntClsCd",
			rootPId: ""
		},
		key: {
			name: "clsCdNm"
		}
    },
    edit: {
        enable: true,
        showRemoveBtn: false,
        showRenameBtn: false,
        drag: {
            isCopy: false,
            isMove: true,
            prev: true,
            next: true,
            inner: true
        }
    },
    callback: {
    	// tree click 이벤트
		beforeClick: function(evt, treeId, treeNode, clickFlag) {
			clsCd = treeId.clsCd;
			clsNm = treeId.clsNm;

			cf_RetrieveEQ0201List() ;
		},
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

	//Eq list Grid
	eq0202MList = new ax5.ui.grid({
        target: $('#eq0202MList'),
        columns: [{}]
	});

	eq0202MList = eval(gf_EnvGrid(eq0202MList)) ;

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
	ds_EQ0202MList.bind(eq0202MList);


	ds_EqClsDiv.bind($("#eqClsDiv")[0], {val: "code", text: "value"});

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
		cf_RetrieveEQ0201List();
	});

	/* Menu for storing. */
	$("#eq0201Save").click(function(){
		if(eqClsDiv == "EQ_TP") {
			ds_EQ0201List.saveRow();
			cf_SaveEqTp();
		} else if(ds_EQ0202MList.get(eq0202mRow,'clsRevSts') == '10') {
			if(updateYn == "N") {
				var msg = '[수정 할 수 없는 분류레벨입니다.]' ;
				gf_AlertMsg(msg) ;
				return false ;
			} else {
				ds_EQ0201List.saveRow();
				cf_SaveEQ0201();
			}
		} else {
			var msg = '저장불가 - '  + '완료된 리비전 입니다.[Revision No : ' + ds_EQ0202MList.get(eq0202mRow,"clsRevNo") + ']' ;
			gf_AlertMsg(msg) ;
		}


	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){
		if( clsCd.split(",").length > 1 ) {
			gf_ToastMsg('1개의 노드만 선택하세요.', 'danger', 'N') ;
		} else {
			if(eqClsDiv == "EQ_TP") {
				gf_AlertMsg("설비종류는 수정할수 없습니다.");
				return;
			} else {
				if(clsCd != ""){
					var row = gf_DataSetAddRow(ds_EQ0201List) ;
					var fv_GvSingleData = gf_GetDBSequence("CLS_CD_SEQ_01");
					ds_EQ0201List.set(row, "prntClsCd", clsCd);
					ds_EQ0201List.set(row, "prntClsNm", clsNm);
					ds_EQ0201List.set(row, "plantCode", gv_plantCd);
					ds_EQ0201List.set(row, "factoryCode", gv_factoryCd);
				} else {
					gf_AlertMsg("좌측 트리에서 분류를 선택하세요.");
					return;
				}

				if(eqClsDiv == "EQ_PRCS") {
					ds_EQ0201List.set(row, "eqCls", "EQ_PRCS");
					ds_EQ0201List.set(row, "clsCd", "EF"+fv_GvSingleData);
				} else if(eqClsDiv == "EQ_LOC") {
					ds_EQ0201List.set(row, "eqCls", "EQ_LOC");
					ds_EQ0201List.set(row, "clsCd", "EL"+fv_GvSingleData);
				}
				ds_EQ0201List.set(row, "companyCd", gv_companyCd);
				ds_EQ0201List.set(row, "plantCode", gv_plantCd);
				ds_EQ0201List.set(row, "factoryCode", gv_factoryCd);
				ds_EQ0201List.set(row, "clsRevNo", v_clsRevNo);
			}
		}

	});

	$("#eq0201Rev").click(function(){
		if(eqClsDiv == "EQ_TP") {
			gf_AlertMsg("설비종류는 수정할수 없습니다.");
			return;
		} else {
			createRev = "Y";
			cf_RetrieveEQ0202MList();
		}

	});
	/* Revision 결재 버튼 */
	$("#eq0201Appr").click(function(){
		event.preventDefault();
		var ds_ReqList = new DataSet(["companyCd", "apprNo", "apprSts", "title", "appYmd", "appUser", "apprTp", "dutyNo", "cmmnt", "userId", "orgCd", "eqCls"]);
		ds_ReqList.clearData() ;
		var row = ds_EQ0202MList.getPosition();

    	if( ds_EQ0202MList.getAllData().length === 0  ){
    		gf_ToastMsg('결재할 리비전이 없습니다.') ;
    	} else {
    		var msg = "";
			if(ds_EQ0202MList.get(row,"clsRevSts") == "20" || ds_EQ0202MList.get(row,"clsRevSts") == "30") {
				msg = msg + '결재요청불가 - '  + '완료된 리비전 입니다.[Revision No : ' + ds_EQ0202MList.get(row,"clsRevNo") + ']' ;
				gf_AlertMsg(msg);
	    		return false ;
			}

			dutyNo = ds_EQ0202MList.get(row,"clsRevNo") ;
			apprTp = "CLS" ;
			title =  ds_EQ0202MList.get(row,"clsRevNo") + " 설비분류 리비전 결재입니다."
			cmmnt = ''

			var apprRow = gf_DataSetAddRow(ds_ReqList) ;

			ds_ReqList.set(apprRow, "companyCd", gv_companyCd);			//회사코드
			ds_ReqList.set(apprRow, "apprNo", "");			//결재번호
			ds_ReqList.set(apprRow, "apprSts", "APP01");	//결재상태
			ds_ReqList.set(apprRow, "title", title);		//제목
			ds_ReqList.set(apprRow, "appYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));		//결재일자
			ds_ReqList.set(apprRow, "apprTp", apprTp);
			ds_ReqList.set(apprRow, "appUser", gv_userNm);		//기안자
			ds_ReqList.set(apprRow, "dutyNo", dutyNo);		//문서번호
			ds_ReqList.set(apprRow, "userId", gv_userId);
			ds_ReqList.set(apprRow, "orgCd", gv_orgCd);
			ds_ReqList.set(apprRow, "cmmnt", cmmnt);
			ds_ReqList.set(apprRow, "eqCls", ds_EQ0202MList.get(row,"eqCls"));


	        datas = ds_ReqList.getAllData() ;
			var newWin = gf_PostOpen("/pw/jsp/common/popup/afReqPop.jsp", "afReqPop", "toolbar=no,scrollbars=no,width=900,height=940", datas, false     , true  , function(data){
     		      gf_ToastMsg("결재요청이 완료되었습니다.", 'primary', 'N') ;
    		});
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
		f_treeExpand(treeName) ;
	});


	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {		//공정 Tree
			eqClsDiv = "EQ_PRCS" ;
			treeName = 'prcsTree' ;
			$(".inputEdit").removeAttr('disabled');
			$("#powerEfficient").attr("disabled", true);
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP" ;
			treeName = 'tpTree' ;
			$(".inputEdit").attr("disabled", true);
			$("#powerEfficient").removeAttr('disabled');
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC" ;
			treeName = 'locTree' ;
			$(".inputEdit").removeAttr('disabled');
			$("#powerEfficient").attr("disabled", true);
		}

		cf_RetrieveEQ0202MList() ;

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
            },
            //Row 변경시 이벤트
			onRowChanged: function(obj){
				CdRowNum = obj.dindex ;
				if(eqClsDiv == "EQ_PRCS") {
					if(obj.list[obj.dindex].clsLvl > 2 || obj.list[obj.dindex].clsLvl == "") {
						updateYn = "Y";
					} else {
						updateYn = "N";
					}
				} else if(eqClsDiv == "EQ_TP") {
					updateYn = "N";
				} else if(eqClsDiv == "EQ_LOC") {
					updateYn = "Y";
//					if(obj.item.clsLvl > 8 || obj.item.clsLvl == "") {
//						updateYn = "Y";
//					} else {
//						updateYn = "N";
//					}
				}
	    	}
		}

	});

	eq0202MList.setEvents({
		body: {
			onExtendClick : function(obj){
            },
            //Row 변경시 이벤트
			onRowChanged: function(obj){
				ds_EQ0201List.clear();
	  			ds_EQ0202RList.clear();
				eq0202mRow = obj.dindex ;
				v_clsRevNo = ds_EQ0202MList.get(eq0202mRow,"clsRevNo") ;

				if(obj.item.clsRevSts == "10") {
					$(".editInput").removeAttr("disabled");
					$("#btnOrgPop, #addRowSave, #delRowSave, #cancelBtnSave").attr("disabled",false);
				} else {
					$(".editInput").attr("disabled",true);
					$("#btnOrgPop, #addRowSave, #delRowSave, #cancelBtnSave").attr("disabled",true);
				}

				//if(ds_EQ0202MList.get(eq0202mRow,"clsRevSts") == '30') {
				//	$("#btnOrgPop").hide() ;
				//} else {
				//	if(ds_EQ0202MList.get(eq0202mRow,"eqCls") == 'EQ_TP') {
				//		$("#btnOrgPop").hide() ;
				//	} else {
				//		$("#btnOrgPop").show() ;
				//	}
				//}

				if (obj.dindex == -1) return ;
				if(treeName == "prcsTree") {
					cf_RetrievePrcsTree() ;
				} else if(treeName == "tpTree") {
					cf_RetrieveTpTree() ;
				} else if(treeName == "locTree") {
					cf_RetrieveLocTree() ;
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

	$("#btnOrgPop").click(function(){
		if(eqClsDiv == "EQ_TP" ) {
			gf_AlertMsg("설비종류는 수정할수 없습니다.");
			return false;
		}
		if (ds_EQ0201List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}

		if(ds_EQ0201List.getAllData().length != 0) {
			var pos = ds_EQ0201List.getPosition();
			if(pos < 0)
				return;

			var datas = {
				orgCd : ds_EQ0201List.get(pos, "mngOrgCd"),
				orgNm : ds_EQ0201List.get(pos, "mngOrgNm")
			};

			var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
				ds_EQ0201List.set(pos, "mngOrgCd", data["orgCd"]);
				ds_EQ0201List.set(pos, "mngOrgNm", data["orgNm"]);
			});
		}
	});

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


	// 설비분류구분 공통코드
	gf_GetCommCds("EQ_CLS_DIV",  ds_EqClsDiv, function(){
		ds_EqClsDiv.insert(0, {
			   code: "",
			   value : ""
	    });
	});
	gf_GetCommCds("PLANT_CODE",  ds_PlantCode, function(){
		ds_PlantCode.insert(0, {
			code: "",
			value : ""
		});
	});
	$("#btnOrgPop, #addRowSave, #delRowSave, #cancelBtnSave").attr("disabled",true);

	cf_RetrieveEQ0202MList() ;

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
function cf_RetrieveEQ0201List(){
	if (clsCd == ''){
		clsCd = '!';
	}

	if( $("#fclsCd").val() == '' && $("#fclsNm").val() == '' && clsCd == '') {
		ds_EQ0201List.clear();
		return false;
	}

	var params = {
			companyCd : gv_companyCd,
			clsCd : clsCd,						//Tree 체크했을떄의 설비번호들
			filterClsCd : $("#fclsCd").val(),
			clsNm : $("#fclsNm").val(),
			eqClsDiv : eqClsDiv,
			clsRevNo : v_clsRevNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/eq/retrieveEQ0201List.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveEQ0202MList(){

	var params = {
		eqClsDiv : eqClsDiv
		,companyCd : gv_companyCd
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ0202M_LIST", "/pw/eq/retrieveEQ0202MList.xpl", params, dataSets, "f_Callback", true);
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
		clsRevNo : v_clsRevNo
	};
	var dataSets = {
			ds_EQ0201List : ds_EQ0201List.getAllData("U")
	};

	v_GetPisition = ds_EQ0202MList.getPosition() ;
	if(ds_EQ0201List.size() > 0 ) {
		createClsCd = ds_EQ0201List.get(CdRowNum, "clsCd");
	}

	gf_Transaction("SAVE_EQ_FORM", "/pw/eq/saveEQ0201.xpl", params, dataSets, "f_Callback", true);
}

function cf_SaveEqTp(){
	if(!ds_EQ0201List.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}

	if (!gf_ValChk('eq0201List')) {
		return false ;
	}

	var params = {
	};
	var dataSets = {
			ds_EQ0201List : ds_EQ0201List.getAllData("U")
	};

	v_EQ0201MPos = ds_EQ0201List.getPosition() ;
	gf_Transaction("SAVE_POWER_EFFICIENT", "/pw/eq/savePowerEfficient.xpl", params, dataSets, "f_Callback", true);
}


function cf_InsertEQ0202(){
	var params = {
		  eqClsDiv : eqClsDiv
		, companyCd : gv_companyCd
		, clsRevNo : v_clsRevNo
	};
	var dataSets = {
	};

	gf_Transaction("SAVE_EQ0202_FORM", "/pw/eq/insertEQ0202.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_PRCS_TREE":
			ds_EQ0201PrcsTree.setAllData(resultData.ds_EQ0201PrcsTree);
			f_TreeRender(null,treeName) ;
			if(createClsCd != "") {
				$("#findTreeName").val(createClsCd);
				var params = {
					  treeName : treeName
	                , findTreeName: $("#findTreeName").val()
				}

				findTreeNode(params) ;
			}
			break;
	  	case "RETRIEVE_TP_TREE":
			ds_EQ0201TpTree.setAllData(resultData.ds_EQ0201TpTree);
			f_TreeRender(null,treeName) ;
			if(createClsCd != "") {
				$("#findTreeName").val(createClsCd);
				var params = {
					  treeName : treeName
	                , findTreeName: $("#findTreeName").val()
				}

				findTreeNode(params) ;
			}
			break;
	  	case "RETRIEVE_LOC_TREE":
			ds_EQ0201LocTree.setAllData(resultData.ds_EQ0201LocTree);
			f_TreeRender(null,treeName) ;
			if(createClsCd != "") {
				$("#findTreeName").val(createClsCd);
				var params = {
					  treeName : treeName
	                , findTreeName: $("#findTreeName").val()
				}

				findTreeNode(params) ;
			}
			break;
	  	case "RETRIEVE_EQ_LIST" :
	  		ds_EQ0201List.setAllData(resultData.ds_EQ0201List);
	  		gf_SetSort(eq0201List) ;
	  		if (ds_EQ0201List.size() > 0) {
	  			ds_EQ0201List.setPosition(v_EQ0201MPos);
	        }
			break;

	  	case "RETRIEVE_EQ0202M_LIST" :
	  		ds_EQ0202MList.setAllData(resultData.ds_EQ0202MList);
	  		if(createRev == "Y") {
	  			var createYn = "Y";
				for(var i = 0; i < ds_EQ0202MList.size(); i++ ) {
					if(	ds_EQ0202MList.get(i, "clsRevSts") == "10") {
						createYn = "N";
						gf_AlertMsg('bqs.cfm.alreadyCreateData',[gf_FindLang('Revision')]);
						break;
					}
				}
				if(createYn == "Y") {
					cf_InsertEQ0202();
				}
				createRev = "";
	  		} else {
		  		if (ds_EQ0202MList.size() > 0) {
		  			ds_EQ0202MList.setPosition(v_GetPisition);
		        }
	  		}

			break;
	  	case "SAVE_EQ_FORM" :
	  		ds_EQ0201List.apply();
	  		cf_RetrieveEQ0202MList() ;
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	case "SAVE_EQ0202_FORM" :
	  		cf_RetrieveEQ0202MList() ;
		    gf_ToastMsg('bqs.suc.successCreate', 'primary', 'N') ;
			break;
	  	case "SAVE_POWER_EFFICIENT" :
	  		cf_RetrieveEQ0201List() ;
		    gf_ToastMsg('bqs.suc.successCreate', 'primary', 'N') ;
			break;
	  	case "SAVE_EQ_TREE" :
	  	    clsCd = createClsCd;
	  		cf_RetrieveEQ0201List() ;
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

function cf_RetrievePrcsTree(){
	var params = {
	                treeOrgCd : gv_treeOrgCd
    		      , companyCd : gv_companyCd
    		      , clsRevNo : v_clsRevNo
    		      , eqClsDiv : eqClsDiv
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PRCS_TREE", "/pw/eq/retrieveEQ0201PrcsTree.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveTpTree(){
	var params = {
	                treeOrgCd : "10000002"
	              , companyCd : gv_companyCd
	              , clsRevNo : v_clsRevNo
	              , eqClsDiv : eqClsDiv
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_TP_TREE", "/pw/eq/retrieveEQ0201TpTree.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveLocTree(){
	var params = {
	                treeOrgCd : "EL00004239"
	              , companyCd : gv_companyCd
	              , clsRevNo : v_clsRevNo
	              , eqClsDiv : eqClsDiv
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_LOC_TREE", "/pw/eq/retrieveEQ0201LocTree.xpl", params, dataSets, "f_Callback", true);
}




function f_TreeRender(oldNode,treeName){
	selectNode = oldNode;
	zNodes = [];
	var treeView;
	var treeDepth;
	if(treeName == "prcsTree") {
		treeView = ds_EQ0201PrcsTree.view() ;
		treeDepth = 1 ;
	} else if(treeName == "tpTree") {
		treeView = ds_EQ0201TpTree.view() ;
		treeDepth = 0 ;
	} else if(treeName == "locTree") {
		treeView = ds_EQ0201LocTree.view() ;
		treeDepth = 3;
	}

	$.each(treeView, function(i, row){
	   zNodes.push(row.get());
    });

	var $eqNoTree = $("#"+treeName+"") ;

	$eqNoTree = $.fn.zTree.init($eqNoTree, setting, zNodes);

	var treeObj = $.fn.zTree.getZTreeObj(treeName);
	var rootNode = treeObj.getNodeByParam("level", treeDepth, null);
	treeObj.expandNode(rootNode, true, false, true);

	if(selectNode != null){
		selectNode = treeObj.getNodeByParam("clsCd", selectNode.clsCd, null);
		treeObj.selectNode(selectNode);
	}
}



//Find Node
function findTreeNode(params) {
	treeObj = $.fn.zTree.getZTreeObj(treeName);
	findTreeName = $("#findTreeName").val() ;
	var nodeList = [] ;
	nodeList = treeObj.getNodesByParamFuzzy("clsCapNm", findTreeName);
	if(nodeList.length == 0) {
		gf_ToastMsg('설비 찾기에 실패 하였습니다.', 'danger', 'N') ;
		return ;
	} else if(params.findTreeName == "") {
		gf_ToastMsg('설비명 또는 설비코드를 입력하세요', 'danger', 'N') ;
		return ;
	} else {
		treeObj.selectNode(nodeList[0]);
  		treeObj.setting.view.fontCss["color"] = TREECOLORORG ;
  		treeObj.updateNode(nodeList[0]);
  		treeObj.setting.view.fontCss["color"] = "" ;
	}

	return nodeList ;
}

//Find Next Node
function findTreeNodeNext(treeName, nodeList, indx) {

	if(typeof(nodeList) == "undefined") {
		gf_ToastMsg('설비를 찾으신후 작업 하십시요.', 'danger', 'N') ;
		return ;
	} else {
		findIndx = indx ;
		treeObj.selectNode(nodeList[findIndx]);
  		treeObj.setting.view.fontCss["color"] = TREECOLORORG ;
  		treeObj.updateNode(nodeList[findIndx]);
  		treeObj.setting.view.fontCss["color"] = "" ;
	}
}

function f_apprCallBack() {
	cf_RetrieveEQ0202MList();
	gf_ToastMsg("결재요청이 완료되었습니다.", 'primary', 'N');
}

function f_treeExpand(treeName) {
	if ($("#treeExpand").text() == '펼치기') {
		$("#treeExpand").text('접기') ;
		treeObj = $.fn.zTree.getZTreeObj(treeName);
		rootNode = treeObj.getNodeByParam("level", 0, null);
		treeObj.expandAll(true);
	} else if ($("#treeExpand").text() == '접기') {
		$("#treeExpand").text('펼치기') ;
		treeObj = $.fn.zTree.getZTreeObj(treeName);
		rootNode = treeObj.getNodeByParam("level", 2, null);
		treeObj.expandAll(false);
		treeObj.expandNode(rootNode, true, false, true);
	} else if ($("#treeExpand").find('svg').attr('class') == 'svg-inline--fa fa-plus-square fa-w-14') {
		$("#treeExpand").find('svg').attr('class','far fa-minus-square') ;
		treeObj = $.fn.zTree.getZTreeObj(treeName);
		rootNode = treeObj.getNodeByParam("level", 0, null);
		treeObj.expandAll(true);
	} else if ($("#treeExpand").find('svg').prevObject.children().attr('class') == 'far fa-plus-square') {
		$("#treeExpand").find('svg').prevObject.children().attr('class', 'far fa-minus-square') ;
		treeObj = $.fn.zTree.getZTreeObj(treeName);
		rootNode = treeObj.getNodeByParam("level", 0, null);
		treeObj.expandAll(true);

	} else if ($("#treeExpand").find('svg').prevObject.children().attr('class') == 'far fa-minus-square') {
		$("#treeExpand").find('svg').prevObject.children().attr('class', 'far fa-plus-square') ;
		treeObj = $.fn.zTree.getZTreeObj(treeName);
		rootNode = treeObj.getNodeByParam("level", 0, null);
		treeObj.expandAll(false);
		treeObj.expandNode(rootNode, true, false, true);

	} else {
		$("#treeExpand").find('svg').attr('class','far fa-plus-square') ;
		treeObj = $.fn.zTree.getZTreeObj(treeName);
		rootNode = treeObj.getNodeByParam("level", 0, null);
		treeObj.expandAll(false);
		treeObj.expandNode(rootNode, true, false, true);
	}
}