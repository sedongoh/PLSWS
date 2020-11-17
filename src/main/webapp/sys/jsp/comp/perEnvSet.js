
/************************************************************************************************
 *  공통 라이브러리 INCLUDE 영역 및 FORM 변수 선언 영역
************************************************************************************************/

//검색 조건
var v_userId; //사용자 ID
var param={};
var ds_PerEnvSet = new DataSet(["userId", "proxySignUserId", "proxySignUserNm", "signEmailSendYn", "edDt", "stDt", "proxySignResn", "proxySignYn", "msgSendYn", "emailSendYn" ]); // 개인설정 데이터셋
var ds_Pwd = new DataSet(["userId", "newPwd", "cfrPwd", "email"]); // Password Dataset

var v_BaseHeight = 680;

/**
* @class 타블릿 화면 사용시 각페이지에서 생성되는 전역변수를 Initialize시킴(팝업화면은 제외)
*        - 메모리 해제 관련 처리
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_GarbageCollector(){
	delete v_userId;
	delete ds_PerEnvSet;
}
/**
* @function 각 컴포넌트를 처리
* @author 이광우
* @since 2013-05-07
* @version 1.0
*/
$(function()
{

	cf_InitParam();
	cf_SetComponents();
	cf_SetEventListener();
	cf_SetBinding();
	cf_InitForm();
	fn_MlangSet();

});

/**
* 파라미터를 셋팅함.
* @author 이광우
* @since 2013-05-7
* @version 1.0
*/
function cf_InitParam()
{
//	v_CallbackFunc = gf_IsNull(datas.callbackFunc) ? ""          : datas.callbackFunc;
//	v_FstLvlPop = gf_IsNull(datas.fstLvlPop) ? v_FstLvlPop : eval(datas.fstLvlPop);
//	v_IsModal = gf_IsNull(datas.isModal) ? v_IsModal : eval(datas.isModal);
//	v_userId = datas.userId;
}

/**
* Grid 형태를 셋팅함.
* @author 이광우
* @since 2013-05-7
* @version 1.0
*/
function cf_SetComponents()
{


	$( "input[name='stDt']" ).datepicker({ dateFormat: "dd-M-yy" });


	var toDate = new Date();
	toDate.addMonth(-1) ;
	$("input[name='stDt']").val($.datepicker.formatDate("dd-M-yy", toDate));

	$("input[name='edDt']" ).datepicker({ dateFormat: "dd-M-yy"});
	$("input[name='edDt']").val($.datepicker.formatDate("dd-M-yy", new Date()));

	gf_SetEmpComponent($("#emp"), {
		baseId : "proxySignUser",
		id : "Id",
		name : "Nm"
	});
};

/**
* @function 각 들에 대한 이벤트를 실행.
* @author 이광우
* @since 2013-05-7
* @version 1.0
*/
function cf_SetEventListener(){

	//대결여부
	$("input[name='proxySignYn']").change(function(e){
		var proxySignYn = $(e.target).val();
		if(proxySignYn == "Y"){
			$("#stDt").removeAttr("disabled");
			$("#edDt").removeAttr("disabled");

		}else{
			$("#stDt").attr("disabled","disabled");
			$("#edDt").attr("disabled","disabled");
		}
	});


	//Substituter Save버튼
	$("#subSave").click(function(){

		ds_PerEnvSet.saveRow();
		cf_SavePerEnvSet();

	});
	//Alert Save버튼
	$("#localSave").click(function(){
		ds_PerEnvSet.saveRow();
		cf_ChangeLocale();
	});

	//Alert Save버튼
	$("#alertSave").click(function(){

		ds_PerEnvSet.saveRow();
		cf_SaveAlert();

	});

	//Password Save버튼
	$("#pwdSave").click(function(){
		ds_Pwd.saveRow();
		cf_SavePwd();

	});

	$("#btnClose").click(f_Close);

	$("#newPwd, #cfrPwd").change(function(){
		var newPwd = $("#newPwd").val() ;
		var cfrPwd = $("#cfrPwd").val() ;
		if (gf_IsNull(newPwd)||gf_IsNull(cfrPwd)) return ;

		if(newPwd != cfrPwd) {
			gf_AlertMsg("bqs.err.wrongPasswd");
			$("#cfrPwd").val( "");
			return;
		};

		ds_Pwd.set(0, "newPwd". newPwd) ;
		ds_Pwd.set(0, "cfrPwd". cfrPwd) ;
	});
}


/**
* Grid의 바인드를 처리함.
* @author 이광우
* @since 2013-05-07
* @version 1.0
*/
function cf_SetBinding(){

	ds_PerEnvSet.bind($("#perEnvSetForm")[0]);
	ds_Pwd.bind($("#perEnvSetForm")[0]);
}

