var ds_NotiFormList = new DataSet([ "notiNo", "notiNm", "useYn", "userId", "userNm", "startYmd", "endYmd", "cmmnt", "importYn", "fileAtchId", "orgCd", "fileCnt", "notiDiv"]);

var ds_InputTp = new DataSet(["code", "value"]);   //입력형태

var fds_chkYn = new DataSet(["code", "value"]);   //YN 여부
var ds_chkYn = new DataSet(["code", "value"]);   //YN 여부
var gv_chkNo = "";
var newDate = new Date();
var picker = new ax5.ui.picker();
var ws;
/*** Web Socket **/
var sendTitle = "";

/**
 * @class After completion of the loading screen, perform the initial work
 *        required. 1. Parameter Init 2. Component Init 3. Event Listener Init
 *        4. Program Inside Form Object Init 5. MultiLanguage
 * @author jason Park
 * @since 2017-02-27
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
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitParam() {
}

/**
 * @class When Form Onload - Component Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_SetComponents() {
	//점검마스터 작성
	safetyFormListGrid = new ax5.ui.grid({
		target : $('#safetyFormListGrid'),
		fixedWidth: false,
		columns : [ {key : "notiNo", label : "공지번호", width: 80, align : "center" },
		            {key : "notiNm", label : "제목", width: 150, align : "left", editor: {type: "text"}},
		            {key : "useYn", label : "게시여부", width: 60, align : "center" },
		            {key : "userNm", label : "게시자", width: 80, align : "center" },
		            {key : "startYmd", label : "게시시작일", width: 100, align : "center"},
		            {key : "endYmd", label : "게시종료일", width: 100, align : "center"},
		            {key : "cmmnt", label : "내용", width: 150, align : "left", editor: {type: "text"}},
		            {key : "importYn", label : "중요여부", width: 60, align : "center" }
		          ]
		});

	safetyFormListGrid = eval(gf_EnvGrid(safetyFormListGrid)) ;
	/*
	//Select Year
    picker.bind({target: $('[data-picker-date="year"]'),content: {type: 'date',config: {mode: "year", selectMode: "year"},formatter: {pattern: 'date(year)'}}});
    // Select Month
    picker.bind({target: $('[data-picker-date="month"]'),content: {type: 'date',config: {mode: "year", selectMode: "month"},formatter: {pattern: 'date(month)'}}});
    */
    $('#fStartDate').ax5picker({direction: "top", content: {type: 'date'}});
//	$("#startYmd").ax5picker({direction: "bottom", content: {type: 'date'}});
//	$("#endYmd").ax5picker({direction: "bottom", content: {type: 'date'}});
    picker.bind({target: $('[data-ax5picker="basic"]'), direction: "bottom", content: {type: 'date'}}); // Multi date

//	$("#fStartDate").mask("9999-99-99").datepicker({dateFormat: "yy-mm-dd"});
//	$("#fEndDate").mask("9999-99-99").datepicker({dateFormat: "yy-mm-dd"});
//	$("#startYmd").mask("9999-99-99").datepicker({dateFormat: "yy-mm-dd"});
//	$("#endYmd").mask("9999-99-99").datepicker({dateFormat: "yy-mm-dd"});

    gf_InitFileUploadComponent();
}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_NotiFormList.bind(safetyFormListGrid);

	ds_NotiFormList.bind($("#notiInputForm")[0]);

	fds_chkYn.bind($("#fuseYn")[0], {val: "code", text: "value"});
	ds_chkYn.bind($("#useYn")[0], {val: "code", text: "value"});
	ds_chkYn.bind($("#importYn")[0], {val: "code", text: "value"});
}

