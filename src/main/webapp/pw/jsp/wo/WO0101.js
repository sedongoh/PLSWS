
/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_WO0101List = new DataSet(["reqNo", "reqNm","woReqStsNm", "woReqSts", "itemNo","eqNm","reqYmd", "reqTime", "reqOrgCd","reqOrgCdDesc","reqUserId","reqUserNm",
	"woNo", "woSts", "woStsNm", "holdYn", "eqNo", "woTp", "cmmnt", "reqDesc", "fileAtchId", "eqSts", "reqTp", "receiptUserId", "receiptUserNm", "brokenYmd", "brokenTime", "repairTp", "cancelUserId", "cancelUserNm", "cancelDesc", "receiptDt", "cancelDt", "eqLineNm", "fileCnt", "companyCd"]);
var ds_WO0101PrcsList = new DataSet(["reqNo", "reqNm","woReqStsNm", "woReqSts", "itemNo","eqNm","reqYmd", "reqTime", "reqOrgCd","reqOrgCdDesc","reqUserId","reqUserNm",
	"woNo", "woSts", "woStsNm", "holdYn", "eqNo", "woTp", "cmmnt", "reqDesc", "fileAtchId", "eqSts", "reqTp", "receiptUserId", "receiptUserNm", "brokenYmd", "brokenTime", "repairTp", "cancelUserId", "cancelUserNm", "cancelDesc", "receiptDt", "cancelDt", "eqLineNm", "fileCnt", "companyCd"]);
var ds_WO0101TpList = new DataSet(["reqNo", "reqNm","woReqStsNm", "woReqSts", "itemNo","eqNm","reqYmd", "reqTime", "reqOrgCd","reqOrgCdDesc","reqUserId","reqUserNm",
	"woNo", "woSts", "woStsNm", "holdYn", "eqNo", "woTp", "cmmnt", "reqDesc", "fileAtchId", "eqSts", "reqTp", "receiptUserId", "receiptUserNm", "brokenYmd", "brokenTime", "repairTp", "cancelUserId", "cancelUserNm", "cancelDesc", "receiptDt", "cancelDt", "eqLineNm", "fileCnt", "companyCd"]);
var ds_WO0101LocList = new DataSet(["reqNo", "reqNm","woReqStsNm", "woReqSts", "itemNo","eqNm","reqYmd", "reqTime", "reqOrgCd","reqOrgCdDesc","reqUserId","reqUserNm",
	"woNo", "woSts", "woStsNm", "holdYn", "eqNo", "woTp", "cmmnt", "reqDesc", "fileAtchId", "eqSts", "reqTp", "receiptUserId", "receiptUserNm", "brokenYmd", "brokenTime", "repairTp", "cancelUserId", "cancelUserNm", "cancelDesc", "receiptDt", "cancelDt", "eqLineNm", "fileCnt", "companyCd"]);
var ds_WO0101MyList = new DataSet(["reqNo", "reqNm","woReqStsNm", "woReqSts", "itemNo","eqNm","reqYmd", "reqTime", "reqOrgCd","reqOrgCdDesc","reqUserId","reqUserNm",
	"woNo", "woSts", "woStsNm", "holdYn", "eqNo", "woTp", "cmmnt", "reqDesc", "fileAtchId", "eqSts", "reqTp", "receiptUserId", "receiptUserNm", "brokenYmd", "brokenTime", "repairTp", "cancelUserId", "cancelUserNm", "cancelDesc", "receiptDt", "cancelDt", "eqLineNm", "fileCnt", "companyCd"]);

var ds_SymList = new DataSet(["companyCd", "symptmCd", "symptmDesc", "cmmnt","reqSmptmNo","reqNo"]);
var ds_tmpSymList = new DataSet(["companyCd", "symptmCd", "symptmDesc", "cmmnt","reqSmptmNo","reqNo"]);

var ds_ReqCancel = new DataSet(["companyCd", "reqNo", "woReqSts"]);

