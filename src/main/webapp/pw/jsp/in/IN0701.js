﻿var ds_IN0701List = new DataSet(["companyCd", "actlYmd", "itemNo", "eqNm", "chkNo", "chkNm", "chkTp", "orgCd", "orgCdDesc", "cycleCd", "cycleTp", "cycleDesc", "chkSchdNo", "eqNo", "cmmnt"]);

﻿var ds_IN0701PrcsList = new DataSet(["companyCd",  "actlYmd", "itemNo", "eqNm", "chkNo", "chkNm", "chkTp", "orgCd", "orgCdDesc", "cycleCd", "cycleTp", "cycleDesc", "chkSchdNo", "eqNo", "cmmnt"]);
﻿var ds_IN0701TpList = new DataSet(["companyCd",  "actlYmd", "itemNo", "eqNm", "chkNo", "chkNm", "chkTp", "orgCd", "orgCdDesc", "cycleCd", "cycleTp", "cycleDesc", "chkSchdNo", "eqNo", "cmmnt"]);
﻿var ds_IN0701LocList = new DataSet(["companyCd",  "actlYmd", "itemNo", "eqNm", "chkNo", "chkNm", "chkTp", "orgCd", "orgCdDesc", "cycleCd", "cycleTp", "cycleDesc", "chkSchdNo", "eqNo", "cmmnt"]);
﻿var ds_IN0701MyList = new DataSet(["companyCd",  "actlYmd", "itemNo", "eqNm", "chkNo", "chkNm", "chkTp", "orgCd", "orgCdDesc", "cycleCd", "cycleTp", "cycleDesc", "chkSchdNo", "eqNo", "cmmnt"]);

var fds_ChkTp = new DataSet(["code", "value"]);   //점검구분

var ds_ChkTp = new DataSet(["code", "value"]);   //점검구분
var ds_UnchkYn = new DataSet(["code", "value"]);   //미점검확인여부
var newDate = new Date();
var picker = new ax5.ui.picker();

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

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
	in0701List = new ax5.ui.grid({
		target : $('#in0701List'),
		fixedWidth: false,
		columns : [ {key : "actlYmd", label : "점검계획일자", width: 90, align : "center" },
		            {key : "eqNo", label : "설비번호", width: 80, align : "center"},
		            {key : "eqNm", label : "설비명", width: 150, align : "left" },
		            {key : "chkNo", label : "점검번호", width: 80, align : "center"},
		            {key : "chkNm", label : "점검명", width: 210, align : "left"},
		            {key : "chkTp", label : "점검구분", width: 120, align : "left", editor: { type:"select"},
		            	config: {
		                    columnKeys: {
		                    optionValue: "code",
		                    optionText: "value"
		                },
		                options: ds_ChkTp}
		            },
		            {key : "orgCdDesc", label : "점검부서", width: 100, align : "center"},
		            {key : "cycleDesc", label : "주기", width: 80, align : "center"}
		          ]});

	in0701List = eval(gf_EnvGrid(in0701List)) ;

	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date

	$('#checkDate').ax5picker({direction: "top", content: {type: 'date'}});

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
	var CONST_FILTER_FIRST_OPTION = {code: "", value: "전체조회"};

	ds_IN0701List.bind(in0701List);

	fds_ChkTp.bind($("#fchkTp")[0], {val: "code", text: "value"});
	ds_UnchkYn.bind($("#funchkYn")[0], {val: "code", text: "value"});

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

		in0701List.repaint();
	});

	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		in0701List.repaint();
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


	$("#formRetrieve").click(function() {
		cf_RetrieveIN0701();
	});

	/*
	 * 점검계획일자 재지정 클릭 이벤트
	 * 재지정 할 점검일자를 입력하고 그리드에서 체크후 update실행
	 */
	$("#checkDateConfirmBtn").click(function(){
		cf_checkDateConfirm();
	});

	$("#checkBtn").click(function(){
		cf_checkBtn();
	});

	//엑셀 다운로드
	gf_ContextMenu(in0701List, "미점검_리스트_목록") ;

	//점검항목작성 그리드 이벤트
	in0701List.setEvents({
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
	    	},
		}
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});


	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {
			eqClsDiv = "EQ_PRCS";
			ds_IN0701List.setAllData(ds_IN0701PrcsList.getAllData());
			ds_IN0701List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_IN0701List.setAllData(ds_IN0701TpList.getAllData());
			ds_IN0701List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_IN0701List.setAllData(ds_IN0701LocList.getAllData());
			ds_IN0701List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_IN0701List.setAllData(ds_IN0701MyList.getAllData());
			ds_IN0701List.setPosition(CdRowNumMy);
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
	date1.setDate(date1.getDate() - 30);

	$("#fStartDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));
	$("#fEndDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

	gf_GetCommCds("CHECK_TYPE",  fds_ChkTp);
	gf_GetCommCds("UNCHK_YN",  ds_UnchkYn, function(){
		ds_UnchkYn.insert(0, {
			code: "",
			value : "전체"
		});
	});

	gf_GetCommCds("CHECK_TYPE",  ds_ChkTp);

	$('#fchkTp').multipleSelect({width: 200});

	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	cf_RetrieveIN0701Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

	cf_RetrieveIN0701();

}

function cf_RetrieveIN0701Tree(){
	ds_IN0701List.clear();
	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_IN0701List
	                , funcName : cf_RetrieveIN0701ToTree
	                , root : ""
	                  }
	cf_treeRender(treeParams);

	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_IN0701List
	                , funcName : cf_RetrieveIN0701ToTree
	                , root : ""
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);
}

