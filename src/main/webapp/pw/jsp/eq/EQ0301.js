/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_EQ0301List = new DataSet(["companyCd", "revNo", "techNo", "techNm","techTp", "fileNm","eqNo","cmmnt", "fileAtchId", "userNm", "orgCd", "orgNm", "fileCnt"]);

var ds_EQ0301PrcsList = new DataSet(["companyCd", "revNo", "techNo", "techNm","techTp", "fileNm","eqNo","cmmnt", "fileAtchId", "userNm", "orgCd", "orgNm", "fileCnt"]);
var ds_EQ0301TpList = new DataSet(["companyCd", "revNo", "techNo", "techNm","techTp", "fileNm","eqNo","cmmnt", "fileAtchId", "userNm", "orgCd", "orgNm", "fileCnt"]);
var ds_EQ0301LocList = new DataSet(["companyCd", "revNo", "techNo", "techNm","techTp", "fileNm","eqNo","cmmnt", "fileAtchId", "userNm", "orgCd", "orgNm", "fileCnt"]);
var ds_EQ0301MyList = new DataSet(["companyCd", "revNo", "techNo", "techNm","techTp", "fileNm","eqNo","cmmnt", "fileAtchId", "userNm", "orgCd", "orgNm", "fileCnt"]);

var ds_EQList = new DataSet(["companyCd", "revNo", "eqNo", "itemNo", "eqNm","techNo","oldEqNo","fileAtchId"]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])


/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);
var ds_techTpCdDs = new DataSet(["code", "value"]);

