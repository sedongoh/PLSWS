var ds_IN0501List = new DataSet(["companyCd", "chkTp", "orgCd", "orgCdDesc", "itemNo", "eqNm", "chkNm", "hdrKey", "eqNo"]);

var ds_IN0501PrcsList = new DataSet(["companyCd", "chkTp", "orgCd", "orgCdDesc", "itemNo", "eqNm", "chkNm", "hdrKey", "eqNo"]);
var ds_IN0501TpList = new DataSet(["companyCd", "chkTp", "orgCd", "orgCdDesc", "itemNo", "eqNm", "chkNm", "hdrKey", "eqNo"]);
var ds_IN0501LocList = new DataSet(["companyCd", "chkTp", "orgCd", "orgCdDesc", "itemNo", "eqNm", "chkNm", "hdrKey", "eqNo"]);
var ds_IN0501MyList = new DataSet(["companyCd", "chkTp", "orgCd", "orgCdDesc", "itemNo", "eqNm", "chkNm", "hdrKey", "eqNo"]);

var ds_IN0501Sub01List = new DataSet([]);
var ds_IN0501CmplYmdList = new DataSet([ "cmplYmd" ]);

var ds_ChkTp = new DataSet(["code", "value"]);   //점검구분
var ds_InputTp = new DataSet(["code", "value"]);   //입력형태
var ds_UnitCd = new DataSet(["code", "value"]);   //단위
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
	//점검결과 검색
	in0501List = new ax5.ui.grid({
		target : $('#in0501List'),
		fixedWidth: false,
		columns : [ {key : "orgCdDesc", label : "점검부서", width: 80, align : "center" },
		            {key : "eqNo", label : "설비번호", width: 80, align : "center"},
		            {key : "eqNm", label : "설비명", width: 330, align : "left" },
		            {key : "chkNm", label : "점검명", width: 470, align : "left"}
		          ]});

	in0501List = eval(gf_EnvGrid(in0501List)) ;

	//점검결과 항목
	in0501Sub01List = new ax5.ui.grid({
		target : $('#in0501Sub01List'),
		body:{
			mergeCells: ["cycleDesc", "chkNo"]
		},
		//fixedWidth: false,
		columns : [ {key : "cycleDesc", label : "주기", width: 50, align : "center" },
			        {key : "chkNo", label : "점검번호", width: 60, align : "center" },
			        {key : "seqNo", label : "순번", width: 40, align : "center", editor: {type: "text"} },
		            {key : "chkDtlNm", label : "점검항목", width: 200, align : "left", editor: {type: "text"} },
		            {key : "chkPartDesc", label : "부위", width: 40, align : "left", editor: {type: "text"} },
		            {key : "inputTp", label : "입력형태", width: 60, align : "center", editor:{ type:"select"},
		            	config: {
		                    columnKeys: {
		                    optionValue: "code",
		                    optionText: "value"
		                },
		                options: ds_InputTp}
		            },
		            {key : "unitNm", label : "단위", width: 50, align : "center", editor: {type: "text"} }

		          ]});

	in0501Sub01List = eval(gf_EnvGrid(in0501Sub01List)) ;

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

	ds_IN0501List.bind(in0501List);
	ds_IN0501Sub01List.bind(in0501Sub01List);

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

		in0501List.repaint();
	});

	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		in0501List.repaint();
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
			userId : $("#fchkUserId").val(),
			companyCd : gv_companyCd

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
		cf_RetrieveIN0501();
	});

	//점검항목작성 그리드 이벤트
	in0501List.setEvents({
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
					cf_RetrieveIN0501ListSub(obj.item.hdrKey);
				}
	    	},
		}
	});

	//엑셀 다운로드
	gf_ContextMenu(in0501List, "점검결과_목록") ;
	gf_ContextMenu(in0501Sub01List, "점검결과_항목") ;

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});


	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {
			eqClsDiv = "EQ_PRCS";
			ds_IN0501List.setAllData(ds_IN0501PrcsList.getAllData());
			ds_IN0501List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_IN0501List.setAllData(ds_IN0501TpList.getAllData());
			ds_IN0501List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_IN0501List.setAllData(ds_IN0501LocList.getAllData());
			ds_IN0501List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_IN0501List.setAllData(ds_IN0501MyList.getAllData());
			ds_IN0501List.setPosition(CdRowNumMy);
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

    gf_GetCommCds("INPUT_TYPE",ds_InputTp);
    gf_GetCommCds("UNIT_CD", ds_UnitCd);

	$("#forgCd").val(gv_orgCd);
	$("#forgCdDesc").val(gv_orgNm);
	$("#fchkUserId").val(gv_userId);
	$("#fchkUserNm").val(gv_userNm);

	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	cf_RetrieveIN0501Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

	cf_RetrieveIN0501();

}