/**
 * @class When Form Onload - Element/Component Event Init.
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetEventListener() {
	$("#searchForm").on("submit", function() {
		return false;
	}).delegate("input", "keypress", function(e) {
		code = e.keyCode ? e.keyCode : e.which;
		if (code.toString() == 13)
			$("#formRetrieve").trigger("click");
	});

	safetyFormListGrid.setEvents({
		body: {
//			onExtendClick : function(obj){
//				if(obj.key == "fileAtchId") {	//첨부파일
//						var param = {
//								fileAttach : obj.item.fileAtchId
//								, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
//						};
//					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
//				}
//			},
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				if ( obj.dindex > -1) {
					//cf_RetrieveIN0201ListSub(obj.item.chkNo, obj.item.eqNo);
				}
				var fileAtchId = "";

				fileAtchId = gf_IsNull(obj.item.fileAtchId)? "" : obj.item.fileAtchId;

				if(gf_IsNull(fileAtchId)){
			 		gv_FileAtchId = "";
			 		gf_onResetComponnent();
			 	}else{
			 		gf_retrieveFileList(fileAtchId);
			 	}



			}
		}
	});

	// Save
	$("#btnUpload").click(function(){
		gf_onFileUpload();
	});

	$("#fUserIdBtn").on("click",function(event){
		var datas = {
			userId : $("#fUserId").val()
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=540", datas, false, true, function(data){
			$("#fUserId").val(data["userId"]);
			$("#fUserNm").val(data["userNm"]);
		});
	});

	$("#fUserId").on("keyup", function(){
        if ($("#fUserId").val() === "") {
            $("#fUserNm").val("");
        }
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveNotiForm();

	});

	$("#addRowSave").click(function() {
		var row = gf_DataSetAddRow(ds_NotiFormList,safetyFormListGrid) ;

		ds_NotiFormList.set(row, "useYn", "Y" );
		ds_NotiFormList.set(row, "userId", gv_userId);
		ds_NotiFormList.set(row, "userNm", gv_userNm);
		ds_NotiFormList.set(row, "notiDiv", "safety");
		ds_NotiFormList.set(row, "startYmd", ax5.util.date((new Date()),{ return:'yyyy-MM-dd'}) );
		ds_NotiFormList.set(row, "endYmd", ax5.util.date(new Date(),{ add:{d : +7}, return:'yyyy-MM-dd'}) );

		$("#notiInputForm :input").attr("disabled", false);
	});

	/* Delete Row  */
	$("#delRowSave").click(function() {
		gf_DataSetChkDel(ds_NotiFormList);
	});
	/* Cancel  */
	$("#cancelBtnSave").click(function() {
		ds_NotiFormList.reset();
		if (ds_NotiFormList.size() > 0)
			ds_NotiFormList.setPosition(0);
	});

	$("#formSave").click(function() {
		cf_Save();
	});

//	$("#formSend").click(function(){
//		cf_SendMsg();
//	})

	//엑셀 다운로드
	gf_ContextMenu(safetyFormListGrid, "안전속보") ;

	/* TTS(크롬) Row  */
	$("#speechBtn").click(function() {
		gf_Text2SpeachPopup($("#cmmnt").val()) ;
//		speechSynthesis.speak(new SpeechSynthesisUtterance($("textarea[name=cmmnt]").val()));
//		gf_Text2Speach("en-US", $("#cmmnt").val());
//		gf_Text2Speach("ko-Kr", $("#cmmnt").val());
	});


	/* STT(Azure) Row  */
	$("#speechAzureBtn").click(function() {
		gf_Speach2TextPopup($("#cmmnt").val(), function(speachText) {
			$("#cmmnt").val(speachText) ;
		}) ;

//		gf_Speach2Text("ko-KR", function(speachText) {
//			$("#cmmnt").val(speachText) ;
//		}) ;
	});


	/* complex  */
	$("#complexBtn").click(function() {
		gf_SpeachTranslationPopup($("#cmmnt").val(), function(speachText) {
			$("#cmmnt").val(speachText) ;
		}) ;
	});
}

/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {

	var CONST_FILTER_FIRST_OPTION = {code: "", value: "전체"};

	$("#notiInputForm :input").attr("disabled", true);

    gf_GetCommCds("SM009", fds_chkYn, function () {
    	fds_chkYn.insert(0, CONST_FILTER_FIRST_OPTION);
    });


	gf_GetCommCds("SM009",  ds_chkYn);

	//	$("#fStartDate").datepicker("setDate", new Date());
	$('#fStartDate').ax5picker("setValue", 0, newDate.format('YYYY-MM-DD'));
	if(v_notiNo != "") {
		if (gf_IsPriv("SAVE")) {
			$("#formSave").attr('disabled', false);
			$("#addRowSave").attr('disabled', false);
			$("#delRowSave").attr('disabled', false);
		}else {
			$("#formSave").attr('disabled', true);
			$("#addRowSave").attr('disabled', true);
			$("#delRowSave").attr('disabled', true);
		}
		cf_RetrieveNotiForm();
	}

	cf_WebSocketConnInfo();
}

