/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_WO0401List = new DataSet(["companyCd", "inputNo", "inputNm", "eqNo", "eqNm", "workDesc", "orgCd","orgDesc","workUserId","workUserNm", "fileAtchId", "startYmd","endYmd","startTime","endTime", "fileCnt"]);

var ds_WO0401PrcsList = new DataSet(["companyCd", "inputNo", "inputNm", "eqNo", "eqNm", "workDesc", "orgCd","orgDesc","workUserId","workUserNm", "fileAtchId", "startYmd","endYmd","startTime","endTime", "fileCnt"]);

var ds_WO0401TpList = new DataSet(["companyCd", "inputNo", "inputNm", "eqNo", "eqNm", "workDesc", "orgCd","orgDesc","workUserId","workUserNm", "fileAtchId", "startYmd","endYmd","startTime","endTime", "fileCnt"]);

var ds_WO0401LocList = new DataSet(["companyCd", "inputNo", "inputNm", "eqNo", "eqNm", "workDesc", "orgCd","orgDesc","workUserId","workUserNm", "fileAtchId", "startYmd","endYmd","startTime","endTime", "fileCnt"]);

var ds_WO0401MyList = new DataSet(["companyCd", "inputNo", "inputNm", "eqNo", "eqNm", "workDesc", "orgCd","orgDesc","workUserId","workUserNm", "fileAtchId", "startYmd","endYmd","startTime","endTime", "fileCnt"]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

var newDate = new Date();
var picker = new ax5.ui.picker();

/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);

