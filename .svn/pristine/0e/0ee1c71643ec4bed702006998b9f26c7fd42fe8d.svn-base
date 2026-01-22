var ds_IN1301List = new DataSet([]);

var newDate = new Date();
var picker = new ax5.ui.picker();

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
	gf_PostSetInit();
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
	//설비별 점검마스터 상세내역
	in1301List = new ax5.ui.grid({
		target : $('#in1301List'),
		fixedWidth: false,
		//frozenColumnIndex: 7,
		columns : []
	});

	in1301List = eval(gf_EnvGrid(in1301List)) ;

	picker.bind({target: $('[data-ax5picker="basic1"]'), direction: "top", content: {type: 'date'}}); // Multi date
	picker.bind({target: $('[data-ax5picker="basic2"]'), direction: "top", content: {type: 'date'}}); // Multi date

}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_IN1301List.bind(in1301List);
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


	$("#formRetrieve").click(function() {
		cf_RetrieveIN1301();
	});

	// 검색조건 담당자 조회 팝업
	$("#fUserIdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			userId : $("#fUserId").val()
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			$("#fUserId").val(data["userId"]);
        	$("#fUserNm").val(data["userNm"]);
		});
	});

	$("#fUserIdBtn").on("keyup", function(){
        if ($("#fUserId").val() === "") {
            $("#fUserNm").val("");
        }
	});

	//설비별 점검마스터 상세내역 그리드 이벤트
	in1301List.setEvents({
	   body: {
	      onExtendClick : function(obj){
		  },
		  onDataChanged: function (obj) {
		  }
	   }
	});

	//엑셀 다운로드
	gf_ContextMenu(in1301List, "담당자별예방점검리스트") ;

}

/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {

    var date1 = new Date();
	date1.setDate(date1.getDate() - 7);

	$("#fStartActlDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));
	$("#fEndActlDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

	cf_RetrieveIN1301() ;

}

function cf_RetrieveIN1301(){
	var params = $("#searchForm").serializeObject();

	gf_Transaction("RETRIEVE_IN1301", "/pw/in/retrieveIN1301List.xpl", params, {}, "f_Callback", true);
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
	case "RETRIEVE_IN1301":
		ds_IN1301List.setAllData(resultData.ds_IN1301List);
  		gf_SetSort(in1301List) ;
		var in1301ListSize = ds_IN1301List.size();
		if ( in1301ListSize > 0){
			ds_IN1301List.setPosition(0);
		}
		break;
	default:
		break;
	}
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
function cf_IsClosed() {
	ds_IN1301List.saveRow();
	if (ds_IN1301List.isUpdate()){
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}