/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var v_ExCol = 'P';
var CdRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var CdRowNumMy = -1 ;
var eqClsDiv = "EQ_PRCS";	// 화면 시작 시 먼저 열리는 탭 종류
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수
var v_key = '' ;		//저장 전 키 값
var retrieveDiv = "FORM"; // 조회구분(트리 or 조회버튼)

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
	eq0301List = new ax5.ui.grid({
        target: $('#eq0301List'),
        columns: [
                  {key: "techNo", label: "기술문서번호", width: 150, align: "center", sortable:true},
                  {key: "techNm", label: "기술문서명", width: 200, align: "left", editor : { type : "text"}},
                  {key: "techTp", label: "자료종류", width: 80, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_techTpCdDs }}},
                  {key: "fileNm", label: "첨부파일명", width: 300, align: "left", sortable:true},
                  {key: "eqNo", label: "설비코드", width: 300, align: "left",  sortable:true},
	              {key: "fileAtchId", label: "File", width: 70, align: "center", formatter: "attchButton", sortable: false},
	              {key: "cmmnt", label: "비고", width: 100, align: "left", hidden:true}
        ]
	});

	eq0301List = eval(gf_EnvGrid(eq0301List)) ;

	eqList = new ax5.ui.grid({
		target : $('#eqList'),
		columns : [ {key : "eqNo", label : "설비번호",width: 150, align : "center", formatter: "textButton", sortable:true},
		            {key : "eqNm",	label : "설비명", align : "left",width: 200,  sortable:true},
	                {key: "eqNo", label: "비고", align: "left", hidden:true},
	                {key: "techNo", label: "비고", align: "left", hidden:true},
	                {key: "oldEqNo", label: "비고", align: "left", hidden:true},
	                {key: "fileAtchId", label: "비고", align: "left", hidden:true}
		          ]});

	eqList = eval(gf_EnvGrid(eqList)) ;

	$("#tabs").tabs({
		active : 0
	});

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
	ds_EQ0301List.bind(eq0301List);
	ds_EQList.bind(eqList);
	ds_EQ0301List.bind(eq0301Form);

	ds_techTpCdDs.bind($("#techTp")[0], {val: "code", text: "value"});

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
	gf_ContextMenu(eq0301List, "설비리스트") ;

	// ContextMenu 생성 및 엑셀 제목
	gf_ContextMenu(eqList, "스펙리스트") ;


	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#eq0301Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#eq0301Retrieve").click(function(){
		retrieveDiv = "FORM";
		cf_RetrieveEQ0301List();
	});
	/* Menu for storing. */
	$("#eq0301Save").click(function(){
		ds_EQ0301List.saveRow();
		cf_SaveEQ0301();
	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){
		fv_GvSingleData = gf_GetDBSequence("SQTECH_NO_01");

		var row = gf_DataSetAddRow(ds_EQ0301List) ;
		ds_EQ0301List.set(row, "companyCd", gv_companyCd);
		ds_EQ0301List.set(row, "techNo", fv_GvSingleData);
		ds_EQ0301List.set(row, "revNo", gv_revNo);
		ds_EQ0301List.set(row, "userNm", gv_userNm + " [" + gv_userId + "]");
		ds_EQ0301List.set(row, "orgCd", gv_orgCd);
		ds_EQ0301List.set(row, "orgNm", gv_orgNm);

		ds_EQList.clear();
	});


	/* Menu row has been deleted. */
	$("#delRowSave").click(function(){
		ds_EQ0301List.removeAtSelectedRows();
	});
	/* To undo the work of the Menu. */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_EQ0301List) ;
		gf_DataSetCancRow(ds_EQList) ;
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});


	/*  Tree Collapse */
	$("#treeCollapse").click(function(){
		var treeObj = $.fn.zTree.getZTreeObj("eq0301Tree");
		var rootNode = treeObj.getNodeByParam("level", 0, null);
		treeObj.expandAll(false);
	});


	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		eq0301List.repaint();
	});


	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		eq0301List.repaint();
	});


	/* 설비  */
	$("#eqAddRowSave").click(function(){
		if (ds_EQ0301List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			var row = gf_DataSetAddRow(ds_EQList) ;
			ds_EQList.set(row, "companyCd", ds_EQ0301List.get(CdRowNum, "companyCd"));
			ds_EQList.set(row, "techNo", ds_EQ0301List.get(CdRowNum, "techNo"));
			ds_EQList.set(row, "fileAtchId", ds_EQ0301List.get(CdRowNum, "fileAtchId"));
			ds_EQList.set(row, "revNo", ds_EQ0301List.get(CdRowNum, "revNo"));
		}
	});

	/* Delete Row Item. */
	$("#eqDelRowSave").click(function(){
		if (ds_EQ0301List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			ds_EQList.removeAtSelectedRows();
		}
	});
	/* Cancel Item. */
	$("#eqCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_EQList) ;
	});



	$("#btnfileAtchPop").click(function(){
		var pos = ds_EQ0301List.getPosition();
		var param = {
					fileAttach : ds_EQ0301List.get(pos, "fileAtchId")
					, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
				};
				gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
	});

	//문서 그리드 이벤트
	eq0301List.setEvents({
		body: {
			onExtendClick : function(obj){
            	 if(obj.key == "fileAtchId") {	//첨부파일
	   					var param = {
	  	   						fileAttach : obj.item.fileAtchId
	  	   						, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
	  	   					};
	  	   					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
            	}
            	 if(obj.key == "eqTpNm") {	//자료종류 팝업
  	            	var datas = {
  	        		};
  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
  	        			ds_EQ0301List.set(obj.dindex, "eqTp", data.clsCd);
  	        			ds_EQ0301List.set(obj.dindex, "eqTpNm", data.clsNm);
  	        		});
              	}
            },
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				ds_EQList.clear() ;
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

				if (obj.dindex == -1) return ;
				cf_RetrieveEqList();

				if(ds_EQ0301List.get(obj.dindex,"fileCnt") == 0) {		//파일수가 없을경우 fileAtchId 초기화
					$("#atchIcon").attr('class', 'fab fa-sistrix') ;
				} else {
					$("#atchIcon").attr('class', 'fas fa-save') ;
				}
	    	}
		}
	});

	//설비 그리드 이벤트
	eqList.setEvents({
		body: {
			onExtendClick : function(obj){
				var pos = ds_EQ0301List.getPosition();
            	 if(obj.key == "eqNo") {	//설비 팝업

					var datas = {
						eqNo : ds_EQ0301List.get(pos,"eqNo")
					  , revNo : gv_revNo
					  , companyCd : ds_EQ0301List.get(pos,"companyCd")
					  , treeOrgCd : gv_treeOrgCd
					};
  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
  	        			for(var i = 0; i < ds_EQList.size(); i++ ) {
  	        				if(ds_EQList.get(i, "eqNo") == data.eqNo) {
  	        					gf_AlertMsg("동일한설비가 존재합니다.");
  	        					break;
  	        				} else {
  	        					ds_EQList.set(obj.dindex, "eqNm", data.eqNm);
		  	        			ds_EQList.set(obj.dindex, "eqNo", data.eqNo);
		  	        			if(obj.dindex > 0 ) {
		  	        				ds_EQ0301List.set(CdRowNum, "eqNo", ds_EQ0301List.get(CdRowNum,"eqNo") + "," + data.eqNo);
		  	        			} else {
		  	        				ds_EQ0301List.set(CdRowNum, "eqNo", data.eqNo);
		  	        			}
  	        				}

  	        			}
  	        		});
              	}
            },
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
		cf_RetrieveEQ0301Tree();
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
			ds_EQ0301List.setAllData(ds_EQ0301PrcsList.getAllData());
			ds_EQ0301List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_EQ0301List.setAllData(ds_EQ0301TpList.getAllData());
			ds_EQ0301List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_EQ0301List.setAllData(ds_EQ0301LocList.getAllData());
			ds_EQ0301List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_EQ0301List.setAllData(ds_EQ0301MyList.getAllData());
			ds_EQ0301List.setPosition(CdRowNumMy);
			treeName = 'myTree' ;
		}
		oldFindTreeName = "" ;
	    nodeList = null ;

	});
}

