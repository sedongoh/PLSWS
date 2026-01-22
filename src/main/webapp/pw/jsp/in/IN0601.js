﻿﻿﻿var ds_IN0601List = new DataSet(["companyCd", "itemNo", "chkReprTp", "chkYmd", "orgCd", "orgCdDesc", "eqNm", "chkNm", "cycleCd", "cycleTp", "cycleDesc", "chkNo", "chkDiv", "chkDtlNm", "chkPartDesc", "chkSts", "fileAtchId", "chkVal", "unitCd", "unitNm", "cmmnt", "reprMethd", "woNo", "woSts", "chkMinVal", "chkMaxVal", "warnMinVal", "warnMaxVal", "chkStdVal", "rsltUserId", "rsltUserNm", "eqNo", "eqSts", "chkRsltNo", "chkReprTp", "fileCnt"]);

﻿﻿var ds_IN0601PrcsList = new DataSet(["companyCd", "itemNo", "chkReprTp", "chkYmd", "orgCd", "orgCdDesc", "eqNm", "chkNm", "cycleCd", "cycleTp", "cycleDesc", "chkNo", "chkDiv", "chkDtlNm", "chkPartDesc", "chkSts", "fileAtchId", "chkVal", "unitCd", "unitNm", "cmmnt", "reprMethd", "woNo", "woSts", "chkMinVal", "chkMaxVal", "warnMinVal", "warnMaxVal", "chkStdVal", "rsltUserId", "rsltUserNm", "eqNo", "chkRsltNo", "chkReprTp", "fileCnt"]);
﻿﻿var ds_IN0601TpList = new DataSet(["companyCd", "itemNo", "chkReprTp", "chkYmd", "orgCd", "orgCdDesc", "eqNm", "chkNm", "cycleCd", "cycleTp", "cycleDesc", "chkNo", "chkDiv", "chkDtlNm", "chkPartDesc", "chkSts", "fileAtchId", "chkVal", "unitCd", "unitNm", "cmmnt", "reprMethd", "woNo", "woSts", "chkMinVal", "chkMaxVal", "warnMinVal", "warnMaxVal", "chkStdVal", "rsltUserId", "rsltUserNm", "eqNo", "chkRsltNo", "chkReprTp", "fileCnt"]);
﻿﻿var ds_IN0601LocList = new DataSet(["companyCd", "itemNo", "chkReprTp", "chkYmd", "orgCd", "orgCdDesc", "eqNm", "chkNm", "cycleCd", "cycleTp", "cycleDesc", "chkNo", "chkDiv", "chkDtlNm", "chkPartDesc", "chkSts", "fileAtchId", "chkVal", "unitCd", "unitNm", "cmmnt", "reprMethd", "woNo", "woSts", "chkMinVal", "chkMaxVal", "warnMinVal", "warnMaxVal", "chkStdVal", "rsltUserId", "rsltUserNm", "eqNo", "chkRsltNo", "chkReprTp", "fileCnt"]);
﻿﻿var ds_IN0601MyList = new DataSet(["companyCd", "itemNo", "chkReprTp", "chkYmd", "orgCd", "orgCdDesc", "eqNm", "chkNm", "cycleCd", "cycleTp", "cycleDesc", "chkNo", "chkDiv", "chkDtlNm", "chkPartDesc", "chkSts", "fileAtchId", "chkVal", "unitCd", "unitNm", "cmmnt", "reprMethd", "woNo", "woSts", "chkMinVal", "chkMaxVal", "warnMinVal", "warnMaxVal", "chkStdVal", "rsltUserId", "rsltUserNm", "eqNo", "chkRsltNo", "chkReprTp", "fileCnt"]);

var newDate = new Date();
var picker = new ax5.ui.picker();

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

var ds_ChkSts = new DataSet([ "code", "value" ]); // 점검상태
var ds_UnitCd = new DataSet(["code", "value"]);   //단위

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

function cf_InitParam() {

}

