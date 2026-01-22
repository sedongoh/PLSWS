/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_KC0201List = new DataSet(["companyCd", "docId", "docTp", "docTitle", "shareYn","useYn","fileNm","fileAtchId" ,"orgCd" ,"cmmnt" ,"fstRegUserId" ,"fstRegDt" ,"fnlEditUserId" ,"fnlEditDt"]);

/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);
var ds_docTpCdDs = new DataSet(["code", "value"]);
var ds_useYn      = new DataSet(["code", "value"]);
var ds_shareYn      = new DataSet(["code", "value"]);

/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var v_ExCol = 'P';
var CdRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var CdRowNumMy = -1 ;
var eqClsDiv = "EQ_PRCS";	// 화면 시작 시 먼저 열리는 탭 종류
var v_key = '' ;		//저장 전 키 값
var retrieveDiv = "FORM"; // 조회구분(트리 or 조회버튼)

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
	kc0201List = new ax5.ui.grid({
        target: $('#kc0201List'),
        columns: [
        ]
	});

	kc0201List = eval(gf_EnvGrid(kc0201List)) ;

	$("#tabs").tabs({
		active : 0
	});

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
	ds_KC0201List.bind(kc0201List);

	ds_docTpCdDs.bind($("#docTpS")[0], {val: "code", text: "value"});
	ds_useYn.bind($("#useYnS")[0], {val: "code", text: "value"});
	ds_shareYn.bind($("#shareYnS")[0], {val: "code", text: "value"});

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
	gf_ContextMenu(kc0201List, "설비리스트") ;


	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#eq0301Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#kc0201Retrieve").click(function(){
		retrieveDiv = "FORM";
		cf_RetrieveKC0201List();
	});
	/* Menu for storing. */
	$("#kc0201Save").click(function(){
		ds_KC0201List.saveRow();
		cf_SaveKC0201();
	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){
		fv_GvSingleData = gf_GetDBSequence("SQTECH_NO_01");

	  // {key: "docId", label: "문서ID", width: 150, align: "center", sortable:true},
      // {key: "docTp", label: "문서유형", width: 200, align: "left", editor : { type : "text"}},
      // {key: "docTitle", label: "제목", width: 80, align: "center", editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_docTpCdDs }}},
      // {key: "fileAtchId", label: "문서첨부", width: 300, align: "left", sortable:true},
      // {key: "shareYn", label: "공유유무", width: 300, align: "left",  sortable:true},
      // {key: "useYn", label: "사용유무", width: 300, align: "left",  sortable:true},
      // {key: "cmmnt", label: "비고", width: 100, align: "left", hidden:true}
		var row = gf_DataSetAddRow(ds_KC0201List) ;
		ds_KC0201List.set(row, "companyCd", gv_companyCd);
		ds_KC0201List.set(row, "docId", fv_GvSingleData);
		ds_KC0201List.set(row, "useYn", "Y");
		ds_KC0201List.set(row, "shareYn", "Y");
	});


	/* Menu row has been deleted. */
	$("#delRowSave").click(function(){
		ds_KC0201List.removeAtSelectedRows();
	});
	/* To undo the work of the Menu. */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_KC0201List) ;
	});

	//문서 그리드 이벤트
	kc0201List.setEvents({
		body: {
			onExtendClick : function(obj){
            	 if(obj.key == "fileAtchId") {	//첨부파일
	   					var param = {
	  	   						fileAttach : obj.item.fileAtchId
	  	   						, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
	  	   					};
	  	   					gf_OpenFileSingleAttachPop(true, true, param, "f_gridFilePopCallback");
            	}
            	 if(obj.key == "eqTpNm") {	//자료종류 팝업
  	            	var datas = {
  	        		};
  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
  	        			ds_KC0201List.set(obj.dindex, "eqTp", data.clsCd);
  	        			ds_KC0201List.set(obj.dindex, "eqTpNm", data.clsNm);
  	        		});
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
				if(eqClsDiv == "EQ_PRCS") {
					CdRowNumPrcs = CdRowNum ;
				} else if(eqClsDiv == "EQ_TP") {
					CdRowNumTp = CdRowNum ;
				} else if(eqClsDiv == "EQ_LOC") {
					CdRowNumLoc = CdRowNum ;
				} else if(eqClsDiv == "EQ_MY") {
					CdRowNumMy = CdRowNum ;
				}

				if (obj.dindex == -1) return ;

				if(ds_KC0201List.get(obj.dindex,"fileCnt") == 0) {		//파일수가 없을경우 fileAtchId 초기화
					$("#atchIcon").attr('class', 'fab fa-sistrix') ;
				} else {
					$("#atchIcon").attr('class', 'fas fa-save') ;
				}
	    	}
		}
	});
}

