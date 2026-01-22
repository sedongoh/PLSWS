var ds_IN0201List = new DataSet(["companyCd", "orgCd", "orgCdDesc", "eqNo", "itemNo", "eqNm", "cycleDesc", "cycleCd", "cycleTp", "chkNm",  "chkNo", "actYn", "lastChkYmd", "nextChkYmd", "chkCount"]);

var ds_IN0201PrcsList = new DataSet(["companyCd", "orgCd", "orgCdDesc", "eqNo", "itemNo", "eqNm", "cycleDesc", "cycleCd", "cycleTp", "chkNm",  "chkNo", "actYn", "lastChkYmd", "nextChkYmd", "chkCount"]);
var ds_IN0201TpList = new DataSet(["companyCd", "orgCd", "orgCdDesc", "eqNo", "itemNo", "eqNm", "cycleDesc", "cycleCd", "cycleTp", "chkNm",  "chkNo", "actYn", "lastChkYmd", "nextChkYmd", "chkCount"]);
var ds_IN0201LocList = new DataSet(["companyCd", "orgCd", "orgCdDesc", "eqNo", "itemNo", "eqNm", "cycleDesc", "cycleCd", "cycleTp", "chkNm",  "chkNo", "actYn", "lastChkYmd", "nextChkYmd", "chkCount"]);
var ds_IN0201MyList = new DataSet(["companyCd", "orgCd", "orgCdDesc", "eqNo", "itemNo", "eqNm", "cycleDesc", "cycleCd", "cycleTp", "chkNm",  "chkNo", "actYn", "lastChkYmd", "nextChkYmd", "chkCount"]);

var ds_IN0201Sub01List = new DataSet(["companyCd", "cycleCd", "cycleTp", "cycleDesc", "chkNo", "lastChkYmd", "nextChkYmd", "actYn", "seqNo", "chkDtlNm", "chkPartDesc", "inputTp", "unitCd", "unitNm", "chkMinVal", "chkMaxVal", "warnMinVal", "warnMaxVal", "chkStdVal", "cmmnt", "chkDtlNo", "orgCd", "orgCdDesc"]);

var fds_ChkTp = new DataSet(["code", "value"]);  //점검구분-검색조건

var ds_InputTp = new DataSet(["code", "value"]);   //입력형태

var ds_UnitCd = new DataSet(["code", "value"]);   //단위



var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

var CONST_FILTER_FIRST_OPTION = {code: "", value: "전체조회"};
var CONST_FILTER_EMPTY = {code: "", value: ""};

var CdRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var CdRowNumMy = -1 ;
var eqClsDiv = "EQ_PRCS";
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수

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
	in0201List = new ax5.ui.grid({
		target : $('#in0201List'),
		fixedWidth: false,
		columns : [ {key : "orgCdDesc", label : "점검부서", width: 80, align : "center" },
		            {key : "eqNo", label : "설비번호", width: 70, align : "center" }
		          ]
		});

	in0201List = eval(gf_EnvGrid(in0201List)) ;

	//설비별 점검마스터 상세내역
	in0201Sub01List = new ax5.ui.grid({
		target : $('#in0201Sub01List'),
		fixedWidth: false,
		columns : [ {key : "orgCdDesc", label : "점검부서", width: 80, align : "center" },
		            {key : "eqNo", label : "설비번호", width: 70, align : "center" }
		          ]
		});

	in0201Sub01List = eval(gf_EnvGrid(in0201Sub01List)) ;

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

	ds_IN0201List.bind(in0201List);
	ds_IN0201Sub01List.bind(in0201Sub01List);

	/*
	fds_ChkTp.bind($("#fchkTp")[0], {val: "code", text: "value"});
	ds_ChkTp.bind($("#chkTp")[0], {val: "code", text: "value"});
	ds_CycleTp.bind($("#cycleTp")[0], {val: "code", text: "value"});
	*/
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

		in0201List.repaint();
	});

	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		in0201List.repaint();
	});

	$("#forgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			companyCd : gv_companyCd,
			orgCd : $("#forgCd").val(),
			orgNm : $("#forgNm").val()
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#forgCd").val(data["orgCd"]);
        	$("#forgNm").val(data["orgNm"]);
		});
	});

	$("#forgCd").on("keyup", function(){
        if ($("#forgCd").val() === "") {
            $("#forgNm").val("");
        }
	});

	$("#feqNoBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
		    revNo : gv_revNo,
		    companyCd : gv_companyCd,
			eqNo : $("#feqNo").val()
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
		cf_RetrieveIN0201();
	});

	$("#formPrint").click(function() {
		cf_IN0201Print();
	});

	//설비별 점검마스터  그리드 이벤트
	in0201List.setEvents({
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
				if ( obj.dindex > -1) {
					cf_RetrieveIN0201ListSub(obj.item.chkNo, obj.item.eqNo);
				}
	    	}
		}
	});

	//엑셀 다운로드
	gf_ContextMenu(in0201List, "설비별점검마스터검색") ;
	gf_ContextMenu(in0201Sub01List, "설비별점검마스터_점검항목") ;

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});


	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {
			eqClsDiv = "EQ_PRCS";
			ds_IN0201List.setAllData(ds_IN0201PrcsList.getAllData());
			ds_IN0201List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_IN0201List.setAllData(ds_IN0201TpList.getAllData());
			ds_IN0201List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_IN0201List.setAllData(ds_IN0201LocList.getAllData());
			ds_IN0201List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_IN0201List.setAllData(ds_IN0201MyList.getAllData());
			ds_IN0201List.setPosition(CdRowNumMy);
			treeName = 'myTree' ;
		}
		oldFindTreeName = "" ;
	    nodeList = null ;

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
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {
	$("#forgCd").val(gv_orgCd);
	$("#forgNm").val(gv_orgNm);

    gf_GetCommCds("INPUT_TYPE", ds_InputTp, function () {
    	ds_InputTp.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("UNIT_CD", ds_UnitCd);

	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	cf_RetrieveIN0201Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

	cf_RetrieveIN0201();
}

function cf_RetrieveIN0201() {

	var params = $.extend($("#searchForm").serializeObject(),
			{revNo : gv_revNo},
			{companyCd : gv_companyCd},
			{fchkNm : $("#fchkNm").val()},
			{feqNo : $("#feqNo").val()},
			{forgCd : $("#forgCd").val()}

	);

	gf_Transaction("RETRIEVE_IN0201", "/pw/in/retrieveIN0201.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveIN0201ToTree() {
	if (clsCd == 'N') return ;

	var params = $.extend(
			{revNo : gv_revNo},
			{companyCd : gv_companyCd},
			{eqNo : clsCd},
			{eqClsDiv : eqClsDiv},
			{clsCdOne : clsCdOne},
			{userId : gv_userId}

	);

	gf_Transaction("RETRIEVE_IN0201", "/pw/in/retrieveIN0201ToTree.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveIN0201ListSub(chkNo, eqNo){
	var params = {
	    revNo : gv_revNo,
	    companyCd : gv_companyCd,
		chkNo : chkNo,
		eqNo : eqNo
	};

	gf_Transaction("RETRIEVE_IN0201SUB", "/pw/in/retrieveIN0201Sub.xpl", params, {}, "f_Callback", true);
}

function cf_IN0201Print(){
	var selectRows = ds_IN0201List.getSelectedRows();
	var param1 = "";
	var param2 = "";

	if(ds_IN0201List.getSelectedRows().length === 0){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		return;
	} else {
		for(var i = 0; i < selectRows.length; i++){
			param1 = param1 + ds_IN0201List.get(selectRows[i],"chkNo") + ',';
			param2 = param2 + "'" + ds_IN0201List.get(selectRows[i],"eqNo") + "'" + ',';
		}
	}

	var url = gv_ContextPath + "/pw/jsp/common/report/in/in0201Print.jsp" + "?&chkNo=" + param1 + "&eqNo=" + param2 + "&revNo=" + gv_revNo + "&stageDiv=" + gv_stageDiv;

	var popWidth = 1600;
	var popHeight = 800;

	//==================================================================
	// pop up이 중앙에 위치하게 한다.
	var TopPosition  = (screen.height/2 - popHeight/2);
	var LeftPosition = (screen.width/2 - popWidth/2);

	var pos = "width=" + popWidth + ",height=" + popHeight + "" +
	",top=" + TopPosition + "px,left=" + LeftPosition + "px" +
	",toolbar=no,scrollbars=yes,resizable=no";

	window.open(url, null, pos);

}

function cf_RetrieveIN0201Tree(){
	ds_IN0201List.clear();
	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_IN0201List
	                , funcName : cf_RetrieveIN0201ToTree
	                , root : ""
	                  }
	cf_treeRender(treeParams);

	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_IN0201List
	                , funcName : cf_RetrieveIN0201ToTree
	                , root : ""
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);

}


/**
 * @class Transaction Callback Function
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function f_Callback(strSvcId,  resultData) {

	// transaction determines whether the normal processing.
	if (!gf_ChkTransaction(strSvcId, resultData, true)) {
		return;
	}

	switch (strSvcId) {
	case "RETRIEVE_IN0201":
		ds_IN0201List.setAllData(resultData.ds_IN0201List);
		if(eqClsDiv == "EQ_PRCS") {
  			ds_IN0201PrcsList.setAllData(resultData.ds_IN0201List);
  		} else if(eqClsDiv == "EQ_TP") {
  			ds_IN0201TpList.setAllData(resultData.ds_IN0201List);
  		} else if(eqClsDiv == "EQ_LOC") {
  			ds_IN0201LocList.setAllData(resultData.ds_IN0201List);
  		} else if(eqClsDiv == "EQ_MY") {
  			ds_IN0201MyList.setAllData(resultData.ds_IN0201List);
  		}
  		gf_SetSort(in0201List) ;
        if (ds_IN0201List.size() > 0) {
        	ds_IN0201List.setPosition(0);
        } else {
        	ds_IN0201Sub01List.clear();
        }

		break;
	case "RETRIEVE_IN0201SUB":
		ds_IN0201Sub01List.setAllData(resultData.ds_IN0201Sub01List);
  		gf_SetSort(in0201Sub01List) ;
		var in0201ListSubSize = ds_IN0201Sub01List.size();
		//$("#in0201Cnt2").text("[" + in0201ListSubSize + "]")
		if ( in0201ListSubSize > 0){
		   ds_IN0201Sub01List.setPosition(0);
		}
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
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	ds_IN0201List.saveRow();
	ds_IN0201Sub01List.saveRow();
	if (ds_IN0201List.isUpdate() || ds_IN0201Sub01List.isUpdate()){
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}
