var v_CallbackName; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup
var v_Name;

var ds_OrgList		= new DataSet();
var ds_CommOrg 	= new DataSet();

var v_SelectedOrgCd;
var v_SelectedLeaf;
var v_CallbackFunc;
var CdRowNum = 0 ;
var zNodes = [];	//트리를 형성할 배열
var selectNode = null;
var treeName = "orgTree" ;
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
				idKey: "orgCd",
				pIdKey: "hgrOrgCd",
			rootPId: ""
		},
		key: {
			name: "orgCdNm"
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

			v_SelectedOrgCd = treeNode.orgCd;
			v_SelectedLeaf = treeNode.isParent;

		},
		// tree double click event
		onDblClick: function ( evt, treeId, treeNode) {
			f_Confirm();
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
//		if (oldFindTreeName != $("#findTreeName").val()) {
//    		nodeList = null ;
//			oldFindTreeName = $("#findTreeName").val();
//		}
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
//		if (oldFindTreeName != $("#findTreeName").val()) {
//    		nodeList = null ;
//			oldFindTreeName = $("#findTreeName").val();
//		}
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
    	cf_RetrieveOrgTree();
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
   cf_RetrieveOrgTree();
}



function cf_RetrieveOrgTree(){
	var params = {
		companyCd : datas.companyCd
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_ORG_NO", "/sys/comp/comp/retrieveCommOrgTree.xpl", params, dataSets, "f_Callback", true);
}

function f_Callback(strSvcId, resultData) {

    if (!gf_ChkTransaction(strSvcId, resultData, true)) {
        return;
    }

    switch (strSvcId) {
		case "RETRIEVE_ORG_NO":
			ds_OrgList.setAllData(resultData.ds_CommOrg);
				f_TreeRender(null) ;

				if(datas.orgNm != "") {
		    		$("#findTreeName").val(datas.orgCd);
		        	if (oldFindTreeName != $("#findTreeName").val()) {
			    		nodeList = null ;
			    		$("#treeNext").trigger("click");
						oldFindTreeName = $("#findTreeName").val();
					} else {
			    		$("#treeNext").trigger("click");
						oldFindTreeName = $("#findTreeName").val();
					}
				}
				$('#findTreeName').focus();
			break;
	    default :
	        break;
	}
}

function f_TreeRender(oldNode){
	selectNode = oldNode;
	zNodes = [];
	$.each(ds_OrgList.view(), function(i, row){
	   zNodes.push(row.get());
    });

	var $orgTree = $("#orgTree");
	$orgTree = $.fn.zTree.init($orgTree, setting, zNodes);

	var treeObj = $.fn.zTree.getZTreeObj(treeName);
	var rootNode = treeObj.getNodeByParam("level", 0, null);
	treeObj.expandNode(rootNode, true, false, true);
//	treeObj.expandAll(true);

	if(selectNode != null){
		selectNode = treeObj.getNodeByParam("orgCd", selectNode.orgCd, null);
		treeObj.selectNode(selectNode);
	}
}

function f_MoveRight( v_SelectedOrgCd, isLeaf ) {
	if ( typeof(v_SelectedOrgCd) != "string" || gf_IsNull(v_SelectedOrgCd) ) {
		v_SelectedOrgCd = datas.orgCd;
	}
	if(typeof(isLeaf) == "undefined")
		isLeaf = v_SelectedLeaf;
		if(v_CallbackFunc =="f_eqNoPopCallback"){
			if(ds_CommOrg.size() < 1){
				selectProcess(v_SelectedOrgCd);
			}else{
				ds_CommOrg.reset();
				selectProcess(v_SelectedOrgCd);
			}
		}else{
			selectProcess(v_SelectedOrgCd);
		}
}
function selectProcess(v_SelectedOrgCd){
	ds_CommOrg.filter(null);
    var selRowObj = ds_OrgList.findRow("orgCd", v_SelectedOrgCd);

	var row = {
			orgCd : selRowObj.get("orgCd"),
			orgNm : selRowObj.get("orgNm")
		};
	ds_CommOrg.add(row);
}

function f_Confirm() {

	f_MoveRight(v_SelectedOrgCd, v_SelectedLeaf);
	if ( !gf_IsNull(v_CallbackFunc) ) {
		var row = ds_CommOrg.get(ds_CommOrg.getPosition());
   		opener.eval(v_CallbackFunc)(row);
    }
	self.close();
}

//Find Node
function findTreeNode(params) {
	treeObj = $.fn.zTree.getZTreeObj(treeName);
	findTreeName = $("#findTreeName").val() ;
	var nodeList = [] ;
	nodeList = treeObj.getNodesByParamFuzzy("orgFind", findTreeName.toUpperCase());
	if(nodeList.length == 0) {
		gf_ToastMsg('존재하지 않는 부서입니다.', 'danger', 'N') ;
		return ;
//	} else if(params.findTreeName == "") {
//		gf_ToastMsg('부서코드 또는 부서명을 입력하세요', 'danger', 'N') ;
//		return ;
	} else {
		treeObj.selectNode(nodeList[0]);
		v_SelectedOrgCd = nodeList[0].orgCd;
  		treeObj.setting.view.fontCss["color"] = TREECOLORORG ;
  		treeObj.updateNode(nodeList[0]);
  		treeObj.setting.view.fontCss["color"] = "" ;
	}

	return nodeList ;
}

//Find Next Node
function findTreeNodeNext(treeName, nodeList, indx) {

	if(typeof(nodeList) == "undefined") {
		gf_ToastMsg('부서를 찾으신후 작업 하십시요.', 'danger', 'N') ;
		return ;
	} else {
		findIndx = indx ;
		treeObj.selectNode(nodeList[findIndx]);
		v_SelectedOrgCd = nodeList[findIndx].orgCd;
  		treeObj.setting.view.fontCss["color"] = TREECOLORORG ;
  		treeObj.updateNode(nodeList[findIndx]);
  		treeObj.setting.view.fontCss["color"] = "" ;
	}
}