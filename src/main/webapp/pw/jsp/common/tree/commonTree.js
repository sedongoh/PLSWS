var selectNode = null;	// setting에서만 사용
var chkNode ;
var eqCls ;
var clsNmOne = "" ;
var clsNm = "" ;
var clsCd ="";
var clsCdOne = "";
var setting;
var rootNode ;
var treeObj ;
var myEqNo ;
var myPrcsYn ;
var paramFuncName ;
var paramListDataSet ;
var findIndx;
var selectEqNo ;
var retrieveYn = "N";
var revVer ;
var oldNode ;
var TREECOLOR = "#FF0000" ;
var selectClsCdPrcs = "";
var selectClsCdTp = "";
var selectClsCdLoc = "";
var selectClsCdPrcsNm = "";
var selectClsCdTpNm = "";
var selectClsCdLocNm = "";
var selectEqYn = "N";
var treeLvl = "";
var treeCommGrpCd = "";

/* view Option variable */
/**
	dblClickExpand : 더블클릭 시 펼치기 사용여부
	showLine : 상 하위 연결 선 show/hide 여부
	selectedMulti : 멀티체크 사용여부
*/
var dblClickExpand = false ;
var showLine = true ;
var selectedMulti = false;


/**
 * 트리 공통함수(트리명, 데이터셋, treeParams.oldNode, level, settingArr)
 */
function cf_treeRender(treeParams) {
	for(var k=0; k< treeParams.treeIdArr.length; k++ ) {
		selectNode = treeParams.oldNode;
		if(treeParams.root == "MAIN") {
			selectNode = "00";
		}
		var zNodes = [];
		var treeTemp = "$"+treeParams.treeIdArr[k];

		$.each(treeParams.dataSetArr[k].view(), function(i, row){
			zNodes.push(row.get());
		});

		treeTemp = $("#"+treeParams.treeIdArr[k]+"");

		paramFuncName = treeParams.funcName ;
		paramListDataSet = treeParams.listDataSet ;

		cf_treeSetting(treeParams.treeIdArr[k], treeParams) ;
		treeTemp = $.fn.zTree.init(treeTemp, setting, zNodes);

		treeObj = $.fn.zTree.getZTreeObj(treeParams.treeIdArr[k]);

		if(treeParams.treeIdArr[k].indexOf("prcs") > 0) {
			rootNode = treeObj.getNodeByParam("level", 1, null);
		}else if(treeParams.treeIdArr[k].indexOf("loc") > 0) {
			rootNode = treeObj.getNodeByParam("level", 4, null);
		} else {
			rootNode = treeObj.getNodeByParam("level", 0, null);
		}
		treeObj.expandNode(rootNode, true, false, true);

		/*
		treeObj.expandAll(false);
		treeObj.expandNode(rootNode, true, false, true);
		*/
		if(selectNode != null){
			selectNode = treeObj.getNodeByParam("clsCd", selectNode.clsCd, null);
			treeObj.selectNode(selectNode);
			treeParams.funcName();
		}
	}
}

