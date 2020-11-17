var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

//var ds_ChkDivList = new DataSet(["commCd", "commCdNm"]);
var ds_EquipNoList = new DataSet(["itemNo", "eqNm", "eqSts", "eqStsNm", "eqPrcs", "eqTp", "eqTpNm", "eqGrd", "eqGrdNm", "eqDiv", "eqDivNm", "mngfctrVndr", "fileAtchId", "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","constVndr","instYmd","cmmnt"]);
    
var ds_EquipNoPrcsList = new DataSet(["itemNo", "eqNm", "eqSts", "eqStsNm", "eqPrcs", "eqTp", "eqTpNm", "eqGrd", "eqGrdNm", "eqDiv", "eqDivNm", "mngfctrVndr", "fileAtchId", "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","constVndr","instYmd","cmmnt"]);
var ds_EquipNoTpList = new DataSet(["itemNo", "eqNm", "eqSts", "eqStsNm", "eqPrcs", "eqTp", "eqTpNm", "eqGrd", "eqGrdNm", "eqDiv", "eqDivNm", "mngfctrVndr", "fileAtchId", "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","constVndr","instYmd","cmmnt"]);
var ds_EquipNoLocList = new DataSet(["itemNo", "eqNm", "eqSts", "eqStsNm", "eqPrcs", "eqTp", "eqTpNm", "eqGrd", "eqGrdNm", "eqDiv", "eqDivNm", "mngfctrVndr", "fileAtchId", "eqNo","mngOrgCd","mngOrgNm","mnfctrYmd","modelNo","serialNo","constVndr","instYmd","cmmnt"]);


