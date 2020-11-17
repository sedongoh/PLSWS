
var params = {};

var ds_EmpList = new DataSet();	// Emp List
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
	ds_EmpList.bind($("#empForm")[0]);
}

/**
* @class Form Elemenet, Data Init
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_InitForm()
{
	f_Search() ;
}

/**
* @class Element, Compoment Event 처리
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetEventListener(){
	// 회람목록 선택을 취소함
	$("#btnClose").click(function() {
		if(Object.getOwnPropertyNames(window).indexOf("ActiveXObject") > -1){
			window.open("empSrchMsgPop.jsp","_self").close();
		} else {
		    self.close();
		}
	});
}

/**
* @class 조회 버튼 클릭시 수행되는 이벤트 함수
* @author Jun.
* @since 2013-04-12
* @version 1.0
*/
function f_Search() {
	var params = {empNo : v_sEmpNo
	};
	gf_Transaction("SELECT_EMP", "/sys/comp/comp/retrieveCommEmp.xpl", params, {}, "f_Callback", true);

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
	  		if(ds_EmpList.size() == 0) {
	  			ds_SelEmpList.clear() ;
	  			$("#empForm input").val("");
	  			$("#photoFileAtchId").attr("src", "");
	  		} else {
	  			f_imegePicView();
	  			ds_EmpList.setPosition(0) ;
	  		}
			break;
	  	default :
	  		break;
	  }
}

//Picture View
function f_imegePicView() {
	var v_PhotoFileAtchId = ds_EmpList.get(0, "photoFileAtchId") ;
	if(!gf_IsNull(v_PhotoFileAtchId)) {
		var imageUrl = v_ImageUrl + "?fileAtchId=" + v_PhotoFileAtchId + "&fileId=1";
		$("#photoFileAtchId").attr("src", imageUrl);
	} else {
		$("#photoFileAtchId").attr("src", "");
	}
}