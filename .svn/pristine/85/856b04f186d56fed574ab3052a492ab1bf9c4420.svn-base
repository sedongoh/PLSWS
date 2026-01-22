﻿var ds_IN0901List = new DataSet([ "chkNo", "chkNm", "eqNo", "eqNm", "useAmt", "unitCd", "unitNm", "unitCdDesc", "orgCd", "orgCdDesc",  "cmmnt", "eqNo", "grpYn", "eqSts", "chkDiv", "chkDivNm"]);

var ds_IN0901PrcsList = new DataSet([ "chkNo", "chkNm", "eqNo", "eqNm", "useAmt", "unitCd", "unitNm", "unitCdDesc", "orgCd", "orgCdDesc",  "cmmnt", "eqNo", "grpYn", "eqSts", "chkDiv", "chkDivNm"]);
﻿var ds_IN0901TpList = new DataSet([ "chkNo", "chkNm", "eqNo", "eqNm", "useAmt", "unitCd", "unitNm", "unitCdDesc", "orgCd", "orgCdDesc",  "cmmnt", "eqNo", "grpYn", "eqSts", "chkDiv", "chkDivNm"]);
﻿var ds_IN0901LocList = new DataSet([ "chkNo", "chkNm", "eqNo", "eqNm", "useAmt", "unitCd", "unitNm", "unitCdDesc", "orgCd", "orgCdDesc",  "cmmnt", "eqNo", "grpYn", "eqSts", "chkDiv", "chkDivNm"]);
var ds_IN0901MyList = new DataSet([ "chkNo", "chkNm", "eqNo", "eqNm", "useAmt", "unitCd", "unitNm", "unitCdDesc", "orgCd", "orgCdDesc",  "cmmnt", "eqNo", "grpYn", "eqSts", "chkDiv", "chkDivNm"]);

