var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_EQTreeList = new DataSet(["eqNo", "prntEqNo", "eqNoNm", "eqNm", "icon", "eqCls", "eqTp", "eqTpNm", "eqGrd", "eqLine", "eqLineNm"]);
var ds_EqNo 	= new DataSet();

var v_SelectedEqNo;
var v_SelectedLeaf;
var v_CallbackFunc;
var zNodes = [];	//트리를 형성할 배열
var selectNode = null;
var treeName = "eqNoTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수
var TREECOLOR = "#FF0000" ;
var TREECOLORORG = "#0000FF" ;
var oldTreeNode ;

var setting = {
    view: {
        dblClickExpand: false,
        showLine: true,
        selectedMulti: false
    },
    data: {
		simpleData: {
			enable:true,
			idKey: "eqNo",
			pIdKey: "prntEqNo",
			rootPId: ""
		},
		key: {
			name: "eqNoNm"
		}
    },
    edit: {
        enable: true,
        showRemoveBtn: false,
        showRenameBtn: false,
        drag: {
            isCopy: false,
            isMove: true,
            prev: true,
            next: true,
            inner: true
        }
    },
    callback: {
    	// tree click 이벤트
		onClick: function(evt, treeId, treeNode, clickFlag) {
	  		treeObj = $.fn.zTree.getZTreeObj(treeName);
	  		treeObj.setting.view.fontCss["color"] = TREECOLOR ;
	  		treeObj.updateNode(treeNode);
	  		treeObj.setting.view.fontCss["color"] = "" ;
	  		treeObj.updateNode(oldTreeNode);
			oldTreeNode = treeNode ;

			v_SelectedEqNo = treeNode.eqNo;
			v_SelectedLeaf = treeNode.isParent;

		},
		// tree double click event
		onDblClick: function ( evt, treeId, treeNode) {
			if(treeNode.eqCls == "EQ") {
				f_Confirm();
			} else {
				gf_ToastMsg('설비만 선택 가능 합니다.', 'danger', 'N') ;
			}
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
	if(datas.eqNo != "") {
  		$("#findTreeName").val(datas.eqNo);
  	}
}

function cf_SetComponents() {

}

function cf_SetBinding() {
	//ds_EquipNoList.bind(equipNoGrid);
}

function cf_SetEventListener() {
	//=================== Tree 찾기 기능 시작==============================//
	// 관련변수선언 : var findTreeIndx = 0;
	var findTreeIndx = 0;
	//Tree Keyenter 찾기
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
	$("input[name='txtSrchTxt']").bind('keypress', function(e) {
		if (e.which == 13) {
			cf_RetrieveEquipTree();
		}
	});

    $("#searchForm").on("submit", function () {
        return false;
    }).delegate("input", "keypress", function (e) {
    });

//    $("#btnConfirm").on("click", function () {
//		f_Confirm();
//    });
    $("#btnClose").on("click", function () {
        self.close();
    });

    $("#btnRetrieve").on("click", function () {
    	cf_RetrieveEquipTree();
    });

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		if ($("#treeExpand").find('svg').attr('class') == 'svg-inline--fa fa-plus-square fa-w-14') {
			$("#treeExpand").find('svg').attr('class','far fa-minus-square') ;
			treeObj = $.fn.zTree.getZTreeObj(treeName);
			rootNode = treeObj.getNodeByParam("level", 2, null);
			treeObj.expandAll(true);
		} else if ($("#treeExpand").find('svg').prevObject.children().attr('class') == 'far fa-plus-square') {
			$("#treeExpand").find('svg').prevObject.children().attr('class', 'far fa-minus-square') ;
			treeObj = $.fn.zTree.getZTreeObj(treeName);
			rootNode = treeObj.getNodeByParam("level", 2, null);
			treeObj.expandAll(true);

		} else if ($("#treeExpand").find('svg').prevObject.children().attr('class') == 'far fa-minus-square') {
			$("#treeExpand").find('svg').prevObject.children().attr('class', 'far fa-plus-square') ;
			treeObj = $.fn.zTree.getZTreeObj(treeName);
			treeObj.expandAll(false);
			rootNode = treeObj.getNodeByParam("level", 2, null);
			treeObj.expandNode(rootNode, true, false, true);

		} else {
			$("#treeExpand").find('svg').attr('class','far fa-plus-square') ;
			treeObj = $.fn.zTree.getZTreeObj(treeName);
			treeObj.expandAll(false);
			rootNode = treeObj.getNodeByParam("level", 2, null);
			treeObj.expandNode(rootNode, true, false, true);
		}
	});
}

function cf_InitForm() {
   cf_RetrieveEquipTree();
}



