﻿var ds_MT0401List = new DataSet([ "pmNo", "pmNm", "eqNo", "eqNm", "useAmt", "unitCd", "unitNm", "unitCdDesc", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "eqNo", "grpYn", "eqSts"]);
﻿
var ds_MT0401PrcsList = new DataSet([ "pmNo", "pmNm", "eqNo", "eqNm", "useAmt", "unitCd", "unitNm", "unitCdDesc", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "eqNo", "grpYn"]);
﻿var ds_MT0401TpList = new DataSet([ "pmNo", "pmNm", "eqNo", "eqNm", "useAmt", "unitCd", "unitNm", "unitCdDesc", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "eqNo", "grpYn"]);
﻿var ds_MT0401LocList = new DataSet([ "pmNo", "pmNm", "eqNo", "eqNm", "useAmt", "unitCd", "unitNm", "unitCdDesc", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "eqNo", "grpYn"]);
var ds_MT0401MyList = new DataSet([ "pmNo", "pmNm", "eqNo", "eqNm", "useAmt", "unitCd", "unitNm", "unitCdDesc", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "eqNo", "grpYn"]);

var ds_MT0401Sub01List = new DataSet([ "pmNo", "pmNm", "useAmt", "unitCd", "unitNm", "eqNo"]);
var ds_MT0401Sub02List = new DataSet([ "useYmd", "useAmt", "woSum", "totSum", "woNo", "ubmNo", "pmNo"]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

var gv_chkNo = "";

//전역변수 선언
var v_eqNo   = "";
var v_unitCd = "";

var v_grpYn  = "";
var v_pmNo   = "";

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
	mt0401List = new ax5.ui.grid({
		target : $('#mt0401List'),
		fixedWidth: false,
		columns : [ {key : "pmNo", label : "PM No", width: 80, align : "center" },
		            {key : "pmNm", label : "정비명", width: 180, align : "left" },
		            {key : "eqNo", label : "설비번호", width: 90, align : "center" },
		            {key : "eqNm", label : "설비명", width: 180, align : "left" },
		            {key : "unitNm", label : "주기", width: 110, align : "center"},
		            {key : "planOrgCdDesc", label : "계획부서", width: 110, align : "center"},
		            {key : "pmHour", label : "정비시간", width: 80, align : "right"},
		            {key : "prevPmYmd", label : "PM예정일자", width: 90, align : "cneter"},
		            {key : "lastPmYmd", label : "최종PM일자", width: 90, align : "center"},
		            {key : "cmmnt", label : "비고", width: 220, align : "left"},
		          ]});
	mt0401List = eval(gf_EnvGrid(mt0401List)) ;

	mt0401Sub01List = new ax5.ui.grid({
		target : $('#mt0401Sub01List'),
		fixedWidth: false,
		columns : [ {key : "pmNo", label : "PM No", width: 70, align : "center" },
			        {key : "pmNm", label : "정비명", width: 150, align : "left" },
			        {key : "unitNm", label : "주기", width: 100, align : "center"}
		          ]});
	mt0401Sub01List = eval(gf_EnvGrid(mt0401Sub01List)) ;

	mt0401Sub02List = new ax5.ui.grid({
		target : $('#mt0401Sub02List'),
		fixedWidth: false,
		columns : [ {key : "useYmd", label : "입력일", width: 100, align : "center"},
			        {key : "useAmt", label : "사용량", width: 100, align : "center"},
			        {key : "woSum", label : "W/O누적사용량", width: 100, align : "center"},
			        {key : "totSum", label : "총 누적 사용량", width: 100, align : "center"},
			        {key : "woNo", label : "W/O No", width: 90, align : "center"}
		          ]});
	mt0401Sub02List = eval(gf_EnvGrid(mt0401Sub02List)) ;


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

	ds_MT0401List.bind(mt0401List);

	ds_MT0401Sub01List.bind(mt0401Sub01List);
	ds_MT0401Sub02List.bind(mt0401Sub02List);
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

		mt0401List.repaint();
		mt0401Sub01List.repaint();
		mt0401Sub02List.repaint();
	});


	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		mt0401List.repaint();
		mt0401Sub01List.repaint();
		mt0401Sub02List.repaint();
	});

	//점검항목작성 그리드 이벤트
	mt0401List.setEvents({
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
   			      v_pmNo   = obj.list[obj.dindex].pmNo;
   			      v_eqSts   = obj.list[obj.dindex].eqSts;

			      cf_RetrieveMT0401ListSub(v_eqNo, v_unitCd, v_grpYn, v_pmNo);
			   }
	    	},
	    	onClick: function(obj){
                colIndex = obj.colIndex ;
                rowIndex = obj.dindex ;
             }
		}
	});

	mt0401Sub01List.setEvents({
		body: {
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				var sub01RowNum = obj.dindex ;

			   if ( obj.dindex > -1) {
				  parent.gv_eqNo = obj.list[obj.dindex].eqNo;	//전역변수에 설비번호 넣기
				  v_pmNo = obj.list[obj.dindex].pmNo;

			      cf_RetrieveMT0401ListSub2(v_pmNo, $("#fCheckStartDate").val(), $("#fCheckEndDate").val());
			   }
	    	}
		}
	});

	//계획 부서 버튼이벤트
	$("#forgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			orgCd : $("#forgCd").val(),
			orgNm : $("#forgNm").val()
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#forgCd").val(data["orgCd"]);
        	$("#forgNm").val(data["orgNm"]);
		});
	});

	//검색코드 keyup이벤트
	$("#forgCd").on("keyup", function(){
        if ($("#forgCd").val() === "") {
            $("#forgNm").val("");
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
        	$("#feqNm").val(data["eqNm"]);
		});
	});

	$("#feqNo").on("keyup", function(){
        if ($("#feqNo").val() === "") {
            $("#feqNm").val("");
        }
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveMT0401();
	});
	/* Save WorkBaseList. */
	$("#formSave").click(function() {
		cf_Save();
	});

	/* 총 사용량 입력 버튼 - 팝업 창 실행*/
	$("#inputUseData").click(function(){
		if (ds_MT0401List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}
		event.preventDefault();
		var datas = {
			eqNo : v_eqNo,
			unitCd : v_unitCd,
			grpYn : v_grpYn,
			pmNo : v_pmNo,
			eqSts : v_eqSts
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/mt0401Pop.jsp", "mt0401Pop", "toolbar=no,scrollbars=no,width=700,height=300", datas, false, true, function(data){
			var mt0401ListSubSize = ds_MT0401Sub01List.size();
   			if ( mt0401ListSubSize > 0){
   				ds_MT0401Sub01List.setPosition(0);
   				cf_RetrieveMT0401ListSub2(ds_MT0401Sub01List.get(0,"pmNo"), $("#fCheckStartDate").val(), $("#fCheckEndDate").val());
   			}
		});
	});

    /* W/O 생성 버튼 */
    $("#createWo").click(function(){
		if (ds_MT0401List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}
    	cf_CreateWo();
    })

	//엑셀 다운로드
	gf_ContextMenu(mt0401List, "UBM리스트") ;
	gf_ContextMenu(mt0401Sub01List, "UBM리스트") ;
	gf_ContextMenu(mt0401Sub02List, "UBM리스트") ;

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
			ds_MT0401List.setAllData(ds_MT0401PrcsList.getAllData());
			ds_MT0401List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_MT0401List.setAllData(ds_MT0401TpList.getAllData());
			ds_MT0401List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_MT0401List.setAllData(ds_MT0401LocList.getAllData());
			ds_MT0401List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_MT0401List.setAllData(ds_MT0401MyList.getAllData());
			ds_MT0401List.setPosition(CdRowNumMy);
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

	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	cf_RetrieveMT0401Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

	cf_RetrieveMT0401();
}

