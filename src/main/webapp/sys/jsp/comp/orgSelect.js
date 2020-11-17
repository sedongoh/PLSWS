
/*
 * 01. 업무구분 			: 공통
 * 02. 스크립트 설명  	: 공통 사용자 선택 팝업을 위한 자바 스크립트
 * 03. 작성자 			:
 * 04. 작성일 			: 2014.01.09
 */

/**************************************************************
 * 전역 변수 영역
 **************************************************************/
// 부서목록 데이터셑
var ds_OrgList		= new DataSet();

// 트리에서 선택한 부서코드를 가지는 전역 변수
var v_orgNm;

var param={};

//팝업이 닫힐때 리턴값을 전달할 callback 함수
var v_CallbackFunc;
// 팝업의 레벨
var v_FstLvlPop = true;
// modal pop 여부
var v_IsModal = true;

/**************************************************************
 * 화면별 필수정의 함수 영역
 **************************************************************/
/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author
* @since 2013-04-12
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
* @author
* @since 2013-04-12
* @version 1.0
*/
function cf_InitParam()
{
	v_OrgNm = gf_IsNull(datas.orgNm) ? "" : datas.orgNm;
	v_PrivTp = gf_IsNull(datas.privTp) ? "" : datas.privTp;

	v_CallbackFunc = gf_IsNull(datas.callbackFunc) ? ""          : datas.callbackFunc;
	v_FstLvlPop    = gf_IsNull(datas.fstLvlPop)    ? v_FstLvlPop : eval(datas.fstLvlPop);
	v_IsModal      = gf_IsNull(datas.isModal)      ? v_IsModal   : eval(datas.isModal);
}

/**
* @class When Form Onload - Component Init
* @author
* @since 2013-04-12
* @version 1.0
*/
function cf_SetComponents()
{
	// 선택된 부서 목록 그리드
	$("#orgList").jqGrid({
		datatype: "local",
	   	colNames:[gf_FindLang('Org.Code'),gf_FindLang('Org.Name'),gf_FindLang('Org.Path')],
	   	colModel:[
	  	   		{name:'orgCd',index:'orgCd', width:50},
		   		{name:'orgNm',index:'orgNm', width:120},
		   		{name:'orgPath',index:'orgPath', width:230}
	   	],
	   	width:530,
	   	height:230,
	    //viewrecords: false,
	    //autowidth : false,
	    shrinkToFit : true,	// 그리드 크기에 컬럼을 비율로 맞출지 여부
	    sortorder: "asc",
	   	multiselect: false,		// 멀티ROW셀렉터 사용 여무
	    ondblClickRow:function(rowid, iRow, iCol, e){

	    	f_Confirm();
	    }
	});
	$("#orgList").jqGrid('navGrid','#orgListPager',{edit:false,add:false,del:false});

	/* Grid Cell Common Style */
	gf_GridStyle($("#orgList"));

	/**
	 * Container 크기에 맞춰 Windows Resizing 될 때 Box Grid의 사이즈를 조절한다.
	 */
	$(window).bind("resize", function(){

		var parentDiv = $("#orgList").parents("#table");
		$("#orgList").setGridWidth(parentDiv.width());
	}).trigger('resize');
}

/**
* @class When Form Onload - DataSet Binding
* @author
* @since 2013-04-12
* @version 1.0
*/
function cf_SetBinding()
{
	//Grid Binding
	ds_OrgList.bind($("#orgList"));
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author
* @since 2013-04-12
* @version 1.0
*/
function cf_SetEventListener()
{
	$("#btnRetrieve").click(f_RetrieveOrgList);
	$("#btnConfirm").click(f_Confirm);
	$("#btnClose").click(f_Close);

	//파일첨부 Tab
	$("input[name='orgNm']").bind('keypress', function(e) {
		if (e.which == 13) {
			f_RetrieveOrgList();
		}
	});

	// 팝업 close 이벤트 설정 및 정의
	// child window를 모두 close 처리 하고 modal 일경우 부모창을 비활성화 시킨 것을 다시 활성화 처리 한다.
	gf_SetPopCloseEvent(v_IsModal, v_FstLvlPop);

	// Modal 처리를 위한 공통 함수 호출
	gf_EnableOverlayOpener(false, v_FstLvlPop, v_IsModal);
}


/**
* @class When Form Onload - Form Init
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_InitForm()
{
	$("#orgNm").val(v_OrgNm);

	// 부서 트리 목록을 조회한다.
	f_RetrieveOrgList(false);
}

/**************************************************************
 * 각 화면 요소별 이벤트 정의 영역
 **************************************************************/
/**
* @class 확인버튼 클릭시 수행되는 이벤트 함수
* @author
* @since 2013-04-12
* @version 1.0
*/
function f_Confirm() {

	if ( !gf_IsNull(v_CallbackFunc) ) {
		var row = ds_OrgList.get(ds_OrgList.getPosition());
   		opener.eval(v_CallbackFunc)(row);
    }
	self.close();
}

/**
* @class 닫기 버튼 클릭시 수행되는 이벤트 함수
* @author
* @since 2013-04-12
* @version 1.0
*/
function f_Close() {

	self.close();
}
/**
* @class 부서조회 transaction 함수
* @author
* @since 2013-04-12
* @version 1.0
*/
function f_RetrieveOrgList(msgFlag){
	msgFlag = gf_IsNull(msgFlag)? true: msgFlag;
	var orgNm = $("#orgNm").val();
//	if(msgFlag && orgNm.length == 0 ){
//		gf_AlertMsg("bqs.info.emptyData");
//		return;
//	}

	var params = {orgNm : orgNm};
  	gf_Transaction("SELECT_ORG",
			"/sys/comp/comp/retrieveCommOrg.xpl",
			params,
			{},
			"f_Callback", true);
}

/**
* @class transaction callback 함수
* @author
* @since 2013-04-12
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "SELECT_ORG" :
	  		ds_OrgList.setAllData(resultData.ds_CommOrg);
//	  		f_Search();
			break;
	  	default :
	  		break;
	  }
}
