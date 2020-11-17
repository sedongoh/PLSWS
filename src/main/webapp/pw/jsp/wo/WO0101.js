/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_WO0101List = new DataSet(["reqNo", "reqNm","woReqStsNm", "woReqSts", "itemNo","eqNm","reqYmd", "reqOrgCd","reqOrgCdDesc","reqUserId","reqUserNm","planOrgCd","planOrgCdDesc","reqStartYmd","reqEndYmd",
	"woNo", "woSts", "holdYn", "eqNo", "woTp", "woGrd", "priorCd", "cmmnt", "reqDesc", "fileAtchId", "eqTp", "eqTpNm"]);
var ds_WO0101PrcsList = new DataSet(["reqNo", "reqNm","woReqStsNm", "woReqSts", "itemNo","eqNm","reqYmd", "reqOrgCd","reqOrgCdDesc","reqUserId","reqUserNm","planOrgCd","planOrgCdDesc","reqStartYmd","reqEndYmd",
	"woNo", "woSts", "holdYn", "eqNo", "woTp", "woGrd", "priorCd", "cmmnt", "reqDesc", "fileAtchId", "eqTp", "eqTpNm"]);
var ds_WO0101TpList = new DataSet(["reqNo", "reqNm","woReqStsNm", "woReqSts", "itemNo","eqNm","reqYmd", "reqOrgCd","reqOrgCdDesc","reqUserId","reqUserNm","planOrgCd","planOrgCdDesc","reqStartYmd","reqEndYmd",
	"woNo", "woSts", "holdYn", "eqNo", "woTp", "woGrd", "priorCd", "cmmnt", "reqDesc", "fileAtchId", "eqTp", "eqTpNm"]);
var ds_WO0101LocList = new DataSet(["reqNo", "reqNm","woReqStsNm", "woReqSts", "itemNo","eqNm","reqYmd", "reqOrgCd","reqOrgCdDesc","reqUserId","reqUserNm","planOrgCd","planOrgCdDesc","reqStartYmd","reqEndYmd",
	"woNo", "woSts", "holdYn", "eqNo", "woTp", "woGrd", "priorCd", "cmmnt", "reqDesc", "fileAtchId", "eqTp", "eqTpNm"]);
var ds_WO0101MyList = new DataSet(["reqNo", "reqNm","woReqStsNm", "woReqSts", "itemNo","eqNm","reqYmd", "reqOrgCd","reqOrgCdDesc","reqUserId","reqUserNm","planOrgCd","planOrgCdDesc","reqStartYmd","reqEndYmd",
	"woNo", "woSts", "holdYn", "eqNo", "woTp", "woGrd", "priorCd", "cmmnt", "reqDesc", "fileAtchId", "eqTp", "eqTpNm"]);

var ds_SymList = new DataSet(["symptmCd", "symptmDesc", "cmmnt","reqSmptmNo","reqNo"]);

var ds_ReqCancel = new DataSet(["reqNo", "woReqSts"]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);
var ds_woTpCdDs = new DataSet(["code", "value"]);
var ds_woGrdCdDs = new DataSet(["code", "value"]);
var ds_priorCdDs = new DataSet(["code", "value"]);
var ds_fReqStsCdDs = new DataSet(["code", "value"]);
var ds_reqStsCdDs = new DataSet(["code", "value"]);


/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var v_ExCol = 'P';
var CdRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var CdRowNumMy = -1 ;
var eqClsDiv = "EQ_PRCS";
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수
var fromMain = "";

var newDate = new Date();
var picker = new ax5.ui.picker();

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
	wo0101List = new ax5.ui.grid({
        target: $('#wo0101List'),
        fixedWidth: true,
        columns: [
                  {key: "reqNo", label: "요청번호", width: 100, align: "center", sortable:true},
                  {key: "reqNm", label: "요청명", width: 200, align: "left", editor : { type : "text"}},
                  {key: "woReqStsNm", label: "요청상태", width: 100, align: "left", sortable:true},
                  {key: "eqNo", label: "설비번호", width: 100, align: "left",  sortable:true},
                  {key: "eqNm", label: "설비명", width: 150, align: "left",  sortable:true},
                  {key: "reqYmd", label: "요청일자", width: 100, align: "left",  sortable:true},
                  {key: "reqOrgCdDesc", label: "요청부서", width: 100, align: "left",  sortable:true},
                  {key: "reqUserNm", label: "요청자", width: 100, align: "left",  sortable:true},
                  {key: "planOrgCdDesc", label: "계획부서", width: 100, align: "left",  sortable:true},
                  {key: "reqStartYmd", label: "요청시작일자", width: 100, align: "left",  sortable:true},
                  {key: "reqEndYmd", label: "요청종료일자", width: 100, align: "left",  sortable:true},
                  {key: "fileAtchId", label: "File", width: 70, align: "center", formatter: "attchButton", sortable: false},
                  {key: "woNo", label: "W/O No", width: 100, align: "left",  sortable:true},
                  {key: "woSts", label: "작업상태", width: 100, align: "left",  sortable:true},
                  {key: "holdYn", label: "장기미결여부", width: 100, align: "left",  sortable:true},
                  {key: "eqNo", label: "설비번호", width: 100, align: "left",  sortable:true},
                  {key: "woTp", label: "작업구분", align: "left", hidden:true},
                  {key: "woGrd", label: "작업중요도", align: "left", hidden:true},
                  {key: "planOrgCd", label: "계획부서코드", align: "left", hidden:true},
                  {key: "reqUserId", label: "요청자", align: "left", hidden:true},
                  {key: "reqOrgCd", label: "요청자", align: "left", hidden:true},
                  {key: "priorCd", label: "운선순위", align: "left", hidden:true},
                  {key: "cmmnt", label: "요청자", align: "left", hidden:true}
        ]
	});


