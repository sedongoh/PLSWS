/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_PM0101List = new DataSet([ "thingId", "thingNm", "thingUseDiv", "eqNo", "eqNm", "barCd", "qrCd", "thingSts", "dataCycle", "dataUnit", "chkStdVal", "chkMinVal",
									"chkMaxVal", "warnMinVal", "warnMaxVal", "cmmnt", "useYn" ]);
var ds_PM0101PrcsList = new DataSet(["thingId", "thingNm", "thingUseDiv", "eqNo", "eqNm", "barCd", "qrCd", "thingSts", "dataCycle", "dataUnit", "chkStdVal", "chkMinVal",
                             		"chkMaxVal", "warnMinVal", "warnMaxVal", "cmmnt", "useYn" ]);
var ds_PM0101TpList = new DataSet(["thingId", "thingNm", "thingUseDiv", "eqNo", "eqNm", "barCd", "qrCd", "thingSts", "dataCycle", "dataUnit", "chkStdVal", "chkMinVal",
                             		"chkMaxVal", "warnMinVal", "warnMaxVal", "cmmnt", "useYn" ]);
var ds_PM0101LocList = new DataSet(["thingId", "thingNm", "thingUseDiv", "eqNo", "eqNm", "barCd", "qrCd", "thingSts", "dataCycle", "dataUnit", "chkStdVal", "chkMinVal",
                            		"chkMaxVal", "warnMinVal", "warnMaxVal", "cmmnt", "useYn" ]);
var ds_PM0101MyList = new DataSet(["thingId", "thingNm", "thingUseDiv", "eqNo", "eqNm", "barCd", "qrCd", "thingSts", "dataCycle", "dataUnit", "chkStdVal", "chkMinVal",
                           			"chkMaxVal", "warnMinVal", "warnMaxVal", "cmmnt", "useYn" ]);

var ds_PM0101Sub01List = new DataSet([ "hisNo", "thingId", "thingNm", "thingUseDiv", "eqNo", "eqNm", "barCd", "qrCd", "thingSts", "dataCycle", "dataUnit", "chkStdVal",
                               		"chkMinVal", "chkMaxVal", "warnMinVal", "warnMaxVal", "cmmnt", "useYn", "dataDiv" ]);

var ds_PM0101Sub02List = new DataSet([ "tid", "thingId", "thingNm", "thingValue", "thingSts", "thingUseDiv", "eqNo", "eqNm", "dataCycle", "eventTime" ]);
var ds_PM0101Sub03List = new DataSet([ "tid", "tidSeq", "thingId", "thingNm", "thingValue", "eventDiv", "eventCls", "eqNo", "eqNm", "dataCycle", "eventTime" ]);

var fds_ThingUseDiv = new DataSet([ "code", "value" ]); // THING구분
var fds_ThingSts = new DataSet([ "code", "value" ]); // THING상태

var ds_ThingUseDiv = new DataSet([ "code", "value" ]); // THING구분
var ds_ThingSts = new DataSet([ "code", "value" ]); // THING상태

var ds_DataUnit = new DataSet([ "code", "value" ]); // 자료단위
var ds_UseYn = new DataSet([ "code", "value" ]); // 사용유무
var ds_DataDiv = new DataSet([ "code", "value" ]); // 데이터입력구분

var ds_EventDiv = new DataSet([ "code", "value" ]); // 전송구분
var ds_EventCls = new DataSet([ "code", "value" ]); // 전송분류

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);