function cf_RetrieveIN0701() {

	var fchkTp = gf_MultiSelectParam($("#fchkTp").val());
	var funchkYn = $("#funchkYn").val();

	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{revNo : gv_revNo},
			{companyCd : gv_companyCd},
			{fchkTp : fchkTp},
			{funchkYn : funchkYn}
	);

	gf_Transaction("RETRIEVE_IN0701", "/pw/in/retrieveIN0701.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveIN0701ToTree() {
	if (clsCd == 'N') return ;


	var params =  $.extend(
			{revNo : gv_revNo},
			{eqNo : clsCd},
			{eqClsDiv : eqClsDiv},
			{clsCdOne : clsCdOne},
			{userId : gv_userId},
			{companyCd : gv_companyCd}
	);

	gf_Transaction("RETRIEVE_IN0701", "/pw/in/retrieveIN0701ToTree.xpl", params, {}, "f_Callback", true);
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
	case "RETRIEVE_IN0701":
		ds_IN0701List.setAllData(resultData.ds_IN0701List);
		if(eqClsDiv == "EQ_PRCS") {
  			ds_IN0701PrcsList.setAllData(resultData.ds_IN0701List);
  		} else if(eqClsDiv == "EQ_TP") {
  			ds_IN0701TpList.setAllData(resultData.ds_IN0701List);
  		} else if(eqClsDiv == "EQ_LOC") {
  			ds_IN0701LocList.setAllData(resultData.ds_IN0701List);
  		} else if(eqClsDiv == "EQ_MY") {
  			ds_IN0701MyList.setAllData(resultData.ds_IN0701List);
  		}
  		gf_SetSort(in0701List) ;
        if (ds_IN0701List.size() > 0) {
        	ds_IN0701List.setPosition(0);
        }
        break;
	case "UPDATE_ACTLYMD_IN0701":
		$("#checkDate").val("");
		cf_RetrieveIN0701();
		break;
	case "UPDATE_CMMNT_IN0701":
		$("#cmmnt").val("");
		cf_RetrieveIN0701();
		break;
	default:
		break;
	}
}

function cf_checkDateConfirm(){
	var selectRows = ds_IN0701List.getSelectedRows();

	if( $("#checkDate").val() === ""){
		gf_ToastMsg("bqs.err.required", 'danger', 'Y', [gf_FindLang('점검일자')]) ;
	} else {
	   if(selectRows.length === 0){
		   gf_ToastMsg('bqs.inf.noSelectData', 'danger', 'N') ;
	   } else {
	      for(var i = 0; i < selectRows.length; i++){
		     var row =  selectRows[i];

		     var chkSchdNo = ds_IN0701List.get(row,"chkSchdNo");

	         var params = {
	                    revNo : gv_revNo,
	                    companyCd : gv_companyCd,
	        		    actlYmd : $("#checkDate").val(),
	        		    chkSchdNo : chkSchdNo
   			              };
             gf_Transaction("UPDATE_ACTLYMD_IN0701", "/pw/in/updateIN0701List.xpl", params, {}, "f_Callback", true);
	      }
	   }
	}
};

function cf_checkBtn(){
	var selectRows = ds_IN0701List.getSelectedRows();

	if( $("#cmmnt").val() === ""){
		gf_ToastMsg("bqs.err.required", 'danger', 'Y', [gf_FindLang('미점검확인내용')]) ;
	} else {
	   if(selectRows.length === 0){
		  gf_ToastMsg('bqs.inf.noSelectData', 'danger', 'N') ;
	   } else {
	      for(var i = 0; i < selectRows.length; i++){
	    	 var row =  selectRows[i];

		     var chkSchdNo = ds_IN0701List.get(row,"chkSchdNo");

	         var params = {
	                    revNo : gv_revNo,
	                    companyCd : gv_companyCd,
	        		    cmmnt : $("#cmmnt").val(),
	        		    chkSchdNo : chkSchdNo
   			              };
             gf_Transaction("UPDATE_CMMNT_IN0701", "/pw/in/updateIN0701List2.xpl", params, {}, "f_Callback", true);
	      }
	   }
	}
};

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
/**
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	ds_IN0701List.saveRow();
	if (ds_IN0701List.isUpdate()){
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}