function cf_RetrieveMT0401Tree(){
	ds_MT0401List.clear();
	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_MT0401List
	                , funcName : cf_RetrieveMT0401ToTree
	                , root : ""
	                  }
	cf_treeRender(treeParams);


	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_MT0401List
	                , funcName : cf_RetrieveMT0401ToTree
	                , root : ""
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);
}

function cf_RetrieveMT0401() {

	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{revNo  : gv_revNo}
	);

	gf_Transaction("RETRIEVE_MT0401", "/pw/mt/retrieveMT0401.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveMT0401ToTree() {

	if (clsCd == 'N') return ;


	var params =  $.extend(
			{eqNo : clsCd},
			{eqClsDiv : eqClsDiv},
			{clsCdOne : clsCdOne},
			{userId : gv_userId},
			{revNo  : gv_revNo}
	);

	gf_Transaction("RETRIEVE_MT0401", "/pw/mt/retrieveMT0401ToTree.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveMT0401ListSub(eqNo, unitCd, grpYn, pmNo) {
	var params = {
			eqNo   : eqNo,
			unitCd : unitCd,
			grpYn  : grpYn,
			pmNo   : pmNo
		};

	gf_Transaction("RETRIEVE_MT0401LISTSUB", "/pw/mt/retrieveMT0401Sub.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveMT0401ListSub2(pmNo, checkStart, checkEnd){
   var params = {
         pmNo            : pmNo,
         fCheckStartDate : checkStart,
         fCheckEndDate   : checkEnd,
   };

   gf_Transaction("RETRIEVE_MT0401LISTSUB2", "/pw/mt/retrieveMT0401Sub2.xpl", params, {}, "f_Callback", true);
}

function cf_CreateWo(){
	var selectRows = ds_MT0401Sub02List.getSelectedRows();

	if( ds_MT0401Sub02List.getSelectedRows().length === 0  ){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
	}else{
		if ( ds_MT0401Sub02List.get(selectRows,"woNo") === "" ){
		   var params = {
				   pmNo : ds_MT0401Sub02List.get(selectRows,"pmNo"),
				   ubmNo : ds_MT0401Sub02List.get(selectRows,"ubmNo"),
				   eqSts : v_eqSts
		   };

		   gf_Transaction("CREATE_MT0401_WO", "/pw/mt/createMT0401Wo.xpl", params, {}, "f_Callback", true);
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
	case "RETRIEVE_MT0401":
		ds_MT0401List.setAllData(resultData.ds_MT0401List);
		if(eqClsDiv == "EQ_PRCS") {
	  			ds_MT0401PrcsList.setAllData(resultData.ds_MT0401List);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_MT0401TpList.setAllData(resultData.ds_MT0401List);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_MT0401LocList.setAllData(resultData.ds_MT0401List);
	  		} else if(eqClsDiv == "EQ_MY") {
	  			ds_MT0401MyList.setAllData(resultData.ds_MT0401List);
	  		}
  		gf_SetSort(mt0401List) ;
        if (ds_MT0401List.size() > 0) {
        	ds_MT0401List.setPosition(0);
        } else {
        	ds_MT0401Sub01List.clear();
        	ds_MT0401Sub02List.clear();
        }
  		//넘겨온 param값 다시 초기화
        v_pmNo  = '';
		break;
	case "RETRIEVE_MT0401LISTSUB":
		ds_MT0401Sub01List.setAllData(resultData.ds_MT0401Sub01List);
  		gf_SetSort(mt0401Sub01List) ;
		var mt0401ListSubSize = ds_MT0401Sub01List.size();
		if ( mt0401ListSubSize > 0){
			ds_MT0401Sub01List.setPosition(0);
		}
		break;
	case "RETRIEVE_MT0401LISTSUB2":
		ds_MT0401Sub02List.setAllData(resultData.ds_MT0401Sub02List);
  		gf_SetSort(mt0401Sub02List) ;
		var mt0401ListSub2 = ds_MT0401Sub02List.size();
		if ( mt0401ListSub2 > 0){
			ds_MT0401Sub02List.setPosition(0);
		}
		break;
	case "CREATE_MT0401_WO":
		var mt0401ListSubSize = ds_MT0401Sub01List.size();
		if ( mt0401ListSubSize > 0){
			ds_MT0401Sub01List.setPosition(0);
			cf_RetrieveMT0401ListSub2(ds_MT0401Sub01List.get(0,"pmNo"), $("#fCheckStartDate").val(), $("#fCheckEndDate").val());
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
	ds_MT0401List.saveRow();
	ds_MT0401Sub01List.saveRow();
	ds_MT0401Sub02List.saveRow();
	if (ds_MT0401List.isUpdate() || ds_MT0401Sub01List.isUpdate() || ds_MT0401Sub02List.isUpdate()){
		return gf_ConfirmMsg("bqs.cfm.tabClosed");
	}
}