/**
* @class Grid Attach File Popup Callback
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_gridFilePopCallback(ds_FileAttach){
	var rowPos = ds_EQ0301List.getPosition() ;
	if(ds_FileAttach.get(0,"fileCount") == 0) {		//파일수가 없을경우 fileAtchId 초기화
		$("#atchIcon").attr('class', 'fab fa-sistrix') ;
		ds_EQ0301List.set(rowPos, "fileAtchId", "");
	} else {
		$("#atchIcon").attr('class', 'fas fa-save') ;
		ds_EQ0301List.set(rowPos, "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
	}
	if(ds_FileAttach.get(0,"fileModify") == "Y") {		//파일을 수정했을 경우
		if(ds_EQ0301List._rows[rowPos]._rowStatus == "NORMAL") {
			ds_EQ0301List._rows[rowPos]._rowStatus = "UPDATE" ;
		}
	}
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

	gf_GetCommCds("TECH_TP",  ds_techTpCdDs, function(){
		ds_techTpCdDs.insert(0, {
			code: "",
			value : ""
		});
	});

	//설비공정 Tree값 	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값 	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs

	cf_RetrieveEQ0301Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

	cf_RetrieveEQ0301List();
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveEQ0301Tree(){
	ds_EQ0301List.clear();

	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_EQ0301List
	                , funcName : cf_RetrieveEQ0301ListToTree
	                , root : ""
	                  }
	cf_treeRender(treeParams);

	var treeId = ['myTree'];
	var treeDataset = [ds_MyTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_EQ0301List
	                , funcName : cf_RetrieveEQ0301ListToTree
	                , root : ""
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);
}


/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveEQ0301List(){

	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			userId : gv_userId,
			techNo : $("#ftechNo").val(),
			techNm : $("#ftechNm").val(),
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/eq/retrieveEQ0301List.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveEQ0301ListToTree(){
	retrieveDiv = "TREE";

	if (clsCd == 'N') return ;

	if(clsCd == '' && clsCdOne == '') {
		ds_EQ0301List.clearData();
		return false;
	}

	var params = {
			revNo : gv_revNo,
			eqNo : clsCd,
			eqClsDiv : eqClsDiv,
			clsCdOne : clsCdOne,				//Tree 클릭했을떄의 설비번호
			userId : gv_userId,
			companyCd : gv_companyCd
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/eq/retrieveEQ0301ListToTree.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveEqList(){

	var eqNo="";
	if(ds_EQ0301List.get(CdRowNum, "techNo")!=null)
	{
		techNo=ds_EQ0301List.get(CdRowNum, "techNo");
		companyCd=ds_EQ0301List.get(CdRowNum, "companyCd");
	}

	var params = {
			revNo : gv_revNo,
			companyCd : companyCd,
			techNo : techNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQDOC", "/pw/eq/retrieveEqDocList.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Menu for storing.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveEQ0301(){

	if(!ds_EQ0301List.isUpdate()&& !ds_EQList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}
	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함.
	if(ds_EQList.size() == 0) {
		gf_AlertMsg("설비리스트 입력후 저장하시기 바랍니다");
		return  ;
	}
	if (!gf_ValChk('eq0301List, eqList')) {
		return false ;
	}
	var fileAtchId = ds_EQ0301List.get(CdRowNum, "fileAtchId");
	v_key = ds_EQ0301List.get(CdRowNum, "techNo") ;

	var params = {
			fileAtchId:fileAtchId
	};
	var dataSets = {
			ds_EQ0301List : ds_EQ0301List.getAllData("U")
			,ds_EQList : ds_EQList.getAllData("U")
	};

	gf_Transaction("SAVE_EQ_FORM", "/pw/eq/saveEQ0301.xpl", params, dataSets, "f_Callback", true);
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
	  		ds_EQ0301List.setAllData(resultData.ds_EQ0301List);
	  		if(eqClsDiv == "EQ_PRCS") {
	  			ds_EQ0301PrcsList.setAllData(resultData.ds_EQ0301List);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_EQ0301TpList.setAllData(resultData.ds_EQ0301List);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_EQ0301LocList.setAllData(resultData.ds_EQ0301List);
	  		} else if(eqClsDiv == "EQ_MY") {
	  			ds_EQ0301MyList.setAllData(resultData.ds_EQ0301List);
	  		}
	  		gf_SetSort(eq0301List) ;
	  		if (ds_EQ0301List.size() > 0) {
				var findRow = ds_EQ0301List.find("techNo", v_key);
				if (findRow == -1) {
					ds_EQ0301List.setPosition(0);
				} else {
					ds_EQ0301List.setPosition(findRow);
				}
	  		} else {
	        	ds_EQList.clear() ;
	        }

			break;
	  	case "RETRIEVE_EQDOC" :
	  		ds_EQList.setAllData(resultData.ds_EQList);
			break;
	  	case "SAVE_EQ_FORM" :
	  		ds_EQList.apply();
	  		if(retrieveDiv == "FORM") {
		  		cf_RetrieveEQ0301List();
	  		} else {
				cf_RetrieveEQ0301ListToTree();
	  		}
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	default :
	  		break;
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
//	for(var i=0 ; i < ds_EQ0301List.size(); i++){
//		row = i + 1 ;
//		if(ds_EQ0301List.getStatus(i) == 'NORMAL'||ds_EQ0301List.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_EQ0301List.get(i, "eqNo"), "")){
//			msg[k] = '[설비리스트] 설비ID1는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		if(!gf_Validate("required", ds_EQ0301List.get(i, "eqNm"), "")){
//			msg[k] = '[설비리스트] 설비ID2는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		if(!gf_Validate("required", ds_EQ0301List.get(i, "eqDiv"), "")){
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
    if(ds_EQ0301List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}