var ds_EqClsTree = new DataSet(["commGrpCd", "code", "value", "hgrCommCd", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);
var ds_PrcsTree = new DataSet(["commGrpCd", "code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["commGrpCd", "code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["commGrpCd", "code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])


var ds_EquipNoTree = new DataSet(["eqNo", "eqPrcs", "eqNm"]);

var ds_eqStsCdDs = new DataSet(["code", "value"]);
var ds_eqGrdCdDs = new DataSet(["code", "value"]);
var ds_eqDivCdDs = new DataSet(["code", "value"]);
var ds_eqTpCdDs = new DataSet(["code", "value"]);

/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;

var CdRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var eqClsDiv = "EQ_PRCS";	// 화면 시작 시 먼저 열리는 탭 종류
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수


$(function () {
    f_GetTreeData() ;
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
    
    gf_GetCommCds("EQ_STS",  ds_eqStsCdDs);
	gf_GetCommCds("EQ_GRD",  ds_eqGrdCdDs);
	gf_GetCommCds("EQ_DIV",  ds_eqDivCdDs);
	gf_GetCommCds("EQ_TP",  ds_eqTpCdDs);
}

function cf_SetComponents() {
	equipNoGrid = new ax5.ui.grid({
        target: $('#equipNoGrid'),
        fixedWidth: true,
        columns: [
            {key: "eqNo", label: "설비번호", width: 80, align: "center", sortable:true},
            {key: "eqNm", label: "설비명", width: 100, align: "left",  sortable:true},
            {key: "eqSts", label: "설비상태", width: 120, align: "left", editor: { type: "select", disabled:function(){return true;}, config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_eqStsCdDs }}},
            {key: "eqPrcs", label: "공종", width: 80, align: "left", sortable:false},
            {key: "eqTpNm", label: "설비종류", width: 90, align: "center", sortable:false},
            {key: "eqGrd", label: "설비등급", width: 70, align: "center", editor: { type: "select", disabled:function(){return true;}, config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_eqGrdCdDs }}},
            {key: "eqDiv", label: "설비구분", width: 120, align: "left", editor: { type: "select", disabled:function(){return true;}, config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_eqDivCdDs }}},
        ]
	});
	
	$("#treeTabs").tabs({
		active : 0
	});
}

function cf_SetBinding() {
	ds_EquipNoList.bind(equipNoGrid);
}

function cf_SetEventListener() {
	equipNoGrid.setEvents({
        body: {
            onDblClick: function (obj) {
                if (!gf_IsNull(v_CallbackFunc)) {
                    opener.eval(v_CallbackFunc)(obj.item);
                }
                self.close();
            },
            onRowChanged: function(obj){
			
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
					}	
				}
				CdRowNum = obj.dindex ;
				if(eqClsDiv == "EQ_PRCS") {
					CdRowNumPrcs = CdRowNum ;
				} else if(eqClsDiv == "EQ_TP") {
					CdRowNumTp = CdRowNum ;
				} else if(eqClsDiv == "EQ_LOC") {
					CdRowNumLoc = CdRowNum ;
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

    $("#btnConfirm").on("click", function () {
        if (ds_EquipNoList.getPosition() == -1) {
            return;
        }

        equipNoGrid.onDblClick({
            item: ds_EquipNoList.get(ds_EquipNoList.getPosition())
        });

    });
    $("#btnClose").on("click", function () {
        self.close();
    });

    $("#btnRetrieve").on("click", function () {
    	cf_FindData();
    });
    
    /*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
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
	                , retrieveYn: "Y"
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
	                , retrieveYn: "Y"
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
	
	//Tab 이동시 클릭 이벤트
	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {		//공정 Tree
			eqClsDiv = "EQ_PRCS";
			ds_EquipNoList.setAllData(ds_EquipNoPrcsList.getAllData());
			ds_EquipNoList.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_EquipNoList.setAllData(ds_EquipNoTpList.getAllData());
			ds_EquipNoList.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_EquipNoList.setAllData(ds_EquipNoLocList.getAllData());
			ds_EquipNoList.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		}
		oldFindTreeName = "" ;
	    nodeList = null ;
		
	});

}

function cf_InitForm() {
   $("#eqNoS").val(datas.eqNo);
   
    //설비공정 Tree값 	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);

	cf_RetrieveEquipNoTree();
	
	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
   
}


function cf_RetrieveEquipNoTree(){
	ds_EquipNoList.clear();

	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset 
	                , oldNode : null
	                , listDataSet : ds_EquipNoList
	                , funcName : cf_FindData
	                , root : ""
	}
	cf_treeRender(treeParams);
}

function cf_FindData(){

	var params = {
		    revNo : gv_revNo,
			eqNo : clsCd,
			eqCls : eqClsDiv,
			clsCdOne : clsCdOne,				//Tree 클릭했을떄의 설비번호
			eqNoS : $("#eqNoS").val(),
			eqNmS : $("#eqNmS").val(),
			userId : gv_userId
	};

	gf_Transaction("RETRIEVE_MENU_FORM_LIST", "/pw/eq/retrieveEQ0101List.xpl", params, {}, f_Callback, true);

}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
	  	case "RETRIEVE_MENU_FORM_LIST" :
	  		ds_EquipNoList.setAllData(resultData.ds_EQ0101List);
	  		if(eqClsDiv == "EQ_PRCS") {
	  			ds_EquipNoPrcsList.setAllData(resultData.ds_EQ0101List);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_EquipNoTpList.setAllData(resultData.ds_EQ0101List);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_EquipNoLocList.setAllData(resultData.ds_EQ0101List);  
	  		}
			break;
        default :
            break;
    }
}

function f_GetTreeData() {
    var params = {
    		userId: gv_userId, 
    		treeOrgCd : "10000002"
    };

    var dataSets = {};
    gf_Transaction("RETRIEVE_TREE", "/env/retrieveEqClsTree.xpl", params, dataSets, function (strSvcId, resultData) {

       //transaction determines whether the normal processing.
        if (!gf_ChkTransaction(strSvcId, resultData, true)) {
            return;
        }
        switch (strSvcId) {
            case "RETRIEVE_TREE" :
	            	ds_EqClsTree.setAllData(resultData.ds_EqClsTree);
	            	ds_EqClsTree.filter("commGrpCd == 'EQ_PRCS_M' && refCd3 == 'EQ_PRCS'") ;	//설비 미포함 공정
	            	ds_PrcsTree.setAllData(ds_EqClsTree.getViewAll());	
	
	            	ds_EqClsTree.filter("commGrpCd == 'EQ_TP_M' && refCd3 == 'EQ_TP'") ;		//설비 미포함 종류
	            	ds_TpTree.setAllData(ds_EqClsTree.getViewAll());
	            		
	            	ds_EqClsTree.filter("commGrpCd == 'EQ_LOC_M' && refCd3 == 'EQ_LOC'") ;		//설비 미포함 위치
	            	ds_LocTree.setAllData(ds_EqClsTree.getViewAll());
                break;
            default :
                break;
        }

    }, false);
}