/**
 * @class When Form Onload - Component Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_SetComponents() {
	//점검결과 검색
	in0601List = new ax5.ui.grid({
		target : $('#in0601List'),
		fixedWidth: false,
        frozenColumnIndex: 7,
		body:{
			mergeCells: ["chkYmd", "orgCdDesc", "eqNo", "eqNm"]
		},
		columns : [ {key : "chkYmd", label : "점검일자", width: 80, align : "center" },
		            {key : "orgCdDesc", label : "점검부서", width: 80, align : "center"},
		            {key : "eqNo", label : "설비번호", width: 80, align : "left" },
		            {key : "eqNm", label : "설비명", width: 130, align : "left" },
		            {key : "chkNm", label : "점검명", width: 130, align : "left"},
		            {key : "cycleDesc", label : "주기", width: 50, align : "center"},
		            {key : "chkNo", label : "점검번호", width: 60, align : "center"},
		            {key : "chkDtlNm", label : "점검항목", width: 250, align : "left"},
		            {key : "chkPartDesc", label : "점검부위", width: 80, align : "left"},
		            {key : "chkSts", label : "점검결과", width: 60, align : "center"},
		            {key : "fileAtchId", label: "첨부", width: 100, align: "center", formatter: "attchButton"},
		            {key : "chkVal", label : "점검값", width: 50, align : "center"},
		            {key : "unitCd", label : "단위", width: 50, align : "center"},
		            {key : "cmmnt", label : "비고", width: 80, align : "left"},
		            {key : "reprMethd", label : "조치비고", width: 120, align : "left",  editor:{type:"text",
		            	  disabled: function (){
			            	     return this.item.woNo != "";   // woNo가 발행되었을경우는 수정을 못함
			                  }
			               }
		            },
		            {key : "woNo", label : "W/O No", width: 70, align : "center"},
		            {key : "woSts", label : "작업상태", width: 80, align : "center"},
		            {key : "chkMinVal", label : "최소값", width: 50, align : "right"},
		            {key : "chkMaxVal", label : "최대값", width: 50, align : "right"},
		            {key : "chkStdVal", label : "기준값", width: 50, align : "right"},
		            {key : "rsltUserNm", label : "조치자명", width: 100, align : "center"}
		          ]});

	in0601List = eval(gf_EnvGrid(in0601List)) ;

	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date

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

	var CONST_FILTER_FIRST_OPTION = {code: "", value: ""};

	ds_IN0601List.bind(in0601List);

}

/**
 * @class When Form Onload - Element/Component Event Init.
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetEventListener() {
	//설비별 점검마스터 상세내역 그리드 이벤트
	in0601List.setEvents({
		body: {
			onExtendClick : function(obj){
				if (obj.key == "fileAtchId") { // 첨부파일
					var param = {
						fileAttach : obj.item.fileAtchId
						, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
					};
  	   				gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
  	   				in0601List.repaint();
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
	    	}
	   }
	});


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

		in0601List.repaint();
	});

	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		in0601List.repaint();
	});

	//검색 부서 버튼이벤트
	$("#forgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			companyCd : gv_companyCd,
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

	//설비번호
	$("#feqNoBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			eqNo : $("#feqNo").val()
		  , revNo : gv_revNo
		  , companyCd : gv_companyCd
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

	//점검자
	$("#fchkUserIdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			 companyCd : gv_companyCd,
			 userId : $("#fchkUserId").val()
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			$("#fchkUserId").val(data["userId"]);
        	$("#fchkUserNm").val(data["userNm"]);
		});
	});

	$("#fchkUserId").on("keyup", function(){
        if ($("#fchkUserId").val() === "") {
            $("#fchkUserNm").val("");
        }
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveIN0601();
	});

	// 계획작업전환 버튼 이벤트
	$("#createWOSave").click(function(){
		cf_formWoNoCreate();
	});
	// 작업결과전환 버튼 이벤트
	$("#createResultSave").click(function(){
		cf_formResultCreate();
	});


	$("#formSave").click(function(){
		cf_formSave();
	});

	//엑셀 다운로드
	gf_ContextMenu(in0601List, "이상점검결과 검색") ;

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});

	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {
			eqClsDiv = "EQ_PRCS";
			ds_IN0601List.setAllData(ds_IN0601PrcsList.getAllData());
			ds_IN0601List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_IN0601List.setAllData(ds_IN0601TpList.getAllData());
			ds_IN0601List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_IN0601List.setAllData(ds_IN0601LocList.getAllData());
			ds_IN0601List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_IN0601List.setAllData(ds_IN0601MyList.getAllData());
			ds_IN0601List.setPosition(CdRowNumMy);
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
	var date1 = new Date();
	date1.setDate(date1.getDate() - 7);

	$("#fStartDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));
	$("#fEndDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

	$("#forgCd").val(gv_orgCd);
	$("#forgCdDesc").val(gv_orgNm);

	if(v_woNo != ''){
		$('input:radio[name=fchkSts]:input[value=Y]').attr("checked", true);
		$("#forgCd").val('');
		$("#forgCdDesc").val('');
		$("#fStartDate").val('1900-01-01');
		$("#fEndDate").val('9999-12-31');

		// cf_RetrieveIN0601();

		$("#forgCd").val(gv_orgCd);
		$("#forgCdDesc").val(gv_orgNm);

		$("#fStartDate").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));
		$("#fEndDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

	}

	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	//ds_PrcsTree = parent.gds_PrcsTree ;
	//ds_TpTree = parent.gds_TpTree ;
	//ds_LocTree = parent.gds_LocTree ;

	ds_PrcsTree = parent.gds_PrcsTreeM ;
	ds_TpTree = parent.gds_TpTreeM ;
	ds_LocTree = parent.gds_LocTreeM ;

	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

    gf_GetCommCds("CHK_STS", ds_ChkSts);
    gf_GetCommCds("UNIT_CD", ds_UnitCd);

	cf_RetrieveIN0601Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

	cf_RetrieveIN0601();

}

function cf_RetrieveIN0601Tree(){
	ds_IN0601List.clear();
	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_IN0601List
	                , funcName : cf_RetrieveIN0601ToTree
	                , root : ""
	                  }
	cf_treeRender(treeParams);

	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_IN0601List
	                , funcName : cf_RetrieveIN0601ToTree
	                , root : ""
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);
}

function cf_RetrieveIN0601() {

	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{revNo : gv_revNo},
			{companyCd : gv_companyCd},
			{pwoNo  : v_woNo}
	);


	gf_Transaction("RETRIEVE_IN0601", "/pw/in/retrieveIN0601.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveIN0601ToTree() {

	var params =  $.extend(
			{revNo : gv_revNo},
			{eqNo : clsCd},
			{eqCls : eqCls},
			{clsCdOne : clsCdOne},
			{userId : gv_userId},
			{companyCd : gv_companyCd},
			{pwoNo  : v_woNo}
	);


	gf_Transaction("RETRIEVE_IN0601", "/pw/in/retrieveIN0601ToTree.xpl", params, {}, "f_Callback", true);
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

function cf_formSave(){
	if(!ds_IN0601List.isUpdate()){
		gf_ToastMsg('수정 된 데이터가 없습니다', 'danger', 'N') ;
		return false;
	}

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('in0601List')) {
		return false ;
	}

    var dataSets = {
    		ds_IN0601List: ds_IN0601List.getAllData("U")
    };

    gf_Transaction("SAVE_IN0601", "/pw/in/saveIN0601List.xpl", {}, dataSets, "f_Callback", true);
/*	var selectRows = ds_IN0601List.getSelectedRows();

	if( ds_IN0601List.getSelectedRows().length === 0  ){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
	} else {
	   for(var i = 0; i < selectRows.length; i++){
          var row =  selectRows[i];
	      if ( ds_IN0601List.get(row,"chkReprTp") == "N" ){
	         if( ds_IN0601List.get(row,"reprMethd") != "" ){
	    	    var fv_GvSingleData = "";
                var eqNo = ds_IN0601List.get(row,"eqNo");
		        var chkDtlNm = "";
		        var chkRsltNo = ds_IN0601List.get(row,"chkRsltNo");

	            gf_Transaction("SAVE_IN0601", "/pw/in/saveIN0601List.xpl", params, {}, "f_Callback", true);
	         } else {
	    	    gf_ToastMsg('조치비고를 입력해 주십시오', 'primary', 'N') ;
	         }
	      }
	   }
	}
*/}