var ds_IN0901Sub01List = new DataSet([ "chkNo", "chkNm", "useAmt", "unitCd", "unitNm", "eqNo"]);
var ds_IN0901Sub02List = new DataSet([ "useYmd", "useAmt", "woSum", "totSum", "chkSchdNo", "ubmNo", "chkNo"]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

var gv_chkNo = "";

//전역변수 선언
var v_eqNo   = "";
var v_unitCd = "";

var v_grpYn  = "";
var v_chkNo   = "";

var CdRowNum = 0 ;
/*Selector box to be used for grid system list, a list of Local */
var v_ExCol = 'P';
var rowIndex = 0, colIndex = 0;

var CdRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var CdRowNumMy = -1 ;
var eqClsDiv = "EQ_PRCS";	// 화면 시작 시 먼저 열리는 탭 종류
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수

var newDate = new Date();
var picker = new ax5.ui.picker();

/**
 * @class After completion of the loading screen, perform the initial work
 *        required. 1. Parameter Init 2. Component Init 3. Event Listener Init
 *        4. Program Inside Form Object Init 5. MultiLanguage
 * @author jason Park
 * @since 2017-02-27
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
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitParam() {
}

/**
 * @class When Form Onload - Component Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_SetComponents() {
	//점검마스터 작성
	in0901List = new ax5.ui.grid({
		target : $('#in0901List'),
		fixedWidth: false,
		columns : [ ]});
	in0901List = eval(gf_EnvGrid(in0901List)) ;

	in0901Sub01List = new ax5.ui.grid({
		target : $('#in0901Sub01List'),
		fixedWidth: false,
		columns : [ ]});
	in0901Sub01List = eval(gf_EnvGrid(in0901Sub01List)) ;

	in0901Sub02List = new ax5.ui.grid({
		target : $('#in0901Sub02List'),
		fixedWidth: false,
		columns : [ ]});
	in0901Sub02List = eval(gf_EnvGrid(in0901Sub02List)) ;


	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date
	picker.bind({target: $('[data-ax5picker="basic2"]'), direction: "top", content: {type: 'date'}}); // Multi date

	$("#treeTabs").tabs({
		active : 0
	});
}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_IN0901List.bind(in0901List);

	ds_IN0901Sub01List.bind(in0901Sub01List);
	ds_IN0901Sub02List.bind(in0901Sub02List);
}

/**
 * @class When Form Onload - Element/Component Event Init.
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetEventListener() {
	$("#searchForm").on("submit", function() {
		return false;
	}).delegate("input", "keypress", function(e) {
		code = e.keyCode ? e.keyCode : e.which;
		if (code.toString() == 13)
			$("#formRetrieve").trigger("click");
	});

	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		in0901List.repaint();
		in0901Sub01List.repaint();
		in0901Sub02List.repaint();
	});


	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		in0901List.repaint();
		in0901Sub01List.repaint();
		in0901Sub02List.repaint();
	});

	//점검항목작성 그리드 이벤트
	in0901List.setEvents({
		body: {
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
				if(eqClsDiv == "EQ_PRCS") {
					CdRowNumPrcs = CdRowNum ;
				} else if(eqClsDiv == "EQ_TP") {
					CdRowNumTp = CdRowNum ;
				} else if(eqClsDiv == "EQ_LOC") {
					CdRowNumLoc = CdRowNum ;
				} else if(eqClsDiv == "EQ_MY") {
					CdRowNumMy = CdRowNum ;
				}

			   if ( obj.dindex > -1) {
				  parent.gv_eqNo = obj.list[obj.dindex].eqNo ;	//전역변수에 설비번호 넣기
				  v_eqNo   = obj.list[obj.dindex].eqNo ;	//전역변수에 설비번호 넣기
				  v_unitCd = obj.list[obj.dindex].unitCd;
				  v_grpYn  = obj.list[obj.dindex].grpYn;
   			      v_chkNo   = obj.list[obj.dindex].chkNo;
   			      v_eqSts   = obj.list[obj.dindex].eqSts;

			      cf_RetrieveIN0901ListSub(v_eqNo, v_unitCd, v_grpYn, v_chkNo);
			   }
	    	},
	    	onClick: function(obj){
                colIndex = obj.colIndex ;
                rowIndex = obj.dindex ;
             }
		}
	});

	//계획 부서 버튼이벤트
	$("#forgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			orgCd : $("#forgCd").val(),
			orgNm : $("#forgCdDesc").val()
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#forgCd").val(data["orgCd"]);
        	$("#forgCdDesc").val(data["orgNm"]);
		});
	});

	//검색코드 keyup이벤트
	$("#forgCd").on("keyup", function(){
        if ($("#forgCd").val() === "") {
            $("#forgCdDesc").val("");
        }
	});

	$("#feqNoBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			 eqNo : $("#feqNo").val()
		   , revNo : gv_revNo
		   , treeOrgCd : gv_treeOrgCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
        	$("#feqNoDesc").val(data["eqNm"]);
		});
	});

	$("#feqNo").on("keyup", function(){
        if ($("#feqNo").val() === "") {
            $("#feqNoDesc").val("");
        }
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveIN0901();
	});
	/* Save WorkBaseList. */
	$("#formSave").click(function() {
		cf_Save();
	});

	/* 총 사용량 입력 버튼 - 팝업 창 실행*/
	$("#inputUseData").click(function(){
		if (ds_IN0901List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}
		event.preventDefault();
		var datas = {
			eqNo : v_eqNo,
			unitCd : v_unitCd,
			grpYn : v_grpYn,
			chkNo : v_chkNo,
			eqSts : v_eqSts
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/in0901Pop.jsp", "in0901Pop", "toolbar=no,scrollbars=no,width=700,height=300", datas, false, true, function(data){
			var in0901ListSubSize = ds_IN0901Sub01List.size();
   			if ( in0901ListSubSize > 0){
   				ds_IN0901Sub01List.setPosition(0);
   				cf_RetrieveIN0901ListSub2(ds_IN0901Sub01List.get(0,"chkNo"), $("#fCheckStartDate").val(), $("#fCheckEndDate").val());
   			}
		});
	});

    /* W/O 생성 버튼 */
    $("#createChk").click(function(){
		if (ds_IN0901List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}
    	cf_CreateChk();
    })

	//엑셀 다운로드
	gf_ContextMenu(in0901List, "UBM리스트") ;
	gf_ContextMenu(in0901Sub01List, "UBM리스트") ;
	gf_ContextMenu(in0901Sub02List, "UBM리스트") ;

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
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

	//Tab 이동시 클릭 이벤트
	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {		//공정 Tree
			eqClsDiv = "EQ_PRCS";
			ds_IN0901List.setAllData(ds_IN0901PrcsList.getAllData());
			ds_IN0901List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_IN0901List.setAllData(ds_IN0901TpList.getAllData());
			ds_IN0901List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_IN0901List.setAllData(ds_IN0901LocList.getAllData());
			ds_IN0901List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_IN0901List.setAllData(ds_IN0901MyList.getAllData());
			ds_IN0901List.setPosition(CdRowNumMy);
			treeName = 'myTree' ;
		}
		oldFindTreeName = "" ;
	    nodeList = null ;

	});

}

/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {
	var CONST_FILTER_FIRST_OPTION = {code: "", value: ""};
    var CONST_FILTER_EMPTY = {code: "", value: ""};

    var date1 = new Date();
	date1.setDate(date1.getDate() - 30);

	$("#fCheckStartDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));
	$("#fCheckEndDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

	if(v_chkNo != ''){
		cf_RetrieveIN0901();
	}

	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	cf_RetrieveIN0901Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

	cf_RetrieveIN0901();
}

function cf_RetrieveIN0901Tree(){
	ds_IN0901List.clear();
	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_IN0901List
	                , funcName : cf_RetrieveIN0901
	                , root : ""
	                  }
	cf_treeRender(treeParams);


	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_IN0901List
	                , funcName : cf_RetrieveIN0901
	                , root : ""
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);
}

