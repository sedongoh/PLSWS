﻿/**
4 * Attached File List
 */

var params = {};	// params
var ds_FileAttach = new DataSet();	// fileAttach List

var v_FileAttach = "";
var v_SaveYn = "";

/**
 * Modal Popup Mandatory
 */
var v_CallbackFunc; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Binding Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason PARK
* @since 2014-01-21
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
* @author Jason PARK
* @since 2014-01-21
* @version 1.0
*/
function cf_InitParam()
{
	v_FileAttach = gf_IsNull(datas.fileAttach)? "" : datas.fileAttach;
	v_SaveYn = gf_IsNull(datas.saveYn)? "" : datas.saveYn;
	if(v_SaveYn == "N"){
		$("#btnSave").hide();
		gv_Mode = "download";
	}
	/**
	 * Modal Popup Parameters Init
	 */
	v_CallbackFunc = gf_IsNull(datas.callbackFunc) ? "" : datas.callbackFunc;
	v_FstLvlPop = gf_IsNull(datas.fstLvlPop) ? v_FstLvlPop : eval(datas.fstLvlPop);
	v_IsModal = gf_IsNull(datas.isModal) ? v_IsModal : eval(datas.isModal);
}

/**
* @class Conponent Create
* @author Jason PARK
* @since 2014-01-21
* @version 1.0
*/
function cf_SetComponents()
{
	gf_InitFileUploadComponent();
	gf_SetUploadCallback("f_fileApply");
	// Modal 처리를 위한 공통 함수 호출
	gf_EnableOverlayOpener(false, v_FstLvlPop, v_IsModal);

}

/**
* @class When Form Onload - DataSet Binding
* @author Jason PARK
* @since 2014-01-21
* @version 1.0
*/
function cf_SetBinding()
{

}

/**
* @class Form Elemenet, Data 초기화
* @author Jason PARK
* @since 2014-01-21
* @version 1.0
*/
function cf_InitForm()
{
 	if(gf_IsNull(v_FileAttach)){
 		gv_FileAtchId = "";
 		gf_onResetComponnent();
 	}else{
 		gf_retrieveFileList(v_FileAttach);
 	}

}

/**
* @class Element, Compoment Event 처리
* @author Jason PARK
* @since 2014-01-21
* @version 1.0
*/
function cf_SetEventListener(){

	// Save
	$("#btnSave").click(function(){
		gf_onFileUpload();
	});
	// Close
	$("#btnClose").click(function(){
		if (ds_FileAttach.size() !=0) {
			setTimeout(function(){
				if ( !gf_IsNull(v_CallbackFunc) ) {
					var	openCallbackFunc = "opener."+v_CallbackFunc;
					eval(openCallbackFunc + "(ds_FileAttach);");
			    }
				self.close();
			},1000)
		} else {
			if ( !gf_IsNull(v_CallbackFunc) ) {
				var	openCallbackFunc = "opener."+v_CallbackFunc;
				eval(openCallbackFunc + "();");
		    }
			self.close();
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
* @class Close Event
* @author
* @since 2014-01-21
* @version 1.0
*/
function f_Close() {

	self.close();
}
/**
* @class Atch Callback
* @author
* @since 2014-01-10
* @version 1.0
*/
function f_fileApply(fileAtchId){
	ds_FileAttach.clear() ;
	ds_FileAttach.insert(0, {
			fileAtchId : fileAtchId
		  , fileCount  : gds_FileList.size()
		  , fileModify : gv_FileModify
		  , fileNm : v_FileNm
		});
}