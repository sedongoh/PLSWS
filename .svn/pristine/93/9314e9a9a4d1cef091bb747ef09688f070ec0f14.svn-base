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

}

/**
* @class Conponent Create
* @author Jason PARK
* @since 2014-01-21
* @version 1.0
*/
function cf_SetComponents()
{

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

}

/**
* @class Element, Compoment Event 처리
* @author Jason PARK
* @since 2014-01-21
* @version 1.0
*/
function cf_SetEventListener(){

	$("#uploadBtn").click(function(){
		cf_upload();
	});
}


/**
* @class Close Event
* @author
* @since 2014-01-21
* @version 1.0
*/
function f_Close() {

}

function cf_upload(){

    if($("#file").val() == ""){
        alert("파일을 업로드해주세요.");
        $("#file").focus();
        return false;
    }

	// var strSvcAct = "/pw/excel/uploadWO0401M.xpl";
	var strSvcAct = "/file/uploadWebFileExcel.xpl";
    var form = $('#excelForm')[0];
	var formData = new FormData(form);

	formData.append("companyCd", gv_companyCd);
	formData.append("workUserId", gv_userId);
	formData.append("workUserNm", gv_userNm);
	formData.append("orgCd", gv_orgCd);
	formData.append("excelUploadEnabled", true);

	$.ajax({
		type: 'POST',
		enctype: 'multipart/form-data',
	    url:gv_ContextPath + "/" + (strSvcAct.substr(0, 1) == "/" ? strSvcAct.substr(1) : strSvcAct),
	    data: formData,
	    processData:false,
	    contentType:false,
	    cache:false,
	    success:function(data){
	    	console.log("success : ", data);
	    },
	    error:function(e){
	        console.log("error : ", e);
	    },
	    complete : function() {
	        alert("complete!");
	        window.close();
	    }
	});
}

function f_Callback(strSvcId, resultData){

	// Transaction Result Value
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "COMPLETE_EXCEL_UPLOAD" :
	  		alert("엑셀 업로드 완료");
			break;
	  	default :
	  		break;
	  }
}