var newDate = new Date();
/* Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;

var v_ThingId = "";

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
    $('#fStartDate1').ax5picker({direction: "bottom", content: {type: 'date'}});
    $('#fEndDate1').ax5picker({direction: "bottom", content: {type: 'date'}});

    $('#fStartDate2').ax5picker({direction: "bottom", content: {type: 'date'}});
    $('#fEndDate2').ax5picker({direction: "bottom", content: {type: 'date'}});

}

/**
 * @class When Form Onload - Component Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_SetComponents() {

	pm0101List = new ax5.ui.grid({
		target : $('#pm0101List'),
		fixedWidth : false,
		columns : [{}]
	});

	pm0101List = eval(gf_EnvGrid(pm0101List));

	pm0101Sub01List = new ax5.ui.grid({
		target : $('#pm0101Sub01List'),
		fixedWidth : false,
		columns : [ { } ]
	});

	pm0101Sub01List = eval(gf_EnvGrid(pm0101Sub01List));

	pm0101Sub02List = new ax5.ui.grid({
		target : $('#pm0101Sub02List'),
		fixedWidth : false,
		columns : [ { } ]
	});

	pm0101Sub02List = eval(gf_EnvGrid(pm0101Sub02List));

	pm0101Sub03List = new ax5.ui.grid({
		target : $('#pm0101Sub03List'),
		fixedWidth : false,
		columns : [ { } ]
	});

	pm0101Sub03List = eval(gf_EnvGrid(pm0101Sub03List));

	$("#tabs").tabs({
		active : 0
	});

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

	ds_PM0101List.bind(pm0101List);
	ds_PM0101Sub01List.bind(pm0101Sub01List);
	ds_PM0101Sub02List.bind(pm0101Sub02List);
	ds_PM0101Sub03List.bind(pm0101Sub03List);

	// 상세화면
	ds_PM0101List.bind($("#pm0101Form")[0]);

	ds_UseYn.bind($("#useYn")[0], {val: "code", text: "value"});

	fds_ThingUseDiv.bind($("#fthingUseDiv")[0], {
		val : "code",
		text : "value"
	});
	fds_ThingSts.bind($("#fthingSts")[0], {
		val : "code",
		text : "value"
	});
	ds_ThingUseDiv.bind($("#thingUseDiv")[0], {
		val : "code",
		text : "value"
	});
	ds_ThingSts.bind($("#thingSts")[0], {
		val : "code",
		text : "value"
	});

	ds_DataUnit.bind($("#dataUnit")[0], {
		val : "code",
		text : "value"
	});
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

		pm0101List.repaint();
	});

	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		pm0101List.repaint();
	});

	// 점검항목작성 그리드 이벤트
	pm0101List.setEvents({
		body : {
			// Row 변경시 이벤트
			onRowChanged : function(obj) {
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
				v_ThingId = obj.list[obj.dindex].thingId;
				ds_PM0101Sub02List.clear();
				ds_PM0101Sub03List.clear();

				if(eqClsDiv == "EQ_PRCS") {
					CdRowNumPrcs = CdRowNum ;
				} else if(eqClsDiv == "EQ_TP") {
					CdRowNumTp = CdRowNum ;
				} else if(eqClsDiv == "EQ_LOC") {
					CdRowNumLoc = CdRowNum ;
				} else if(eqClsDiv == "EQ_MY") {
					CdRowNumMy = CdRowNum ;
				}

				if (obj.dindex > -1) {
					cf_RetrievePM0101ListSub(obj.item.thingId);
				}
			}
		}
	});

	pm0101Sub02List.setEvents({
		body : {
			onDblClick : function(obj){
				parent.$("#main").hide(0, function(){
					parent.$("#tabMain").show(0, function(){
					});
				});

				params = {
						revNo : gv_revNo,
						thingId    : obj.item.thingId,
						startDate  : $("#fStartDate1").val(),
						startTime  : $("#fStartTime1").val(),
						endDate    : $("#fEndDate1").val(),
						endTime    : $("#fEndTime1").val()
				}
				parent.f_AddTab("PM0201", params) ;
			}
		}
	});

	pm0101Sub03List.setEvents({
		body : {
			onDblClick : function(obj){
				parent.$("#main").hide(0, function(){
					parent.$("#tabMain").show(0, function(){
					});
				});

				params = {
					revNo : gv_revNo,
					thingId    : obj.item.thingId,
					startDate  : $("#fStartDate2").val(),
					startTime  : $("#fStartTime2").val(),
					endDate    : $("#fEndDate2").val(),
					endTime    : $("#fEndTime2").val()
				}
				parent.f_AddTab("PM0202", params) ;

			}
		}
	});


	// 상세정보 설비 버튼 이벤트
	$("#eqNoBtn").on("click", function(event) {
		event.preventDefault();

		if (ds_PM0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}

		var position = ds_PM0101List.getPosition();
		var datas = {
			 eqNo : ds_PM0101List.get(position, "eqNo")
		   , revNo : gv_revNo
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			ds_PM0101List.set(position, "eqNo", data["eqNo"]);
			ds_PM0101List.set(position, "eqNm", data["eqNm"]);
		});
	});

	$("#eqNo").on("keyup", function() {
		if ($("#eqNo").val() === "") {
			$("#eqNm").val("");
		}
	});

	$("#feqNoBtn").on("click", function(event) {
		event.preventDefault();
		var datas = {
			 eqNo : $("#feqNo").val()
		   , revNo : gv_revNo
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
			$("#feqNoDesc").val(data["eqNm"]);
		});
	});

	$("#feqNo").on("keyup", function() {
		if ($("#feqNo").val() === "") {
			$("#feqNoDesc").val("");
		}
	});

	$("#formRetrieve").click(function() {
		cf_RetrievePM0101List();
	});

	$("#retrievevSub2").click(function() {
		if (v_ThingId === "") {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}
		cf_RetrievePM0101ListSub02();
	});

	$("#retrievevSub3").click(function() {
		if (v_ThingId === "") {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}
		cf_RetrievePM0101ListSub03();
	});

	$("#formSave").click(function() {
		cf_Save();
	});

	/* Add Row */
	$("#addRowSave").click(function(){
		/*
			var row = gf_DataSetAddRow(ds_PM0101List) ;
			if ( selectEqNo != undefined ) {
				if ( selectEqNo != '!' ){
					ds_PM0101List.set(row, "eqNo", selectEqNo);
					ds_PM0101List.set(row, "thingUseDiv", "EQ");
				}
			}
			ds_PM0101List.set(row, "useYn", "Y");
			ds_PM0101List.set(row, "thingSts", "NOT");
			*/
		cf_RetrievePM0101NotList();
	});

	/* Delete Row */
	$("#delRowSave").click(function() {
		gf_DataSetChkDel(ds_PM0101List);
		if (ds_PM0101List.size() > 0) {
			ds_PM0101List.setPosition(0);
		}
	});
	/* Cancel */
	$("#cancelBtnSave").click(function() {
		ds_PM0101List.reset();
		if (ds_PM0101List.size() > 0)
			ds_PM0101List.setPosition(0);
	});

	// 엑셀 다운로드
	gf_ContextMenu(pm0101List, "THING관리");
	gf_ContextMenu(pm0101Sub01List, "THING이력");
	gf_ContextMenu(pm0101Sub02List, "자료전송내역");
	gf_ContextMenu(pm0101Sub03List, "자료전송이력");

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});


	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {
			eqClsDiv = "EQ_PRCS";
			ds_PM0101List.setAllData(ds_PM0101PrcsList.getAllData());
			ds_PM0101List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_PM0101List.setAllData(ds_PM0101TpList.getAllData());
			ds_PM0101List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_PM0101List.setAllData(ds_PM0101LocList.getAllData());
			ds_PM0101List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_PM0101List.setAllData(ds_PM0101MyList.getAllData());
			ds_PM0101List.setPosition(CdRowNumMy);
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
	var CONST_FILTER_FIRST_OPTION = {
		code : "",
		value : ""
	};
	var CONST_FILTER_EMPTY = {
		code : "",
		value : ""
	};

	gf_GetCommCds("SM009",  ds_UseYn, function() {
		ds_UseYn.insert(0, CONST_FILTER_EMPTY);
	});

	gf_GetCommCds("EVENT_DIV" , ds_EventDiv);
	gf_GetCommCds("EVENT_CLS", ds_EventCls);
	gf_GetCommCds("DATA_DIV",  ds_DataDiv);
	gf_GetCommCds("THING_USE_DIV" , fds_ThingUseDiv);

	gf_GetCommCds("THING_USE_DIV", ds_ThingUseDiv, function() {
		ds_ThingUseDiv.insert(0, CONST_FILTER_EMPTY);
	});

	gf_GetCommCds("THING_STS", fds_ThingSts);

	gf_GetCommCds("THING_STS", ds_ThingSts, function() {
		ds_ThingSts.insert(0, CONST_FILTER_EMPTY);
	});

	gf_GetCommCds("DATA_UNIT", ds_DataUnit, function() {
		ds_DataUnit.insert(0, CONST_FILTER_EMPTY);
	});

	$('#fthingUseDiv').multipleSelect({
		width : 200
	});

	$('#fthingSts').multipleSelect({
		width : 200
	});


	$('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');
	$('#tabs-3').attr('class','tab-pane');
	$('#tabs-4').attr('class','tab-pane');

	//설비공정 Tree값
	//gf_GetCommCds("EQ_PRCS_M",  ds_PrcsTree);
	//설비종류 Tree값
	//gf_GetCommCds("EQ_TP_M",  ds_TpTree);
	//설비위치 Tree값
	//gf_GetCommCds("EQ_LOC_M",  ds_LocTree);

	ds_PrcsTree = parent.gds_PrcsTreeM ;
	ds_TpTree = parent.gds_TpTreeM ;
	ds_LocTree = parent.gds_LocTreeM ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs ;


	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	cf_RetrievePM0101Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');

    var date1 = new Date();
	date1.setDate(date1.getDate() - 7);

	$("#fStartDate1").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));
	$("#fEndDate1").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

	$("#fStartDate2").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));
	$("#fEndDate2").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

	$("#startTimeGrp1").datetimepicker({
        format: 'HH:mm:ss'
    });
	$("#endTimeGrp1").datetimepicker({
        format: 'HH:mm:ss'
    });

	$("#startTimeGrp2").datetimepicker({
        format: 'HH:mm:ss'
    });
	$("#endTimeGrp2").datetimepicker({
        format: 'HH:mm:ss'
    });
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrievePM0101Tree(){
	ds_PM0101List.clear();
	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_PM0101List
	                , funcName : cf_RetrievePM0101List
	                , root : ""
	                  }
	cf_treeRender(treeParams);


	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_PM0101List
	                , funcName : cf_RetrievePM0101List
	                , root : ""
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);
}

