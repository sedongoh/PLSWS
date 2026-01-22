var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;
var callbackData = [];
var ds_PlantCode = new DataSet(["code", "value"]);	// 사업부 selectbox
var ds_FactoryCode = new DataSet(["code", "value"]);	// 사업장 selectbox

var ds_MaterialPoupList = new DataSet([]);

$(function () {
    cf_InitParam();
    cf_SetComponents();
    cf_SetEventListener();
    cf_SetBinding();
    cf_InitForm();
    fn_MlangSet();
});

function cf_InitParam() {
    v_CallbackFunc = gf_IsNull(datas.callbackFunc) ? "" : datas.callbackFunc;
    v_FstLvlPop = gf_IsNull(datas.fstLvlPop) ? v_FstLvlPop : eval(datas.fstLvlPop);
    v_IsModal = gf_IsNull(datas.isModal) ? v_IsModal : eval(datas.isModal);
}

function cf_SetComponents() {
	materialPopupList = new ax5.ui.grid({
        target: $('#materialPopupList'),
        fixedWidth: false,
        columns: [
                  {key: "plantCodeNm", label: "사업부", width: 100, align: "center", sortable: true , sortSeq: "" },
                  {key: "factoryCodeNm", label: "사업장", width: 100, align: "center", sortable: true , sortSeq: "" },
                  {key: "partCd", label: "자재코드", width: 100, align: "center", sortable: true , sortSeq: "" },
                  {key: "partNm", label: "자재명", width: 300, align: "left", sortable: true , sortSeq: "" },
                  {key: "spec", label: "규격", width: 250, align: "left", sortable: true , sortSeq: "" },
                  {key: "partTypeNm", label: "자재종류", width: 100, align: "left", sortable: true , sortSeq: "" },
                  {key: "plantCode", label: "사업부", hidden : true},
                  {key: "factoryCode", label: "사업장", hidden : true},
                  {key: "unitCd", label: "수량단위코드", hidden : true},
                  {key: "partTypeCd", label: "자재종류코드", hidden : true},
                  {key: "materialTpNm", label: "자재유형명", width: 100, align: "center", sortable: true , sortSeq: "" },
                  {key: "materialTp", label: "자재유형코드", hidden : true}
        ]
	});
}

function cf_SetBinding() {
	ds_MaterialPoupList.bind(materialPopupList);

	ds_PlantCode.bind($("select[name=plantCodeS]")[0], {val: "code", text: "value"});
	ds_FactoryCode.bind($("select[name=factoryCodeS]")[0], {val: "code", text: "value"});
}

function cf_SetEventListener() {
	materialPopupList.setEvents({
        body: {
            onDblClick: function (obj) {
            	var chkBl = true ;
        		if (!gf_IsNull(v_CallbackFunc)) {
                	callbackData.push(obj.item) ;
                    opener.eval(v_CallbackFunc)(callbackData);
                }
                self.close();
            },
            onDataChanged : function(obj) {
            	/*
		    		확인 누를 때 중복된 자제인지 체크하는 로직 추가
		    		그리드 더블클릭 할때도 체크
		    	*/
            	for( var i = 0; i < datas.orginData.length; i++ ) {
            		if(datas.orginData[i] ==  obj.item.partCd) {
            			gf_AlertMsg("bqs.err.dupRegister") ;
            			obj.self.select(obj.dindex,{selected:false}) ;
            			break ;
            		}
            	}

            }
        }
    });

    $("#searchForm").on("submit", function () {
        return false;
    }).delegate("input", "keypress", function (e) {
        var code = e.keyCode ? e.keyCode : e.which;
        if (code.toString() === '13')
        	cf_FindData();
    });

    $("#btnClose").on("click", function () {
        self.close();
    });

    $("#btnRetrieve").on("click", function () {
    	cf_FindData();
    });

    $("#btnConfirm").on("click", function () {

    	var row = ds_MaterialPoupList.getSelectedRows() ;
    	var rowLength = ds_MaterialPoupList.getSelectedRows().length ;

    	for( var i = 0; i < ds_MaterialPoupList.getSelectedRows().length ; i++ ) {
    		callbackData.push(ds_MaterialPoupList._view[ds_MaterialPoupList.getSelectedRows()[i]]._data) ;
    	}

    	if (!gf_IsNull(v_CallbackFunc)) {
            opener.eval(v_CallbackFunc)(callbackData);
        }

        self.close();

    });
}

function cf_InitForm() {
    gf_GetCommCds("PLANT_CODE",  ds_PlantCode);
	gf_GetCommCds("FACTORY_CODE",  ds_FactoryCode);

	$("#plantCodeS").val("1100");
	$("#factoryCodeS").val("1110");
}

function cf_FindData(){
    var params = {
		 plantCodeS: $("#plantCodeS").val()
		,factoryCodeS: $("#factoryCodeS").val()
		,companyCd: datas.companyCd
		,materialNmS: $("#materialNmS").val()
		,specS: $("#specS").val()
    };
    gf_Transaction("SELECT_DATA", "/pw/pt/retrieveMaterialListPopup.xpl", params, {}, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_MaterialPoupList.setAllData(resultData.ds_MaterialPoupList);
            break;
        default :
            break;
    }
}
