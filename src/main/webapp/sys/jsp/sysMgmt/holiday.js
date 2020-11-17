/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author sj.lee
* @since 2014-02-03
* @version 1.0
*/

/*Holiday Dataset */
var ds_HolidayList = new DataSet(["holidayId", "holidayNm", "holiday", "repeatYn", "year", "remarks"]);		//Holiday list DataSet

var v_YmdPicker;

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author sj.lee
* @since 2014-02-03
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
* @author sj.lee
* @since 2014-02-03
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Init
* @author sj.lee
* @since 2014-02-03
* @version 1.0
*/
function cf_SetComponents()
{
	v_YmdPicker = $("<input>");

	//Holiday List JQGrid
	$("#holidayList").jqGrid({
		datatype: "local",
	   	colNames:['<span class="button head-chk">√</span>', gf_FindLang('Date'), gf_FindLang('Holiday'), gf_FindLang('Repeat'),
	   	          gf_FindLang('Remarks')],
	    colModel:[
				{name:'chk',index:'chk', width:20, align:"center", formatter:'checkbox', sortable:false,
					formatoptions:{disabled:false}, editoptions: { value:"Y:N" }
				},

				{name:'holiday',index:'holiday', width:70, align:"center", sortable:false, editable:true,
		   			edittype:'custom',
	  	   			editoptions:{
	  	   				custom_element: function(curVal,opt){
	  	   					var result = v_YmdPicker.clone();
	  	   					result.val(curVal).datepicker({ dateFormat: 'dd-M-yy' });
	  	   				    return $("<span>").append(result);
	  	   				},
	  	   				custom_value: function(elem, oper, value){
	  	   					return $(elem).find("input").val();
	  	   				}
	  	   			},
	  	   			formatter:function(val, gOpt, row){
	  	   				return val;
	  	   			}
	  	   		},
				{name:'holidayNm',index:'holidayNm', width:200, align:"left", editable:true},
		   		{name:'repeatYn',index:'repeatYn', width:50, align:"center", editable:true, edittype:'checkbox',editoptions: { value:"Y:N" }},
		   		{name:'remarks',index:'remarks', width:200, align:"left", editable:true}
	   	],
	   	rownumbers:true,
	   	//autowidth:true,
	   	shrinkToFit:true,
	   	height:350,
	   	sortname: 'id',
	    viewrecords: true,
	    sortorder: "desc",
	    rowNum:10000,
	    afterEditCell : function (rowid, cellname, value, iRow, iCol){
	   		if(cellname == "holiday"){
	   			$.datepicker._showDatepicker($("#holidayList").find("#" + rowid + " input")[0]);
	   		}
	   	},
	    onSelectRow: function(rowId, status, e){
	    	/*
	    	 * 1. Row selected by checking the status of a state only if the INSERT Loacal Name, Holiday ID can be modified.
	    	 * */
	    	var grid = $("#holidayList");
	     	var rowData = grid.data(rowId);
     		var holidayCol = grid.jqGrid('getColProp','holiday');

	     	if(rowData.getStatus() == "INSERT"){
	     		holidayCol.editable = true;
	     	}else{
	     		holidayCol.editable = false;
	     	}
        }
	});
	$("#holidayList").jqGrid('navGrid','#holidayPager',{edit:false,add:false,del:false});

	/* Grid Cell Common Style */
	gf_GridStyle($("#holidayList"));

	/* The size of the screen included in the screen grid are changed to fit the screen, the altering. */
	$(window).bind("resize", function(){
		$("#holidayList").setGridWidth($("#holidayList").parents("#table").width());
	}).trigger('resize');

}