function cf_RetrievePM0101List() {
	if (clsCd == 'N') return ;

	var fthingUseDiv = gf_MultiSelectParam($("#fthingUseDiv").val());
	var fthingSts = gf_MultiSelectParam($("#fthingSts").val());

	var params = {
			revNo : gv_revNo,
			eqNo         : clsCd,
			eqCls        : eqCls,
			userId       : gv_userId,
			fthingUseDiv : fthingUseDiv,
			fthingSts    : fthingSts,
			fthingNm     : $("#fthingNm").val(),
			feqNo        : $("#feqNo").val()
	};

	gf_Transaction("RETRIEVE_PM0101", "/pw/pm/retrievePM0101.xpl", params, {}, "f_Callback", true);
}

function cf_RetrievePM0101NotList() {
	if (clsCd == 'N') return ;

	var fthingUseDiv = gf_MultiSelectParam($("#fthingUseDiv").val());
	var fthingSts = gf_MultiSelectParam($("#fthingSts").val());

	var params = {
			revNo : gv_revNo,
			eqNo         : clsCd,
			eqCls        : eqCls,
			userId       : gv_userId,
			fthingUseDiv : fthingUseDiv,
			fthingSts    : fthingSts,
			fthingNm     : $("#fthingNm").val(),
			feqNo        : $("#feqNo").val()
	};

	gf_Transaction("RETRIEVE_PM0101_NOT", "/pw/pm/retrievePM0101Not.xpl", params, {}, "f_Callback", true);
}