function cf_formWoNoCreate(){
	var selectRows = ds_IN0601List.getSelectedRows();

	if( ds_IN0601List.getSelectedRows().length === 0  ){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
	} else {
	   for(var i = 0; i < selectRows.length; i++){
	      var row =  selectRows[i];
	      fv_GvSingleData = "";

		  if ( ds_IN0601List.get(row,"chkReprTp") == "N" ){

			 if( ds_IN0601List.get(row,"reprMethd") != "" ){
				 gf_ToastMsg('W/O를 발행 할 수 없습니다. 이미  조취 완료되었습니다', 'danger', 'N') ;
				 continue;
			 }

			 if ( ds_IN0601List.get(row,"chkSts") == "X" ){
			     if (!gf_ConfirmMsg("W/O를 생성하시겠습니까? ")) {
				     return false;
				 }
			 } else {
				 gf_ToastMsg('W/O를 발행 할 수 없습니다. 점검결과가 정상입니다.', 'danger', 'N') ;
				 continue;
			 }

			 fv_GvSingleData = gf_GetDBSequence("SQWO_NO_01");
	         var eqNo = ds_IN0601List.get(row,"eqNo");
	         var eqSts = ds_IN0601List.get(row,"eqSts");
	         var chkDtlNm = ds_IN0601List.get(row,"chkDtlNm")+ " 이상점검 작업계획 요청";
	         var chkRsltNo = ds_IN0601List.get(row,"chkRsltNo");

	         var params = {
	            revNo : gv_revNo,
	            companyCd : gv_companyCd,
	    	    woNo : fv_GvSingleData,
	    	    eqNo : eqNo,
	    	    eqSts : eqSts,
	    	    woNm : chkDtlNm,
	    	    chkRsltNo : chkRsltNo
	         };

	         gf_Transaction("SAVE_IN0601", "/pw/in/saveIN0601ListWo.xpl", params, {}, "f_Callback", true);
		  } else {
			  gf_ToastMsg('이미 조치 완료 되었습니다', 'primary', 'N') ;
		  }

	   }
	}

};