//	wo0101List = new ax5.ui.grid({
//		target : $("#wo0101List"),
//		fixedWidth: true,
//		frozenColumnIndex: 1,
//		columns : [
//		 			{key : "",	label : ""}
//		]
//	});
	wo0101List = eval(gf_EnvGrid(wo0101List)) ;

	symList = new ax5.ui.grid({
		target : $('#symList'),
		fixedWidth: true,
		columns : [ {key : "symptmDesc", label : "현상",width: 150, align : "center", formatter: "textButton", sortable:true},
			        {key: "cmmnt", label: "비고", width: 200, align: "left", editor : { type : "text"}},
	                {key: "symptmCd", label: "현상코드", align: "left", hidden:true},
	                {key: "reqSmptmNo", label: "요청현상번호", align: "left", hidden:true},
	                {key: "reqNo", label: "작업요청번호", align: "left", hidden:true}
		          ]});


//	symList = new ax5.ui.grid({
//		target : $("#symList"),
//		fixedWidth: true,
//		frozenColumnIndex: 1,
//		columns : [
//		 			{key : "",	label : ""}
//		]
//	});

	symList = eval(gf_EnvGrid(symList)) ;


	$("#tabs").tabs({
		active : 0
	});

	$("#treeTabs").tabs({
		active : 0
	});


	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "bottom", content: {type: 'date'}}); // Multi date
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
	ds_WO0101List.bind(wo0101List);
	ds_SymList.bind(symList);
	//ds_WO0101List.bind(eq0101Form);

	ds_WO0101List.bind($("#wo0101Form")[0]);


	/*Selector box (System) to the data set (the system) and to bind. Selector box (Local) in the data set (Local) to bind to.*/
	//ds_SysCd.bind($("#sysCd")[0], {val: "code", text: "value"});

	ds_woTpCdDs.bind($("#woTp")[0], {val: "code", text: "value"});
	ds_woGrdCdDs.bind($("#woGrd")[0], {val: "code", text: "value"});
	ds_priorCdDs.bind($("#priorCd")[0], {val: "code", text: "value"});
	ds_fReqStsCdDs.bind($("#fReqSts")[0], {val: "code", text: "value"});
	ds_reqStsCdDs.bind($("#woReqSts")[0], {val: "code", text: "value"});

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
	   gf_ContextMenu(wo0101List, "설비리스트") ;

	   // ContextMenu 생성 및 엑셀 제목
	   gf_ContextMenu(symList, "현상리스트") ;


	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#wo0101Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#wo0101Retrieve").click(function(){
		cf_RetrieveWO0101List();
	});
	/* Menu for storing. */
	$("#wo0101Save").click(function(){
		ds_WO0101List.saveRow();
		$('#woReqSts').attr("disabled","true");
		cf_SaveWO0101();
	});

	/* 결재버튼 이벤트 */
	$("#wo0101Approval").click(function(){

		/*
		//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
		if (!gf_ValChk('wo0101List, symList')) {
			return false ;
		}
		*/
		event.preventDefault();
    	var selectRows = ds_WO0101List.getSelectedRows();
		var ds_ReqList = new DataSet(["apprNo", "apprSts", "title", "appYmd", "appUser", "apprTp", "dutyNo", "cmmnt", "userId", "orgCd"]);
		var validMsg ;
		ds_ReqList.clearData() ;

    	if( ds_WO0101List.getSelectedRows().length === 0  ){
    		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
    	} else {
    		var msg = "";
			var row = 0 ;
    		for (var i = 0; i < selectRows.length; i++) {
    			row = i + 1 ;
	       		if ( ds_WO0101List.get(selectRows[i],"woReqSts") == "AA" ){
	       		   if (ds_WO0101List.get(selectRows[i],"reqUserId") != gv_userId){
    					msg = msg + '[결재요청불가 - 로그인자와 요결재요청자 다름니다.)] [' + ds_WO0101List.get(selectRows[i],"woReqStsNm") + '] [' + ds_WO0101List.get(selectRows[i],"reqNm") + '] [Row : ' + row + '] \n' ;

//	       		      gf_ToastMsg('요청자가 [' + ds_WO0101List.get(selectRows[i],"woReqStsNm") + ']로그인자와 다릅니다.' , 'danger', 'N') ;
	       		   }
	             } else {
    					msg = msg + '[결재요청불가 - '  + ds_WO0101List.get(selectRows[i],"woReqStsNm") + ' 입니다] [' + ds_WO0101List.get(selectRows[i],"reqNm") + '] [Row : ' + row + '] \n' ;
//	         	   gf_ToastMsg('요청 상태가 [' + ds_WO0101List.get(selectRows[i],"woReqStsNm") + ']이라서 요청을 할 수 없습니다.' , 'danger', 'N') ;
	         	}
	    	}
	    	if (msg != "") {
	    		gf_AlertMsg(msg);
	    		return false ;
	    	}

	 		for (var k = 0; k < selectRows.length; k++) {
		    	dutyNo = ds_WO0101List.get(selectRows[k], "reqNo") ;
		    	apprTp = "WOR" ;
		    	title = ds_WO0101List.get(selectRows[k], "reqNm") ;
		    	cmmnt = ds_WO0101List.get(selectRows[k], "cmmnt") ;

		    	var apprRow = gf_DataSetAddRow(ds_ReqList) ;

				ds_ReqList.set(apprRow, "apprNo", "");			//결재번호
				ds_ReqList.set(apprRow, "apprSts", "APP01");	//결재상태
				ds_ReqList.set(apprRow, "title", title);		//제목
				ds_ReqList.set(apprRow, "appYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));		//결재일자
				ds_ReqList.set(apprRow, "apprTp", apprTp);
				ds_ReqList.set(apprRow, "appUser", gv_userNm);		//기안자
				ds_ReqList.set(apprRow, "dutyNo", dutyNo);		//문서번호
				ds_ReqList.set(apprRow, "userId", gv_userId);
				ds_ReqList.set(apprRow, "orgCd", gv_orgCd);
				/*
	       		if ( ds_WO0101List.get(selectRows[k],"woReqSts") == "AA" ){
	       		   if (ds_WO0101List.get(selectRows[k],"reqUserId") != gv_userId){
	       		      gf_ToastMsg('요청자가 [' + ds_WO0101List.get(selectRows[k],"woReqStsNm") + ']로그인자와 다릅니다.' , 'danger', 'N') ;
	       		   }
	             } else {
	         	   gf_ToastMsg('요청 상태가 [' + ds_WO0101List.get(selectRows[k],"woReqStsNm") + ']이라서 요청을 할 수 없습니다.' , 'danger', 'N') ;
	         	}
	         	*/
	        }
	        datas = ds_ReqList.getAllData() ;
			var newWin = gf_PostOpen("/pw/jsp/common/popup/afReqPop.jsp", "afReqPop", "toolbar=no,scrollbars=no,width=900,height=940", datas, false     , true  , function(data){
     		      cf_RetrieveWO0101List();
     		      gf_ToastMsg("결재요청이 완료되었습니다.", 'primary', 'N') ;
    		});
    	}
	});

	$("#wo0101ApprovalStatus").click(function(){
		var dutyNo = ds_WO0101List.get(CdRowNum, "reqNo") ;

        datas = {
        	dutyNo : dutyNo,
        	userId : gv_userId,
        	apprTp : 'WOR'

        };
		var newWin = gf_PostOpen("/pw/jsp/common/popup/afStsPop.jsp", "afStsPop", "toolbar=no,scrollbars=no,width=900,height=500", datas, false     , true  , function(data){});
	});

	//작업허가서
	$("#wo0101PtwPrint").click(function(){
		cf_WO0101PtwPrint();
	});

	//작업의뢰서
	$("#wo0101ReqPrint").click(function(){
		cf_WO0101ReqPrint();
	});

	$("#wo0101ReqCancel").click(function(){
		var selectRows = ds_WO0101List.getSelectedRows();

    	if( ds_WO0101List.getSelectedRows().length === 0  ){
    		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
    	} else {
   			//작업요청 일때만 삭제가능
   			if (ds_WO0101List.get(selectRows, "woReqSts") === 'AA'){
   				cf_WO0101ReqCancel();
   			} else {
   				gf_ToastMsg('요청취소 대상이 아닙니다.', 'danger', 'N');
   			}
    	}

	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){

		fv_GvSingleData = gf_GetDBSequence("SQREQ_NO_01");

		var row = gf_DataSetAddRow(ds_WO0101List) ;

		ds_WO0101List.set(row, "reqNo", fv_GvSingleData);
		ds_WO0101List.set(row, "reqUserId", gv_userId);
		ds_WO0101List.set(row, "reqUserNm", gv_userNm);
		ds_WO0101List.set(row, "reqOrgCd", gv_orgCd);
		ds_WO0101List.set(row, "reqOrgCdDesc", gv_orgNm);
		ds_WO0101List.set(row, "woGrd", "B");
		ds_WO0101List.set(row, "priorCd", "P02");
		ds_WO0101List.set(row, "woTp", "WT01");
		ds_WO0101List.set(row, "woReqSts", "AA");

		ds_WO0101List.set(row, "reqYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
		ds_WO0101List.set(row, "reqStartYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
		ds_WO0101List.set(row, "reqEndYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
		//ds_WO0101List.set(row, "reqOrgCdDesc", gv_orgCd);
		$("#wo0101Form :input").removeAttr('disabled');
		$("#woReqSts").attr('disabled',true);
		$("#reqYmd").attr('disabled',true);

	});


	/* Menu row has been deleted. */
	$("#delRowSave").click(function(){
		var selectRows = ds_WO0101List.getSelectedRows();

		//작업요청 일때만 삭제가능
		if (ds_WO0101List.get(selectRows, "woReqSts") === 'AA'){
			ds_WO0101List.removeAtSelectedRows();
		} else {
			gf_ToastMsg('삭제대상이 아닙니다.', 'danger', 'N');
		}
	});
	/* To undo the work of the Menu. */
	$("#cancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_WO0101List) ;
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});

	/* 설비  */
	$("#symAddRowSave").click(function(){
		if (ds_WO0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			var row = gf_DataSetAddRow(ds_SymList) ;
			ds_SymList.set(row, "reqNo", ds_WO0101List.get(CdRowNum, "reqNo"));
		}

	});

	/* Delete Row Item. */
	$("#symDelRowSave").click(function(){
		if (ds_WO0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			ds_SymList.removeAtSelectedRows();
		}
	});
	/* Cancel Item. */
	$("#symCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_SymList) ;
	});



	$("#btnfileAtchPop").click(function(){
		if(ds_WO0101List.size() === 0){
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
	        return false;
		}

		var pos = ds_WO0101List.getPosition();
		var param = {
					fileAttach : ds_WO0101List.get(pos, "fileAtchId")
					, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
				};
				gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
	});

	//상세정보 설비 버튼 이벤트
	$("#eqNoBtn").on("click",function(event){
		if (ds_WO0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}
		if(ds_WO0101List.getAllData().length != 0) {
			event.preventDefault();

			var position = ds_WO0101List.getPosition();

			var datas = {
				eqNo : ds_WO0101List.get(position,"eqNo")
			  , revNo : gv_revNo
			};
			var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
        		ds_WO0101List.set(position, "eqNm", data["eqNm"]);
        		ds_WO0101List.set(position, "eqNo", data["eqNo"]);
        		ds_WO0101List.set(position, "eqTp", data["eqTp"]);
        		$("#eqTp").text("> 설비종류 : " + data["eqTp"] +"["+data["eqTpNm"]+"]");
			});
		}
	});


	$("#orgCdBtn").on("click",function(event){

		if(ds_WO0101List.size() === 0){
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
	        return false;
		}

		var position = ds_WO0101List.getPosition();
		var datas = {
			orgCd : ds_WO0101List.get(position,"planOrgCd"),
			orgNm : ds_WO0101List.get(position,"planOrgCdDesc")
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			ds_WO0101List.set(position, "planOrgCd", data["orgCd"]);
        	ds_WO0101List.set(position, "planOrgCdDesc", data["orgNm"]);
		});

	});

	$("#feqNoBtn").on("click",function(event){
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

	$("#feqNo").on("keyup", function(){
		if(event.keyCode === '13') {		//Key Enter값
			$("#feqNoBtn").trigger("click") ;
		} else {
	        if ($("#feqNo").val() === "") {
	            $("#feqNoDesc").val("");
	        }
		}
	});

	//검색 부서 버튼이벤트
	$("#forgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			orgCd : $("#fPlanOrgCd").val(),
			orgNm : $("#fPlanOrgCdDesc").val()
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#fPlanOrgCd").val(data["orgCd"]);
        	$("#fPlanOrgCdDesc").val(data["orgNm"]);
		});

	});

	//검색 부서 버튼이벤트
	$("#fReqOrgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			orgCd : $("#fReqOrgCd").val(),
			orgNm : $("#fReqOrgCdDesc").val()
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#fReqOrgCd").val(data["orgCd"]);
        	$("#fReqOrgCdDesc").val(data["orgNm"]);
		});

	});

	//작업계획서 버튼 클릭시 작업계획서로 이동
	$("#wo0101WorkPlan").on("click",function(event){
		event.preventDefault();

    	if( ds_WO0101List.getSelectedRows().length === 0  ){
    		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
    		return false;
    	}

    	var selectRows = ds_WO0101List.getSelectedRows();
		var woNo = '';
		var params = '';

    	for(var i=0; i < selectRows.length; i++){
    		woNo = woNo + "'"+ds_WO0101List.get(selectRows[i],"woNo")+"'";
    		if(i+1 != selectRows.length){
    			woNo = woNo + ",";
    		}
    	}

		parent.$("#main").hide(0, function(){
			parent.$("#tabMain").show(0, function(){
			});
		});

		params = {
				woNo:woNo
		}
		parent.f_AddTab("WO0201", params) ;

	});

	//작업결과서 버튼 클릭시 작업계획서로 이동
	$("#wo0101WorkResult").on("click",function(event){
		event.preventDefault();

    	if( ds_WO0101List.getSelectedRows().length === 0  ){
    		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
    		return false;
    	}

    	var selectRows = ds_WO0101List.getSelectedRows();
		var woNo = '';
		var params = '';

    	for(var i=0; i < selectRows.length; i++){
    		woNo = woNo + "'"+ds_WO0101List.get(selectRows[i],"woNo")+"'";
    		if(i+1 != selectRows.length){
    			woNo = woNo + ",";
    		}
    	}

		parent.$("#main").hide(0, function(){
			parent.$("#tabMain").show(0, function(){
			});
		});

		params = {
				woNo:woNo
		}
		parent.f_AddTab("WO0301", params) ;

	});


	//$("#woTp").change(function(){					//change 이벤트로 했을시 데이타셋 선택으로도 메시지가 나옴
	$("#woTp").on("click",function(event){			//click 이벤트로 하되 기존에 자료가 돌발정비면 메시지 안뜨도록 If문한번더 추가함
		if ( $('#woTp option:selected').val() === "WT05") {
//			if (ds_WO0101List.get(ds_WO0101List.getPosition(), "woTp") != "WT05"){
				gf_ToastMsg('긴급정비로 선택 시 저장시점에 자동으로 W/O가 생성이 됩니다.', 'primary', 'N') ;

				var row = ds_WO0101List.getPosition();

				ds_WO0101List.set(row, "woGrd", "A");
			    ds_WO0101List.set(row, "priorCd", "P01");
			    ds_WO0101List.set(row, "planOrgCd", "SP2-04-01");
			    ds_WO0101List.set(row, "planOrgCdDesc", "설비개선팀");

			    $("#planNmL").text("작업부서");
//			}
		} else{
			var row = ds_WO0101List.getPosition();

			ds_WO0101List.set(row, "woGrd", "B");
	        ds_WO0101List.set(row, "priorCd", "P02");
	        ds_WO0101List.set(row, "planOrgCd", "");
	        ds_WO0101List.set(row, "planOrgCdDesc", "");

			$("#planNmL").text("계획부서");
		}
	});

	//문서 그리드 이벤트
	wo0101List.setEvents({
		body: {
			onExtendClick : function(obj){
            	 if(obj.key == "fileAtchId") {	//첨부파일
	   					var param = {
	  	   						fileAttach : obj.item.fileAtchId
	  	   						, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
	  	   					};
	  	   					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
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

				if ( obj.list[obj.dindex].woTp === "WT05" ){
					$("#planNmL").text("작업부서");
				} else{
					$("#planNmL").text("계획부서");
				}

				CdRowNum = obj.dindex ;
				parent.gv_eqNo = obj.list[obj.dindex].eqNo ;	//전역변수에 설비번호 넣기

				if(ds_WO0101List.get(CdRowNum, "eqTp") == "" ) {
					$("#eqTp").text("") ;
				} else {
					$("#eqTp").text("> 설비종류 : " + ds_WO0101List.get(CdRowNum, "eqTp")+"["+ds_WO0101List.get(CdRowNum, "eqTpNm")+"]");
				}

				if(eqClsDiv == "EQ_PRCS") {
					CdRowNumPrcs = CdRowNum ;
				} else if(eqClsDiv == "EQ_TP") {
					CdRowNumTp = CdRowNum ;
				} else if(eqClsDiv == "EQ_LOC") {
					CdRowNumLoc = CdRowNum ;
				} else if(eqClsDiv == "EQ_MY") {
					CdRowNumMy = CdRowNum ;
				}

				if(obj.list[obj.dindex].fileAtchId != "") {
					$('#atchIcon').attr('class','far fa-save');
				}
				if(obj.list[obj.dindex].fileAtchId == "") {
					$('#atchIcon').attr('class','fab fa-sistrix');
				}

				cf_RetrieveEqList();

				if(obj.list[obj.dindex].woReqSts == 'AS' || obj.list[obj.dindex].woReqSts == 'AZ') {	// 요청상태가 작업요청결재 또는 작업요청완료 인 경우 수정 불가능
					$("#wo0101Form :input").attr('disabled',true);
				} else {
					if(obj.list[obj.dindex].reqUserId == gv_userId) {	// 요청자와 로그인자가 같은 경우 수정 가능
						$("#wo0101Form :input").removeAttr('disabled');
						$("#woReqSts").attr('disabled',true);
						$("#reqYmd").attr('disabled',true);
					} else {											// 요청자와 로그인자가 다른 경우 수정 불가능
						$("#wo0101Form :input").attr('disabled',true);
					}
				}

				if(obj.list[obj.dindex].woReqSts == 'AA') {
					$("#wo0101ReqCancel").show();
					$("#wo0101ApprovalStatus").hide();
				} else {
					if(obj.list[obj.dindex].reqUserId == gv_userId) {		// 요청자와 로그인자가 같은 경우 결재진행상태 버튼 show
						if(obj.list[obj.dindex].woTp == 'WT05') {
							$("#wo0101ApprovalStatus").hide();
						} else{
							$("#wo0101ApprovalStatus").show();
						}

					} else {												// 요청자와 로그인자가 같은 경우 결재진행상태 버튼 hide
						$("#wo0101ApprovalStatus").hide();
					}
					$("#wo0101ReqCancel").hide();
				}
	    	}
		}
	});

	//현상 그리드 이벤트
	symList.setEvents({
		body: {
			onExtendClick : function(obj){
              	if(obj.key == "symptmDesc") {	//설비 팝업
            	 	if(ds_WO0101List.get(CdRowNum, "eqTp")!= "") {	// [결과상세]탭의 설비번호 선택 여부 확인(설비번호 선택 시 같이 넘어온 설비종류 데이터를 비교)
						var datas = {
							 prntActCd : ds_WO0101List.get(CdRowNum, "eqTp"),
							 revNo : gv_revNo
	  	        		};
	  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/co0501Pop.jsp", "symptmPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
	  	        			ds_SymList.set(obj.dindex, "symptmCd", data.actCd);
	  	        			ds_SymList.set(obj.dindex, "symptmDesc", data.actNm);
	  	        		});
  	        		} else {
  	        			gf_ToastMsg('선택된 설비가 없습니다.', 'danger', 'N') ;
  	        		}
              	}

            },
            //Row 변경시 이벤트
			onRowChanged: function(obj){

			}
		}
	});

	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		wo0101List.repaint();
	});


	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		wo0101List.repaint();
	});

	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {
			eqClsDiv = "EQ_PRCS";
			ds_WO0101List.setAllData(ds_WO0101PrcsList.getAllData());
			ds_WO0101List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_WO0101List.setAllData(ds_WO0101TpList.getAllData());
			ds_WO0101List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_WO0101List.setAllData(ds_WO0101LocList.getAllData());
			ds_WO0101List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_WO0101List.setAllData(ds_WO0101MyList.getAllData());
			ds_WO0101List.setPosition(CdRowNumMy);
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
* @class Grid Attach File Popup Callback
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_gridFilePopCallback(ds_FileAttach){
	ds_WO0101List.set(ds_WO0101List.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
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

	gf_GetCommCds("WO_TP",  ds_woTpCdDs, function(){
		ds_woTpCdDs.insert(0, {
			code: "",
			value : ""
		});
	});
	gf_GetCommCds("WO_GRD",  ds_woGrdCdDs, function(){
		ds_woGrdCdDs.insert(0, {
			code: "",
			value : ""
		});
	});
	gf_GetCommCds("PRIOR_CD",  ds_priorCdDs, function(){
		ds_priorCdDs.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("WO_REQ_STS",  ds_fReqStsCdDs);

	gf_GetCommCds("WO_REQ_STS",  ds_reqStsCdDs, function(){
		ds_reqStsCdDs.insert(0, {
			code: "",
			value : ""
		});
	});

	$('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');

	$('#woTp').find('[value=WT03]').hide();

	if(v_reqOrgCd != '' && v_woReqSts != '') {
		$("#fReqSts").val(v_woReqSts);
		$("#fReqOrgCd").val(v_reqOrgCd);
		$("#fReqOrgCdDesc").val(v_reqOrgCdDesc);
		$("#wo0101Retrieve").trigger("click");
	}

	$('#fReqSts').multipleSelect({width: 200});

	if(v_woNo != ''){
		cf_RetrieveWO0101List();
	}

	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	cf_RetrieveWO0101Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');
}

function cf_RetrieveWO0101Tree(){
	ds_WO0101List.clear();

	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_WO0101List
	                , funcName : cf_RetrieveWO0101List
	                , root : fromMain
	                  }
	cf_treeRender(treeParams);


	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_WO0101List
	                , funcName : cf_RetrieveWO0101List
	                , root : fromMain
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveWO0101List(){

	if (clsCd == 'N') return ;
	var fReqSts = gf_MultiSelectParam($("#fReqSts").val());

	var params = {
			revNo : gv_revNo,
			eqNo : clsCd,
			eqClsDiv : eqClsDiv,
			clsCdOne : clsCdOne,				//Tree 클릭했을떄의 설비번호
			userId : gv_userId,
			fReqNo : $("#fReqNo").val(),
			fReqNm : $("#fReqNm").val(),
			fReqSts : fReqSts,
			feqNo : $("#feqNo").val(),
			fPlanOrgCd : $("#fPlanOrgCd").val(),
			fReqOrgCd : $("#fReqOrgCd").val(),
			pwoNo   : v_woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_REQ_LIST", "/pw/wo/retrieveWO0101List.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveEqList(){
	$('#woReqSts').attr("disabled","true");
	var reqNo="";
	if(ds_WO0101List.get(CdRowNum, "reqNo")!=null)
	{
		reqNo=ds_WO0101List.get(CdRowNum, "reqNo");
	}

	var params = {
			reqNo : reqNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_SYMPTM", "/pw/wo/retrieveSymptmList.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class Menu for storing.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveWO0101(){

	if(!ds_WO0101List.isUpdate()&& !ds_SymList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");
		return;
	} else {
		for(var i=0 ; i < ds_WO0101List.size(); i++){
			if(ds_WO0101List.getStatus(i) == 'NORMAL'||ds_WO0101List.getStatus(i) == 'DELETE') continue ;
			if(ds_WO0101List.get(i, "woTp") === "WT05"){
				if(!gf_ConfirmMsg("긴급 정비는 W/O가 바로 생성이 됩니다." + "  '예' 클릭시 생성이 됩니다.")){
					return false;
				}
			}
		}
	}

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('wo0101List, symList')) {
		return false ;
	}

	var fileAtchId = ds_WO0101List.get(CdRowNum, "fileAtchId");
	var params = {
			fileAtchId:fileAtchId
	};
	var dataSets = {
			ds_WO0101List : ds_WO0101List.getAllData("U")
			,ds_SymList : ds_SymList.getAllData("U")
	};

	gf_Transaction("SAVE_WOREQ_FORM", "/pw/wo/saveWO0101.xpl", params, dataSets, "f_Callback", true);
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
	  	case "RETRIEVE_REQ_LIST" :
	  		ds_WO0101List.setAllData(resultData.ds_WO0101List);
	  		if(eqClsDiv == "EQ_PRCS") {
	  			ds_WO0101PrcsList.setAllData(resultData.ds_WO0101List);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_WO0101TpList.setAllData(resultData.ds_WO0101List);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_WO0101LocList.setAllData(resultData.ds_WO0101List);
	  		} else if(eqClsDiv == "EQ_MY") {
	  			ds_WO0101MyList.setAllData(resultData.ds_WO0101List);
	  		}
	  		gf_SetSort(wo0101List) ;
	  		if (ds_WO0101List.size() > 0) {
	  			ds_WO0101List.setPosition(0);

				$("#wo0101WorkPlan").show();
				$("#wo0101WorkResult").show();
	        } else {
				$("#wo0101WorkPlan").hide();
				$("#wo0101WorkResult").hide();
	        }

	  		//넘겨온 param값 다시 초기화
	  		v_woNo = '';
			break;
	  	case "RETRIEVE_SYMPTM" :
	  		ds_SymList.setAllData(resultData.ds_SymList);
	  		gf_SetSort(symList) ;
			break;
	  	case "SAVE_WOREQ_FORM" :
	  		ds_WO0101List.apply();
	  		ds_SymList.apply();

		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	case "SAVE_REQ_CANCEL" :
	  		ds_ReqCancel.clear() ;
	  		cf_RetrieveWO0101List();
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}

function cf_WO0101ReqPrint(){
	var selectRows = ds_WO0101List.getSelectedRows();
	var param = "";
	var param2 = "" + ',';

	if(ds_WO0101List.getSelectedRows().length === 0){
		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
		return;
	} else {
	    if (ds_WO0101List.getSelectedRows().length === 1){
    		if (ds_WO0101List.get(selectRows[0],"woNo") != ''){
	    		param = param + ds_WO0101List.get(selectRows[0],"woNo") + ',';
	    	} else {
	    		gf_ToastMsg('선택된 W/O No가 없습니다.', 'danger', 'N');
	    		return;
	    	}
	    } else {
			for(var i = 0; i < selectRows.length; i++){
				if (ds_WO0101List.get(selectRows[i],"woNo") != ''){
					param = param + ds_WO0101List.get(selectRows[i],"woNo") + ',';
				}
			}
	    }
	}

	var url = gv_ContextPath + "/pw/jsp/common/report/wo/wo0101ReqPrint.jsp" + "?&woNo=" + param + "&appDocNo="+param2 + "&revNo=" + gv_revNo;;

	var popWidth = 1600;
	var popHeight = 800;

	//==================================================================
	// pop up이 중앙에 위치하게 한다.
	var TopPosition  = (screen.height/2 - popHeight/2);
	var LeftPosition = (screen.width/2 - popWidth/2);

	var pos = "width=" + popWidth + ",height=" + popHeight + "" +
	",top=" + TopPosition + "px,left=" + LeftPosition + "px" +
	",toolbar=no,scrollbars=yes,resizable=no";

	window.open(url, null, pos);
}

function cf_WO0101PtwPrint(){
	var selectRows = ds_WO0101List.getSelectedRows();
	var param = "";

	if(ds_WO0101List.getSelectedRows().length === 0){
		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
		return;
	} else {
	    if (ds_WO0101List.getSelectedRows().length === 1){
    		if (ds_WO0101List.get(selectRows[0],"woNo") != ''){
	    		param = param + ds_WO0101List.get(selectRows[0],"woNo") + ',';
	    	} else {
	    		gf_ToastMsg('선택된 W/O No가 없습니다.', 'danger', 'N');
	    		return;
	    	}
	    } else {
			for(var i = 0; i < selectRows.length; i++){
				if (ds_WO0101List.get(selectRows[i],"woNo") != ''){
					param = param + ds_WO0101List.get(selectRows[i],"woNo") + ',';
				}
			}
	    }
	}

	var url = gv_ContextPath + "/pw/jsp/common/report/wo/wo0101PtwPrint.jsp" + "?woNo=" + param + "&revNo=" + gv_revNo;

	var popWidth = 1600;
	var popHeight = 800;

	//==================================================================
	// pop up이 중앙에 위치하게 한다.
	var TopPosition  = (screen.height/2 - popHeight/2);
	var LeftPosition = (screen.width/2 - popWidth/2);

	var pos = "width=" + popWidth + ",height=" + popHeight + "" +
	",top=" + TopPosition + "px,left=" + LeftPosition + "px" +
	",toolbar=no,scrollbars=yes,resizable=no";

	window.open(url, null, pos);
}

function cf_WO0101ReqCancel(){
	var rows = [];
	var params = {};
	var row ;
	var woNo ;
	rows = ds_WO0101List.getSelectedRows() ;

    for (var i = 0, length = rows.length; i < length; i++) {
       	reqNo = ds_WO0101List.get(rows[i], "reqNo");
        row = gf_DataSetAddRow(ds_ReqCancel) ;
       	ds_ReqCancel.set(row, "reqNo", reqNo);
       	ds_ReqCancel.set(row, "woReqSts", "AX");
    }

    var dataSets = {
    		ds_ReqCancel : ds_ReqCancel.getAllData("U")
    };

    gf_Transaction("SAVE_REQ_CANCEL", "/pw/wo/saveReqCancelWO0101.xpl", params, dataSets, "f_Callback", true);


}

/**
* @class Input Data Check gf_ValChk() 함수에서 호출함
* @author
* @since
* @version 1.0
*/
function cf_dataCheck(){
	var msg = [] ;
	var row = 0 ;
	var k = 0 ;

	for (var i = 0, length = ds_WO0101List.size(); i < length; i++) {
		row = i + 1;
		if (ds_WO0101List.getStatus(i) === 'NORMAL'
				|| ds_WO0101List.getStatus(i) === 'DELETE')
			continue;

		if (ds_SymList.size() === 0){
			msg[k] = '[현상] 현상tab의 현상은 필수 입력사항입니다. [행 : ' + row + ']';
			k++;
		}

		var reqStartYmd = ds_WO0101List.get(i, "reqStartYmd") ;		//계획작업시작일자
		var reqEndYmd = ds_WO0101List.get(i, "reqEndYmd") ;			//계획작업종료일자

		if(reqStartYmd != "" &&  reqEndYmd !="") {					//일자가 둘다 널이 아닐경우
			var rtnMsg = gf_valid2Date(reqStartYmd, reqEndYmd) ;
			if (rtnMsg != "" ){
				msg[k] = '요청작업 ' + rtnMsg + ' [행 : ' + row + ']';
				k++;
			}
		}

		k = k + i;
	}

	return msg ;
}
//Grid환경설정후 Call Back
function cf_GridReSet(obj) {
	obj = eval(gf_EnvGrid(obj)) ;
}

/**
* @class Close Check
* @author sj.lee
* @since 2013-12-26
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_WO0101List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}

function f_apprCallBack() {
	cf_RetrieveWO0101List();
	gf_ToastMsg("결재요청이 완료되었습니다.", 'primary', 'N') ;
}