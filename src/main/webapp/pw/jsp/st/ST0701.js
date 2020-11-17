/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_ST0701List = new DataSet(["eqNo","eqNm","total","modified","rupture","damaged","jam","decay","pollution","outleak",
	"lowwater","iwan","noise","heated","inleak","lack","rooted","wear","vibration","notwork","overcurrent","overload",
	"imbalance","disconnected","lcontact","forder","cut","malfunction","freeze","gconnection","losecontrol","etc","eqNo"]);

var ds_ST0701PrcsList = new DataSet(["eqNo","eqNm","total","modified","rupture","damaged","jam","decay","pollution","outleak",
	"lowwater","iwan","noise","heated","inleak","lack","rooted","wear","vibration","notwork","overcurrent","overload",
	"imbalance","disconnected","lcontact","forder","cut","malfunction","freeze","gconnection","losecontrol","etc","eqNo"]);
var ds_ST0701TpList = new DataSet(["eqNo","eqNm","total","modified","rupture","damaged","jam","decay","pollution","outleak",
	"lowwater","iwan","noise","heated","inleak","lack","rooted","wear","vibration","notwork","overcurrent","overload",
	"imbalance","disconnected","lcontact","forder","cut","malfunction","freeze","gconnection","losecontrol","etc","eqNo"]);
var ds_ST0701LocList = new DataSet(["eqNo","eqNm","total","modified","rupture","damaged","jam","decay","pollution","outleak",
	"lowwater","iwan","noise","heated","inleak","lack","rooted","wear","vibration","notwork","overcurrent","overload",
	"imbalance","disconnected","lcontact","forder","cut","malfunction","freeze","gconnection","losecontrol","etc","eqNo"]);
var ds_ST0701MyList = new DataSet(["eqNo","eqNm","total","modified","rupture","damaged","jam","decay","pollution","outleak",
	"lowwater","iwan","noise","heated","inleak","lack","rooted","wear","vibration","notwork","overcurrent","overload",
	"imbalance","disconnected","lcontact","forder","cut","malfunction","freeze","gconnection","losecontrol","etc","eqNo"]);

var ds_ST0701SubList = new DataSet(["reqNo", "reqNm", "woReqSts", "eqNo", "eqNm","reqYmd","reqOrgNm","reqUserNm","planOrgNm","reqStartYmd","reqEndYmd","woNo","symptmNm","eqNo"]);

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;

var CdRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var CdRowNumMy = -1 ;
var eqClsDiv = "EQ_PRCS";	// 화면 시작 시 먼저 열리는 탭 종류
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수

var symptmCd = "";

var newDate = new Date();
var picker = new ax5.ui.picker();

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/
$(function() {
//	st0701List.bind("contextmenu", function (e, grid) {

	cf_InitParam();
	cf_SetComponents();
	cf_SetEventListener();
	cf_SetBinding();
	cf_InitForm();
	fn_MlangSet();
	gf_PostSetInit();
});

