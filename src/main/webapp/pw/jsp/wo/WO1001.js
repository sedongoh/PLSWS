var ds_WO1001List = new DataSet([]);

var ds_UnitCd = new DataSet(["code", "value"]);   //단위
var ds_fWoTpCdDs = new DataSet(["code", "value"]);
var ds_fPlantCode = new DataSet(["code", "value"]);
var ds_fFactoryCode = new DataSet(["code", "value"]);
var ds_LineCd = new DataSet(["code", "value"]);
var ds_fwoDiv = new DataSet(["code", "value"]);
var ds_fRepairTp = new DataSet(["code", "value"]);
var ds_fWoSts = new DataSet(["code", "value"]);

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
	wo1001List = new ax5.ui.grid({
		target : $('#wo1001List'),
		fixedWidth: false,
		//frozenColumnIndex: 7,
		columns : [ {}]
	});

	wo1001List = eval(gf_EnvGrid(wo1001List)) ;

	picker.bind({target: $('[data-ax5picker="basic1"]'), direction: "top", content: {type: 'date'}}); // Multi date


}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_WO1001List.bind(wo1001List);
	ds_fwoDiv.bind($("#fwoDiv")[0], {val: "code", text: "value"});
	ds_fWoTpCdDs.bind($("#fwoTp")[0], {val: "code", text: "value"});
	ds_fPlantCode.bind($("#fPlantCode")[0], {val: "code", text: "value"});
	ds_fFactoryCode.bind($("#fFactoryCode")[0], {val: "code", text: "value"});
	ds_LineCd.bind($("#flineCd")[0], {val: "code", text: "value"});
	ds_fRepairTp.bind($("#frepairTp")[0], {val: "code", text: "value"});
	ds_fWoSts.bind($("#fwoSts")[0], {val: "code", text: "value"});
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

	$("#feqNoBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			eqNo : $("#feqNo").val()
		  , companyCd : gv_companyCd
		  , revNo : gv_revNo
		  , treeOrgCd : gv_treeOrgCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
        	$("#feqNm").val(data["eqNm"]);
		});
	});

	$("#feqNo").on("keyup", function(){
        if ($("#feqNo").val() === "") {
            $("#feqNm").val("");
        }
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveWO1001();
	});

	$("#freqUserIdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			  userId : $("#freqUserId").val()
			, companyCd : gv_companyCd
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/userPop.jsp", "userPop", "toolbar=no,scrollbars=no,width=500,height=700", datas, false, true, function(data){
			$("#freqUserId").val(data["userId"]);
        	$("#freqUserNm").val(data["userNm"]);
		});
	});

	$("#freqUserId").on("keyup", function(){
        if ($("#freqUserId").val() === "") {
            $("#freqUserNm").val("");
        }
	});

	//설비별 점검마스터 상세내역 그리드 이벤트
	wo1001List.setEvents({
	   body: {
	      onExtendClick : function(obj){
		     if (obj.key == "fileAtchId") { // 첨부파일
			          var param = {
  	   				                fileAttach : obj.item.fileAtchId
  	   						      , saveYn : "N"
  	   					          };
  	   				  gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallback");
  	   				  wo1001List.repaint();
		     }
		  },
		  onDblClick : function(obj){
		  	f_moveWorkOrder("", "WO0301","YZ", obj.item.woNo);
		  },
		  onDataChanged: function (obj) {
		     if(obj.key == "chkVal"){
		    	 var chkMinVal = obj.item.chkMinVal;
		    	 var chkMaxVal = obj.item.chkMaxVal;
		    	 var chkVal = obj.item.chkVal;

		    	 if(chkVal > chkMaxVal || chkVal < chkMinVal){
		    		 ds_WO1001List.set(obj.dindex, "chkSts", "X");
		    	 } else {
		    		 ds_WO1001List.set(obj.dindex, "chkSts", "O");
		    	 }

		     }
		  }
	   }
	});

	//엑셀 다운로드
	gf_ContextMenu(wo1001List, "작업완료현황리스트") ;

}

/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {

    gf_GetCommCds("UNIT_CD", ds_UnitCd);
    gf_GetCommCds("WO_TP",  ds_fWoTpCdDs);
    gf_GetCommCds("WO_DIV",  ds_fwoDiv);
    gf_GetCommCds("PLANT_CODE",  ds_fPlantCode);
    gf_GetCommCds("FACTORY_CODE",  ds_fFactoryCode);
    gf_GetCommCds("REPAIR_TP", ds_fRepairTp);
    gf_GetCommCds("WO_STS", ds_fWoSts);


    $('#fwoTp').multipleSelect({width: 200});
    $('#fwoDiv').multipleSelect({width: 200});
    $('#fPlantCode').multipleSelect({width: 200});
    $('#fFactoryCode').multipleSelect({width: 200});
    $('#frepairTp').multipleSelect({width: 200});
    $('#fwoSts').multipleSelect({width: 200});


    var date1 = new Date();
	date1.setDate(date1.getDate());

    $("#fworkStartYmd").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));
	$("#fworkEndYmd").val(ax5.util.date(date1,{ return:'yyyy-MM-dd'}));

	ajax(CONST.LINE, {}, function (_data) {
        var _dataResult = _data["ds_LineCd"];
        _dataResult.forEach(function (obj) {
        	ds_LineCd.add(obj);
        });
		$("#flineCd").multipleSelect({width: 200});
    });
    $("#flineCd").val("");
	$("#flineCd").multipleSelect({width: 200});

	cf_RetrieveWO1001();

}

function cf_RetrieveWO1001(){
	var fwoTp = gf_MultiSelectParam($("#fwoTp").val());
	var flineCd = gf_MultiSelectParam($("#flineCd").val());
	var fwoDiv = gf_MultiSelectParam($("#fwoDiv").val());
	var frepairTp = gf_MultiSelectParam($("#frepairTp").val());
	var fwoSts = gf_MultiSelectParam($("#fwoSts").val());
	var params =  $.extend(
		  $("#searchForm").serializeObject()
		, {fwoTp  : fwoTp}
		, {flineCd  : flineCd}
		, {fwoDiv  : fwoDiv}
		, {frepairTp : frepairTp}
		, {fwoSts	: fwoSts}
		, {companyCd : gv_companyCd}
	);

	gf_Transaction("RETRIEVE_WO1001", "/pw/wo/retrieveWO1001.xpl", params, {}, "f_Callback", true);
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
	case "RETRIEVE_WO1001":
		ds_WO1001List.setAllData(resultData.ds_WO1001List);
  		gf_SetSort(wo1001List) ;
		var wo1001ListSize = ds_WO1001List.size();
		if ( wo1001ListSize > 0){
			ds_WO1001List.setPosition(0);
		}
		break;
	default:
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
function cf_IsClosed() {
	ds_WO1001List.saveRow();
	if (ds_WO1001List.isUpdate()){
		return gf_ConfirmMsg("gw.cfm.tabClosed");
	}
}

function f_gridFilePopCallback(ds_FileAttach){
	ds_WO1001List.set(ds_WO1001List.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
}


function f_moveWorkOrder(param, menuCd,woSts, woNo) {
	parent.$('body').addClass("sidebar-left-hidden");
	parent.$("#main").hide(0, function(){
		parent.$("#tabMain").show(0, function(){
		});
	});

	var params = {
		woSts : woSts,
		clsCdOne : param,
		woNo : woNo
	};

	parent.f_TopMenu(menuCd.substring(0,2));
	$("#menu1").click();
	parent.f_AddTab(menuCd, params) ;	//공지사항 화면 오픈
}