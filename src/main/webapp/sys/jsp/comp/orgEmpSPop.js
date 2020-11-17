/**
4 * Organization Tree List
 */
var setting = {
	view: {
		dblClickExpand: false,
		showLine: true,
		selectedMulti: false
	},
	data: {
		simpleData: {
			enable:true,
			idKey: "orgCd",
			pIdKey: "hgrOrgCd",
			rootPId: ""
		},
		key: {
			name: "orgNm"
		}
	},
	callback: {
		beforeClick: function(treeId, treeNode) {
			var zTree = $.fn.zTree.getZTreeObj("orgTree");
			if(v_oldOrgCd != treeNode.orgCd){
				f_RetrieveEmpList(treeNode.orgCd);
				v_oldOrgCd = treeNode.orgCd;
			}
			return true;
		},
//		onDblClick: function(event, treeId, treeNode) {
//			f_AddOrg(treeNode.orgCd, treeNode.orgNm);
//		}
	}
};
var params = {};	// params로 요청이 들어온 추가 정보를 받음.

var v_oldOrgCd = null;

var ds_Org = new DataSet();	// Organization Tree List
var ds_EmpList = new DataSet();	// Emp List
var ds_SelEmpList = new DataSet();	// Select Emp List

var zNodes = [];

/**
 * Modal Popup 처리를 위한 필수 변수
 */
var v_CallbackFunc; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. 바인딩 초기화
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
$(function() {
	cf_InitParam();
	cf_SetComponents();
	cf_SetEventListener();
	cf_SetBinding();
	cf_InitForm();
	fn_MlangSet();
});

/**
* @class Parameter Init
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_InitParam()
{

	/**
	 * Modal Popup 처리를 위한 변수 초기화
	 */
	v_CallbackFunc = gf_IsNull(datas.callbackFunc) ? "" : datas.callbackFunc;
	v_FstLvlPop = gf_IsNull(datas.fstLvlPop) ? v_FstLvlPop : eval(datas.fstLvlPop);
	v_IsModal = gf_IsNull(datas.isModal) ? v_IsModal : eval(datas.isModal);
}

/**
* @class 컴포넌트 생성
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetComponents()
{
	// Modal 처리를 위한 공통 함수 호출
	gf_EnableOverlayOpener(false, v_FstLvlPop, v_IsModal);

	$("#empList").jqGrid({
		datatype: "local",
		colNames:[gf_FindLang('Org.Name'),gf_FindLang('Name'), gf_FindLang('Position'), gf_FindLang('Job Title')],
	   	colModel:[
			   	{name:'orgNm',index:'orgNm', width:100},
	  	   		{name:'empNm',index:'empNm', width:90},
		   		{name:'positCd',index:'positCd', width:90},
		   		{name:'jobspCd',index:'jobspCd', width:100}
	   	],
	   	shrinkToFit:false,
	   	width:300,
	   	height:370,
	   	sortname: 'empNm',
	    viewrecords: true,
//	    multiselect: true,
	    sortorder: "asc",
	    rowNum:10000,
	    onSelectRow: function(rowId, status, e){
//	    	var grid = $("#empList");
//	     	var rowData = grid.data(rowId);
	     	ds_SelEmpList.clear() ;
	     	ds_SelEmpList.insert(0, {
	     		    empNo : ds_EmpList.get(ds_EmpList.getPosition(), "empNo")
				  , empNm : ds_EmpList.get(ds_EmpList.getPosition(), "empNm")
				  , orgCd : ds_EmpList.get(ds_EmpList.getPosition(), "orgCd")
				  , orgNm : ds_EmpList.get(ds_EmpList.getPosition(), "orgNm")
				  , positCd : ds_EmpList.get(ds_EmpList.getPosition(), "positCd")
				  , positNm : ds_EmpList.get(ds_EmpList.getPosition(), "positNm")
				  , jobspCd : ds_EmpList.get(ds_EmpList.getPosition(), "jobspCd")
				  , jobspNm : ds_EmpList.get(ds_EmpList.getPosition(), "jobspNm")
				  , jobGrdNm : ds_EmpList.get(ds_EmpList.getPosition(), "jobGrdNm")
				  , telno : ds_EmpList.get(ds_EmpList.getPosition(), "telno")
				  , mphoneNo : ds_EmpList.get(ds_EmpList.getPosition(), "mphoneNo")
				  , email : ds_EmpList.get(ds_EmpList.getPosition(), "email")
				  , address : ds_EmpList.get(ds_EmpList.getPosition(), "address")
				  , natCd : ds_EmpList.get(ds_EmpList.getPosition(), "natCd")
				  , natNm : ds_EmpList.get(ds_EmpList.getPosition(), "natNm")
				  , ctgr : ds_EmpList.get(ds_EmpList.getPosition(), "ctgr")
				  , ctgrNm : ds_EmpList.get(ds_EmpList.getPosition(), "ctgrNm")
				});
        }
	});
	$("#empList").jqGrid('navGrid','#empListPager',{edit:false,add:false,del:false});

//	$("#selOrgEmp").jqGrid({
//		datatype: "local",
//	   	colNames:[gf_FindLang('Org.Name'), gf_FindLang('Name'), gf_FindLang('Position')],
//	   	colModel:[
//	   	        {name:'orgNm',index:'orgNm', width:120, sortable: false, align:"left"},
//		   		{name:'empNm',index:'empNm', width:90, sortable: false, align:"left"},
//		   		{name:'positCd',index:'positCd', width:90, sortable: false, align:"left"}
//	   	],
//	   	shrinkToFit:false,
//	   	width:300,
//	   	height:155,
//	   	sortname: 'id',
//	    viewrecords: true,
//	    sortorder: "desc",
//	    multiselect: false,
//	    rowNum:10000,
//	    onCellSelect : function(rowid, iCol, cellcontent, e){
//	    	var grid = $("#selOrgEmp");
//	   	    var dataSetRow = grid.data(rowid);
//	    }
//	});
//	$("#selOrgEmp").jqGrid('navGrid','#selOrgEmpPager',{edit:false,add:false,del:false});

	/* Grid Cell Common Style */
	gf_GridStyle($("#empList"));

	/**
	 * Container 크기에 맞춰 Windows Resizing 될 때 Box Grid의 사이즈를 조절한다.
	 */
	$(window).bind("resize", function(){

		var parentDiv = $("#empList").parents(".list_st2");
		$("#empList").setGridWidth(parentDiv.width());

//		parentDiv = $("#selOrgEmp").parents(".list_st2");
//		$("#selOrgEmp").setGridWidth(parentDiv.width());
	}).trigger('resize');

