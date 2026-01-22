var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_PrntUnitCdList = new DataSet(["prntUnitCd", "unitCd", "unitNm","cmmnt"]);
var ds_UnitCdList = new DataSet(["prntUnitCd", "unitCd","unitNm","cmmnt"]);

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
	prntUnitCdGrid = new ax5.ui.grid({
        target: $('#prntUnitCdGrid'),
        fixedWidth: true,
        columns: [
                  {key: "unitCd", label: "상위단위코드", width: 150, align: "center"},
                  {key: "unitNm", label: "상위단위명칭", width: 300, align: "left"},
                  {key: "cmmnt", label: "비고", width: 200, align: "left"}
        ]
	});

	unitCdGrid = new ax5.ui.grid({
        target: $('#unitCdGrid'),
        fixedWidth: true,
        columns: [
                  {key: "prntUnitCd", label: "상위단위코드", width: 150, align: "center"},
                  {key: "unitCd", label: "단위코드", width: 300, align: "left"},
                  {key: "unitNm", label: "단위명칭", width: 300, align: "left"},
                  {key: "cmmnt", label: "비고", width: 200, align: "left"}
        ]
	});
}

function cf_SetBinding() {
	ds_UnitCdList.bind(unitCdGrid);
	ds_PrntUnitCdList.bind(prntUnitCdGrid);
}

function cf_SetEventListener() {
	unitCdGrid.setEvents({
        body: {
            onDblClick: function (obj) {
                if (!gf_IsNull(v_CallbackFunc)) {
                    opener.eval(v_CallbackFunc)(obj.item);
                }
                self.close();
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

    $("#btnConfirm").on("click", function () {
        if (ds_PrntUnitCdList.getPosition() == -1) {
            return;
        }

        unitCdGrid.onDblClick({
        	item: ds_PrntUnitCdList.get(ds_PrntUnitCdList.getPosition())
        });

    });
    $("#btnClose").on("click", function () {
        self.close();
    });

    $("#btnRetrieve").on("click", function () {
    	cf_FindData();
    });

	//점검항목작성 그리드 이벤트
    prntUnitCdGrid.setEvents({
		body: {
			//Row 변경시 이벤트
			onRowChanged: function(obj){
			   if ( obj.dindex > -1) {
			      cf_RetrieveUnitCdList(obj.item.unitCd);
			   }
	    	},
		}
	});


}

function cf_InitForm() {
	//$("#userId").val(datas.userId);
    $("#btnRetrieve").trigger("click");
}

function cf_FindData(){
    var params = {
    		prntUnitCd: $("#prntUnitCd").val(),
    		unitNm: $("#unitNm").val(),
    		unitCd: $("#unitCd").val(),
    		companyCd : datas.companyCd
        };

        gf_Transaction("SELECT_DATA", "/pw/common/retrievePrntUnitCdList.xpl", params, {}, f_Callback, true);
}

function cf_RetrieveUnitCdList(unitCd){
	var params = {
			prntUnitCd : unitCd,
			companyCd : datas.companyCd,
    		unitNm: $("#unitNm").val(),
    		unitCd: $("#unitCd").val()
	};
	gf_Transaction("SELECT_UNIT_CD", "/pw/common/retrieveUnitCdList.xpl", params, {}, f_Callback, true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_DATA":
        	ds_PrntUnitCdList.setAllData(resultData.ds_PrntUnitCdList);
        	ds_UnitCdList.clear();
            if (ds_PrntUnitCdList.size() > 0) {
            	ds_PrntUnitCdList.setPosition(0);
            }
            break;
        case "SELECT_UNIT_CD":
        	ds_UnitCdList.setAllData(resultData.ds_UnitCdList);
            break;
        default :
            break;
    }
}
