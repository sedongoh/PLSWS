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
	}

};
var params = {};

var v_oldOrgCd = null;

var ds_Org = new DataSet();	// Organization Tree List
var ds_EmpList = new DataSet();	// Emp List
var ds_SelEmpList = new DataSet();	// Select Emp List

/* Condition Select List Dataset Declaration*/
var ds_Cndtn      = new DataSet(["code", "value"]);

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
//	v_SrchCon = gf_IsNull(datas.empNm) ? v_SrchCon : eval(datas.empNm);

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
		colNames:[gf_FindLang('Name'), gf_FindLang('Org.Name'), gf_FindLang('Job Title')],
	   	colModel:[
			   	{name:'empNm',index:'empNm', width:90},
			   	{name:'orgNm',index:'orgNm', width:100},
	  	   		{name:'jobspNm',index:'jobspNm', width:60}
	   	],
	   	rownumbers:true,
	   	shrinkToFit:true,
	   	width:360,
	   	height:200,
	   	sortname: 'empNm',
	    viewrecords: true,
	    sortorder: "asc",
	    rowNum:10000,
	    onSelectRow: function(rowId, status, e){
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
				  , photoFileAtchId : ds_EmpList.get(ds_EmpList.getPosition(), "photoFileAtchId")
				  , status : ds_EmpList.get(ds_EmpList.getPosition(), "status")
				  , rpswrkCd : ds_EmpList.get(ds_EmpList.getPosition(), "rpswrkCd")
				  , rpswrkNm : ds_EmpList.get(ds_EmpList.getPosition(), "rpswrkNm")
				  , apptCls : ds_EmpList.get(ds_EmpList.getPosition(), "apptCls")
				  , apptClsNm : ds_EmpList.get(ds_EmpList.getPosition(), "apptClsNm")
				});
	     		f_imegePicView();
	     		$("#status").text(ds_SelEmpList.get(0, "status"));
        }
	});
	$("#empList").jqGrid('navGrid','#empListPager',{edit:false,add:false,del:false});

	/* Grid Cell Common Style */
	gf_GridStyle($("#empList"));

	/**
	 * Resize
	 */
	$(window).bind("resize", function(){

		var parentDiv = $("#empList").parents(".table-wrapper");
		$("#empList").setGridWidth(parentDiv.width());

	}).trigger('resize');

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
	ds_SelEmpList.bind($("#empForm")[0]);

	ds_Cndtn.bind($("#srchCon")[0], {val: "code", text: "value"});	//Search Condition
}

/**
* @class Form Elemenet, Data Init
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_InitForm()
{

	//Search Condition Select List Value
	gf_GetCommCds("HR026",  ds_Cndtn, function(){		//Search Condition
	});

	$("input[name='txtSrchTxt']").val(v_sEmpNm);

	f_RetrieveOrgList();	// 부서목록을 조회함.

	f_Search() ;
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

	/**
	 * Employee Search
	 */
	$("#empSrch").click(function(){
		f_Search();
	});

	/**
	 * Enter Key Event
	 */
	$("#txtSrchTxt").bind('keypress', function(e) {
	    if (e.which == 13) {
	    	f_Search();
	    }
	});
	$("#txtSrchTxt").on("dblclick", function(){
		var $this = $(this);
		$this.val("");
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

//	var treeObj = $.fn.zTree.getZTreeObj("orgTree");
//	treeObj.expandAll(true);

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

//	var treeObj = $.fn.zTree.getZTreeObj("orgTree");
//	treeObj.expandAll(true);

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

	if (orgCd=="") {
		var params = {};
		params[gf_GetValue($('#srchCon option:selected').val())] = $("#txtSrchTxt").val();
		if(gf_IsNull($("#txtSrchTxt").val())) {
			params['orgCd'] = 'HQ100';
		}
		gf_Transaction("SELECT_EMP", "/sys/comp/comp/retrieveCommUserAppt.xpl", params, {}, "f_Callback", true);
	} else {
		var params = {orgCd : orgCd
		};
		gf_Transaction("SELECT_EMP", "/sys/comp/comp/retrieveCommUserAppt.xpl", params, {}, "f_Callback", true);
	}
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

	  		f_RetrieveOrgCd();
	  		 f_treeControll();
			break;
	  	case "SELECT_EMP" :	// 지정된 부서에 해당되는 직원목록을 출력함
	  		var start = $.now();
	  		ds_EmpList.setAllData(resultData.ds_CommEmp);
	  		gf_Trace("emp Grid init time : " + ($.now()-start));
	  		$("#listCnt2").text("["+ds_EmpList.size()+"]");
	  		if(ds_EmpList.size() == 0) {
	  			ds_SelEmpList.clear() ;
	  			$("#empForm input").val("");
	  			$("#photoFileAtchId").attr("src", "");
	  		} else {
	  			ds_EmpList.setPosition(0) ;
//	  			ds_EmpList.set
	  		}
			break;
	  	default :
	  		break;
	  }
}

/**
* @class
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

function f_treeControll()
{
	var zTree = $.fn.zTree.getZTreeObj("orgTree");
	var rootNode = zTree.getNodeByParam("level", 0, null);
	zTree.expandNode(rootNode, true, false, false);
	//	zTree.expandAll(true);
//	var selectNode = zTree.getNodeByParam("orgCd", selectNode.orgCd, null);
//	zTree.selectNode(selectNode);
//	f_RetrieveEmpList(selectNode);
}

//Picture View
function f_imegePicView() {
	var v_PhotoFileAtchId = ds_SelEmpList.get(0, "photoFileAtchId") ;
	if(!gf_IsNull(v_PhotoFileAtchId)) {
		var imageUrl = v_ImageUrl + "?fileAtchId=" + v_PhotoFileAtchId + "&fileId=1";
		$("#photoFileAtchId").attr("src", imageUrl);
	} else {
		$("#photoFileAtchId").attr("src", "");
	}
}