function cf_RetrieveIN0901() {

	if (clsCd == 'N') return ;

	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{eqNo : clsCd},
			{eqClsDiv : eqClsDiv},
			{clsCdOne : clsCdOne},
			{userId : gv_userId},
			{pchkNo  : v_chkNo},
			{revNo  : gv_revNo}
	);

	gf_Transaction("RETRIEVE_IN0901", "/pw/in/retrieveIN0901.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveIN0901ListSub(eqNo, unitCd, grpYn, chkNo) {
	var params = {
			eqNo   : eqNo,
			unitCd : unitCd,
			grpYn  : grpYn,
			chkNo   : chkNo
		};

	gf_Transaction("RETRIEVE_IN0901LISTSUB", "/pw/in/retrieveIN0901Sub.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveIN0901ListSub2(chkNo, checkStart, checkEnd){
   var params = {
         chkNo            : chkNo,
         fCheckStartDate : checkStart,
         fCheckEndDate   : checkEnd,
   };

   gf_Transaction("RETRIEVE_IN0901LISTSUB2", "/pw/in/retrieveIN0901Sub2.xpl", params, {}, "f_Callback", true);
}

function cf_CreateChk(){
	var selectRows = ds_IN0901Sub02List.getSelectedRows();

	if( ds_IN0901Sub02List.getSelectedRows().length === 0  ){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
	}else{
		if ( ds_IN0901Sub02List.get(selectRows,"chkSchdNo") === "" ){
		   var params = {
				   chkNo : ds_IN0901Sub02List.get(selectRows,"chkNo"),
				   ubmNo : ds_IN0901Sub02List.get(selectRows,"ubmNo"),
				   eqSts : v_eqSts
		   };

		   gf_Transaction("CREATE_IN0901_CHK", "/pw/in/createIN0901Chk.xpl", params, {}, "f_Callback", true);
		} else {
			gf_ToastMsg('이미 W/O가 생성되어 있습니다.', 'danger', 'N') ;
		}
	}
}


/**
 * @class Transaction Callback Function
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function f_Callback(strSvcId,  resultData) {
	if (!gf_ChkTransaction(strSvcId, resultData, true)) {
		return;
	}

	switch (strSvcId) {
	case "RETRIEVE_IN0901":
		ds_IN0901List.setAllData(resultData.ds_IN0901List);
		if(eqClsDiv == "EQ_PRCS") {
	  			ds_IN0901PrcsList.setAllData(resultData.ds_IN0901List);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_IN0901TpList.setAllData(resultData.ds_IN0901List);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_IN0901LocList.setAllData(resultData.ds_IN0901List);
	  		} else if(eqClsDiv == "EQ_MY") {
	  			ds_IN0901MyList.setAllData(resultData.ds_IN0901List);
	  		}
  		gf_SetSort(in0901List) ;
        if (ds_IN0901List.size() > 0) {
        	ds_IN0901List.setPosition(0);
        } else {
        	ds_IN0901Sub01List.clear();
        	ds_IN0901Sub02List.clear();
        }
		break;
	case "RETRIEVE_IN0901LISTSUB":
		ds_IN0901Sub01List.setAllData(resultData.ds_IN0901Sub01List);
  		gf_SetSort(in0901Sub01List) ;
		var in0901ListSubSize = ds_IN0901Sub01List.size();
		if ( in0901ListSubSize > 0){
			ds_IN0901Sub01List.setPosition(0);
			cf_RetrieveIN0901ListSub2(ds_IN0901Sub01List.get(0,"chkNo"), $("#fCheckStartDate").val(), $("#fCheckEndDate").val());
		}
		break;
	case "RETRIEVE_IN0901LISTSUB2":
		ds_IN0901Sub02List.setAllData(resultData.ds_IN0901Sub02List);
  		gf_SetSort(in0901Sub02List) ;
		var in0901ListSub2 = ds_IN0901Sub02List.size();
		if ( in0901ListSub2 > 0){
			ds_IN0901Sub02List.setPosition(0);
		}
		break;
	case "CREATE_IN0901_CHK":
		var in0901ListSubSize = ds_IN0901Sub01List.size();
		if ( in0901ListSubSize > 0){
			ds_IN0901Sub01List.setPosition(0);
			cf_RetrieveIN0901ListSub2(ds_IN0901Sub01List.get(0,"chkNo"), $("#fCheckStartDate").val(), $("#fCheckEndDate").val());
		};
		gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
		break;
	default:
		break;
	}
}

//Grid환경설정후 Call Back
function cf_GridReSet() {
	location.reload();		// 적용후 프레임 새로고침
}

/**
* @class Input Data Check gf_ValChk() 함수에서 호출함 / 필수및 길이 이외의 Valildation만 체크함
* @author
* @since
* @version 1.0
*/
function cf_dataCheck(){
	var msg = [] ;

//	}
	return msg ;
}

/**
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	ds_IN0901List.saveRow();
	ds_IN0901Sub01List.saveRow();
	ds_IN0901Sub02List.saveRow();
	if (ds_IN0901List.isUpdate() || ds_IN0901Sub01List.isUpdate() || ds_IN0901Sub02List.isUpdate()){
		return gf_ConfirmMsg("bqs.cfm.tabClosed");
	}
}