function cf_WebSocketConnInfo(){
	var socket = new SockJS("http://211.32.143.121:8043/idrWebsocket");
	  stompClient = Stomp.over(socket);
	  // SockJS와 stomp client를 통해 연결을 시도.
	  stompClient.connect({}, function (frame) {
		  console.log('Connected: ' + frame);
	  });
}

function cf_RetrieveNotiForm() {
	var params = $("#searchForm").serializeObject();

	gf_Transaction("RETRIEVE_NOTIFORM", "/sys/sysMgmt/notiForm/retrieveNotiForm.xpl", params, {}, "f_Callback", true);
}

function cf_Save() {
	var params = {};
	var dataSets = null;

	if (!ds_NotiFormList.isUpdate()) {
		gf_ToastMsg('저장할 데이터가 없습니다', 'danger', 'N') ;
		return;
	}

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('safetyFormListGrid')) {
		return false ;
	}

	if(ds_NotiFormList.getPosition() != -1) {
		ds_NotiFormList.set(ds_NotiFormList.getPosition(), "fileAtchId", $('#fileAtchId').val());
	}
	cf_dataWebSocketTitle() ;
    dataSets = {
    		ds_NotiFormList : ds_NotiFormList.getAllData("U")
    	};

    gf_Transaction("SAVE_NOTIFORM", "/sys/sysMgmt/notiForm/saveNotiForm.xpl", params, dataSets, "f_Callback", true);
}

//Web Socket Send Message 만들기
function cf_dataWebSocketTitle(){
	for(var i=0 ; i < ds_NotiFormList.size(); i++){
		if(ds_NotiFormList.getStatus(i) == 'NORMAL'||ds_NotiFormList.getStatus(i) == 'DELETE') continue ;

		sendTitle = sendTitle + ds_NotiFormList.get(i, "notiNm") + "\r\n" ;
	}

	return sendTitle;
}

/**
 * @class Transaction Callback Function
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function f_Callback(strSvcId,  resultData) {

	// transaction determines whether the normal processing.
	if (!gf_ChkTransaction(strSvcId, resultData, true)) {
		return;
	}

	switch (strSvcId) {
	case "RETRIEVE_NOTIFORM":
		ds_NotiFormList.setAllData(resultData.ds_NotiFormList);
		//$("#notiFormCnt1").text("[" + ds_NotiFormList.size() + "]");
        if (ds_NotiFormList.size() > 0) {
        
        	if(v_notiNo != "") {
        		for(var i=0; i < ds_NotiFormList.size(); i++) {
        			if(ds_NotiFormList.get(i).notiNo + "" == v_notiNo) {
        				ds_NotiFormList.setPosition(i);
        				break;		
        			}
        		} 
        	} else {
        		ds_NotiFormList.setPosition(0);
        	}
        
        	$("#notiInputForm :input").attr("disabled", false) ;
        } else $("#notiInputForm :input").attr("disabled", true) ;

		break;
	case "SAVE_NOTIFORM":
		ds_NotiFormList.apply();
		var notiFormSize = ds_NotiFormList.size();
		//$("#notiFormCnt1").text("[" + notiFormSize + "]")
	    gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
		//Web Socket

		stompClient.send("/app/notiSafeMsg", {}, sendTitle);

		//idrWebSocket.send(sendTitle);
		sendTitle = "" ;

		break;
	default:
		break;
	}
}

/**
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	ds_NotiFormList.saveRow();
	if (ds_NotiFormList.isUpdate()){
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}

function f_UserPopup(data) {
	$("#fUserId").val(data["userId"]);
	$("#fUserNm").val(data["userNm"]);
}