/**
* @class Parameter Init
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Init
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{
	//Eq list Grid
	st0701List = new ax5.ui.grid({
        target: $('#st0701List'),
        columns: [
        	{key: "eqNo", label: "설비번호", width: 100, align: "center"},
        	{key: "eqNm", label: "설비명", width: 150, align: "center"},
        	{key: "total", label: "계", width: 80, align: "center"},
        	{key: "modified", label: "변형", width: 80, align: "center"},
        	{key: "rupture", label: "파열", width: 80, align: "center"},
        	{key: "damaged", label: "소손", width: 80, align: "center"},
        	{key: "jam", label: "막힘", width: 80, align: "center"},
        	{key: "decay", label: "부식", width: 80, align: "center"},
        	{key: "pollution", label: "오염", width: 80, align: "center"},
        	{key: "outleak", label: "외부누설", width: 80, align: "center"},
        	{key: "lowwater", label: "저수위", width: 80, align: "center"},
        	{key: "iwan", label: "이완", width: 80, align: "center"},
        	{key: "noise", label: "소음", width: 80, align: "center"},
        	{key: "heated", label: "과열", width: 80, align: "center"},
        	{key: "inleak", label: "내부누설", width: 80, align: "center"},
        	{key: "lack", label: "부족", width: 80, align: "center"},
        	{key: "rooted", label: "고착", width: 80, align: "center"},
        	{key: "wear", label: "마모", width: 80, align: "center"},
        	{key: "vibration", label: "진동이상", width: 80, align: "center"},
        	{key: "notwork", label: "부동작", width: 80, align: "center"},
        	{key: "overcurrent", label: "과전류", width: 80, align: "center"},
        	{key: "overload", label: "과부하", width: 80, align: "center"},
        	{key: "imbalance", label: "상저항불평형", width: 80, align: "center"},
        	{key: "disconnected", label: "단선", width: 80, align: "center"},
        	{key: "lcontact", label: "접촉불량", width: 80, align: "center"},
        	{key: "forder", label: "오지시", width: 80, align: "center"},
        	{key: "cut", label: "끊어짐", width: 80, align: "center"},
        	{key: "malfunction", label: "오동작", width: 80, align: "center"},
        	{key: "freeze", label: "동결", width: 80, align: "center"},
        	{key: "gconnection", label: "접지", width: 80, align: "center"},
        	{key: "losecontrol", label: "난조", width: 80, align: "center"},
        	{key: "etc", label: "기타", width: 80, align: "center"}
        ]
	});

	st0701List = eval(gf_EnvGrid(st0701List)) ;


//	$("#tabs").tabs({
//		active : 0
//	});

	st0701SubList = new ax5.ui.grid({
		target : $('#st0701SubList'),
		fixedWidth : false,
		columns : [ {key : "reqNo", label : "Req.No", width: 80, align : "center" },
                    {key : "reqNm", label : "요청명", width: 150, align : "center"},
                    {key : "woReqSts", label : "요청상태", width: 100, align : "center" },
                    {key : "eqNo", label : "설비번호", width: 100, align : "center" },
                    {key : "eqNm", label : "설비명", width: 180, align : "center" },
                    {key : "reqYmd", label : "요청일자", width: 100, align : "center"},
                    {key : "reqOrgNm", label : "요청부서", width: 130, align : "center"},
                    {key : "reqUserNm", label : "요청자", width: 100, align : "center"},
                    {key : "planOrgNm", label : "계획부서", width: 130, align : "center"},
                    {key : "reqStartYmd", label : "요청작업기간", width: 100, align : "center"},
                    {key : "reqEndYmd", label : "요청작업기간", width: 100, align : "center"},
                    {key : "woNo", label : "W/O No", width: 100, align : "center"},
                    {key : "symptmNm", label : "증상", width: 100, align : "center"}
         ]});

	st0701SubList = eval(gf_EnvGrid(st0701SubList));

	picker.bind({target: $('[data-ax5picker="basic"]'), direction: "top", content: {type: 'date'}}); // Multi date

	$("#treeTabs").tabs({
		active : 0
	});

}


/**
* @class When Form Onload - DataSet Binding
* @author pochul2423
* @since 2017-03-08
*
*
*
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid (the Menu) in the data set (Menu) to bind to.*/
	ds_ST0701List.bind(st0701List);
	ds_ST0701SubList.bind(st0701SubList);

}

