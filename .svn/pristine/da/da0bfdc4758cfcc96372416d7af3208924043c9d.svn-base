/**
* @class Write global variables used in then program.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/

/*User Dataset, Authority By User Dataset */
var ds_UserList = new DataSet(["userId", "userNm", "orgNm"]);
var ds_PlantList = new DataSet(["plantCode", "plantNm"]);
var ds_FactoryList = new DataSet(["plantCode", "plantNm", "factoryCode", "factoryNm", "plantFactoryCode"]);

var ds_UserByBizList = new DataSet(["userId", "plantCode","plantNm","factoryCode","factoryNm", "useYn", "mainYn", "remark", "plantFactoryCode"]);

/*Dataset : System , Authority Code */
var ds_UseYn = new DataSet(["code", "value"]);

var CdRowNum = 0 ;
var CdRowPlantNum = 0;
/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameters Init
*        2. Components Setting
*        3. Event Listener Setting
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason Park PARK
* @since 2017-03-08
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
* @class Parameters Init
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Setting
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{
	//User list JQGrid
	userList = new ax5.ui.grid({
        target: $('#userList'),
        fixedWidth: true,
        columns: [{}]
	});

	userList = eval(gf_EnvGrid(userList)) ;

	authList = new ax5.ui.grid({
        target: $('#authList'),
        fixedWidth: true,
        columns: [{}]
	});

	authList = eval(gf_EnvGrid(authList)) ;

	plantList = new ax5.ui.grid({
        target: $('#plantList'),
        fixedWidth: true,
        columns: [{}]
	});

	plantList = eval(gf_EnvGrid(plantList)) ;

	factoryList = new ax5.ui.grid({
        target: $('#factoryList'),
        fixedWidth: true,
        columns: [{}]
	});

	factoryList = eval(gf_EnvGrid(factoryList)) ;
}

/**
* @class When Form Onload - DataSet Binding
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid Data Binding, editType Setting.*/
	ds_UserList.bind(userList);
	ds_UserByBizList.bind(authList);
	ds_PlantList.bind(plantList);
	ds_FactoryList.bind(factoryList);

}

/**
* @class When Form Onload - Element/Component Event Setting.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetEventListener()
{
	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#authUserRetrieve").trigger("click");
	});

	/* User Retrieve */
	$("#authUserRetrieve").click(function(){
		cf_RetrieveUserList();
	});
	/* Authority By User Save */
	$("#authUserSave").click(function(){
		cf_SaveUserByBiz();
	});

	//전체적용시
	$("#allConfirmBtn").click(function(){
		var tmpPlantCode = "";
		cf_RetrieveFactoryList(tmpPlantCode);
	});

	//적용시
	$("#selectConfirmBtn").click(function(){
    	var selectRows = ds_FactoryList.getSelectedRows();
		if( ds_FactoryList.getSelectedRows().length === 0  ){
			gf_ToastMsg('bqs.err.noSelectedData', 'danger', 'N') ;
		} else {
			for(var i = 0; i < ds_FactoryList.getSelectedRows().length; i++ ) {
				if ( ds_UserByBizList.find("plantFactoryCode", ds_FactoryList.get(selectRows[i], "plantFactoryCode") ) == -1 ){
					var row = gf_DataSetAddRow(ds_UserByBizList) ;

					ds_UserByBizList.set(row, "userId", ds_UserList.get(CdRowNum, "userId") );
					ds_UserByBizList.set(row, "plantCode", ds_FactoryList.get(selectRows[i], "plantCode") );
					ds_UserByBizList.set(row, "plantNm", ds_FactoryList.get(selectRows[i], "plantNm") );
					ds_UserByBizList.set(row, "factoryCode", ds_FactoryList.get(selectRows[i], "factoryCode") );
					ds_UserByBizList.set(row, "factoryNm", ds_FactoryList.get(selectRows[i], "factoryNm") );
					ds_UserByBizList.set(row, "plantFactoryCode", ds_FactoryList.get(selectRows[i], "plantFactoryCode") );
					ds_UserByBizList.set(row, "useYn", "Y" );
					ds_UserByBizList.set(row, "mainYn", "N" );
					ds_UserByBizList.set(row, "remark", "" );
				}

			}

			authList.repaint();
		}

	});


	//그리드 이벤트
	userList.setEvents({
		body: {
			onRowChanged: function(rowId, status, e){
				CdRowNum = rowId.dindex ;

				if (rowId.dindex == -1) return ;
				cf_RetrieveUserByBizList();
				cf_RetrievePlantList();
	    	}
		}
	});

	//그리드 이벤트
	plantList.setEvents({
		body: {
			onRowChanged: function(rowId, status, e){
				CdRowPlantNum = rowId.dindex ;

				if (rowId.dindex == -1) return ;
				var tmpPlantCode = ds_PlantList.get(CdRowPlantNum, "plantCode");
				cf_RetrieveFactoryList(tmpPlantCode);

	    	}
		}
	});

	//그리드 이벤트
	authList.setEvents({
		body: {
			onDataChanged: function(obj){
				if(obj.key == "mainYn") {	//주사업장변경
					for(i =0 ;i < ds_UserByBizList.size(); i++) {
						if(obj.dindex ==i) continue ;
						ds_UserByBizList.set(i, "mainYn", "N") ;
					}
				}
			}
		}
	});
}

