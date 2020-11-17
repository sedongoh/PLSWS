var ds_MT0301List = new DataSet(["calCd", "calNm", "sun", "mon", "tue", "wed", "thu", "fri", "sat"]);
var ds_MT0301Sub01List = new DataSet(["calCd", "exportYmd", "workYn"]);

var cv_calCd;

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
	//점검마스터 작성
	mt0301List = new ax5.ui.grid({
		target : $('#mt0301List'),
		fixedWidth: true,
		//frozenColumnIndex: 6,
		columns : [ {key : "calCd", label : "달력코드", width: 100, align : "cener", editor: {type: "text"} },
			        {key : "calNm", label : "달력명", width: 150, align : "left", editor: {type: "text"} },
		            {key : "sun", label : "일요일", width: 60, align : "center", editor : {type : "checkbox", config : {trueValue : "Y", falseValue : "N"}} },
		            {key : "mon", label : "월요일", width: 60, align : "center", editor : {type : "checkbox", config : {trueValue : "Y", falseValue : "N"}} },
		            {key : "tue", label : "화요일", width: 60, align : "center", editor : {type : "checkbox", config : {trueValue : "Y", falseValue : "N"}} },
		            {key : "wed", label : "수요일", width: 60, align : "center", editor : {type : "checkbox", config : {trueValue : "Y", falseValue : "N"}} },
		            {key : "thu", label : "목요일", width: 60, align : "center", editor : {type : "checkbox", config : {trueValue : "Y", falseValue : "N"}} },
		            {key : "fri", label : "금요일", width: 60, align : "center", editor : {type : "checkbox", config : {trueValue : "Y", falseValue : "N"}} },
		            {key : "sat", label : "토요일", width: 60, align : "center", editor : {type : "checkbox", config : {trueValue : "Y", falseValue : "N"}} }
		          ]});

	mt0301List = eval(gf_EnvGrid(mt0301List)) ;

	mt0301Sub01List = new ax5.ui.grid({
		target : $('#mt0301Sub01List'),
		//fixedWidth: true,
		//frozenColumnIndex: 6,
		columns : [ {key : "calCd", label : "달력코드", width: 100, align : "cener" },
			        {key : "exportYmd", label : "날짜", width: 150, align : "left", editor: {type: "text"} },
		            {key : "workYn", label : "지정여부", width: 60, align : "center", editor : {type : "checkbox", config : {trueValue : "Y", falseValue : "N"}} }
			      ]});

	mt0301Sub01List = eval(gf_EnvGrid(mt0301Sub01List)) ;

	//$("#holYear").mask("9999-99").datepicker({dateFormat: "yy-mm"});
    $('#holYear').ax5picker({direction: "bottom", content: {type: 'date' , config: {
                                                                mode: "month", selectMode: "month" }
                                                            }
    });

}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_MT0301List.bind(mt0301List);
	ds_MT0301Sub01List.bind(mt0301Sub01List);

}

/**
 * @class When Form Onload - Element/Component Event Init.
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetEventListener() {
	//점검일정마스터  그리드 이벤트
	mt0301List.setEvents({
		body: {
			//Row 변경시 이벤트
			onRowChanged: function(obj){
			   if ( obj.dindex > -1) {
			      cf_RetrieveMT0301ListSub(obj.item.calCd);
			      cv_calCd = obj.item.calCd;
			   }
		       //$("#mt0301Cnt2").text("[" + ds_MT0301Sub01List.size() + "]");
	    	}
		}
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveMT0301();
	});

	$("#formSave").click(function() {
		cf_Save();
	});

	$("#addBtnSave").click(function(){
		var row = gf_DataSetAddRow(ds_MT0301List) ;
	});

	$("#addSubBtnSave").click(function(){
		if (ds_MT0301List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			var rowlist = ds_MT0301List.getPosition();
			var row = gf_DataSetAddRow(ds_MT0301Sub01List) ;

			ds_MT0301Sub01List.set(row, "calCd", ds_MT0301List.get(rowlist, "calCd"));
			ds_MT0301Sub01List.set(row, "workYn", "Y");
		}

	});

	/* Delete Row  */
	$("#delBtnSave").click(function() {
		ds_MT0301List.removeAtSelectedRows();
	});
	/* Delete Row  */
	$("#delSubBtnSave").click(function() {
		if (ds_MT0301List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			ds_MT0301Sub01List.removeAtSelectedRows();
		}
	});

	/* Cancel  */
	$("#cancelBtnSave").click(function() {
		ds_MT0301List.reset();
		if (ds_MT0301List.size() > 0)
			ds_MT0301List.setPosition(0);
	});

	/* Cancel  */
	$("#cancelSubBtnSave").click(function() {
		ds_MT0301Sub01List.reset();
		if (ds_MT0301Sub01List.size() > 0)
			ds_MT0301Sub01List.setPosition(0);
	});

	$("#searchForm").on("submit", function() {
		return false;
	}).delegate("input", "keypress", function(e) {
		code = e.keyCode ? e.keyCode : e.which;
		if (code.toString() == 13)
			$("#formRetrieve").trigger("click");
	});

	$("#createMonBtn").click(function(){
		var selectRows = ds_MT0301List.getSelectedRows();

	    if(selectRows.length === 0){
	 	   gf_ToastMsg('bqs.inf.noSelectData', 'danger', 'N') ;
	 	   return;
	    }

        if ($("#holYear").val() === "") {
    		gf_ToastMsg("휴일지정을 원하는 년-월을 선택해주세요", 'danger', 'N') ;
    		return;
        }else{
        	if (!gf_ConfirmMsg("월생성이 자동 저장 됩니다. 진행하시겠습니까?")) {
                return false;
        	} else {
        		cf_CreateMon();
        	}
        }
	});

	$("#createYearBtn").click(function(){
        if ($("#holYear").val() === "") {
    		gf_ToastMsg("휴일지정을 원하는 년-월을 선택해주세요", 'danger', 'N') ;
    		return;
        }
	});

	$("#holYear").on("change", function(){
		//var selectRows = ds_MT0301List.getSelectedRows();
		//var calCd = ds_MT0301List.get(selectRows,"calCd");
		cf_RetrieveMT0301ListSub(cv_calCd);
	});

	gf_ContextMenu(mt0301Sub01List, "연간휴일 지정") ;


}
/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {
	var CONST_FILTER_FIRST_OPTION = {code: "", value: "전체조회"};
    var CONST_FILTER_EMPTY = {code: "", value: ""};

    var today = new Date();

	//$("#holYear").datepicker("setDate",new Date());

	$("#holYear").val(ax5.util.date(new Date(),{ return:'yyyy-MM'}));

    cf_RetrieveMT0301();
}