/**
* @class When Form Onload - DataSet Binding
* @author sj.lee
* @since 2014-02-03
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid (the message) in the data set (message) to bind to.*/
	ds_HolidayList.bind($("#holidayList"), {editType : "cellClick"});
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author sj.lee
* @since 2014-02-03
* @version 1.0
*/
function cf_SetEventListener()
{
	/* Holiday to be viewed. */
	$("#formRetrieve").click(function(){
		cf_RetrieveHolidayList();
	});
	/* Holiday for storing. */
	$("#formSave").click(function(){
		ds_HolidayList.saveRow();
		cf_SaveHoliday();
	});

	/* Add a row to the Holiday. */
	$("#addRowSave").click(function(){
		ds_HolidayList.saveRow();
		ds_HolidayList.insert(ds_HolidayList.getPosition()+1,{
			  holidayId : ""
			, holidayNm : ""
			, holiday : ""
			, repeatYn : "N"
			, year : ""
			, remarks : ""
		});
	});
	/* Holiday row has been deleted. */
	$("#delRowSave").click(function(){
		ds_HolidayList.saveRow();
		 var $grid = $("#holidayList");
		 var rowIds = $grid.jqGrid("getDataIDs");
		 var delCnt = 0;

		 for (var i = rowIds.length-1; i >= 0 ; i--) {
			 var chk = $grid.jqGrid("getRowData", rowIds[i]).chk;
			 var pos = ds_HolidayList.dataSetRowTofind( $grid.data(rowIds[i]) );
			 if(chk == "Y"){
				 ds_HolidayList.remove(pos);
			 delCnt++;
			 }
		 }
		 if(delCnt < 1){
			 gf_AlertMsg("bqs.inf.noSelectData");
		 }
	});
	/* To undo the work of the Holiday. */
	$("#cancelRowSave").click(function(){
		ds_HolidayList.reset();
	});

	//Check All
	(function(){
		var v_Chk ="C";
		$("#holidayList_chk").click(function(){
			var $this = $(this);
			var gridIds = $("#holidayList").jqGrid('getDataIDs');
			if(v_Chk =="C") {
				for (var i=0; i < gridIds.length; i++) {
					$("#holidayList").jqGrid("setCell", gridIds[i], "chk", "Y");
				}
				v_Chk ="U";
			}else{
				for (var i=0; i < gridIds.length; i++) {
					$("#holidayList").jqGrid("setCell", gridIds[i], "chk", "N");
				}
				v_Chk ="C";
			}
		});
	})();
}

/**
* @class When Form Onload - Form Init
* @author sj.lee
* @since 2014-02-03
* @version 1.0
*/
function cf_InitForm()
{
	cf_RetrieveHolidayList();
}


/**
* @class Viewed as a Holiday to meet the criteria.
* @author sj.lee
* @since 2014-02-03
* @version 1.0
*/
function cf_RetrieveHolidayList(){
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_HOLIDAY_LIST", "/sys/sysMgmt/holiday/retrieveHolidayList.xpl", {}, dataSets, "f_Callback", true);
}

/**
* @class Holiday for storing.
* @author sj.lee
* @since 2014-02-03
* @version 1.0
*/
function cf_SaveHoliday(){
	if(!ds_HolidayList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	if(!f_dataCheck()){	//Mandatory Column Digit Check
		return false;
	}

	var params = {};
	var dataSets = {
			ds_HolidayList : ds_HolidayList.getAllData("U")
	};

	gf_Transaction("SAVE_HOLIDAY", "/sys/sysMgmt/holiday/saveHoliday.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author sj.lee
* @since 2014-02-03
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_HOLIDAY_LIST" :
	  		ds_HolidayList.setAllData(resultData.ds_HolidayList);
	  		$("#listCnt").text("["+ds_HolidayList.size()+"]");
			break;
	  	case "SAVE_HOLIDAY" :
	  		ds_HolidayList.apply();
	  		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}
/**
* @class Input Data Check
* @author sj.lee
* @since 2014-02-03
* @version 1.0
*/
function f_dataCheck(){
	for(var i=0 ; i < ds_HolidayList.size(); i++){
		if(ds_HolidayList.getStatus(i) == 'NORMAL'||ds_HolidayList.getStatus(i) == 'DELETE') continue ;
		if(!gf_Validate("required", ds_HolidayList.get(i, "holiday"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('Date')]);
			return false;
			break;
		}

		if(!gf_Validate("required", ds_HolidayList.get(i, "holidayNm"), "")){
			gf_AlertMsg("bqs.err.required", [gf_FindLang('HOLIDAY')]);
			return false;
			break;
		}
	}
	return true;
}
/**
* @class Close Check
* @author
* @since 2014-02-21
* @version 1.0
*/
function cf_IsClosed(){
	ds_HolidayList.saveRow();
    if(ds_HolidayList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