function cf_RetrievePM0101ListSub(thingId) {
	var params = {
			revNo : gv_revNo,
			thingId : thingId
	};
	gf_Transaction("RETRIEVE_PM0101SUB", "/pw/pm/retrievePM0101Sub.xpl", params, {}, "f_Callback", true);
}

function cf_RetrievePM0101ListSub02() {
	var params = {
			revNo : gv_revNo,
			fStartDate1 : $("#fStartDate1").val() + ' ' + $("#fStartTime1").val(),
			fEndDate1   : $("#fEndDate1").val() + ' ' + $("#fEndTime1").val(),
			thingId     : v_ThingId
	}

	gf_Transaction("RETRIEVE_PM0101SUB02", "/pw/pm/retrievePM0101Sub02.xpl", params, {}, "f_Callback", true);

}

function cf_RetrievePM0101ListSub03() {
	var params = {
			revNo : gv_revNo,
			fStartDate2 : $("#fStartDate2").val() + ' ' + $("#fStartTime2").val(),
			fEndDate2   : $("#fEndDate2").val() + ' ' + $("#fEndTime2").val(),
			thingId     : v_ThingId
	}

	gf_Transaction("RETRIEVE_PM0101SUB03", "/pw/pm/retrievePM0101Sub03.xpl", params, {}, "f_Callback", true);

}


/**
 * @class 점검데이터 기본정보 Save.
 * @author
 * @since
 * @version 1.0
 */