function cf_RetrieveMT0301() {
	var params = $("#searchForm").serializeObject();

	gf_Transaction("RETRIEVE_MT0301", "/pw/mt/retrieveMT0301.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveMT0301ListSub(calCd){
	var params =  {
		calCd     : calCd,
		exportYmd : $("#holYear").val()
	};

	gf_Transaction("RETRIEVE_MT0301SUB", "/pw/mt/retrieveMT0301Sub.xpl", params, {}, "f_Callback", true);
}

function cf_Save(){
	var params = {};
	var dataSets = null;

	if ( !ds_MT0301List.isUpdate() && !ds_MT0301Sub01List.isUpdate() ) {
		gf_ToastMsg("bqs.err.noSaveData", 'danger', 'N') ;
		return;
	}

	if (!gf_ValChk('mt0301List')) {
		return false ;
	}

	dataSets = {
			ds_MT0301List    : ds_MT0301List.getAllData("U"),
			ds_MT0301Sub01List : ds_MT0301Sub01List.getAllData("U")
		};

	gf_Transaction("SAVE_MT0301LIST", "/pw/mt/saveMT0301List.xpl", params, dataSets, "f_Callback", true);

}

function cf_CreateMon(){
	var selectRows = ds_MT0301List.getSelectedRows();

    //if(selectRows.length === 0){
	  // gf_ToastMsg('bqs.inf.noSelectData', 'danger', 'N') ;
	   //return;
    //} else {
       for(var i = 0; i < selectRows.length; i++){
	      var row =  selectRows[i];

	      var params = {
	    		        exportYmd : $("#holYear").val(),
	        		    calCd     : ds_MT0301List.get(row,"calCd")
   			              };

      }
   //}

	gf_Transaction("CREATE_MON_MT0301LIST", "/pw/mt/createMonMT0301List.xpl", params, {}, "f_Callback", true);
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
	case "RETRIEVE_MT0301":
		ds_MT0301List.setAllData(resultData.ds_MT0301List);
  		gf_SetSort(mt0301List) ;
		//$("#mt0301Cnt1").text("[" + ds_MT0301List.size() + "]");
        if (ds_MT0301List.size() > 0) {
        	ds_MT0301List.setPosition(0);
        }

		break;
	case "RETRIEVE_MT0301SUB":
		ds_MT0301Sub01List.setAllData(resultData.ds_MT0301Sub01List);
		gf_SetSort(mt0301Sub01List) ;
		var mt0301ListSubSize = ds_MT0301Sub01List.size();
		//$("#mt0301Cnt2").text("[" + mt0301ListSubSize + "]")
		if ( mt0301ListSubSize > 0){
			ds_MT0301Sub01List.setPosition(0);
		}
		break;
	case "SAVE_MT0301LIST":
		ds_MT0301List.apply();
		var MT0301ListSize = ds_MT0301List.size();
		//$("#mt0301Cnt").text("[" + MT0301ListSize + "]")
		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
		cf_RetrieveMT0301();
		break;
	case "CREATE_MON_MT0301LIST":
		ds_MT0301Sub01List.apply();
		cf_RetrieveMT0301ListSub(cv_calCd);
		break;
	default:
		break;
	}
}
/**
* @class Input Data Check gf_ValChk() 함수에서 호출함
* @author
* @since
* @version 1.0
*/
function cf_dataCheck(){
	var msg = [] ;

	return msg ;
}
/**
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	ds_MT0301List.saveRow();
	if (ds_MT0301List.isUpdate() ){
		return gf_ToastMsg('gw.cfm.tabClosed', 'danger', 'Y') ;
	}
}