var ds_WO0201List = new DataSet([]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

var ds_ResultCancel = new DataSet(["woNm", "reqNo", "timeStamp", "returnUserId"]);

/*System Dataset, Dataset Local */
var ds_SysCd = new DataSet(["code", "value"]);
var ds_SubSysCd = new DataSet(["code", "value"]);
var ds_woTpCdDs = new DataSet(["code", "value"]);
var ds_woGrdCdDs = new DataSet(["code", "value"]);
var ds_priorCdDs = new DataSet(["code", "value"]);
var ds_fReqStsCdDs = new DataSet(["code", "value"]);
var ds_reqStsCdDs = new DataSet(["code", "value"]);
var ds_reqTpCdDs = new DataSet(["code", "value"]);
var ds_repairTp = new DataSet(["code", "value"]);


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
var fileAuth = "Y";

var v_GetPisition = 0 ;
var v_saveDiv = "U" ;
var v_chkWoCreate = "N";	// WO생성 버튼 연속 누름 방지

var v_key = "" ;		//저장 전 키 값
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
	wo0101List = new ax5.ui.grid({
        target: $('#wo0101List'),
        fixedWidth: true,
        columns: [{}]
	});

	wo0101List = eval(gf_EnvGrid(wo0101List)) ;

	symList = new ax5.ui.grid({
		target : $('#symList'),
		fixedWidth: true,
		columns : [{}]});

	symList = eval(gf_EnvGrid(symList)) ;


	$("#treeTabs").tabs({
		active : 0
	});


	$("#reqYmd").ax5picker({direction: "bottom", content: {type: 'date'}});
	$("#brokenYmd").ax5picker({direction: "bottom", content: {type: 'date'}});

	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date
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
	ds_fReqStsCdDs.bind($("#fReqSts")[0], {val: "code", text: "value"});
	ds_reqStsCdDs.bind($("#woReqSts")[0], {val: "code", text: "value"});
	ds_reqTpCdDs.bind($("#reqTp")[0], {val: "code", text: "value"});
	ds_repairTp.bind($("#repairTp")[0], {val: "code", text: "value"});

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
	   gf_ContextMenu(wo0101List, "작업요청서") ;

	   // ContextMenu 생성 및 엑셀 제목
	   gf_ContextMenu(symList, "작업요청현상") ;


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
		v_key = "";
		cf_RetrieveWO0101List();
	});
	/* Menu for storing. */
	$("#wo0101Regist").click(function(){
		ds_WO0101List.saveRow();
		cf_SaveWO0101();
	});

	// W/O수행생성 버튼 이벤트
	$("#createWorkResult").click(function(){
		if (ds_WO0101List.size() === 0) {
    		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
    		return false;
		} else {
			// WO생성 버튼 연속 누름 방지
			if(v_chkWoCreate == "N") {
				f_createWorkOrder("RESULT") ;
			}
		}
	});

	// W/O계획생성 버튼 이벤트
	$("#createWorkPlan").click(function(){
		if (ds_WO0101List.size() === 0) {
    		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
    		return false;
		} else {
			// WO생성 버튼 연속 누름 방지
			if(v_chkWoCreate == "N") {
				f_createWorkOrder("PLAN") ;
			}
		}
	});




	//작업허가서
	$("#wo0101PtwPrint").click(function(){
		cf_WO0101PtwPrint();
	});

	//작업의뢰서
	$("#wo0101ReqPrint").click(function(){
		cf_WO0101ReqPrint();
	});

	/* Add a row to the Menu. */
	$("#addRowSave").click(function(){
		fv_GvSingleData = gf_GetDBSequence("SQREQ_NO_01");

		var row = gf_DataSetAddRow(ds_WO0101List) ;

		ds_WO0101List.set(row, "reqNo", fv_GvSingleData);
		ds_WO0101List.set(row, "companyCd", gv_companyCd);
		ds_WO0101List.set(row, "reqUserId", gv_userId);
		ds_WO0101List.set(row, "reqUserNm", gv_userNm);
		ds_WO0101List.set(row, "reqOrgCd", gv_orgCd);
		ds_WO0101List.set(row, "reqOrgCdDesc", gv_orgNm);
		ds_WO0101List.set(row, "woTp", "WT01");
		ds_WO0101List.set(row, "woReqSts", "AA");
		ds_WO0101List.set(row, "reqTp", "30");
		ds_WO0101List.set(row, "repairTp", "RT01");

		ds_WO0101List.set(row, "reqYmd", ax5.util.date((new Date()),{ return: 'yyyy-MM-dd'}) );
		ds_WO0101List.set(row, "reqTime", ax5.util.date((new Date()),{ return: 'hh:mm'}) );

		ds_WO0101List.set(row, "brokenYmd", ax5.util.date((new Date()),{ return: 'yyyy-MM-dd'}) );
		ds_WO0101List.set(row, "brokenTime", "00:00" );

		$(".editInput").removeAttr('disabled');
		$(".headBtn").hide();
		$(".sympBtn, #wo0101Regist, #wo0101Retrieve").show();
		fileAuth = "Y" ;
		v_saveDiv = "I" ;

	});

	$("#reqYmd").on("change",function(){
		// 요청일자가 고장일자보다 작은 경우
		// 요청일자를 고장일자 값으로 셋팅(기준은 고장일자)
		if(ax5.util.date(this.value,{ return: 'yyyy-MM-dd'}) < ax5.util.date(ds_WO0101List.get(CdRowNum,"brokenYmd"),{ return: 'yyyy-MM-dd'})) {
			this.value = ds_WO0101List.get(CdRowNum,"brokenYmd");
			ds_WO0101List.set(CdRowNum, "reqYmd", ds_WO0101List.get(CdRowNum,"brokenYmd"));
		}

	});

	$("#brokenYmd").on("change",function(){
		// 고장일자가 요청시간보다 큰 경우
		// 요청일자를 고장일자의 값으로 셋팅(기준은 고장일자)
		if(ax5.util.date(this.value,{ return: 'yyyy-MM-dd'}) > ax5.util.date(ds_WO0101List.get(CdRowNum,"reqYmd"),{ return: 'yyyy-MM-dd'})) {
			var brokenYmd = $("#brokenYmd").val();
			ds_WO0101List.set(CdRowNum, "reqYmd", brokenYmd);
			$("#reqYmd").val(brokenYmd);
		}

	});


	/* Menu row has been deleted. */
	$("#delRowSave").click(function(){
		var selectRows = ds_WO0101List.getSelectedRows();
		//작업요청 일때만 삭제가능
		if (ds_WO0101List.get(selectRows, "woReqSts") === 'AA'){
			ds_WO0101List.removeAtSelectedRows();
		} else {
			gf_ToastMsg('bqs.cfm.nodelete', 'danger', 'N');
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
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}else{
			var row = gf_DataSetAddRow(ds_SymList) ;
			ds_SymList.set(row, "reqNo", ds_WO0101List.get(CdRowNum, "reqNo"));
			ds_SymList.set(row, "companyCd", ds_WO0101List.get(CdRowNum, "companyCd"));
		}

	});

	/* Delete Row Item. */
	$("#symDelRowSave").click(function(){
		if (ds_WO0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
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
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
	        return false;
		}

		var pos = ds_WO0101List.getPosition();
		var param = {
					fileAttach : ds_WO0101List.get(pos, "fileAtchId")
					, saveYn : fileAuth	//권한에 따라 저장과 다운로드를 못하도록 설정함
				};
				gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
	});

	//상세정보 설비 버튼 이벤트
	$("#eqNoBtn").on("click",function(event){
		if (ds_WO0101List.size() === 0) {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N');
			return false;
		}
		if(ds_WO0101List.getAllData().length != 0) {
			event.preventDefault();
			var position = ds_WO0101List.getPosition();

			if(ds_WO0101List.get(position, "woReqSts") != "AA") {
				gf_AlertMsg('bqs.err.cantUpdateData', 'danger', 'N');
				return false;
			}


			var datas = {
				eqNo : ds_WO0101List.get(position,"eqNo")
			  , revNo : gv_revNo
			  , companyCd : gv_companyCd
			  , treeOrgCd : gv_treeOrgCd
			};
			var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
        		ds_WO0101List.set(position, "eqNm", data["eqNm"]);
        		ds_WO0101List.set(position, "eqNo", data["eqNo"]);
        		ds_WO0101List.set(position, "eqLineNm", data["eqLineNm"]);
			});
		}
	});

	$("#feqNoBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			eqNo : $("#feqNo").val()
		  , revNo : gv_revNo
		  , companyCd : gv_companyCd
		  , treeOrgCd : gv_treeOrgCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
        	$("#feqNm").val(data["eqNm"]);
		});
	});

	$("#feqNo").on("keyup", function(){
		if(event.keyCode === '13') {		//Key Enter값
			$("#feqNoBtn").trigger("click") ;
		} else {
	        if ($("#feqNo").val() === "") {
	            $("#feqNm").val("");
	        }
		}
	});

	//검색 부서 버튼이벤트
	$("#fReqOrgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			orgCd : $("#fReqOrgCd").val(),
			orgNm : $("#fReqOrgCdDesc").val(),
			companyCd : gv_companyCd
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
    		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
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
    		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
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


	//change 이벤트로 했을시 데이타셋 선택으로도 메시지가 나옴
	// 작업구분 변경 시 이벤트 발생
	$("#woTp").change(function(){
		// 작업구분이 투입(WT06)으로 선택 한 경우 현상그리드는 보여주지 않는다.
		if ( $('#woTp option:selected').val() === "WT06") {
			$("#symDiv").hide() ;
			if(ds_tmpSymList.size() == 0 && ds_SymList.size() > 0 ) {
				ds_tmpSymList.setAllData(ds_SymList.getAllData());
			    ds_SymList.clear() ;
			}
		} else {
			var row = ds_WO0101List.getPosition();

	        if(ds_SymList.size() == 0 && ds_tmpSymList.size() > 0 ) {
	        	ds_SymList.setAllData(ds_tmpSymList.getAllData());
				ds_tmpSymList.clear() ;
	        }
	        $("#symDiv").show() ;
		}
	});

	//문서 그리드 이벤트
	wo0101List.setEvents({
		body: {
			onExtendClick : function(obj){
            	 if(obj.key == "fileAtchId") {	//첨부파일
	   					var param = {
	  	   						fileAttach : obj.item.fileAtchId
	  	   						, saveYn : fileAuth	//권한에 따라 저장과 다운로드를 못하도록 설정함
	  	   					};
	  	   					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
            	}
            },
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				// WO생성 버튼 연속 누름 방지
				v_chkWoCreate = "N"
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

				//입력폼 수정불가
				$(".editInput").attr('disabled',true);
				$(".headBtn, .sympBtn, #cancelDescDiv, #reqAccepBtn").hide();
				//첨부파일수정권한 없음
				fileAuth = "N" ;

				if(obj.list[obj.dindex].woReqSts == 'AA') { // 작업요청
				    if(obj.list[obj.dindex].reqUserId == gv_userId) { // 요청자와 로그인자가 같은 경우
				        // 입력폼 수정 가능
				        $(".editInput").removeAttr('disabled');
				        // 요청취소, 요청접수, 저장, 조회 버튼show
				        $(".sympBtn").show();
				        // 첨부파일수정가능
				    }
			        $("#wo0101Regist").show();
			        fileAuth = "Y" ;
				    $("#reqAccepBtn").show();
				} else if(obj.list[obj.dindex].woReqSts == 'AX') { // 작업요청취소
					$("#cancelDescDiv").show();

				} else if(obj.list[obj.dindex].woReqSts == 'AR') { // 요청접수
					// 접수자와 로그인자가 같은 경우 즉시조치생성, W/O계획생성 버튼 보임
			        $("#createWorkResult, #createWorkPlan, #reqCancelBtn").show();
				}
//				else if(obj.list[obj.dindex].woReqSts == 'AZ') { // 작업요청완료
//					// 작업상태(WO_STS)가 작업수행(CA)상태인 경우
//					if(obj.list[obj.dindex].woSts == 'CA') {
//						// 요청자와 로그인자가 같으면 요청자확인버튼 보임
//						if(obj.list[obj.dindex].reqUserId == gv_userId) {
//				        	$("#reqUserConf").show();
//					    }
//					}
//				}

				if (obj.dindex == -1) return ;
				cf_RetrieveSymptmList();
	    	}
		}
	});

	//현상 그리드 이벤트
	symList.setEvents({
		body: {
			onExtendClick : function(obj){
              	if(obj.key == "symptmDesc") {	//설비 팝업
              		if(fileAuth == "Y") {
						var datas = {
	  	        		};
	  	        		var newWin = gf_PostOpen("/pw/jsp/common/popup/co0501Pop.jsp", "symptmPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
	  	        			ds_SymList.set(obj.dindex, "symptmCd", data.actCd);
	  	        			ds_SymList.set(obj.dindex, "symptmDesc", data.actNm);
	  	        		});
              		} else {
						gf_AlertMsg("[" + ds_WO0101List.get(CdRowNum, "woReqStsNm") + "]상태는 수정 할 수 없습니다.");
              		}

              	}

            },
            //Row 변경시 이벤트
			onRowChanged: function(obj){

			},
			onDataChanged: function(obj){
				if(obj.key == "cmmnt") {	//설비 팝업
					if(fileAuth == "N") {
						gf_AlertMsg("[" + ds_WO0101List.get(CdRowNum, "woReqStsNm") + "]상태는 수정 할 수 없습니다.");
						ds_SymList.set(obj.dindex, "cmmnt", ds_SymList._view[0]._orgData.cmmnt);
					}

				}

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


    $('#brokenTime').mouseleave(function() {
		if(this.value == '') {
			this.value = '00:00';
		}
	});
    $('#reqTime').mouseleave(function() {
		if(this.value == '') {
			this.value = '00:00';
		}
	});

	//요청접수 클릭 이벤트
	$("#reqAccepBtn").on("click",function(event){
		/*
		*	설비운영상태 -> Repair(수리) 변경 "3"
		*	접수자는 현재사용자ID
		*	요청상태 -> 요청접수 변경  "AR"
		*/
		f_Wo0101RequestAccep() ;
	});

	//요청취소 클릭 이벤트
	$("#reqCancelBtn").on("click",function(event){
		/*
		작업요청취소는 요청상태가 작업요청(AA)인 상태에서만 가능하고 요청취소는 요청자와 로그인유저가 같아야함
		요청상태 -> 작업요청취소(AX)로 변경

		접수자와 로그인자가 동일해야 요청취소 가능
		작업요청취소는 요청접수가 된 상태에서만 가능
		*/

		if(ds_WO0101List.size() > 0) {
			if(ds_WO0101List.get(CdRowNum,"receiptUserId") == gv_userId && ds_WO0101List.get(CdRowNum,"woReqSts") == "AR") {
				event.preventDefault();
				var datas = {
					cancelUserId : gv_userId
				};
				var newWin = gf_PostOpen("/pw/jsp/common/popup/receiptCancelPop.jsp", "receiptCancelPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
					ds_WO0101List.set(CdRowNum,"cancelUserId", gv_userId);
					ds_WO0101List.set(CdRowNum,"cancelDesc", data);
					f_WO0101ReqCancel();
				});
			} else {
				gf_AlertMsg("bqs.err.noAuth");
				return;
			}
		} else {
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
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
	var rowPos = ds_WO0101List.getPosition() ;
	if(ds_FileAttach.get(0,"fileCount") == 0) {		//파일수가 없을경우 fileAtchId 초기화
		$("#atchIcon").attr('class', 'fab fa-sistrix') ;
		ds_WO0101List.set(rowPos, "fileAtchId", "");
	} else {
		$("#atchIcon").attr('class', 'fas fa-save') ;
		ds_WO0101List.set(rowPos, "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
	}
	if(ds_FileAttach.get(0,"fileModify") == "Y") {		//파일을 수정했을 경우
		if(ds_WO0101List._rows[rowPos]._rowStatus == "NORMAL") {
			ds_WO0101List._rows[rowPos]._rowStatus = "UPDATE" ;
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

	gf_GetCommCds("REQ_TP",  ds_reqTpCdDs, function(){
		ds_reqTpCdDs.insert(0, {
			code: "",
			value : ""
		});
	});

	gf_GetCommCds("REPAIR_TP",  ds_repairTp);

	$('#woTp').find('[value=WT03]').hide();

	$('#fReqSts').multipleSelect({width: 200});
	if(v_woReqSts != '') {
		$("#fReqSts").val(v_woReqSts);
		$('#fReqSts').multipleSelect({width: 200});
		cf_RetrieveWO0101List();
	} else {
		if(v_woNo == ''){
			$('#fReqSts').val(['AA', 'AR']);
			$('#fReqSts').multipleSelect({width: 200});
		}
		$("#fStartYmd").val(ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));
		$("#fEndYmd").val(ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}));
		cf_RetrieveWO0101List();
	}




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
	                , funcName : cf_RetrieveWO0101ListToTree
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
	                , funcName : cf_RetrieveWO0101ListToTree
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
	retrieveDiv = "FORM";
	clsCd = "";

	var fReqSts = gf_MultiSelectParam($("#fReqSts").val());

	var params = {
			revNo : gv_revNo,
			companyCd : gv_companyCd,
			userId : gv_userId,
			fReqNo : $("#fReqNo").val(),
			fReqNm : $("#fReqNm").val(),
			fReqSts : fReqSts,
			feqNo : $("#feqNo").val(),
			fReqOrgCd : $("#fReqOrgCd").val(),
			fStartYmd : $("#fStartYmd").val(),
			fEndYmd   : $("#fEndYmd").val(),
			pwoNo   : v_woNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_REQ_LIST", "/pw/wo/retrieveWO0101List.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveWO0101ListToTree(){
	retrieveDiv = "TREE";

	if (clsCd == 'N') return ;

	var params = {
			revNo : gv_revNo,
			eqNo : clsCd,
			eqClsDiv : eqClsDiv,
			companyCd : gv_companyCd,
			clsCdOne : clsCdOne,				//Tree 클릭했을떄의 설비번호
			fStartYmd : $("#fStartYmd").val(),
			fEndYmd   : $("#fEndYmd").val(),
			userId : gv_userId
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_REQ_LIST", "/pw/wo/retrieveWO0101ListToTree.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveSymptmList(){
	var reqNo="";
	if(ds_WO0101List.get(CdRowNum, "reqNo")!=null)
	{
		reqNo=ds_WO0101List.get(CdRowNum, "reqNo");
	}

	var params = {
			reqNo : reqNo
		  , companyCd : gv_companyCd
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
	}
//	else {
//		for(var i=0 ; i < ds_WO0101List.size(); i++){
//			if(ds_WO0101List.getStatus(i) == 'NORMAL'||ds_WO0101List.getStatus(i) == 'DELETE') continue ;
//			if(ds_WO0101List.get(i, "woTp") == "WT05"){
//				if(!gf_ConfirmMsg("긴급 정비는 W/O가 바로 생성이 됩니다." + "  '예' 클릭시 생성이 됩니다.")){
//					return false;
//				}
//			}
//		}}
//	}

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
		, ds_SymList : ds_SymList.getAllData("U")
	};

	if(v_saveDiv == "I") {
		v_GetPisition = 0;
		v_saveDiv = "U";
	} else {
		v_GetPisition = ds_WO0101List.getPosition() ;
	}

	v_key = ds_WO0101List.get(CdRowNum, "reqNo") ;

	gf_Transaction("SAVE_WOREQ_FORM", "/pw/wo/saveWO0101.xpl", params, dataSets, "f_Callback", true);
}

function f_createWorkOrder(woType) {

	var msg = "";
	var pos = ds_WO0101List.getPosition() ;
	if(woType == "RESULT") {
		msg = "bqs.cfm.createWoResult";
	} else msg = "bqs.cfm.createWoPlan";

	if(!gf_ConfirmMsg(msg)){
		return false;
	}

	/**
	woReqSts(작업요청상태)
	AA : 작업요청
	AR : 요청접수
	AX : 작업요청취소
	AZ : 작업요청완료
	*/
	if( ds_WO0101List.get(pos, "woReqSts") != "AR") {
		gf_AlertMsg("접수되지 않은 요청서 입니다.");
		return;
	} else {
		ds_WO0201List.addRow(ds_WO0101List.getAllData()[pos]) ;
		var params = {
			 woType : woType
		};
		var dataSets = {
				ds_WO0201List : ds_WO0201List.getAllData()
		};

		// WO생성 버튼 연속 누름 방지
		v_chkWoCreate = "Y";

//		v_GetPisition = ds_WO0101List.getPosition() ;
		v_key = ds_WO0101List.get(CdRowNum, "reqNo") ;
		gf_Transaction("CREATE_WORK_ORDER", "/pw/wo/createWorkOrder.xpl", params, dataSets, "f_Callback", true);
	}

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
	  		ds_SymList.clear() ;	// 하위 그리드의 dataSet은 case문에서 clear해야 상위그리드의 데이터가 없을때도 dataSet을 초기화 할 수 있음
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
//	  		gf_SetSort(wo0101List) ;
	        if (ds_WO0101List.size() > 0) {
	  			var findRow = ds_WO0101List.find("reqNo", v_key);
				if (findRow == -1) {
					ds_WO0101List.setPosition(0);
				} else {
					ds_WO0101List.setPosition(findRow);
				}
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
	  		if(retrieveDiv == "FORM") {
				cf_RetrieveWO0101List();
			} else {
				cf_RetrieveWO0101ListToTree();
			}
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
			break;
	  	case "CREATE_WORK_ORDER" :
		    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
		    if(retrieveDiv == "FORM") {
				cf_RetrieveWO0101List();
			} else {
				cf_RetrieveWO0101ListToTree();
			}
			break;
	  	case "SAVE_REQ_CANCEL" :
	  		if(resultData.rstlMap[0].rstlCnt > 0) {
	  			ds_ReqCancel.clear() ;
		  		if(retrieveDiv == "FORM") {
					cf_RetrieveWO0101List();
				} else {
					cf_RetrieveWO0101ListToTree();
				}
			    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
	  		} else {
	  			if(retrieveDiv == "FORM") {
					cf_RetrieveWO0101List();
				} else {
					cf_RetrieveWO0101ListToTree();
				}
				gf_ToastMsg('bqs.warn.alreadyReqCancel', 'primary', 'N') ;
	  		}

			break;
	  	case "WO0101_REQ_ACCEP" :
	  		if(resultData.rstlMap[0].rstlCnt > 0) {
	  			ds_WO0101List.clear() ;
		  		if(retrieveDiv == "FORM") {
					cf_RetrieveWO0101List();
				} else {
					cf_RetrieveWO0101ListToTree();
				}
			    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
	  		} else {
				if(retrieveDiv == "FORM") {
					cf_RetrieveWO0101List();
				} else {
					cf_RetrieveWO0101ListToTree();
				}
				gf_ToastMsg('bqs.warn.alreadyReqAccep', 'primary', 'N') ;
	  		}

			break;
	  	case "REQ_USER_CONFIRM" :
	  		if(resultData.rstlMap[0].rstlCnt > 0) {
	  			ds_WO0101List.clear() ;
		  		if(retrieveDiv == "FORM") {
					cf_RetrieveWO0101List();
				} else {
					cf_RetrieveWO0101ListToTree();
				}
			    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
	  		}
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
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		return;
	} else {
	    if (ds_WO0101List.getSelectedRows().length === 1){
    		if (ds_WO0101List.get(selectRows[0],"woNo") != ''){
	    		param = param + ds_WO0101List.get(selectRows[0],"woNo") + ',';
	    	} else {
	    		gf_ToastMsg('bqs.warn.noSelectWoNo', 'danger', 'N');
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

	var url = gv_ContextPath + "/pw/jsp/common/report/wo/wo0101ReqPrint.jsp" + "?&woNo=" + param + "&appDocNo="+param2 + "&revNo=" + gv_revNo + "&stageDiv=" + gv_stageDiv;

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
		gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		return;
	} else {
	    if (ds_WO0101List.getSelectedRows().length === 1){
    		if (ds_WO0101List.get(selectRows[0],"woNo") != ''){
	    		param = param + ds_WO0101List.get(selectRows[0],"woNo") + ',';
	    	} else {
	    		gf_ToastMsg('bqs.warn.noSelectWoNo', 'danger', 'N');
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

	var url = gv_ContextPath + "/pw/jsp/common/report/wo/wo0101PtwPrint.jsp" + "?woNo=" + param + "&revNo=" + gv_revNo + "&stageDiv=" + gv_stageDiv;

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

/**
	작업요청취소 함수
*/
function f_WO0101ReqCancel(){
	var row = ds_WO0101List.getPosition();

	var params = {
		  eqSts : '1'
		, reqNo : ds_WO0101List.get(row,"reqNo")
		, eqNo : ds_WO0101List.get(row,"eqNo")
		, companyCd : ds_WO0101List.get(row,"companyCd")
		, cancelDesc : ds_WO0101List.get(row,"cancelDesc")
		, reqUserId : ds_WO0101List.get(row,"reqUserId")
		, returnUserId : ds_WO0101List.get(row, "receiptUserId")
		, reqNm : ds_WO0101List.get(row, "reqNm")
		, timeStamp : ax5.util.date((new Date()),{ return:'yyyy-MM-dd'})
	};
	var dataSets = {
	};

	v_key = ds_WO0101List.get(CdRowNum, "reqNo") ;
    gf_Transaction("SAVE_REQ_CANCEL", "/pw/wo/saveReqCancelWO0101.xpl", params, dataSets, "f_Callback", true);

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
    if(ds_WO0101List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}

function f_apprCallBack() {
	if(retrieveDiv == "FORM") {
		cf_RetrieveWO0101List();
	} else {
		cf_RetrieveWO0101ListToTree();
	}
	gf_ToastMsg("bqs.suc.successApprReq", 'primary', 'N') ;
}


/**
	요청접수 함수
*/
function f_Wo0101RequestAccep() {
	var row = ds_WO0101List.getPosition();

	if( ds_WO0101List.get(row,"woReqSts") != "AA" ) {
		gf_ToastMsg('bqs.warn.noWorkReqStatus', 'danger', 'N');
		return ;
	}

	var params = {
		  eqSts : '3'
		, woReqSts : 'AR'
		, companyCd : gv_companyCd
		, reqNo : ds_WO0101List.get(row,"reqNo")
		, eqNo : ds_WO0101List.get(row,"eqNo")
	};
	var dataSets = {
	};

	v_key = ds_WO0101List.get(CdRowNum, "reqNo") ;
	gf_Transaction("WO0101_REQ_ACCEP", "/pw/wo/wo0101RequestAccep.xpl", params, dataSets, "f_Callback", true);

}


function f_ReqUserConfirm() {

	var row = ds_WO0101List.getPosition();

	if( ds_WO0101List.get(row,"woReqSts") != "AZ" || ds_WO0101List.get(row,"woSts") != "CA") {
		gf_AlertMsg("bqs.err.noAuth");
		return ;
	} else {
		if(!gf_ConfirmMsg('bqs.cfm.requestUserConfirm')){
			return false;
		}
	}

	var params = {
		  woSts : 'YR'
		, woNo : ds_WO0101List.get(row,"woNo")
		, companyCd : ds_WO0101List.get(row,"companyCd")
		, reqNo : ds_WO0101List.get(row,"reqNo")
	};
	var dataSets = {
	};

//	v_GetPisition = ds_WO0101List.getPosition() ;
	v_key = ds_WO0101List.get(CdRowNum, "reqNo") ;
	gf_Transaction("REQ_USER_CONFIRM", "/pw/wo/reqUserConfirm.xpl", params, dataSets, "f_Callback", true);

}