/**
* @class Grid Attach File Popup Callback
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_gridFilePopCallback(ds_FileAttach){

	var rowPos = ds_KC0201List.getPosition() ;
		if(ds_FileAttach.get(0,"fileCount") == 0) {		//파일수가 없을경우 fileAtchId 초기화
			$("#atchIcon").attr('class', 'fab fa-sistrix') ;
			ds_KC0201List.set(rowPos, "fileAtchId", "");
			ds_KC0201List.set(rowPos, "fileNm", "");
		} else {
			$("#atchIcon").attr('class', 'fas fa-save') ;
			ds_KC0201List.set(rowPos, "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
			ds_KC0201List.set(rowPos, "fileNm", ds_FileAttach.get(0,"fileNm"));
		}
		if(ds_FileAttach.get(0,"fileModify") == "Y") {		//파일을 수정했을 경우
			if(ds_KC0201List._rows[rowPos]._rowStatus == "NORMAL") {
				ds_KC0201List._rows[rowPos]._rowStatus = "UPDATE" ;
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


	gf_GetUserDS(ds_docTpCdDs, "SELECT COMM_CD AS CODE , COMM_CD_NM AS VALUE FROM SC_COMM_CD WHERE SYS_CD = 'bpls' AND COMM_GRP_CD = 'DOC_TP'" , "select") ;	// Company code Retrieve
	gf_GetCommCds("USE_YN",  ds_useYn);
	gf_GetCommCds("USE_YN",  ds_shareYn);

	cf_RetrieveKC0201List();
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveKC0201List(){

	var params = {
			companyCd : gv_companyCd,
			userId : gv_userId,
			docId : $("#docIdS").val(),
			docTP : $("#docTpS").val(),
			docName : $("#docNameS").val(),
			docTitle : $("#docTitleS").val(),
			useYn : $("#useYnS").val(),
			shareYn : $("#shareYnS").val(),
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_LIST", "/pw/eq/retrieveKC0201List.xpl", params, dataSets, "f_Callback", true);
}



/**
* @class Menu for storing.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveKC0201(){

	var fileAtchId = ds_KC0201List.get(CdRowNum, "fileAtchId");
	v_key = ds_KC0201List.get(CdRowNum, "docId") ;

	var params = {
			fileAtchId:fileAtchId
	};
	var dataSets = {
			ds_KC0201List : ds_KC0201List.getAllData("U")
	};

	gf_Transaction("SAVE_EQ_FORM", "/pw/eq/saveKC0201.xpl", params, dataSets, "f_Callback", true);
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
	  		ds_KC0201List.setAllData(resultData.ds_KC0201List);
	  		if(eqClsDiv == "EQ_PRCS") {
	  			ds_KC0201List.setAllData(resultData.ds_KC0201List);
	  		}
	  		gf_SetSort(kc0201List) ;
	  		if (ds_KC0201List.size() > 0) {
				var findRow = ds_KC0201List.find("docId", v_key);
				if (findRow == -1) {
					ds_KC0201List.setPosition(0);
				} else {
					ds_KC0201List.setPosition(findRow);
				}
	  		} else {
	        }

			break;
	  	case "SAVE_EQ_FORM" :
	  		if(retrieveDiv == "FORM") {
		  		cf_RetrieveKC0201List();
	  		} else {
	  		}
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}

/**
* @class Input Data Check gf_ValChk() 함수에서 호출함 / 필수및 길이 이외의 Valildation만 체크함
* @author
* @since
* @version 1.0
*/
function cf_dataCheck(){
	var msg = [] ;
//	var grdNm = [] ;
//	var k = 0 ;
//	var row = 0 ;
//	for(var i=0 ; i < ds_KC0201List.size(); i++){
//		row = i + 1 ;
//		if(ds_KC0201List.getStatus(i) == 'NORMAL'||ds_KC0201List.getStatus(i) == 'DELETE') continue ;
//		if(!gf_Validate("required", ds_KC0201List.get(i, "eqNo"), "")){
//			msg[k] = '[설비리스트] 설비ID1는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		if(!gf_Validate("required", ds_KC0201List.get(i, "eqNm"), "")){
//			msg[k] = '[설비리스트] 설비ID2는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		if(!gf_Validate("required", ds_KC0201List.get(i, "eqDiv"), "")){
//			msg[k] = '[설비리스트] 설비ID3는 필수 항목입니다．[Row : ' + row + ']';
//			k++ ;
//		}
//		k = k + i ;
//	}
	return msg ;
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
    if(ds_KC0201List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}