/**
* @class When Form Onload - Form Init
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{

	gf_GetCommCds("SM009",  ds_UseYn, function(){
		ds_UseYn.insert(0, {
			code: "",
			value : ""
		});
	});

	cf_RetrieveUserList();
}


/**
* @class User Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveUserList(){
	var params = $("#searchForm").serializeObject();
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_USER_LIST", "/sys/authMgmt/userByBiz/retrieveUserList.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrievePlantList(){
	var params = {
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_PLANT_LIST", "/sys/authMgmt/userByBiz/retrievePlantList.xpl", params, dataSets, "f_Callback", true);

}

function cf_RetrieveFactoryList(plantCode){
	var params = {
		plantCode : plantCode
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_FACTORY_LIST", "/sys/authMgmt/userByBiz/retrieveFactoryList.xpl", params, dataSets, "f_Callback", true);

}


/**
* @class Authority By User Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveUserByBizList(params){
	var params = {
			userId : ds_UserList.get(CdRowNum, "userId")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_USERBYBIZ_LIST", "/sys/authMgmt/userByBiz/retrieveUserByBizList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Authority By User Save.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveUserByBiz(){
	if(!ds_UserByBizList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

	if (!gf_ValChk('authList')) {
		return false ;
	}

	var params = {};
	var dataSets = {
			ds_UserByBizList : ds_UserByBizList.getAllData("U")
	};


	gf_Transaction("SAVE_USERBYBIZ_CD", "/sys/authMgmt/userByBiz/saveUserByBiz.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

		// Transaction Result Value
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_USER_LIST" :
	  		ds_UserList.setAllData(resultData.ds_UserList);
	  		if(ds_UserList.size() > -1) ds_UserList.setPosition(0);
			break;

		case "RETRIEVE_PLANT_LIST" :
			ds_PlantList.setAllData(resultData.ds_PlantList);
			if(ds_PlantList.size() > -1) ds_PlantList.setPosition(0);
			break;
		case "RETRIEVE_FACTORY_LIST" :
			ds_FactoryList.setAllData(resultData.ds_FactoryList);
			if(ds_FactoryList.size() > -1) ds_FactoryList.setPosition(0);
			break;
	  	case "RETRIEVE_USERBYBIZ_LIST" :
	  		ds_UserByBizList.setAllData(resultData.ds_UserByBizList);
			break;
	  	case "SAVE_USERBYBIZ_CD" :
	  		ds_UserList.apply();
	  		ds_UserByBizList.apply();
			gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			cf_RetrieveUserByBizList();
			break;
	  	default :
	  		break;
	  }
}
/**
* @class Close Check
* @author
* @since 2017-03-08
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_UserByBizList.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
