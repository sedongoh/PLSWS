var v_CallbackFunc; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = true; 	//Modal Popup
var CdRowNum = 0 ;

var ds_eqStdList = new DataSet(["stdNo", "stdNm", "cmmnt"]);
var ds_eqStdJob = new DataSet(["seqNo", "workNm", "cmmnt"]);
var ds_eqStdCraft = new DataSet(["seqNo", "craft", "workHour"]);
var ds_eqStdPart = new DataSet(["partCd", "partNm", "useQty"]);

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
	//작업표준 리스트
	eqStdList = new ax5.ui.grid({
        target: $('#eqStdList'),
        fixedWidth: true,
        columns: [
                  {key: "stdNo", label: "작업표준번호", width: 300, align: "center"},
                  {key: "stdNm", label: "작업표준명", width: 300, align: "left"},
                  {key: "cmmnt", label: "비고", width: 300, align: "left"}
        ]
	});

	//작업표준작업 리스트
	eqStdJob = new ax5.ui.grid({
        target: $('#eqStdJob'),
        fixedWidth: true,
        columns: [
                  {key: "seqNo", label: "순번", width: 100, align: "center"},
                  {key: "workNm", label: "작업명", width: 200, align: "left"},
                  {key: "cmmnt", label: "비고", width: 200, align: "left"}
        ]
	});

	//작업표준직종 리스트
	eqStdCraft = new ax5.ui.grid({
        target: $('#eqStdCraft'),
        fixedWidth: true,
        columns: [
                  {key: "seqNo", label: "순번", width: 100, align: "center"},
                  {key: "craft", label: "직종", width: 200, align: "left"},
                  {key: "workHour", label: "작업시간", width: 200, align: "left"}
        ]
	});

	//작업표준자재 리스트
	eqStdPart = new ax5.ui.grid({
        target: $('#eqStdPart'),
        fixedWidth: true,
        columns: [
                  {key: "partCd", label: "순번", width: 100, align: "center"},
                  {key: "partNm", label: "직종", width: 200, align: "left"},
                  {key: "useQty", label: "작업시간", width: 200, align: "left"}
        ]
	});

	$("#tabs").tabs({
		active : 0
	});
}

function cf_SetBinding() {
	ds_eqStdList.bind(eqStdList);
	ds_eqStdJob.bind(eqStdJob);
	ds_eqStdCraft.bind(eqStdCraft);
	ds_eqStdPart.bind(eqStdPart);
}

function cf_SetEventListener() {
	eqStdList.setEvents({
        body: {
            onDblClick: function (obj) {
                if (!gf_IsNull(v_CallbackFunc)) {
                    opener.eval(v_CallbackFunc)(obj.item);
                }
                self.close();
            },
    		//Row 변경시 이벤트
    		onRowChanged: function(obj){
    			CdRowNum = obj.dindex ;
				if (obj.dindex == -1) return ;

    			cf_RetrieveStdJob();
    			/*cf_RetrieveStdCraft();
    			cf_RetrieveStdPart();*/

        	}
        },
    });

    $("#btnConfirm").on("click", function () {
        if (ds_eqStdList.getPosition() == -1) {
            return;
        }

        eqStdList.onDblClick({
            item: ds_eqStdList.get(ds_eqStdList.getPosition())
        });

    });
    $("#btnClose").on("click", function () {
        self.close();
    });
    $("#btnRetrieve").on("click", function () {
        var params = {
        		stdNo: $("#stdNo").val(),
        		stdNm: $("#stdNm").val(),
        		eqTp: $("#fEqTp").val()
        };
        gf_Transaction("SELECT_EQSTD", "/pw/common/retrieveWoStd.xpl", params, {}, f_Callback, true);
    });

    //상세정보 설비종류 버튼 이벤트
	$("#eqTpBtn").on("click",function(event){

			event.preventDefault();
	    	var params = {
	    			eqTp : $("#fEqTp").val()
			};

			var newWin = gf_PostOpen("/pw/jsp/common/popup/equipTpPop.jsp", "equipTpPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
        			$("#fEqTp").val(data.clsCd);
        			$("#fEqTpNm").val(data.clsNm);
        		});

	});
}

function cf_InitForm() {

	if(datas.stdNo != '') {
		$("#stdNo").val(datas.stdNo);
	} else {
		$("#fEqTp").val(datas.eqTp);
		$("#fEqTpNm").val(datas.eqTpNm);
	}


    $("#btnRetrieve").trigger("click");

    $('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');
	$('#tabs-3').attr('class','tab-pane');
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
        case "SELECT_EQSTD":
            ds_eqStdList.setAllData(resultData.ds_eqStdList);
            if (ds_eqStdList.size() > 0) {
            	ds_eqStdList.setPosition(0);
	        }
            break;
        case "RETRIEVE_STDJOB" :
	  		ds_eqStdJob.setAllData(resultData.ds_eqStdJob);
			break;
        case "RETRIEVE_STDCRAFT" :
	  		ds_eqStdCraft.setAllData(resultData.ds_eqStdCraft);
			break;
        case "RETRIEVE_STDPART" :
	  		ds_eqStdPart.setAllData(resultData.ds_eqStdPart);
			break;
        default :
            break;
    }
}


/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveStdJob(){

	var stdNo="";
	if(ds_eqStdList.get(CdRowNum, "stdNo")!=null)
	{
		stdNo=ds_eqStdList.get(CdRowNum, "stdNo");
	}

	var params = {
			stdNo : stdNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_STDJOB", "/pw/common/retrieveStdJob.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveStdCraft(){

	var stdNo="";
	if(ds_eqStdList.get(CdRowNum, "stdNo")!=null)
	{
		stdNo=ds_eqStdList.get(CdRowNum, "stdNo");
	}

	var params = {
			stdNo : stdNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_STDCRAFT", "/pw/common/retrieveStdCraft.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveStdPart(){

	var stdNo="";
	if(ds_eqStdList.get(CdRowNum, "stdNo")!=null)
	{
		stdNo=ds_eqStdList.get(CdRowNum, "stdNo");
	}

	var params = {
			stdNo : stdNo
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_STDPART", "/pw/common/retrieveStdPart.xpl", params, dataSets, "f_Callback", true);
}