function cf_RetrieveIN0501Tree(){
	ds_IN0501List.clear();
	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_IN0501List
	                , funcName : cf_RetrieveIN0501ToTree
	                , root : ""
	                  }
	cf_treeRender(treeParams);

	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_IN0501List
	                , funcName : cf_RetrieveIN0501ToTree
	                , root : ""
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);
}

function cf_RetrieveIN0501() {

	var params = $.extend($("#searchForm").serializeObject(),
			{revNo : gv_revNo},
			{companyCd : gv_companyCd},
			{fStartDate : $("#fStartDate").val()},
			{fEndDate : $("#fEndDate").val()},
			{fchkUserId : $("#fchkUserId").val()},
			{fchkNm : $("#fchkNm").val()},
			{feqNo : $("#feqNo").val()},
			{forgCd : $("#forgCd").val()}

	);

	gf_Transaction("RETRIEVE_IN0501", "/pw/in/retrieveIN0501.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveIN0501ToTree() {
	if (clsCd == 'N') return ;

	var params = $.extend(
			{revNo : gv_revNo},
			{companyCd : gv_companyCd},
			{eqNo : clsCd},
			{eqClsDiv : eqClsDiv},
			{clsCdOne : clsCdOne},
			{userId : gv_userId}
	);

	gf_Transaction("RETRIEVE_IN0501", "/pw/in/retrieveIN0501ToTree.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveIN0501ListSub(hdrKey){
	var params = {
	    revNo : gv_revNo,
	    companyCd : gv_companyCd,
		hdrKey : hdrKey,
		fStartDate : $("#fStartDate").val(),
		fEndDate : $("#fEndDate").val()
	};

	gf_Transaction("RETRIEVE_IN0501SUB", "/pw/in/retrieveIN0501Sub.xpl", params, {}, "f_Callback", true);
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
	case "RETRIEVE_IN0501":
		ds_IN0501List.setAllData(resultData.ds_IN0501List);
		if(eqClsDiv == "EQ_PRCS") {
  			ds_IN0501PrcsList.setAllData(resultData.ds_IN0501List);
  		} else if(eqClsDiv == "EQ_TP") {
  			ds_IN0501TpList.setAllData(resultData.ds_IN0501List);
  		} else if(eqClsDiv == "EQ_LOC") {
  			ds_IN0501LocList.setAllData(resultData.ds_IN0501List);
  		} else if(eqClsDiv == "EQ_MY") {
  			ds_IN0501MyList.setAllData(resultData.ds_IN0501List);
  		}
  		gf_SetSort(in0501List) ;
        if (ds_IN0501List.size() > 0) {
        	ds_IN0501List.setPosition(0);
        } else {
        	ds_IN0501Sub01List.clear();

        }
		break;
	case "RETRIEVE_IN0501SUB":
		//cf_SetComponents_Sub();
		in0501Sub01List = eval(gf_EnvGrid(in0501Sub01List)) ;

		ds_IN0501Sub01List.bind(in0501Sub01List);

		ds_IN0501CmplYmdList.setAllData(resultData.cmplYmdList);
  		gf_SetSort(in0501Sub01List) ;

		for(i= 0 ; i < ds_IN0501CmplYmdList.size(); i++){

			in0501Sub01List.addColumn({label: resultData.cmplYmdList[i].cmplYmd, columns : [{key: 'chkVal' + resultData.cmplYmdList[i].cmplYmd, label:"점검수치", align:"right"}, {key: 'chkSts' + resultData.cmplYmdList[i].cmplYmd, label:"점검결과", align:"center"}]});

		}

		ds_IN0501Sub01List.setAllData(resultData.ds_IN0501Sub01List);
		var in0501ListSubSize = ds_IN0501Sub01List.size();

		if ( in0501ListSubSize > 0){
		   ds_IN0501Sub01List.setPosition(0);
		}
  		gf_SetSort(in0501Sub01List) ;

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
	ds_IN0501List.saveRow();
	ds_IN0501Sub01List.saveRow();
	if (ds_IN0501List.isUpdate() || ds_IN0501Sub01List.isUpdate()){
		return gf_ToastMsg('gw.cfm.tabClosed', 'danger', 'Y') ;
	}
}