//	$("#selOrgEmp").attr('unselectable', 'on')
//				    .css('emp-select', 'none')
//				    .on('selectstart', false);

	$("#empList").attr('unselectable', 'on')
				    .css('emp-select', 'none')
				    .on('selectstart', false);
}

/**
* @class When Form Onload - DataSet Binding
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetBinding()
{
	// 사원목록 데이터셋을 그리드에 바인드
	ds_EmpList.bind($("#empList"));

//	// 사원목록 데이터셋을 그리드에 바인드
//	ds_SelEmpList.bind($("#selOrgEmp"), {editType:"cellClick"});
}

/**
* @class Form Elemenet, Data 초기화
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_InitForm()
{

//	ds_SelEmpList.setAllData(datas.empDatas);// 기존 선택된 데이터를 초기화함

	f_RetrieveOrgList();	// 부서목록을 조회함.

}

/**
* @class Element, Compoment Event 처리
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetEventListener(){

	// 현재 지정된 회람목록을 결재문서에 사용함.ㅣ
	$("#btnConfirm").click(function(){
		f_EmpConf();
	});

	// 회람목록 선택을 취소함
	$("#btnClose").click(function(){
		ds_EmpList.reset();
		if ( !gf_IsNull(v_CallbackFunc) ) {
			var	openCallbackFunc = "opener."+v_CallbackFunc;
			eval(openCallbackFunc + "(ds_EmpList);");
	    }
		self.close();
	});

	//초기화 버튼
	$("#treeReset").click(function(){
		f_RetrieveOrgList();	// 부서목록을 조회함.
	});

//	// 직원목록에 선택된 사용자를 '회람'자로 추가함.
//	$("#addEmp").click(function(){
//		f_AddEmp("A");
//	});

//	// 회람목록에 추가된 직원을 삭제함
//	$("#delEmp").click(function(){
//		f_DelEmp();
//	});

	/**
	 * 부서, 사용자 조회
	 */
	$("#btnRetrieve").click(function(){
		f_Search();
	});

	/**
	 * Enter Key Event 처리
	 * - 검색영억에 Focus가 가 있을 때만 Enter Key Event를 처리한다.
	 */
	$("#table_search").bind('keypress', function(e) {
	    if (e.which == 13) {
	    	f_Search();
	    }
	});

	/**
	 * 팝업 close 이벤트 설정 및 정의
	 * child window를 모두 close 처리 하고 modal 일경우 부모창을 비활성화 시킨 것을 다시 활성화 처리 한다.
	 */
    gf_SetPopCloseEvent(v_IsModal, v_FstLvlPop);
    gf_EnableOverlayOpener(false, v_FstLvlPop, v_IsModal);
}

