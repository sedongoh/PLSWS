/**
4 * Organization Tree List
 */

var params = {};	// params로 요청이 들어온 추가 정보를 받음.
var ds_EmpList = new DataSet();	// Emp List

var v_EmpNm = "";
var v_OrgCd = "";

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
	v_EmpNm = gf_IsNull(datas.empNm)? "" : datas.empNm;
	v_OrgCd = gf_IsNull(datas.orgCd)? "" : datas.orgCd;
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
			   	{name:'orgNm',index:'orgNm', width:150},
	  	   		{name:'empNm',index:'empNm', width:90},
		   		{name:'positCd',index:'positCd', width:90},
		   		{name:'rpswrkCd',index:'rpswrkCd', width:100}
	   	],
	   	width:530,
	   	height:230,
	    //viewrecords: false,
	    //autowidth : false,
	    shrinkToFit : true,	// 그리드 크기에 컬럼을 비율로 맞출지 여부
	    sortorder: "asc",
	   	multiselect: false,		// 멀티ROW셀렉터 사용 여무
	    ondblClickRow:function(rowid, iRow, iCol, e){

	    	f_Confirm()
	    }
	});
	$("#empList").jqGrid('navGrid','#empListPager',{edit:false,add:false,del:false});

	/* Grid Cell Common Style */
	gf_GridStyle($("#empList"));

	/**
	 * Container 크기에 맞춰 Windows Resizing 될 때 Box Grid의 사이즈를 조절한다.
	 */
	$(window).bind("resize", function(){

		var parentDiv = $("#empList").parents("#table");
		$("#empList").setGridWidth(parentDiv.width());
	}).trigger('resize');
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
}

/**
* @class Form Elemenet, Data 초기화
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_InitForm()
{
	$("#empNm").val(v_EmpNm);

	f_RetrieveEmpList(false);	// 부서목록을 조회함.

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
		f_Confirm();
	});

	// 회람목록 선택을 취소함
	$("#btnClose").click(function(){
		f_Close();
	});

	/**
	 * 부서, 사용자 조회
	 */
	$("#btnRetrieve").click(function(){
		f_RetrieveEmpList();
	});

	/**
	 * Enter Key Event 처리
	 * - 검색영억에 Focus가 가 있을 때만 Enter Key Event를 처리한다.
	 */
	$("#empNm").bind('keypress', function(e) {
	    if (e.which == 13) {
			f_RetrieveEmpList();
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
* @class 선택된 부서에 속한 직원목록을 DataSet에 값 지정
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function f_RetrieveEmpList(msgFlag){
	msgFlag = gf_IsNull(msgFlag)? true: msgFlag;
	var empNm = $("#empNm").val();
	if(msgFlag && empNm.length == 0 ){
		gf_AlertMsg("bqs.info.emptyData");
		return;
	}

  	gf_Transaction("SELECT_EMP",
  			"/sys/comp/comp/retrieveCommEmp.xpl",
			{"empNm" : empNm, orgCd: v_OrgCd },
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
* @class 확인버튼 클릭시 수행되는 이벤트 함수
* @author
* @since 2013-04-12
* @version 1.0
*/
function f_Confirm() {
	if ( !gf_IsNull(v_CallbackFunc) ) {
		var row = ds_EmpList.get(ds_EmpList.getPosition());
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