function cf_formResultCreate(){
	var selectRows = ds_IN0601List.getSelectedRows();

	if( ds_IN0601List.getSelectedRows().length === 0  ){
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
	} else {
	   for(var i = 0; i < selectRows.length; i++){
	      var row =  selectRows[i];
	      fv_GvSingleData = "";

		  if ( ds_IN0601List.get(row,"chkReprTp") == "N" ){

			 if( ds_IN0601List.get(row,"reprMethd") != "" ){
				 gf_ToastMsg('W/O를 발행 할 수 없습니다. 이미  조취 완료되었습니다', 'danger', 'N') ;
				 continue;
			 }

			 if ( ds_IN0601List.get(row,"chkSts") == "X" ){
			     if (!gf_ConfirmMsg("W/O를 생성하시겠습니까? ")) {
				     return false;
				 }
			 } else {
				 gf_ToastMsg('W/O를 발행 할 수 없습니다. 점검결과가 정상입니다.', 'danger', 'N') ;
				 continue;
			 }

			 fv_GvSingleData = gf_GetDBSequence("SQWO_NO_01");
	         var eqNo = ds_IN0601List.get(row,"eqNo");
	         var eqSts = ds_IN0601List.get(row,"eqSts");
	         var chkDtlNm = ds_IN0601List.get(row,"chkDtlNm")+ " 이상점검 작업결과";
	         var chkRsltNo = ds_IN0601List.get(row,"chkRsltNo");

	         var params = {
	            revNo : gv_revNo,
	            companyCd : gv_companyCd,
	    	    woNo : fv_GvSingleData,
	    	    eqNo : eqNo,
	    	    eqSts : eqSts,
	    	    woNm : chkDtlNm,
	    	    chkRsltNo : chkRsltNo
	         };

	         gf_Transaction("SAVE_IN0601", "/pw/in/saveIN0601ListResult.xpl", params, {}, "f_Callback", true);
		  } else {
			  gf_ToastMsg('이미 조치 완료 되었습니다', 'primary', 'N') ;
		  }

	   }
	}

};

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
	case "RETRIEVE_IN0601":
		ds_IN0601List.setAllData(resultData.ds_IN0601List);
		var findTreeName ;
		if(eqClsDiv == "EQ_PRCS") {
  			ds_IN0601PrcsList.setAllData(resultData.ds_IN0601List);

  		} else if(eqClsDiv == "EQ_TP") {
  			ds_IN0601TpList.setAllData(resultData.ds_IN0601List);


  		} else if(eqClsDiv == "EQ_LOC") {
  			ds_IN0601LocList.setAllData(resultData.ds_IN0601List);
  		} else if(eqClsDiv == "EQ_MY") {
  			ds_IN0601MyList.setAllData(resultData.ds_IN0601List);
  		}
  		//gf_SetSort(in0601List) ;
        if (ds_IN0601List.size() > 0) {
        	ds_IN0601List.setPosition(0);
        }
  		//넘겨온 param값 다시 초기화
  		v_woNo  = '';

        break;
	case "SAVE_IN0601":
		ds_IN0601List.apply();
		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
		cf_RetrieveIN0601();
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
	ds_IN0601List.saveRow();
	//ds_IN0601ListSub.saveRow();
	if (ds_IN0601List.isUpdate() ){
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}

function f_gridFilePopCallback(ds_FileAttach){
	var rowPos = ds_IN0601List.getPosition() ;
	if(ds_FileAttach.get(0,"fileCount") == 0) {		//파일수가 없을경우 fileAtchId 초기화
		$("#atchIcon").attr('class', 'fab fa-sistrix') ;
		ds_IN0601List.set(rowPos, "fileAtchId", "");
	} else {
		$("#atchIcon").attr('class', 'fas fa-save') ;
		ds_IN0601List.set(rowPos, "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
	}
	if(ds_FileAttach.get(0,"fileModify") == "Y") {		//파일을 수정했을 경우
		if(ds_IN0601List._rows[rowPos]._rowStatus == "NORMAL") {
			ds_IN0601List._rows[rowPos]._rowStatus = "UPDATE" ;
		}
	}
}