/**
* @class 부서목록 DataSet에 값 지정
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function f_RetrieveOrgList(){
  	gf_Transaction("SELECT_INIT",
  			"/sys/comp/comp/retrieveCommOrg.xpl",
			{},
			{},
			"f_Callback", true);
}

/**
* @class 조회 버튼 클릭시 수행되는 이벤트 함수
* @author Jun.
* @since 2013-04-12
* @version 1.0
*/
function f_Search() {
	var srchTxt = $("input[name='txtSrchTxt']").val();

	f_RetrieveOrg(srchTxt.toUpperCase());
	f_RetrieveEmp(srchTxt.toUpperCase());
}

/**
* @class 검색어에 따른 조직도 tree 검색
* @param srchTxt<String> 검색어 (조직명)
* @return N/A
* @author Jun.
* @since 2013-04-12
* @version 1.0
*/
function f_RetrieveOrg(srchTxt) {
	if ( gf_IsNull(srchTxt) ) {
		// filter 해제
		ds_Org.filter(null);
	}
	else {
		ds_Org.filter(
			function (DataSetRow) {
				if ( DataSetRow.get("orgNm").toUpperCase().indexOf(srchTxt) >= 0 ) {
					return true;
				}
				return false;
			}
		);
	}

	zNodes = [];
	$.each(ds_Org.view(), function(i, row){
		zNodes.push(row.get());
	});

	var t = $("#orgTree");
	t = $.fn.zTree.init(t, setting, zNodes);

	var treeObj = $.fn.zTree.getZTreeObj("orgTree");
	treeObj.expandAll(true);

	// filter 해제
	ds_Org.filter(null);
}

/**
* @class 검색어에 따른 조직도 tree 검색
* @param srchTxt<String> 검색어 (조직명)
* @return N/A
* @author Jun.
* @since 2013-04-12
* @version 1.0
*/
function f_RetrieveOrgCd(srchTxt) {
	if ( gf_IsNull(srchTxt) ) {
		// filter 해제
		ds_Org.filter(null);
	}
	else {
		ds_Org.filter(
			function (DataSetRow) {
				if ( DataSetRow.get("orgCd").toUpperCase().indexOf(srchTxt) >= 0 ) {
					return true;
				}
				return false;
			}
		);
	}

	zNodes = [];
	$.each(ds_Org.view(), function(i, row){
		zNodes.push(row.get());
	});

	var t = $("#orgTree");
	t = $.fn.zTree.init(t, setting, zNodes);

	var treeObj = $.fn.zTree.getZTreeObj("orgTree");
	treeObj.expandAll(true);

	// filter 해제
	ds_Org.filter(null);
}

/**
* @class 검색어에 따른 사용자(사원) 검색
* @param srchTxt<String> 검색어 (사원명)
* @return N/A
* @author Jun.
* @since 2013-04-12
* @version 1.0
*/
function f_RetrieveEmp(srchTxt) {

	f_RetrieveEmpList("", srchTxt);
}