/**
* Grid 출력을 셋팅함.
* @author 이광우
* @since 2013-05-7
* @version 1.0
*/
function cf_InitForm(){
	cf_Retrieve();

	//Password Init Value Setting
	ds_Pwd.clear();	// Dataset Clear
	ds_Pwd.insert(0,{
        userId : gv_userId ,
        email  : userEmail
	});

	var langCd = gf_GetCookie('loclCd');
	$("select[name='langCd']").val(langCd);
//	var privs = gv_privs.split("+");
//	if(privs.indexOf("MWARE_ADMIN") < 0 && privs.indexOf("SC_USER") < 0){
//		$("#substituterTitle, #substituterTable").hide();
//		window.resizeTo(this.width, v_BaseHeight -224);
//	}
}

function cf_ChangeLocale(){

	if ( !gf_ConfirmMsg("bqs.inf.changeLocale") ) {
		$("select[name='langCd']").val(gf_GetCookie('loclCd'));
		return;
	}
	var l_langCd = gf_GetValue($("select[name='langCd'] option:selected").val());
	gf_SetCookie('loclCd',l_langCd);

	opener.cf_OffCloaeWindow();
	opener.location.reload();
	self.close();
}


/**
* @class Substituter Save
* @author sj.lee
* @since 2014-01-08
* @version 1.0
*/
function cf_SavePerEnvSet(){
	if(!ds_PerEnvSet.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

    gf_Transaction("SAVE", "/sys/comp/comp/cudPerEnvSet.xpl", {}, {
    	input : ds_PerEnvSet.getAllData("U")
    }, "f_Callback", true);
}
/**
* @class Alert Save
* @author sj.lee
* @since 2014-01-08
* @version 1.0
*/
function cf_SaveAlert(){
	if(!ds_PerEnvSet.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

    gf_Transaction("SAVE", "/sys/comp/comp/cudPerEnvSet.xpl", {}, {
    	input : ds_PerEnvSet.getAllData("U")
    }, "f_Callback", true);
}
/**
* @class 조건에 맞는 결재문서 목록을 Retrieve한다.
* @author sj.lee
* @since 2014-01-08
* @version 1.0
*/
function cf_SavePwd(){
	if(!ds_Pwd.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	if(!gf_Validate("required", ds_Pwd.get(0, "newPwd"), "")){
		gf_AlertMsg("bqs.err.required", [gf_FindLang('New Password')]);
		return ;
	}
	if(!gf_Validate("required", ds_Pwd.get(0, "cfrPwd"), "")){
		gf_AlertMsg("bqs.err.required", [gf_FindLang('Confirm Password')]);
		return ;
	}

	if(ds_Pwd.get(0, "newPwd").length < 5){
		gf_AlertMsg("bqs.err.maxLength1", [gf_FindLang('5')]);
		return ;
	}

	ds_Pwd.set(0, "email", userEmail);

    gf_Transaction("SAVE", "/sys/comp/comp/savePwd.xpl", {}, {input : ds_Pwd.getAllData("U")}, "f_Callback", true);
}


/**
* @function  출력에 대한 내용을 셋팅함.
* @author 이광우
* @since 2013-05-9
* @version 1.0
*/

function cf_Retrieve()
{

	var params = {
			userId : gv_userId
		}

    gf_Transaction("SELECT_LIST", "/sys/comp/comp/retrievePerEnvSetList.xpl", params, {}, "f_Callback", true);

}

/**
* Transaction Callback Function
* @param strSvcId-서비스ID , resultData 서버에서 전송받는 데이터
* @author 이광우
* @since 2013-05-7
* @version 1.0
*/
function f_Callback(strSvcId, resultData)
{
	// transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	switch (strSvcId) {

		case "SELECT_LIST":

			ds_PerEnvSet.setAllData(resultData.output);

			if(ds_PerEnvSet.size() == 0){
				ds_PerEnvSet.add({
						userId:gv_userId
						,proxySignYn:"N"
						,stDt:""
					    ,edDt:""
					    ,proxySignResn:""
					    ,proxySignUserId:""
					   	,proxySignUserNm:""
					   	,signEmailSendYn:"N"
					   	,msgSendYn:"N"
					   	,emailSendYn:"N"
				});
			}else{
				ds_PerEnvSet.setPosition(0);
				//ds_PerEnvSet.set(0, "signEmailSendYn", "N");
			}

			break;

		case "SAVE":
			ds_PerEnvSet.apply();
//			ds_PerEnvSet.setPosition(0);
			f_Close();

			break;
	}
}



/**
* @class 닫기 버튼 클릭시 수행되는 이벤트 함수
* @author sj.lee
* @since 2014-01-08
* @version 1.0
*/
function f_Close() {

	self.close();
}