/**
* @class When Form Onload - Element/Component Event Init.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_SetEventListener()
{
	// ContextMenu 생성 및 엑셀 제목
	gf_ContextMenu(st0701List, "설비리스트") ;

	// 점검항목작성 그리드 이벤트
	st0701List.setEvents({
	   body : {
			// Row 변경시 이벤트
			onRowChanged : function(obj) {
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
					} else if(eqClsDiv == "EQ_MY") {
						if(CdRowNumMy > -1) {
							obj.dindex = CdRowNumMy ;
						}
					}
				}
				CdRowNum = obj.dindex ;
				parent.gv_eqNo = obj.list[obj.dindex].eqNo ;	//전역변수에 설비번호 넣기
				if(eqClsDiv == "EQ_PRCS") {
					CdRowNumPrcs = CdRowNum ;
				} else if(eqClsDiv == "EQ_TP") {
					CdRowNumTp = CdRowNum ;
				} else if(eqClsDiv == "EQ_LOC") {
					CdRowNumLoc = CdRowNum ;
				} else if(eqClsDiv == "EQ_MY") {
					CdRowNumMy = CdRowNum ;
				}

			},
	    	onClick: function(obj){
                colIndex = obj.colIndex ;
                rowIndex = obj.dindex ;
             },
             onDblClick : function(obj){
            	 symptmCd = '';
            	 if (obj.item.total !== 0) {

            		 if(obj.colIndex == 3) {
            			 symptmCd = 'S010';
            		 } else if(obj.colIndex == 4) {
            			 symptmCd = 'S020';
            		 } else if(obj.colIndex == 5) {
            			 symptmCd = 'S030';
            		 } else if(obj.colIndex == 6) {
            			 symptmCd = 'S040';
            		 } else if(obj.colIndex == 7) {
            			 symptmCd = 'S050';
            		 } else if(obj.colIndex == 8) {
            			 symptmCd = 'S060';
            		 } else if(obj.colIndex == 9) {
            			 symptmCd = 'S070';
            		 } else if(obj.colIndex == 10) {
            			 symptmCd = 'S080';
            		 } else if(obj.colIndex == 11) {
            			 symptmCd = 'S090';
            		 } else if(obj.colIndex == 12) {
            			 symptmCd = 'S100';
            		 } else if(obj.colIndex == 13) {
            			 symptmCd = 'S110';
            		 } else if(obj.colIndex == 14) {
            			 symptmCd = 'S120';
            		 } else if(obj.colIndex == 15) {
            			 symptmCd = 'S130';
            		 } else if(obj.colIndex == 16) {
            			 symptmCd = 'S140';
            		 } else if(obj.colIndex == 17) {
            			 symptmCd = 'S150';
            		 } else if(obj.colIndex == 18) {
            			 symptmCd = 'S160';
            		 } else if(obj.colIndex == 19) {
            			 symptmCd = 'S170';
            		 } else if(obj.colIndex == 20) {
            			 symptmCd = 'S180';
            		 } else if(obj.colIndex == 21) {
            			 symptmCd = 'S190';
            		 } else if(obj.colIndex == 22) {
            			 symptmCd = 'S200';
            		 } else if(obj.colIndex == 23) {
            			 symptmCd = 'S210';
            		 } else if(obj.colIndex == 24) {
            			 symptmCd = 'S220';
            		 } else if(obj.colIndex == 25) {
            			 symptmCd = 'S230';
            		 } else if(obj.colIndex == 26) {
            			 symptmCd = 'S240';
            		 } else if(obj.colIndex == 27) {
            			 symptmCd = 'S250';
            		 } else if(obj.colIndex == 28) {
            			 symptmCd = 'S260';
            		 } else if(obj.colIndex == 29) {
            			 symptmCd = 'S270';
            		 } else if(obj.colIndex == 30) {
            			 symptmCd = 'S280';
            		 } else if(obj.colIndex == 31) {
            			 symptmCd = 'S999';
            		 }

                     var params = {
                    		revNo      : gv_revNo,
                     	    fStartDate : $("#fStartDate").val(),
                     	    fEndDate   : $("#fEndDate").val(),
                     	    fEqNo      : obj.item.eqNo,
                     	    fReqOrgCd  : $('#fReqOrgCd').val(),
                     	    fPlanOrgCd : $('#fPlanOrgCd').val(),
                     	    symptmCd   : symptmCd
                         };

                     gf_Transaction("RETRIEVE_ST0701_LIST_SUB", "/pw/st/retrieveST0701SubList.xpl", params, {}, "f_Callback", true);
             	} else {
             		ds_ST0701SubList.clear();
             	}
         	 }
 	   }
	});

	$("#fReqOrgBtn").click(function(){
		var datas = {
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$('#fReqOrgCd').val(data["orgCd"]);
			$('#fReqOrgNm').val(data["orgNm"]);
		});

	});
	$("#fPlanOrgBtn").click(function(){
		var datas = {
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$('#fPlanOrgCd').val(data["orgCd"]);
			$('#fPlanOrgNm').val(data["orgNm"]);
		});
	});

	/* The text inside the search box form and pressed the Enter key to execute the search. */
	$("#searchForm").on("submit",function(){
		return false;
	}).delegate("input", "keypress", function(e){
        code = e.keyCode ? e.keyCode : e.which;
        if(code.toString() == 13)
    		$("#st0701Retrieve").trigger("click");
	});

	/* Menu to be viewed. */
	$("#st0701Retrieve").click(function(){
		cf_RetrieveST0701List();
	});

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});

	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		st0701List.repaint();
		st0701SubList.repaint();
	});


	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		st0701List.repaint();
		st0701SubList.repaint();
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

	//Tab 이동시 클릭 이벤트
	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {		//공정 Tree
			eqClsDiv = "EQ_PRCS";
			ds_ST0701List.setAllData(ds_ST0701PrcsList.getAllData());
			ds_ST0701List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_ST0701List.setAllData(ds_ST0701TpList.getAllData());
			ds_ST0701List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_ST0701List.setAllData(ds_ST0701LocList.getAllData());
			ds_ST0701List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_ST0701List.setAllData(ds_ST0701MyList.getAllData());
			ds_ST0701List.setPosition(CdRowNumMy);
			treeName = 'myTree' ;
		}
		oldFindTreeName = "" ;
	    nodeList = null ;

	});


}