/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var CdRowNum = 0 ;
var SymptmRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var CdRowNumMy = -1 ;
var eqClsDiv = "EQ_PRCS";
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수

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
	wo0401List = new ax5.ui.grid({
        target: $('#wo0401List'),
        columns: [
                  {}
        ]
	});

	wo0401List = eval(gf_EnvGrid(wo0401List)) ;

	$("#treeTabs").tabs({
		active : 0
	});

    $('#startYmd').ax5picker({direction: "bottom", content: {type: 'date'}});
    $('#endYmd').ax5picker({direction: "bottom", content: {type: 'date'}});
	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date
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
	ds_WO0401List.bind(wo0401List);

	ds_WO0401List.bind($("#wo0401Form")[0]);


	/*Selector box (System) to the data set (the system) and to bind. Selector box (Local) in the data set (Local) to bind to.*/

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
	   gf_ContextMenu(wo0401List, "수기작업결과") ;


	$('#startTime, #endTime').mouseleave(function() {
		if(this.value == '') {
			this.value = '00:00';
		}
	});

	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#wo0401Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#wo0401Retrieve").click(function(){
		cf_RetrieveWO0401List();
	});
	/* Menu for storing. */
	$("#wo0401Save").click(function(){
		ds_WO0401List.saveRow();
		cf_SaveWO0401();
	});

	/* Open Excel Upload Popup. */
	$("#excelUpload").click(function(){
		console.log("Excel Upload");
		 var newWin = gf_PostOpen("/sys/jsp/comp/excelUpload.jsp", null, "toolbar=no,scrollbars=no,width=600,height=400");

	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){

			fv_GvSingleData = gf_GetDBSequence("SQWO_INPUT_01");

			var row = gf_DataSetAddRow(ds_WO0401List) ;
			ds_WO0401List.set(row, "inputNo", fv_GvSingleData);
			ds_WO0401List.set(row, "companyCd", gv_companyCd);
			ds_WO0401List.set(row, "workUserId", gv_userId);
			ds_WO0401List.set(row, "workUserNm", gv_userNm);
			ds_WO0401List.set(row, "orgCd", gv_orgCd);
			ds_WO0401List.set(row, "orgDesc", gv_orgNm);

			ds_WO0401List.set(row, "startYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
			ds_WO0401List.set(row, "endYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
			ds_WO0401List.set(row, "startTime", "00:00");
			ds_WO0401List.set(row, "endTime", "00:00");

			$("#wo0401Form :input").removeAttr('disabled');

	});

	/* To undo the work of the Menu. */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_WO0401List) ;
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});


	//검색 부서 버튼이벤트
	$("#forgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			orgCd : "",
			companyCd : gv_companyCd,
			orgNm : ""
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#fOrgCd").val(data["orgCd"]);
        	$("#fOrgNm").val(data["orgNm"]);
		});
	});

	$("#btnfileAtchPop").click(function(){
		if(ds_WO0401List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}
		var pos = ds_WO0401List.getPosition();
		var param = {
					fileAttach : ds_WO0401List.get(pos, "fileAtchId")
					, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
				};
				gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
	});

	//상세정보 설비 버튼 이벤트
	$("#eqNoBtn").on("click",function(event){
		if(ds_WO0401List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_WO0401List.getPosition();
		var datas = {
			eqNo : ds_WO0401List.get(position,"eqNo")
		  , companyCd : gv_companyCd
		  , revNo : gv_revNo
		  , treeOrgCd : gv_treeOrgCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
        	ds_WO0401List.set(position, "eqNm", data["eqNm"]);
        	ds_WO0401List.set(position, "eqNo", data["eqNo"]);
		});
	});

	//작업자 버튼 이벤트
	$("#workUserCdBtn").on("click",function(event){
		if(ds_WO0401List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_WO0401List.getPosition();
		var datas = {
			 userId : ds_WO0401List.get(position,"workUserId")
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			ds_WO0401List.set(position, "workUserId", data["userId"]);
        	ds_WO0401List.set(position, "workUserNm", data["userNm"]);
        	ds_WO0401List.set(position, "orgCd", data["orgCd"]);
			ds_WO0401List.set(position, "orgDesc", data["orgCdNm"]);
		});
	});

	$("#orgCdBtn").click(function(){
		if(ds_WO0401List.size() === 0){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		var pos = ds_WO0401List.getPosition();
		if(pos < 0)
			return;

		event.preventDefault();
		var datas = {
			  orgCd : ds_WO0401List.get(pos, "orgCd")
			, companyCd : ds_WO0401List.get(pos, "companyCd")
			, orgNm : ds_WO0401List.get(pos, "orgDesc")
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			ds_WO0401List.set(pos, "orgCd", data["orgCd"]);
			ds_WO0401List.set(pos, "orgDesc", data["orgNm"]);
		});
	});

	$("#feqNoBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			eqNo : $("#feqNo").val()
		  , companyCd : gv_companyCd
		  , revNo : gv_revNo
		  , treeOrgCd : gv_treeOrgCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
        	$("#feqNoDesc").val(data["eqNm"]);
		});
	});

	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		wo0401List.repaint();
	});

	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		wo0401List.repaint();
	});

	//문서 그리드 이벤트
	wo0401List.setEvents({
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

				if(obj.list[obj.dindex].fileAtchId != "") {
					$('#atchIcon').attr('class','far fa-save');
				}
				if(obj.list[obj.dindex].fileAtchId == "") {
					$('#atchIcon').attr('class','fab fa-sistrix');
				}

	    	}
		}
	});

	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {
			eqClsDiv = "EQ_PRCS";
			ds_WO0401List.setAllData(ds_WO0401PrcsList.getAllData());
			ds_WO0401List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_WO0401List.setAllData(ds_WO0401TpList.getAllData());
			ds_WO0401List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_WO0401List.setAllData(ds_WO0401LocList.getAllData());
			ds_WO0401List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_WO0401List.setAllData(ds_WO0401MyList.getAllData());
			ds_WO0401List.setPosition(CdRowNumMy);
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
* @class Grid Attach File Popup Callback
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_gridFilePopCallback(ds_FileAttach){
	var rowPos = ds_WO0401List.getPosition() ;
	if(ds_FileAttach.get(0,"fileCount") == 0) {		//파일수가 없을경우 fileAtchId 초기화
		$("#atchIcon").attr('class', 'fab fa-sistrix') ;
		ds_WO0401List.set(rowPos, "fileAtchId", "");
	} else {
		$("#atchIcon").attr('class', 'fas fa-save') ;
		ds_WO0401List.set(rowPos, "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
	}
	if(ds_FileAttach.get(0,"fileModify") == "Y") {		//파일을 수정했을 경우
		if(ds_WO0401List._rows[rowPos]._rowStatus == "NORMAL") {
			ds_WO0401List._rows[rowPos]._rowStatus = "UPDATE" ;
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

	$("#fStartYmd").val(ax5.util.date((new Date()), {add:{d:-7}, return:'yyyy-MM-dd'}));
	$("#fEndYmd").val(ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));

	$("#fOrgCd").val(gv_orgCd);
	$("#fOrgNm").val(gv_orgNm);

	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	cf_RetrieveWO0401Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');


	$('#startTimeGrp1').datetimepicker({
		format: 'HH:mm'
    });
	$('#endTimeGrp1').datetimepicker({
		format: 'HH:mm'
	});

	$("#fStartYmd").val(ax5.util.date((new Date()), {add:{d:-7}, return:'yyyy-MM-dd'}));
	$("#fEndYmd").val(ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));

	$("#fOrgCd").val(gv_orgCd);
	$("#fOrgNm").val(gv_orgNm);

}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveWO0401Tree(){
	ds_WO0401List.clear();
	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_WO0401List
	                , funcName : cf_RetrieveWO0401ListToTree
	                , root : ""
	                  }
	cf_treeRender(treeParams);


	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_WO0401List
	                , funcName : cf_RetrieveWO0401ListToTree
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
function cf_RetrieveWO0401List(){

	var params = {
			revNo     : gv_revNo,
			companyCd : gv_companyCd,
			fInputNo  : $("#fInputNo").val(),
			fInputNm  : $("#fInputNm").val(),
			feqNo     : $("#feqNo").val(),
			fOrgCd    : $("#fOrgCd").val(),
			fStartYmd :  $("#fStartYmd").val(),
			fEndYmd   :  $("#fEndYmd").val()
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/wo/retrieveWO0401List.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveWO0401ListToTree(){


	if (clsCd == 'N') return ;

	var params = {
			revNo     : gv_revNo,
			companyCd : gv_companyCd,
			eqNo      : clsCd,
			eqClsDiv  : eqClsDiv,
			clsCdOne  : clsCdOne,				//Tree 클릭했을떄의 설비번호
			userId    : gv_userId,
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/wo/retrieveWO0401ListToTree.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Menu for storing.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveWO0401(){

	if(!ds_WO0401List.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	}
	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('wo0401List')) {
		return false ;
	}

	var fileAtchId = ds_WO0401List.get(CdRowNum, "fileAtchId");
	var params = {
			fileAtchId:fileAtchId
	};
	var dataSets = {
			ds_WO0401List : ds_WO0401List.getAllData("U")
	};

	gf_Transaction("SAVE_WO0401", "/pw/wo/saveWO0401.xpl", params, dataSets, "f_Callback", true);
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
	  		ds_WO0401List.setAllData(resultData.ds_WO0401List);
	  		if(eqClsDiv == "EQ_PRCS") {
	  			ds_WO0401PrcsList.setAllData(resultData.ds_WO0401List);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_WO0401TpList.setAllData(resultData.ds_WO0401List);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_WO0401LocList.setAllData(resultData.ds_WO0401List);
	  		} else if(eqClsDiv == "EQ_MY") {
	  			ds_WO0401MyList.setAllData(resultData.ds_WO0401List);
	  		}
	  		gf_SetSort(wo0401List) ;
	  		if (ds_WO0401List.size() > 0) {
	  			ds_WO0401List.setPosition(0);
	        }
			break;
	  	case "SAVE_WO0401" :
	  		ds_WO0401List.apply();

		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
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
    if(ds_WO0401List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}

