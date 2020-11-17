var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;


var ds_PrntActFTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2"]);
var ds_PrntActF 	= new DataSet([]);

/*Selector box to be used for grid system list, a list of Local */
var v_SearchEqTp = null;
var v_SearchEqTpNm = null;

var v_SelectedPrntActS;
var v_SelectedLeaf;
var v_CallbackFunc;
var v_ExCol = 'P';
var CdRowNum = 0 ;
var zNodes = [];	//트리를 형성할 배열
var selectNode = null;
var setting = {
		view: {
			dblClickExpand: false,
			showLine: true,
			selectedMulti: false
		},
		data: {
			simpleData: {
				enable:true,
				idKey: "code",
				pIdKey: "hgrCommCd",
				rootPId: ""
			},
			key: {
				name: "value"
			}
		},
		callback: {
			// tree click 이벤트
			onClick: function(evt, treeId, treeNode, clickFlag) {
				v_SelectedPrntActS = treeNode.code;
				v_SelectedLeaf = treeNode.isParent;
			},
			// tree double click event
			onDblClick: function ( evt, treeId, treeNode) {
				f_Confirm(treeNode);
			}
		}
	};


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
}

function cf_SetBinding() {
}

function cf_SetEventListener() {

    $("#btnClose").on("click", function () {
        self.close();
    });
}

function cf_InitForm() {
   cf_RetrievePrntActFTree();
}



function cf_RetrievePrntActFTree(){
	var params = {};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_PRNT_ACT_F", "/pw/co/retrieveCO0503Tree.xpl", params, dataSets, "f_Callback", true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
    	case "RETRIEVE_PRNT_ACT_F":
    		ds_PrntActFTree.setAllData(resultData.ds_CO0503Tree);
    		f_TreeRender(null);
    		break;
        default :
            break;
    }
}

function f_TreeRender(oldNode){
	selectNode = oldNode;
	zNodes = [];
	$.each(ds_PrntActFTree.view(), function(i, row){
		zNodes.push(row.get());
	});

	var $prntActFTree = $("#prntActFTree");
	$prntActFTree = $.fn.zTree.init($prntActFTree, setting, zNodes);

	var treeObj = $.fn.zTree.getZTreeObj("prntActFTree");
	var rootNode = treeObj.getNodeByParam("level", 0, null);
	treeObj.expandNode(rootNode, true, false, true);

	if(selectNode != null){
		selectNode = treeObj.getNodeByParam("menuId", selectNode.menuId, null);
		treeObj.selectNode(selectNode);
	}

}

function f_Confirm(treeNode) {
	if ( !gf_IsNull(v_CallbackFunc) ) {
		var row = treeNode
   		opener.eval(v_CallbackFunc)(row);
    }
	self.close();
}