/**
* @class When Form Onload - Form Init
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
	var date1 = new Date();
	date1.setDate(date1.getDate() - 30);

	$("#fStartDate").val(ax5.util.date(new Date(),{ add:{d:-30}, return:'yyyy-MM-dd'}));
	$("#fEndDate").val(ax5.util.date(new Date(),{ return:'yyyy-MM-dd'}));

	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	cf_RetrieveST0701Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveST0701Tree(){
	ds_ST0701List.clear();
	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_ST0701List
	                , funcName : cf_RetrieveST0701List
	                , root : ""
	                  }
	cf_treeRender(treeParams);

	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_ST0701List
	                , funcName : cf_RetrieveST0701List
	                , root : ""
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);
}


/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveST0701List(){

	if (clsCd == 'N') return ;

	if(clsCd == '' && clsCdOne == '') {
		ds_ST0701List.clearData();
		return false;
	}

	var filterEqSts = gf_MultiSelectParam($("#filterEqStsS").val());

	var params = {
			revNo: gv_revNo,
			eqNo : clsCd,
			eqClsDiv : eqClsDiv,
			clsCdOne : clsCdOne,				//Tree 클릭했을떄의 설비번호
			userId : gv_userId,
			fReqOrgCd : $('#fReqOrgCd').val(),
			fPlanOrgCd : $('#fPlanOrgCd').val(),
			fStartDate : $('#fStartDate').val(),
			fEndDate : $('#fEndDate').val(),
			filterEqSts :filterEqSts
	};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_ST0701_LIST", "/pw/st/retrieveST0701List.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_ST0701_LIST" :
	  		ds_ST0701SubList.clear();
	  		ds_ST0701List.setAllData(resultData.ds_ST0701List);
	  		if(eqClsDiv == "EQ_PRCS") {
	  			ds_ST0701PrcsList.setAllData(resultData.ds_ST0701List);
	  		} else if(eqClsDiv == "EQ_TP") {
	  			ds_ST0701TpList.setAllData(resultData.ds_ST0701List);
	  		} else if(eqClsDiv == "EQ_LOC") {
	  			ds_ST0701LocList.setAllData(resultData.ds_ST0701List);
	  		} else if(eqClsDiv == "EQ_MY") {
	  			ds_ST0701MyList.setAllData(resultData.ds_ST0701List);
	  		}
	  		gf_SetSort(st0701List) ;
	  		if (ds_ST0701List.size() > 0) {
	  			ds_ST0701List.setPosition(0);
	        }
			break;
	  	case "RETRIEVE_ST0701_LIST_SUB" :
	  		ds_ST0701SubList.setAllData(resultData.ds_ST0701SubList);
	  		break;
	  	default :
	  		break;
	  }
}

/**
* @class Close Check
* @author sj.lee
* @since 2013-12-26
* @version 1.0
*/
function cf_IsClosed(){
    if(ds_ST0701List.isUpdate()){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}