/**
* @class 선택된 부서에 속한 직원목록을 DataSet에 값 지정
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function f_RetrieveSelEmpList(orgCd, empNm){
	if ( gf_IsNull(orgCd) ) {
		orgCd = "";
	}
	if ( gf_IsNull(empNm) ) {
		empNm = "";
	}
  	gf_Transaction("SELECT_EMP",
  			"/sys/comp/comp/retrieveCommEmp.xpl",
			{"orgCd" : orgCd, "empNm" : empNm },
			{},
			"f_Callback", false);
}


/**
* @class 선택된 부서에 속한 직원목록을 DataSet에 값 지정
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function f_RetrieveEmpList(orgCd, empNm){
	if ( gf_IsNull(orgCd) ) {
		orgCd = "";
	}
	if ( gf_IsNull(empNm) ) {
		empNm = "";
	}
  	gf_Transaction("SELECT_EMP",
  			"/sys/comp/comp/retrieveCommEmp.xpl",
			{"orgCd" : orgCd, "empNm" : empNm },
			{},
			"f_Callback", false);
}

/**
* @class Transaction Callback 처리
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "SELECT_INIT" :	// 부서목록을 DataSet에 입력한후 트리를 작성함
	  		var start = $.now();
	  		ds_Org.setAllData(resultData.ds_CommOrg);
	  		gf_Trace("add time : " + ($.now()-start));


	  		zNodes = [];
	  		$.each(ds_Org.view(), function(i, row){
	  			zNodes.push(row.get());
	  		});

	  		var t = $("#orgTree");

	  		start = $.now();

	  		t = $.fn.zTree.init(t, setting, zNodes);
	  		gf_Trace("tree init time : " + ($.now()-start));

	  		if(v_sOrgCd != "") f_RetrieveOrgCd(v_sOrgCd);

			break;
	  	case "SELECT_EMP" :	// 지정된 부서에 해당되는 직원목록을 출력함
	  		var start = $.now();
	  		ds_EmpList.setAllData(resultData.ds_CommEmp);
	  		gf_Trace("emp Grid init time : " + ($.now()-start));

			break;
	  	default :
	  		break;
	  }
}

/**
* @class 선택된 회람자를 결재문서에 세팅함.
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function f_EmpConf()
{
	if ( !gf_IsNull(v_CallbackFunc) ) {
		var	openCallbackFunc = "opener."+v_CallbackFunc;
		var list = ds_SelEmpList.getAll();
		window[ "eval" ].call( opener, openCallbackFunc + "(ds_SelEmpList);" );
    }
	self.close();
}

/**
* @class 아래로 버튼 클릭시 조회된 직원목록에서 선택된 사용자를 회람자로 지정한다.
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
//function f_AddEmp(readtnTp)
//function f_AddEmp(readtnTp)
//{
//
////	var selarr = $("#empList").getGridParam("selarrrow");
//	var selarr = ds_EmpList.getPosition();
//	var v_nRow = ds_SelEmpList.getPosition() < 0 ? ds_SelEmpList.size(): ds_SelEmpList.getPosition();
//	if(selarr.length <= 0)
//		return;
//
//	// 부모창으로 보내기 위해 ds_SelEmpList 에 담는다
//	for(var i=0;i<selarr.length;i++)
//	{
//		var dataRow = $("#empList").data(selarr[i]);
//		if(ds_SelEmpList.find( "empNo", dataRow.get("empNo")) != -1) {
//			continue;
//		}
//
//		if(ds_SelEmpList.size() < 1){
//			// 한명이상 선택 할 수 없습니다.
//			gf_AlertMsg('gw.warn.notSelectOverOne');
//		}
//		var cloneObj = dataRow.clone();
//		ds_SelEmpList.insert(v_nRow, cloneObj);
//	}
//}

///**
//* @class 부서를 회람자로 지정
//* @author Jun.
//* @since 2013-04-04
//* @version 1.0
//*/
//function f_AddOrg(orgCd, orgNm)
//{
//	/**
//	 * Add Organization
//	 */
//	if(orgNm.indexOf("DNLS") >= 0){
//		gf_AlertMsg("bqs.err.canNotCompany");
//		return;
//	}
//
//	//부서 중복 체크
//	var cnt = ds_SelEmpList.size();
//	var sOrgCd = "";
//	var readtnCls = "";
//	var checkDup = false;
//	for(var i = cnt - 1 ; i >= 0 ; i--){
//		sOrgCd = ds_SelEmpList.get(i, "orgCd");
//		/*
//		* 사용자가 회람자로 지정되어 있을 경우, 해당 부서(현장)이 부서회람으로
//		* 지정될 경우 부서회람을 지정하고 해당 회람 사용자들을 삭제한다.
//		*/
//		if(orgCd == sOrgCd){
//			if(checkDup == false){
//				if (!gf_ConfirmMsg('gw.cfm.changeDepReadtn') ) {
//					return;
//				}
//				checkDup = true;
//			}
//			ds_SelEmpList.remove(i);
//		}
//	}
//
//	ds_SelEmpList.add({
//		orgCd : orgCd,
//		orgNm : orgNm
//	});
//}
//
///**
//* @class 위로 버튼 클릭시 지정된 회람자 목록에서 선택된 회람자를 삭제한다.
//* @author Jun.
//* @since 2013-04-04
//* @version 1.0
//*/
//function f_DelEmp()
//{
//	if(ds_SelEmpList.size() > 0){
//		var pos = ds_SelEmpList.getPosition();
//		ds_SelEmpList.remove(pos);
//	}
//}