function cf_RetrieveEquipTree(){

	var params = {
	                revNo : datas.revNo
    		      , treeOrgCd : datas.treeOrgCd
    		      , companyCd : datas.companyCd
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_EQ_NO", "/pw/eq/retrieveEQ0201EqTree.xpl", params, dataSets, "f_Callback", true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
		case "RETRIEVE_EQ_NO":
			ds_EQTreeList.setAllData(resultData.ds_EQTreeList);
				f_TreeRender(null) ;

				if(datas.eqNo != "") {
			  		$("#treeNext").trigger("click");
			  	}
//				if(datas.eqNo != "") {
//		    		$("#eqNoS").val(datas.eqNo);
//		        	if (oldFindTreeName != $("#findTreeName").val()) {
//			    		nodeList = null ;
//			    		$("#treeNext").trigger("click");
//						oldFindTreeName = $("#findTreeName").val();
//					} else {
//			    		$("#treeNext").trigger("click");
//						oldFindTreeName = $("#findTreeName").val();
//					}
//				}
//				$('#findTreeName').focus();
			break;
	    default :
	        break;
	}
}

function f_TreeRender(oldNode){
	selectNode = oldNode;
	zNodes = [];
	$.each(ds_EQTreeList.view(), function(i, row){
	   zNodes.push(row.get());
    });

	var $eqNoTree = $("#eqNoTree");
	$eqNoTree = $.fn.zTree.init($eqNoTree, setting, zNodes);

	var treeObj = $.fn.zTree.getZTreeObj(treeName);
	var rootNode = treeObj.getNodeByParam("level", 1, null);
	treeObj.expandNode(rootNode, true, false, true);

	if(selectNode != null){
		selectNode = treeObj.getNodeByParam("eqNo", selectNode.eqNo, null);
		treeObj.selectNode(selectNode);
	}

}

function f_Confirm() {

	f_MoveRight(v_SelectedEqNo, v_SelectedLeaf);
	if ( !gf_IsNull(v_CallbackFunc) ) {
		var row = ds_EqNo.get(ds_EqNo.getPosition());
   		opener.eval(v_CallbackFunc)(row);
    }
	self.close();
}

function f_MoveRight( v_SelectedEqNo, isLeaf ) {
	if ( typeof(v_SelectedEqNo) != "string" || gf_IsNull(v_SelectedEqNo) ) {
		v_SelectedEqNo = v_SelectedEqNo;
	}
	if(typeof(isLeaf) == "undefined")
		isLeaf = v_SelectedLeaf;
		if(v_CallbackFunc =="f_eqNoPopCallback"){
			if(ds_EqNo.size() < 1){
				selectProcess(v_SelectedEqNo);
			}else{
				ds_EqNo.reset();
				selectProcess(v_SelectedEqNo);
			}
		}else{
			selectProcess(v_SelectedEqNo);
		}
}

function selectProcess(v_SelectedEqNo){
	ds_EqNo.filter(null);
    var selRowObj = ds_EQTreeList.findRow("eqNo", v_SelectedEqNo);

	var row = {
			  eqNo : selRowObj.get("eqNo")
			, eqNm : selRowObj.get("eqNm")
			, eqTp : selRowObj.get("eqTp")
			, eqTpNm : selRowObj.get("eqTpNm")
			, eqGrd : selRowObj.get("eqGrd")
			, eqLine : selRowObj.get("eqLine")
			, eqLineNm : selRowObj.get("eqLineNm")
		};
	ds_EqNo.add(row);
}

//Find Node
function findTreeNode(params) {
	treeObj = $.fn.zTree.getZTreeObj(treeName);
	findTreeName = $("#findTreeName").val() ;
	var nodeList = [] ;
	nodeList = treeObj.getNodesByParamFuzzy("eqNoNm", findTreeName);
	if(nodeList.length == 0) {
		gf_ToastMsg('설비 찾기에 실패 하였습니다.', 'danger', 'N') ;
		return ;
	} else if(params.findTreeName == "") {
		gf_ToastMsg('설비명 또는 설비코드를 입력하세요', 'danger', 'N') ;
		return ;
	} else {
		treeObj.selectNode(nodeList[0]);
		v_SelectedEqNo = nodeList[0].eqNo;
  		treeObj.setting.view.fontCss["color"] = TREECOLORORG ;
  		treeObj.updateNode(nodeList[0]);
  		treeObj.setting.view.fontCss["color"] = "" ;
	}

	return nodeList ;
}

//Find Next Node
function findTreeNodeNext(treeName, nodeList, indx) {

	if(typeof(nodeList) == "undefined") {
		gf_ToastMsg('설비를 찾으신후 작업 하십시요.', 'danger', 'N') ;
		return ;
	} else {
		findIndx = indx ;
		treeObj.selectNode(nodeList[findIndx]);
		v_SelectedEqNo = nodeList[findIndx].eqNo;
  		treeObj.setting.view.fontCss["color"] = TREECOLORORG ;
  		treeObj.updateNode(nodeList[findIndx]);
  		treeObj.setting.view.fontCss["color"] = "" ;
	}
}