function cf_treeSetting(treeName, treeParams) {
	/**
		clickYn : tree 이름 클릭 이벤트 사용여부
		checkYn : tree checkbox 이벤트 사용여부
		rClickYn : tree 우클릭 이벤트 사용여부
		chkboxTypeY : checkbox 체크 시 type 옵션		// ps / p / s / ''
		chkboxTypeN : checkbox 체크 해제 시 type 옵션		// ps / p / s / ''
		checkBtnBl : tree checkbox 사용여부
		chkStyle : tree chk 스타일 옵션
	*/
	var clickYn = "Y";
	var checkYn = "Y";
	var rClickYn = "Y";
	var chkboxTypeY = '';
	var chkboxTypeN = '';
	var checkBtnBl = true;
	var chkStyle = 'checkbox';

	/* drag Option variable */
	/**
		editYn : 트리 수정 여부
		showRemoveBtn : 노드 삭제 사용여부
		showRenameBtn : 노드 이름변경 사용여부
		isCopy : 노드 복사 허용여부
		isMove : 노드 이동 허용여부
		prev : Node 에서 Node 로 이동할때 형제 Node 가 될지 여부를 설정한다.
		next : Node 를 대상 Node 로 이동할때 Node 형제 Node 될지 설정한다.
		inner : Node 를 상대 Node 로 이동할때 Node 자식이 될지 여부를 설정한다.
	*/
	var editYn = false ;
	var showRemoveBtn = false ;
	var showRenameBtn = false ;
	var isCopy = false;
	var isMove = true;
	var prev = true;
	var next = true;
	var inner = true;

	if(treeParams.treeIdArr.length < 1) {
		return false;
	}

	if(treeParams.clickYn != undefined) {
		clickYn = treeParams.clickYn ;
	}

	if(treeParams.checkYn != undefined) {
		checkYn = treeParams.checkYn ;
	}

	if(treeParams.rClickYn != undefined) {
		rClickYn = treeParams.rClickYn ;
	}

	if(treeParams.chkboxTypeY != undefined) {
		chkboxTypeY = treeParams.chkboxTypeY ;
	}

	if(treeParams.chkboxTypeN != undefined) {
		chkboxTypeN = treeParams.chkboxTypeN ;
	}

	if(treeParams.checkBtnBl != undefined) {
		checkBtnBl = treeParams.checkBtnBl ;
	}

	if(checkBtnBl != true) {
		clickYn = "Y" ;
	}

	if(treeParams.chkStyle != undefined) {
		chkStyle = treeParams.chkStyle ;
	}

	if(treeParams.editYn != undefined) {
		editYn = treeParams.editYn ;
	}

	if(treeParams.showRemoveBtn != undefined) {
		showRemoveBtn = treeParams.showRemoveBtn ;
	}

	if(treeParams.showRenameBtn != undefined) {
		showRenameBtn = treeParams.showRenameBtn ;
	}

	if(treeParams.isCopy != undefined) {
		isCopy = treeParams.isCopy ;
	}

	if(treeParams.isMove != undefined) {
		isMove = treeParams.isMove ;
	}

	if(treeParams.prev != undefined) {
		prev = treeParams.prev ;
	}

	if(treeParams.next != undefined) {
		next = treeParams.next ;
	}

	if(treeParams.inner != undefined) {
		inner = treeParams.inner ;
	}

	if(treeParams.dblClickExpand != undefined) {
		dblClickExpand = treeParams.dblClickExpand ;
	}

	if(treeParams.showLine != undefined) {
		showLine = treeParams.showLine ;
	}

	if(treeParams.selectedMulti != undefined) {
		selectedMulti = treeParams.selectedMulti ;
	}

	setting = {
	    view: {
	        dblClickExpand: dblClickExpand,
	        showLine: showLine,
	        selectedMulti: selectedMulti,
	        expandSpeed: "fast"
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
	    edit: {
	        enable: editYn,
	        showRemoveBtn: showRemoveBtn,
	        showRenameBtn: showRenameBtn,
	        drag: {
	            isCopy: isCopy,
	            isMove: isMove,
	            prev: prev,
	            next: next,
	            inner: inner
	        }
	    },
	    check: {
	        enable :checkBtnBl,
	        chkDisabledInherit:false,
	        chkStyle: chkStyle,		// checkbox / radio
	        chkboxType: { "Y": chkboxTypeY, "N": chkboxTypeN }
	    /*
	        하나의 노드가 선택 또는 선택 해제되면 상위 노드와 해당 하위 노드를 자동으로 선택 또는 선택 취소하십시오. [setting.check.enable = true & setting.check.chkStyle = "checkbox"] 인 경우에 유효
	        기본값 : { "Y": "ps", "N": "ps"}
	        "Y"속성을 사용하여 확인란을 선택한 후 자동 확인을 설정
	        "N"속성을 사용하여 확인란의 선택을 취소 한 후 자동 선택 취소를 설정
	        값에 "p"가 있으면 상위 노드가 확인되거나 선택 해제
	        값에 "s"가 있으면 하위 노드가 확인되거나 선택 해제
	     */
	    },
	    callback: {
	        beforeClick: function(treeId, treeNode) {			//Click Event
	        	if(clickYn == "Y") {

//	                if(selectNode == treeNode)		//현재 선택되어진 Node일 경우
//	                    return true;

	                if(treeParams.listDataSet.isUpdate()){
	                    if(!gf_ConfirmMsg("bqs.cfm.noSaveContinue")){
	                        return false;
	                    }
	                }
	                selectNode = treeNode;

	                clsCd = "" ;		//Check Event시 만듫어 줬던 값을 초기화함
	                clsNm = "" ;
	                selectEqNo = selectNode.code;		//선택된 clsCd값 세팅
	                parent.gv_eqNo = selectEqNo ;
	                clsCd = "'"+selectEqNo+"'" ;			//SQL에서 (${eqNo})으로 사용하기 위해 "'" 붙여줌
	                clsNm = selectNode.refCd1;		//선택된 clsCd값 세팅
					myEqYn = selectNode.refCd2;		//선택된 clsCd값 세팅
					eqCls = selectNode.refCd3;		//선택된 clsCd값 세팅
					treeLvl = selectNode.level ;    //선택된 node의 Level
					treeCommGrpCd = selectNode.commGrpCd ;    //선택된 node의 Level
					if(typeof(selectNode.commGrpCd) != "undefined") {
						if (selectNode.commGrpCd.indexOf("PRCS") > -1) {
							selectClsCdPrcs = selectNode.code ;
							selectClsCdPrcsNm = selectNode.refCd1 ;
							parent.gv_treeTabIndex = 0 ;
							selectPrntClsCd = selectNode.hgrCommCd;  //선택된 node의 상위공정코드
						} else if (selectNode.commGrpCd.indexOf("TP") > -1) {
							parent.gv_treeTabIndex = 1 ;
							selectClsCdTp = selectNode.code ;
							selectClsCdTpNm = selectNode.refCd1 ;
						} else if (selectNode.commGrpCd.indexOf("LOC") > -1) {
							parent.gv_treeTabIndex = 2 ;
							selectClsCdLoc = selectNode.code ;
							selectClsCdLocNm = selectNode.refCd1 ;
						} else if (selectNode.commGrpCd.indexOf("MY") > -1) {
							parent.gv_treeTabIndex = 3 ;
						}
					}

	                if (eqCls == "EQ") {				//선택된 Node가 설비면 상위 설비코드로 사용하기 위함
	                	selectEqNo = selectEqNo ; 			//트리에서 선택된 Node
	                	selectEqYn = "Y" ;
	                } else {
	                	selectEqNo = "!" ; 				//트리에서 선택된 Node
	                	selectEqYn = "N " ;
	                }

					if (eqCls == "EQ_PRCS") {				//선택된 Node가 level2이면 설비생성 가능하게
	                	if ( treeLvl == "2" ){
	                		selectEqNo = "!" ; 			//트리에서 선택된 Node
	                		selectEqYn = "Y" ;
	                	}
					}

	                if(treeParams.root != "MAIN") {
	                	treeParams.funcName() ;
	                }
				}
                return true;
	        },
	        onCheck: function(event, treeId, treeNode) {			//Check Event
	        	if(checkYn == "Y") {
					clsCd = "" ;			//Click Event시 만듫어 줬던 값을 초기화함
					clsNm = "" ;
					selectNode = treeNode;
					treeObj = $.fn.zTree.getZTreeObj(treeName);

					clsCdOne = "" ;
					clsNmOne = "" ;

					chkNode = treeObj.getCheckedNodes(true) ;
					clsCd = gf_TreeSelectParam(chkNode, 'code') ;		//설비/분류코드
					clsNm = gf_TreeSelectParam(chkNode, 'refCd1') ;   //설비/분류명
					if(chkNode.length !=0) {
						eqCls = chkNode[0].refCd3 ;   //체크된 clsCd값 세팅
					}
					if(treeParams.root != "MAIN") {
	                	treeParams.funcName() ;
	            	}

	            	if($("#treeListId").find('.curSelectedNode')[0] != undefined) {
	            		$("#"+$("#treeListId").find('.curSelectedNode')[0].id).removeClass('curSelectedNode') ;
	            	}

            	}
				return true;
			},
			onRightClick: function(event, treeId, treeNode) {			//Right Click Event
				if(rClickYn == "Y") {
					selectNode = treeNode;
					treeObj = $.fn.zTree.getZTreeObj(treeName);

		            if (treeNode) {
//		            	if(treeName == "prcsTree" || treeName == "myTree" ) {		//공정/MY설비 트리일 경우만 My 설비 추가 가능
		            		myEqNo = selectNode.code ;

							var filterExp = "code == '" + myEqNo + "'" ;
	        				var findRow = parent.gds_MyPrcs.findExpr(filterExp) ;
	        		  		if(findRow==-1) {
	        		  			myPrcsYn = "N" ;
	        		  		} else {
	        		  			myPrcsYn = "Y" ;
	        		  		}
	        		  		//myPrcsYn = selectNode.refCd2 ;
	        		  		eqCls = selectNode.refCd3 ;

		                	treeObj.selectNode(treeNode);
		                	showContextMenu(event.clientX+20, event.clientY-100);
		            	}
//		            }
				}

				return true;
			},
			beforeDrop: function(treeId, treeNodes, targetNode, moveType) {
				if(gv_MenuObj.menuCd == 'EQ0201'){
					if(!gf_ConfirmMsg("분류를 이동 하시겠습니까 ?" + "  '예' 클릭시 자동 저장 됩니다.")){
						return false;
					}
					f_EQ0201Move(treeId, treeNodes, targetNode, moveType) ;
				}else if(gv_MenuObj.menuCd == 'EQ0401'){
					//if(!gf_ConfirmMsg("분류 및 설비를 이동 하시겠습니까 ?" + "  '예' 클릭시 이동이 됩니다.")){
						//return false;
					//}

					/**
						 원본 : 분류  타겟 : 설비 이동불가
					 	 원본 : 분류  타겟 : 분류 이동가능
						 원본 : 설비  타겟 : 설비 이동가능 상위설비코드 설비코드
						 원본 : 설비  타겟 : 분류 이동가능 상위설비코드 !
					**/

					if ( treeNodes[0].refCd3 != 'EQ' && targetNode.refCd3 =='EQ' ){
						gf_ToastMsg('해당 이동은 불가합니다. 분류는 설비하위로 이동불가합니다.', 'danger', 'N') ;
						return false;
					}
					f_EQ0401Move(treeId, treeNodes, targetNode, moveType) ;
				}
			}
	    }
	};
}

//Find Node
function findTreeNode(params) {
	if(params.retrieveYn != undefined) {
		retrieveYn = params.retrieveYn ;
	}
	treeObj = $.fn.zTree.getZTreeObj(params.treeName);
	var nodeList = [] ;
	nodeList = treeObj.getNodesByParamFuzzy("refCd4", params.findTreeName.toUpperCase());
	if(nodeList.length == 0) {
		gf_ToastMsg('설비 찾기에 실패 하였습니다.', 'danger', 'N') ;
		return ;
	} else if(params.findTreeName == "") {
		if ( params.treeName == "tpTree" ) {
			gf_ToastMsg('공구명 또는 공구코드를 입력하세요', 'danger', 'N') ;
		} else {
			gf_ToastMsg('설비명 또는 설비코드를 입력하세요', 'danger', 'N') ;
		}
		return ;
	} else {
		treeObj.selectNode(nodeList[0]);

  		//treeObj.setting.view.fontCss["color"] = TREECOLOR ;
  		//treeObj.updateNode(nodeList[0]);
		clsCd = "'"+nodeList[0].code+"'" ;
		if( retrieveYn == "Y" ) {
			paramFuncName() ;
		}
	}
	var findType = "s" ;		//"p" : 자신포함 부모, "s" : 자신, "c" : 자신포함 자식
	if(params.findType != undefined) {
		findType = params.findType ;
	}

	var familyNode ;
	if (findType == "s") {		//자신만 찾기
		fontCssChang(params.treeName, nodeList[0], TREECOLOR, findType) ;
	  	treeObj.setting.view.fontCss["color"] = "" ;
	} else if (findType == "p") {		//자신포함 부모 찾기
		for(var k=0; k< 100 ; k++ ) {	//임의로 10번돌려 상위 없으면 빠져아로면됨
			if(k == 0) {
				familyNode = nodeList[0] ;
			} else {
				familyNode = familyNode.getParentNode() ;
			}
			if (familyNode == null) {
				treeObj.setting.view.fontCss["color"] = "" ;
				return ;
			}

			fontCssChang(params.treeName, familyNode, TREECOLOR, findType) ;
		}
		treeObj.setting.view.fontCss["color"] = "" ;
	} else if (findType == "c") {		//자신포함 자식 찾기
		//자기자신 색넣어줌
		fontCssChang(params.treeName, nodeList[0], TREECOLOR, findType) ;
	  	treeObj.setting.view.fontCss["color"] = "" ;
	  	//자식 노드 넣어줌
		for(var k=0; k< nodeList[0].children.length ; k++ ) {	//임의로 10번돌려 상위 없으면 빠져아로면됨
			familyNode = nodeList[0].children[k] ;

			fontCssChang(params.treeName, familyNode, TREECOLOR, findType) ;
		}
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
		//색변경
  		//treeObj.setting.view.fontCss["color"] = TREECOLOR ;
		//treeObj.updateNode(nodeList[findIndx]);
  		//treeObj.setting.view.fontCss["color"] = "" ;

		fontCssChang(treeName, nodeList[findIndx], TREECOLOR) ;
	}
}
//Find Node
function findTreeNodeEq(params) {
	if(params.retrieveYn != undefined) {
		retrieveYn = params.retrieveYn ;
	}
	treeObj = $.fn.zTree.getZTreeObj(params.treeName);
	var nodeList = treeObj.getNodeByParam("code", params.findTreeName);
	treeObj.selectNode(nodeList);

	return nodeList ;
}

//트리 색 변경
function fontCssChang(sTreeName, aNode, sColor) {
	treeObj = $.fn.zTree.getZTreeObj(sTreeName);
	treeObj.setting.view.fontCss["color"] = sColor ;
	treeObj.updateNode(aNode);
  	treeObj.setting.view.fontCss["color"] = "" ;
}
//onRightClick(우클릭)시 ContextMenu 보이기
function showContextMenu(x, y) {

	if((treeName == "prcsTree" || treeName == "tpTree" || treeName == "locTree" ) && eqCls == "EQ") {		//공정 트리일 경우만 My 설비 추가 가능
		if( myPrcsYn == "Y") {							//기존에 My설비 등록되어 있을 경우(My설비 삭제)
	    	$("#myPrcsSave").text("My설비 해제");
		} else {										//기존에 My설비 등록되어 안되어 있었을 경우(My설비 추가)
	    	$("#myPrcsSave").text("My설비 추가");
		}

		$("#treeContextMenu").show();
	    $("#treeContextMenu").css({"top": y + "px", "left": x + "px"}).show();
	    $("body").on("mousedown", onBodyMouseDown);
	}

	if((treeName == "prcsPopTree" || treeName == "tpPopTree" || treeName == "locPopTree") && eqCls == "EQ") {		//공정 트리일 경우만 My 설비 추가 가능
		if( myPrcsYn == "Y") {							//기존에 My설비 등록되어 있을 경우(My설비 삭제)
	    	$("#myPrcsSave").text("My설비 해제");
		} else {										//기존에 My설비 등록되어 안되어 있었을 경우(My설비 추가)
	    	$("#myPrcsSave").text("My설비 추가");
		}

		$("#treeContextMenu").show();
	    $("#treeContextMenu").css({"top": y-10 + "px", "left": x-188 + "px"}).show();
	    $("body").on("mousedown", onBodyMouseDown);
	}

	if(treeName == "myTree") {		//공정 트리일 경우만 My 설비 추가 가능
		if( myPrcsYn == "Y") {							//기존에 My설비 등록되어 있을 경우(My설비 삭제)
	    	$("#myPrcsSave").text("My설비 해제");
			$("#treeContextMenu").show();
		    $("#treeContextMenu").css({"top": y + "px", "left": x + "px"}).show();
		    $("body").on("mousedown", onBodyMouseDown);
		}
	}
}

//onRightClick(우클릭)시 ContextMenu 숨기기
function hideContextMenu() {
    $("#treeContextMenu").hide();
    $("body").off("mousedown", onBodyMouseDown);
}

//contextMenu click Event
function onBodyMouseDown(event) {
    if (!(event.target.id == "treeContextMenu" || $(event.target).parents("#treeContextMenu").length > 0)) {
        hideContextMenu();
    }
}
//contextMenu click 저장 Event
function myPrcsSave(){
	var ds_MyPrcs = new DataSet(["userId", "eqNo"]);		//추가 삭제를 위한 임시 데이타셋
	ds_MyPrcs.clear() ;
	var addRow = gf_DataSetAddRow(ds_MyPrcs) ;
	ds_MyPrcs.set(addRow, "userId", gv_userId);				//사용자 ID
	ds_MyPrcs.set(addRow, "eqNo", myEqNo);					//설비코드

	if( myPrcsYn == "Y") {							//기존에 즐겨찾기 등록되어 있을 경우(My 설비 삭제)
		ds_MyPrcs.setStatus(0, "DELETE") ;
	} else {										//기존에 즐겨찾기 등록되어 안되어 있었을 경우(My 설비 추가)
		ds_MyPrcs.setStatus(0, "INSERT") ;
	}
    var params = {
        userId: gv_userId,
        eqNo: myEqNo
    };
	dataSets = {ds_MyPrcs : ds_MyPrcs.getAllData("U")};
	gf_Transaction("SAVE_MY_PRCS", "/myprcs/saveMyPrcs.xpl", params, dataSets, function (strSvcId, resultData) {
        if (!gf_ChkTransaction(strSvcId, resultData, true)) {
            return;
        }
        switch (strSvcId) {
            case "SAVE_MY_PRCS" :
				gf_Transaction("RETRIEVE_MY_PRCS", "/myprcs/retrieveEQ0101P.xpl", params, dataSets, function (strSvcId, resultData) {
			        if (!gf_ChkTransaction(strSvcId, resultData, true)) {
			            return;
			        }
			        switch (strSvcId) {
			            case "RETRIEVE_MY_PRCS" :
			            	parent.gds_MyPrcs.setAllData(resultData.ds_EQ0101P);
							hideContextMenu();
			            	if( myPrcsYn == "Y") {
			            	//공통코드 캐쉬에 값 넣어주기 해제하고 다시 우클릭시 추가로 보여줘야함
			            		gf_ToastMsg('My설비 해제 완료', 'danger', 'N') ;
			            	} else {
			            	//공통코드 캐쉬에 값 넣어주기 추가하고 다시 우클릭시 해제로 보여줘야함
			            		gf_ToastMsg('My설비 추가 완료', 'primary', 'N') ;
			            	}
							var treeId = ['myTree'];
							var treeDataset = [ds_MyTree];

							var treeParams = {treeIdArr : treeId
	            		    				, dataSetArr: treeDataset
	                						, oldNode : null
	                						, listDataSet : paramListDataSet
	                						, funcName : paramFuncName
	                						, root : ""
	               			}
							cf_treeRender(treeParams);

			                break;
			            default :
			                break;
			        }
    			}, false);
            default :
                break;
        }
    }, false);
};

function cf_treeExpand(treeName) {
	if ($("#treeExpand").text() == '펼치기') {
		$("#treeExpand").text('접기') ;
		treeObj = $.fn.zTree.getZTreeObj(treeName);
		rootNode = treeObj.getNodeByParam("level", 0, null);
		treeObj.expandAll(true);
	} else if ($("#treeExpand").text() == '접기') {
		$("#treeExpand").text('펼치기') ;
		treeObj = $.fn.zTree.getZTreeObj(treeName);
		rootNode = treeObj.getNodeByParam("level", 2, null);
		treeObj.expandAll(false);
		treeObj.expandNode(rootNode, true, false, true);
	} else if ($("#treeExpand").find('svg').attr('class') == 'svg-inline--fa fa-plus-square fa-w-14') {
		$("#treeExpand").find('svg').attr('class','far fa-minus-square') ;
		treeObj = $.fn.zTree.getZTreeObj(treeName);
		rootNode = treeObj.getNodeByParam("level", 0, null);
		treeObj.expandAll(true);
	} else if ($("#treeExpand").find('svg').prevObject.children().attr('class') == 'far fa-plus-square') {
		$("#treeExpand").find('svg').prevObject.children().attr('class', 'far fa-minus-square') ;
		treeObj = $.fn.zTree.getZTreeObj(treeName);
		rootNode = treeObj.getNodeByParam("level", 0, null);
		treeObj.expandAll(true);

	} else if ($("#treeExpand").find('svg').prevObject.children().attr('class') == 'far fa-minus-square') {
		$("#treeExpand").find('svg').prevObject.children().attr('class', 'far fa-plus-square') ;
		treeObj = $.fn.zTree.getZTreeObj(treeName);
		rootNode = treeObj.getNodeByParam("level", 0, null);
		treeObj.expandAll(false);
		treeObj.expandNode(rootNode, true, false, true);

	} else {
		$("#treeExpand").find('svg').attr('class','far fa-plus-square') ;
		treeObj = $.fn.zTree.getZTreeObj(treeName);
		rootNode = treeObj.getNodeByParam("level", 0, null);
		treeObj.expandAll(false);
		treeObj.expandNode(rootNode, true, false, true);
	}
}

function f_EQ0201Move(treeId, treeNodes, targetNode, moveType) {
	var v_treeId ;
	var treeObj = $.fn.zTree.getZTreeObj(treeId);
	var findCode ;
	var changeCode ;

//	if(!gf_ConfirmMsg("분류를 이동 하시겠습니까 ?" + "  '예' 클릭시 자동 저장 됩니다.")){
//		return false;
//	}

	gf_DataSetInsRow(ds_EQ0201Move) ;
	if(moveType == 'prev' || moveType == 'next') {
		ds_EQ0201Move.set(0, "clsCd", treeNodes[0].code);
		ds_EQ0201Move.set(0, "prntClsCd", targetNode.hgrCommCd);
		ds_EQ0201Move.set(0, "revNo", gv_revNo);
		findCode = treeNodes[0].code ;
		changeCode = targetNode.hgrCommCd ;
	} else if(moveType == 'inner') {
		ds_EQ0201Move.set(0, "clsCd", treeNodes[0].code);
		ds_EQ0201Move.set(0, "prntClsCd", targetNode.code);
		ds_EQ0201Move.set(0, "revNo", gv_revNo);
		findCode = treeNodes[0].code ;
		changeCode = targetNode.code ;
	}

//	if (treeId == 'prcsTree') {
//		gf_SetCommCds("EQ_PRCS_M", ds_PrcsTree, "code", findCode, "hgrCommCd", changeCode) ;
//	} else if (treeId == 'tpTree') {
//		gf_SetCommCds("EQ_TP_M", ds_TpTree, "code", findCode, "hgrCommCd", changeCode) ;
//	} else if (treeId == 'locTree') {
//		gf_SetCommCds("EQ_LOC_M", ds_LocTree, "code", findCode, "hgrCommCd", changeCode) ;
//	}

	var params = {

	};
	var dataSets = {
			ds_EQ0201Move : ds_EQ0201Move.getAllData("U")
	};

	gf_Transaction("SAVE_EQ_TREE", "/pw/eq/saveEQ0201Move.xpl", params, dataSets, function (strSvcId, resultData) {

       //transaction determines whether the normal processing.
        if (!gf_ChkTransaction(strSvcId, resultData, true)) {
            return;
        }
        switch (strSvcId) {
            case "SAVE_EQ_TREE" :
				parent.f_GetTreeData() ;
                break;
            default :
                break;
        }

    }, false);


	return true;

}

function f_EQ0401Move(treeId, treeNodes, targetNode, moveType) {
	var v_treeId ;
	var treeObj = $.fn.zTree.getZTreeObj(treeId);
	var findData = ds_EQ0401Move.find("clsCd", treeNodes[0].code);

	if ( ds_EQ0401Move.size() <= 0 ){
		revVer = gf_GetDBSequence("SQEQ_VER_01");
	}

	// 기존 데이터가 없을 경우 신규로 row추가해서 등록 데이터 있을경우는 기존데이터 수정
	if ( findData == -1 ) {
		gf_DataSetAddRow(ds_EQ0401Move) ;

		ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "revNo", gv_revNo);                            //REVISION NO
		ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "revVer", revVer);                             //REVISION Ver.

		if(moveType == 'prev' || moveType == 'next') {
			ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "clsCd", treeNodes[0].code);               //자신코드
			ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "oldPrntClsCd", treeNodes[0].hgrCommCd);   //기존상위코드
			ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "prntClsCd", targetNode.hgrCommCd);        //타켓상위코드
			ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "eqDiv", treeNodes[0].refCd3);             //설비분류

			if(treeName == 'prcsTree'){
				ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "eqCls", "EQ_PRCS");
			}else if(treeName == 'tpTree'){
				ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "eqCls", "EQ_TP");
			}else if(treeName == 'locTree'){
				ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "eqCls", "EQ_LOC");
			}
		} else if(moveType == 'inner') {
			ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "clsCd", treeNodes[0].code);               //자신코드
			ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "oldPrntClsCd", treeNodes[0].hgrCommCd);   //기존상위코드
			ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "prntClsCd", targetNode.code);             //타켓상위코드
			ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "eqDiv", treeNodes[0].refCd3);             //설비분류

			if(treeName == 'prcsTree'){
				ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "eqCls", "EQ_PRCS");
			}else if(treeName == 'tpTree'){
				ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "eqCls", "EQ_TP");
			}else if(treeName == 'locTree'){
				ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "eqCls", "EQ_LOC");
			}
		}

		//기존이 설비 이동타켓이 설비가 아닐경우는 상위설비코드 !
		if ( treeNodes[0].refCd3 == 'EQ' && targetNode.refCd3 !='EQ' ) {
			ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "prntEqNo", "!");
		} else if( treeNodes[0].refCd3 == 'EQ' && targetNode.refCd3 =='EQ' ) {
			ds_EQ0401Move.set(ds_EQ0401Move.size() - 1, "prntEqNo", targetNode.code);
		}
	} else {
		ds_EQ0401Move.set(findData, "revNo", gv_revNo);                            //REVISION NO
		ds_EQ0401Move.set(findData, "revVer", revVer);                             //REVISION Ver.

		if(moveType == 'prev' || moveType == 'next') {
			ds_EQ0401Move.set(findData, "clsCd", treeNodes[0].code);               //자신코드
			ds_EQ0401Move.set(findData, "oldPrntClsCd", treeNodes[0].hgrCommCd);   //기존상위코드
			ds_EQ0401Move.set(findData, "prntClsCd", targetNode.hgrCommCd);        //타켓상위코드
			ds_EQ0401Move.set(findData, "eqDiv", treeNodes[0].refCd3);             //설비분류

			if(treeName == 'prcsTree'){
				ds_EQ0401Move.set(findData, "eqCls", "EQ_PRCS");
			}else if(treeName == 'tpTree'){
				ds_EQ0401Move.set(findData, "eqCls", "EQ_TP");
			}else if(treeName == 'locTree'){
				ds_EQ0401Move.set(findData, "eqCls", "EQ_LOC");
			}
		} else if(moveType == 'inner') {
			ds_EQ0401Move.set(findData, "clsCd", treeNodes[0].code);               //자신코드
			ds_EQ0401Move.set(findData, "oldPrntClsCd", treeNodes[0].hgrCommCd);   //기존상위코드
			ds_EQ0401Move.set(findData, "prntClsCd", targetNode.code);             //타켓상위코드
			ds_EQ0401Move.set(findData, "eqDiv", treeNodes[0].refCd3);             //설비분류

			if(treeName == 'prcsTree'){
				ds_EQ0401Move.set(findData, "eqCls", "EQ_PRCS");
			}else if(treeName == 'tpTree'){
				ds_EQ0401Move.set(findData, "eqCls", "EQ_TP");
			}else if(treeName == 'locTree'){
				ds_EQ0401Move.set(findData, "eqCls", "EQ_LOC");
			}
		}

		//기존이 설비 이동타켓이 설비가 아닐경우는 상위설비코드 !
		if ( treeNodes[0].refCd3 == 'EQ' && targetNode.refCd3 !='EQ' ) {
			ds_EQ0401Move.set(findData, "prntEqNo", "!");
		} else if( treeNodes[0].refCd3 == 'EQ' && targetNode.refCd3 =='EQ' ) {
			ds_EQ0401Move.set(findData, "prntEqNo", targetNode.code);
		}

	}

	return true;

}