function cf_Save() {
	var params = {};
	var dataSets = null;

	if (!ds_PM0101List.isUpdate() ) {
		gf_ToastMsg("bqs.err.noSaveData", 'danger', 'N');
		return;
	}

	// 필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('pm0101List')) {
		return false;
	}

	dataSets = {
		ds_PM0101List : ds_PM0101List.getAllData("U")
	};

	gf_Transaction("SAVE_PM0101List", "/pw/pm/savePM0101List.xpl", params, dataSets, "f_Callback", true);
}

/**
 * @class Input Data Check gf_ValChk() 함수에서 호출함 / 필수및 길이 이외의 Valildation만 체크함
 * @author
 * @since
 * @version 1.0
 */
function cf_dataCheck() {

	var msg = [];
	var grdNm = [];
	var k = 0;
	var row = 0;

	return msg;

}

/**
 * @class Transaction Callback Function
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function f_Callback(strSvcId, resultData) {
	if (!gf_ChkTransaction(strSvcId, resultData, true)) {
		return;
	}

	switch (strSvcId) {
	case "RETRIEVE_PM0101":
		if (ds_PM0101List.size() === 0) {
			ds_PM0101List.clear();
		}

		ds_PM0101List.setAllData(resultData.ds_PM0101List);
		if(eqClsDiv == "EQ_PRCS") {
  			ds_PM0101PrcsList.setAllData(resultData.ds_PM0101List);
  		} else if(eqClsDiv == "EQ_TP") {
  			ds_PM0101TpList.setAllData(resultData.ds_PM0101List);
  		} else if(eqClsDiv == "EQ_LOC") {
  			ds_PM0101LocList.setAllData(resultData.ds_PM0101List);
  		} else if(eqClsDiv == "EQ_MY") {
  			ds_PM0101MyList.setAllData(resultData.ds_PM0101List);
  		}
		gf_SetSort(pm0101List);
		if (ds_PM0101List.size() > 0) {
			ds_PM0101List.setPosition(0);
		} else {
			ds_PM0101Sub01List.clear();
		}

		break;
	case "RETRIEVE_PM0101SUB":
		ds_PM0101Sub01List.setAllData(resultData.ds_PM0101Sub01List);
		gf_SetSort(pm0101Sub01List);
		var pm0101ListSubSize = ds_PM0101Sub01List.size();
		if (pm0101ListSubSize > 0) {
			ds_PM0101Sub01List.setPosition(0);
		}
		break;
	case "RETRIEVE_PM0101SUB02":
		ds_PM0101Sub02List.setAllData(resultData.ds_PM0101Sub02List);
		gf_SetSort(pm0101Sub02List);
		var pm0101ListSub02Size = ds_PM0101Sub02List.size();
		if (pm0101ListSub02Size > 0) {
			ds_PM0101Sub02List.setPosition(0);
		}
		break;
	case "RETRIEVE_PM0101SUB03":
		ds_PM0101Sub03List.setAllData(resultData.ds_PM0101Sub03List);
		gf_SetSort(pm0101Sub03List);
		var pm0101ListSub03Size = ds_PM0101Sub03List.size();
		if (pm0101ListSub03Size > 0) {
			ds_PM0101Sub03List.setPosition(0);
		}
		break;
	case "SAVE_PM0101List":
		ds_PM0101List.apply();
		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
		break;
	case "RETRIEVE_PM0101_NOT":
		if (ds_PM0101List.size() === 0) {
			ds_PM0101List.clear();
		}

		ds_PM0101List.setAllData(resultData.ds_PM0101List);
		if(eqClsDiv == "EQ_PRCS") {
  			ds_PM0101PrcsList.setAllData(resultData.ds_PM0101List);
  		} else if(eqClsDiv == "EQ_TP") {
  			ds_PM0101TpList.setAllData(resultData.ds_PM0101List);
  		} else if(eqClsDiv == "EQ_LOC") {
  			ds_PM0101LocList.setAllData(resultData.ds_PM0101List);
  		} else if(eqClsDiv == "EQ_MY") {
  			ds_PM0101MyList.setAllData(resultData.ds_PM0101List);
  		}
		gf_SetSort(pm0101List);
		if (ds_PM0101List.size() > 0) {
			ds_PM0101List.setPosition(0);
		} else {
			ds_PM0101Sub01List.clear();
		}
		break;

	default:
		break;
	}
}

// Grid환경설정후 Call Back
function cf_GridReSet() {
	location.reload(); // 적용후 프레임 새로고침
}

/**
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	ds_PM0101List.saveRow();
	ds_PM0101Sub01List.saveRow();
	if (ds_PM0101List.isUpdate()) {
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}
