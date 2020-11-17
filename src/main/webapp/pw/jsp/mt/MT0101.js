/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author pochul2423
* @since 2019-07-18
* @version 1.0
*/

/*Menu Dataset */
var ds_MT0101List = new DataSet([ "pmNo", "pmNm", "eqNo", "eqNm", "pmTp", "cycleDesc", "cycleCd", "cycleTp", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "actYn", "eqNo", "calCd", "woGrd", "priorCd", "workCndtCd", "workCndtHour", "useAmt", "unitCd", "unitNm", "grpYn", "dayWeek", "workDesc"]);
var ds_MT0101PrcsList = new DataSet([ "pmNo", "pmNm", "eqNo", "eqNm", "pmTp", "cycleDesc", "cycleCd", "cycleTp", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "actYn", "eqNo", "calCd", "woGrd", "priorCd", "workCndtCd", "workCndtHour", "useAmt", "unitCd", "unitNm", "grpYn", "dayWeek", "workDesc"]);
var ds_MT0101TpList = new DataSet([ "pmNo", "pmNm", "eqNo", "eqNm", "pmTp", "cycleDesc", "cycleCd", "cycleTp", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "actYn", "eqNo", "calCd", "woGrd", "priorCd", "workCndtCd", "workCndtHour", "useAmt", "unitCd", "unitNm", "grpYn", "dayWeek", "workDesc"]);
var ds_MT0101LocList = new DataSet([ "pmNo", "pmNm", "eqNo", "eqNm", "pmTp", "cycleDesc", "cycleCd", "cycleTp", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "actYn", "eqNo", "calCd", "woGrd", "priorCd", "workCndtCd", "workCndtHour", "useAmt", "unitCd", "unitNm", "grpYn", "dayWeek", "workDesc"]);
var ds_MT0101MyList = new DataSet([ "pmNo", "pmNm", "eqNo", "eqNm", "pmTp", "cycleDesc", "cycleCd", "cycleTp", "planOrgCd", "planOrgCdDesc", "pmHour", "prevPmYmd", "lastPmYmd", "cmmnt", "actYn", "eqNo", "calCd", "woGrd", "priorCd", "workCndtCd", "workCndtHour", "useAmt", "unitCd", "unitNm", "grpYn", "dayWeek", "workDesc"]);

var ds_MT0101SubJobList = new DataSet([ "seqNo", "workNm", "cmmnt", "pmJobNo", "pmNo"]);
var ds_MT0101SubCraftList = new DataSet([ "seqNo", "occptCd", "workHour", "pmOccptNo", "pmNo", "workUserId", "workUserNm", "userCost"]);
var ds_MT0101SubPartsList = new DataSet([ "partCd", "useQty", "pmPartNo", "unitCd", "partNm", "pmNo", "unitCost", "seqNo", "amount"]);
var ds_MT0101Sub01List = new DataSet([ "planStartYmd", "planEndYmd", "woNo", "woNm", "woSts", "woStsDesc", "startYmd", "endYmd"]);

var fds_CycleTp = new DataSet(["code", "value"]);   //주기유형-검색
var fds_WoGrd = new DataSet(["code", "value"]);   //작업중요도-검색

var ds_PriorCd = new DataSet(["code", "value"]);   //우선순위
var ds_WoGrd = new DataSet(["code", "value"]);   //작업중요도
var ds_PmTp = new DataSet(["code", "value"]);   //PM구분
var ds_CycleTp = new DataSet(["code", "value"]);   //주기유형
var ds_WorkCndtCd = new DataSet(["code", "value"]);   //작업조건
var ds_Craft = new DataSet(["code", "value"]);   //직종
var ds_DayWeek = new DataSet(["code", "value"]);   //요일

var ds_CalenderCd = new DataSet(["code", "value"]); //캘린더

var ds_PrcsTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_TpTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_LocTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])
var ds_MyTree = new DataSet(["code", "hgrCommCd", "value", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);		//new DataSet(["clsCd", "prntClsCd", "clsNm", "orgnClsNm", "eqCls"])

var gv_chkNo = "";
var newDate = new Date();

var tmpPmno;
/*Selector box to be used for grid system list, a list of Local */
var v_SysSelect;
var v_LoclSelect;
var rowIndex = 0, colIndex = 0;

var CdRowNum = 0 ;
var CdRowNumPrcs = -1 ;
var CdRowNumTp = -1 ;
var CdRowNumLoc = -1 ;
var CdRowNumMy = -1 ;
var eqClsDiv = "EQ_PRCS";
var treeName = "prcsTree" ;
var oldFindTreeName = "";		//트리서치 Text를 비교하기 위한 변수


/**
 * @class After completion of the loading screen, perform the initial work
 *        required. 1. Parameter Init 2. Component Init 3. Event Listener Init
 *        4. Program Inside Form Object Init 5. MultiLanguage
 * @author jason Park
 * @since 2017-02-27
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
 * @class Parameter Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitParam() {
//    cf_RetrieveEquipTree();
}

/**
 * @class When Form Onload - Component Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_SetComponents() {
	//점검마스터 작성
	mt0101List = new ax5.ui.grid({
		target : $('#mt0101List'),
		fixedWidth: false,
		columns : [ {key : "pmNo", label : "PM No", width: 80, align : "center" },
		            {key : "pmNm", label : "정비명", width: 180, align : "left", editor: {type: "text"}},
		            {key : "eqNo", label : "설비번호", width: 90, align : "center" },
		            {key : "eqNm", label : "설비명", width: 180, align : "left" },
		            {key : "pmTp", label : "PM구분", width: 70, align : "center", editor: { type:"select"},
		            	config: {
		                    columnKeys: {
		                    optionValue: "code",
		                    optionText: "value"
		                },
		                options: ds_PmTp}
		            },
		            {key : "cycleDesc", label : "주기", width: 110, align : "center"},
		            {key : "planOrgCdDesc", label : "계획부서", width: 110, align : "center"},
		            {key : "pmHour", label : "정비시간", width: 80, align : "right"},
		            {key : "prevPmYmd", label : "PM예정일자", width: 90, align : "cneter"},
		            {key : "lastPmYmd", label : "최근PM일", width: 90, align : "center"},
		            {key : "cmmnt", label : "비고", width: 220, align : "left"},
		            {key : "actYn", label : "점비시행", width: 70, align : "center"}
		          ]});
	mt0101List = eval(gf_EnvGrid(mt0101List)) ;

	//점비마스터작성 조회 - 작업
	mt0101SubJobList = new ax5.ui.grid({
		target : $('#mt0101SubJobList'),
		fixedWidth: false,
		columns : [ {key : "seqNo", label : "순번", width: 55, align : "center", editor: {type: "text"}},
		            {key : "workNm", label : "작업", width: 600, align : "left", editor: {type: "text"}},
		            {key : "cmmnt", label : "비고", width: 300, align : "left", editor: {type: "text"}}
		          ]});
	mt0101SubJobList = eval(gf_EnvGrid(mt0101SubJobList)) ;

	//점비마스터작성 조회 - 인력

	mt0101SubCraftList = new ax5.ui.grid({
		target : $('#mt0101SubCraftList'),
		fixedWidth: false,
		columns : [ {key : "seqNo", label : "순번", width: 50, align : "center", editor: {type: "text"}},
		            {key : "occptCd", label : "직종", width: 150, align : "left", editor: {type: "select"},
          	               config: {
                              columnKeys: {
                              optionValue: "code",
                              optionText: "value"
                           },
                           options: ds_Craft}
                    },
		            {key : "workHour", label : "작업시간", width: 70, align : "left", editor: {type: "text"}}
		          ]});
	mt0101SubCraftList = eval(gf_EnvGrid(mt0101SubCraftList)) ;

	//점비마스터작성 조회 - 자재
	mt0101SubPartsList = new ax5.ui.grid({
		target : $('#mt0101SubPartsList'),
		fixedWidth: false,
		columns : [ {key : "partCd", label : "자재번호", width: 100, align : "center" },
		            {key : "partNm", label : "자재", width: 300, align : "left" },
		            {key : "unitCd", label : "단위", width: 130, align : "left"},
		            {key : "useQty", label : "수량", width: 100, align : "left"}
		          ]});
	mt0101SubPartsList = eval(gf_EnvGrid(mt0101SubPartsList)) ;

	//점검일정
	mt0101Sub01List = new ax5.ui.grid({
		target : $('#mt0101Sub01List'),
		fixedWidth: false,
		columns : [ {key : "planStartYmd", label : "계획시작일자", width: 100, align : "center" },
		            {key : "planEndYmd", label : "계획종료일자", width: 100, align : "center"},
		            {key : "woNo", label : "W/O no", width: 100, align : "center"},
		            {key : "woNm", label : "작업명", width: 150, align : "center"},
		            {key : "woStsDesc", label : "작업상태", width: 100, align : "center"},
		            {key : "startYmd", label : "시작일자", width: 100, align : "center"},
		            {key : "endYmd", label : "종료일자", width: 100, align : "center"}
		          ]});
	mt0101Sub01List = eval(gf_EnvGrid(mt0101Sub01List)) ;

	$("#lastPmYmd").ax5picker({direction: "bottom", content: {type: 'date'}});
	$("#prevPmYmd").ax5picker({direction: "bottom", content: {type: 'date'}});

	$("#tabs").tabs({
		active : 0
	});

	$("#treeTabs").tabs({
		active : 0
	});

}

/**
 * @class When Form Onload - DataSet Binding
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetBinding() {

	ds_MT0101List.bind(mt0101List);

	ds_MT0101SubJobList.bind(mt0101SubJobList);
	ds_MT0101SubCraftList.bind(mt0101SubCraftList);
	ds_MT0101SubPartsList.bind(mt0101SubPartsList);

	ds_MT0101Sub01List.bind(mt0101Sub01List);

	//상세화면
	ds_MT0101List.bind($("#mt0101Form")[0]);
	ds_MT0101List.bind($("#mt0101FormTab")[0]);

	fds_CycleTp.bind($("#fcycleTp")[0], {val: "code", text: "value"});
	ds_CycleTp.bind($("#cycleTp")[0], {val: "code", text: "value"});

	fds_WoGrd.bind($("#fwoGrd")[0], {val: "code", text: "value"});
	ds_WoGrd.bind($("#woGrd")[0], {val: "code", text: "value"});

	ds_WorkCndtCd.bind($("#workCndtCd")[0], {val: "code", text: "value"});
	ds_PriorCd.bind($("#priorCd")[0], {val: "code", text: "value"});

	ds_DayWeek.bind($("#dayWeek")[0], {val: "code", text: "value"});

	ds_CalenderCd.bind($("#calCd")[0], {val: "code", text: "value"});
}

/**
 * @class When Form Onload - Element/Component Event Init.
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function cf_SetEventListener() {
	
	$("#toggleBtn0,#toggleBtn1,#toggleBtn2").click(function(){
		if( $(this).attr("aria-expanded") == "true" ) {
			 $(this).find('svg').attr('class','svg-inline--fa fa-angle-down fa-w-10');
		}

		if( $(this).attr("aria-expanded") == "false" ) {
			$(this).find('svg').attr('class','svg-inline--fa fa-angle-up fa-w-10');
		}

	});

	$("#searchForm").on("submit", function() {
		return false;
	}).delegate("input", "keypress", function(e) {
		code = e.keyCode ? e.keyCode : e.which;
		if (code.toString() == 13)
			$("#formRetrieve").trigger("click");
	});

	//트리리스트 collapse
	$('#treeListId').on('show.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-right").addClass("fa fa-angle-left");
		$('#toggleId').attr("class", "col-lg-9");

		mt0101List.repaint();
	});


	$('#treeListId').on('hidden.bs.collapse', function () {
		$('#toggleBtn').removeClass("fa fa-angle-left").addClass("fa fa-angle-right");
		$('#toggleId').attr("class", "col-lg-12");

		mt0101List.repaint();
	});

	//점검항목작성 그리드 이벤트
	mt0101List.setEvents({
		body: {
			//Row 변경시 이벤트
			onRowChanged: function(obj){
			   if ( obj.dindex > -1) {
				  cf_RetrieveMT0101ListSubJob(obj.item.pmNo);
				  cf_RetrieveMT0101ListSubCraft(obj.item.pmNo);
				  cf_RetrieveMT0101ListSubParts(obj.item.pmNo);
			      cf_RetrieveMT0101ListSub2(obj.item.pmNo);
			      cf_pmTpCheck(obj.dindex);
			      tmpPmno = obj.item.pmNo;

			   }
		       //$("#mt0101CntJob2").text("[" + ds_MT0101SubJobList.size() + "]")
		       //$("#mt0101CntCraft2").text("[" + ds_MT0101SubCraftList.size() + "]")
		       //$("#mt0101CntParts2").text("[" + ds_MT0101SubPartsList.size() + "]")
		       //$("#mt0101Cnt3").text("[" + ds_MT0101Sub01List.size() + "]")
	    	},
	    	onClick: function(obj){
                colIndex = obj.colIndex ;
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
				if(eqClsDiv == "EQ_PRCS") {
					CdRowNumPrcs = CdRowNum ;
				} else if(eqClsDiv == "EQ_TP") {
					CdRowNumTp = CdRowNum ;
				} else if(eqClsDiv == "EQ_LOC") {
					CdRowNumLoc = CdRowNum ;
				} else if(eqClsDiv == "EQ_MY") {
					CdRowNumMy = CdRowNum ;
				}
                $("#stdNo").val("");   // 그리드 선택시 초기화 처리
                $("#stdNm").val("");   // 그리드 선택시 초기화 처리
             }
		}
	});
	
	//자재비 그리드 이벤트
	mt0101SubPartsList.setEvents({
		body: {
			onExtendClick : function(obj){
				 if(obj.key == "partCd") {	//설비 팝업
					 var datas = {
					  };
					  var newWin = gf_PostOpen("/pw/jsp/common/popup/materialPop.jsp", "materialPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
						  ds_MT0101SubPartsList.set(obj.dindex, "partCd", data.partCd);
						  ds_MT0101SubPartsList.set(obj.dindex, "partNm", data.partNm);
						  ds_MT0101SubPartsList.set(obj.dindex, "unitCd", data.unitCd);
						  ds_MT0101SubPartsList.set(obj.dindex, "unitCost", data.unitCost);
						  ds_MT0101SubPartsList.set(obj.dindex, "amount", ds_MT0101SubPartsList.getAllData()[obj.dindex].useQty * data.unitCost);
					  });
				  }
			},
			onDataChanged: function(obj){
				if(obj.key == "useQty" || obj.key == "unitCost") {
					ds_MT0101SubPartsList.set(obj.dindex, "amount", ds_MT0101SubPartsList.getAllData()[obj.dindex].useQty * ds_MT0101SubPartsList.getAllData()[obj.dindex].unitCost);
				}
			}
		}
	});

	//작업표준서 검색버튼
	$("#stdNoBtn").on("click",function(event){
		if(ds_MT0101List.size() === 0){
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
	        return false;
		}
		event.preventDefault();

		var position = ds_MT0101List.getPosition();
		var datas = {
			//eqNo : ds_MT0101List.get(position,"eqNo")
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/stdNoPop.jsp", "stdNoPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
			$("#stdNo").val(data["stdNo"]);
        	$("#stdNm").val(data["stdNm"]);
		});
	});

	$("#stdNo").on("keyup", function(){
        if ($("#stdNo").val() === "") {
            $("#stdNm").val("");
        }
	});

	//작업표준 적용버튼 이벤트
	$("#applyBtn").on("click", function(event){
		if(ds_MT0101List.size() === 0){
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
	        return false;
		}

		cf_ApplyStd();
	});

	//상세정보 설비 버튼 이벤트
	$("#eqNoBtn").on("click",function(event){
		if(ds_MT0101List.size() === 0){
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_MT0101List.getPosition();
		var datas = {
			eqNo : ds_MT0101List.get(position,"eqNo")
		  , revNo : gv_revNo
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			ds_MT0101List.set(position, "eqNo", data["eqNo"]);
        	ds_MT0101List.set(position, "eqNm", data["eqNm"]);
		});
	});

	$("#eqNo").on("keyup", function(){
        if ($("#eqNo").val() === "") {
            $("#eqNm").val("");
        }
	});


	//검색 부서 버튼이벤트
	$("#fplanOrgCdBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			orgCd : $("#fplanOrgCd").val(),
			orgNm : $("#fplanOrgCdDesc").val()
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#fplanOrgCd").val(data["orgCd"]);
        	$("#fplanOrgCdDesc").val(data["orgNm"]);
		});
	});

	//검색코드 keyup이벤트
	$("#fplanOrgCd").on("keyup", function(){
        if ($("#fplanOrgCd").val() === "") {
            $("#fplanOrgCdDesc").val("");
        }
	});

	$("#planOrgCdBtn").on("click",function(event){
		if(ds_MT0101List.size() === 0){
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
	        return false;
		}

		if(ds_MT0101List.size() === 0){
	        gf_AlertMsg("추가를 선택하여야합니다.");
	        return false;
		}

		var position = ds_MT0101List.getPosition();
		var datas = {
			orgCd : ds_MT0101List.get(position,"planOrgCd"),
			orgNm : ds_MT0101List.get(position,"planOrgCdDesc")
		};

		var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", "orgPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			ds_MT0101List.set(position, "planOrgCd", data["orgCd"]);
        	ds_MT0101List.set(position, "planOrgCdDesc", data["orgNm"]);
		});
	});

	$("#planOrgCd").on("keyup", function(){
        if ($("#planOrgCd").val() === "") {
            $("#planOrgCdDesc").val("");
        }
	});

	$("#feqNoBtn").on("click",function(event){
		event.preventDefault();
		var datas = {
			eqNo : $("#feqNo").val()
		  , revNo : gv_revNo
		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/equipNoPop.jsp", "equipNoPop", "toolbar=no,scrollbars=no,width=500,height=450", datas, false, true, function(data){
			$("#feqNo").val(data["eqNo"]);
        	$("#feqNoDesc").val(data["eqNm"]);
		});
	});

	$("#feqNo").on("keyup", function(){
        if ($("#feqNo").val() === "") {
            $("#feqNoDesc").val("");
        }
	});

	$("#unitCdBtn").on("click",function(event){
		if(ds_MT0101List.size() === 0){
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
	        return false;
		}

		event.preventDefault();

		var position = ds_MT0101List.getPosition();
		var datas = {

		};
		var newWin = gf_PostOpen("/pw/jsp/common/popup/unitCdPop.jsp", "unitCdPop", "toolbar=no,scrollbars=no,width=1000,height=660", datas, false, true, function(data){
			ds_MT0101List.set(position, "unitCd", data["unitCd"]);
        	ds_MT0101List.set(position, "unitNm", data["unitNm"]);
        	$("#unitCd").val(data["unitCd"]);
        	$("#unitNm").val(data["unitNm"]);
		});
	});

	$("#formRetrieve").click(function() {
		cf_RetrieveMT0101List();
	});
	/* Save WorkBaseList. */
	$("#formSave").click(function() {
		cf_Save();
	});

	$("#formPrint").click(function() {
		cf_MT0101Print();
	});

	//점검목록 버튼이벤트
	/* Add Row  */
	$("#addRowSave").click(function() {
		fv_GvSingleData = gf_GetDBSequence("SQMT_PMNO_01");

		var row = gf_DataSetAddRow(ds_MT0101List) ;

		ds_MT0101List.set(row, "pmNo", fv_GvSingleData);
		ds_MT0101List.set(row, "lastPmYmd", $.datepicker.formatDate("yy-mm-dd", new Date()) );  // 최근PM일자 오늘일짜로 세팅
		ds_MT0101List.set(row, "pmHour", "6" );  // 정비시간 6시간으로 세팅
		ds_MT0101List.set(row, "pmTp", "T" );  // TBM으로 기본세팅
		ds_MT0101List.set(row, "actYn", "Y" );  // 사용여부 사용으로 기본세팅
		ds_MT0101List.set(row, "grpYn", "Y" );  // Group에 Y로 세팅
		ds_MT0101List.set(row, "woGrd", "B");  //일반으로 세팅
		ds_MT0101List.set(row, "priorCd", "P02"); //우선순위 일반으로 세팅
		ds_MT0101List.set(row, "planOrgCd", gv_orgCd);     //계획부서 세팅
		ds_MT0101List.set(row, "planOrgCdDesc", gv_orgNm); //계획부서 세팅

		cf_pmTpCheck(row);
	});

	/* Delete Row  */
	$("#delRowSave").click(function() {
		gf_DataSetChkDel(ds_MT0101List);
	});
	/* Cancel  */
	$("#cancelBtnSave").click(function() {
		ds_MT0101List.reset();
		if (ds_MT0101List.size() > 0)
			ds_MT0101List.setPosition(0);
	});

	//점검항목 버튼이벤트
	/* Add Row  */
	$("#addRowSaveJob").click(function() {
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn0").attr("aria-expanded") == "false" ) {
				$("#toggleBtn0").trigger("click") ;
			}
			var rowlist = ds_MT0101List.getPosition();
			var row = gf_DataSetInsRow(ds_MT0101SubJobList) ;
			ds_MT0101SubJobList.set(row, "pmNo", ds_MT0101List.get(rowlist, "pmNo"));
			//ds_MT0101ListSub.set(row, "chkNo", gv_chkNo);
		}
	});

	/* Delete Row  */
	$("#delRowSaveJob").click(function() {
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			gf_DataSetChkDel(ds_MT0101SubJobList);
		}
	});

	/* Cancel  */
	$("#cancelBtnSaveJob").click(function() {
		ds_MT0101SubJobList.reset();
		if (ds_MT0101SubJobList.size() > 0)
			ds_MT0101SubJobList.setPosition(0);
	});

	//점검항목 버튼이벤트
	/* Add Row  */
	$("#addRowSaveCraft").click(function() {
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn1").attr("aria-expanded") == "false" ) {
				$("#toggleBtn1").trigger("click") ;
			}
			var rowlist = ds_MT0101List.getPosition();
			var row = gf_DataSetInsRow(ds_MT0101SubCraftList) ;
			ds_MT0101SubCraftList.set(row, "pmNo", ds_MT0101List.get(rowlist, "pmNo"));
			//ds_MT0101ListSub.set(row, "chkNo", gv_chkNo);
		}
	});

	/* Delete Row  */
	$("#delRowSaveCraft").click(function() {
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			gf_DataSetChkDel(ds_MT0101SubCraftList);
		}
	});

	/* Cancel  */
	$("#cancelBtnSaveCraft").click(function() {
		ds_MT0101SubCraftList.reset();
		if (ds_MT0101SubCraftList.size() > 0)
			ds_MT0101SubCraftList.setPosition(0);
	});
	
	/* Add Row  */
	$("#addRowSavePart").click(function() {
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			if( $("#toggleBtn2").attr("aria-expanded") == "false" ) {
				$("#toggleBtn2").trigger("click") ;
			}
			var rowlist = ds_MT0101List.getPosition();
			var row = gf_DataSetInsRow(ds_MT0101SubPartsList) ;
			ds_MT0101SubPartsList.set(row, "pmNo", ds_MT0101List.get(rowlist, "pmNo"));
		}
	});

	/* Delete Row  */
	$("#delRowSavePart").click(function() {
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			gf_DataSetChkDel(ds_MT0101SubPartsList);
		}
	});

	/* Cancel  */
	$("#cancelBtnSavePart").click(function() {
		ds_MT0101SubPartsList.reset();
		if (ds_MT0101SubPartsList.size() > 0)
			ds_MT0101SubPartsList.setPosition(0);
	});


	/* 자재비  */
	$("#materialAddRowSave").click(function(){
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			/*
			if( $("#toggleBtn2").attr("aria-expanded") == "false" ) {
				$("#toggleBtn2").trigger("click") ;
			}
			*/
			var row = gf_DataSetAddRow(ds_MT0101SubPartsList) ;
			ds_MT0101SubPartsList.set(row, "pmNo", ds_MT0101List.get(CdRowNum, "pmNo"));
			ds_MT0101SubPartsList.set(row, "useQty", 1);
		}
	});

	/* Delete Row Item. */
	$("#materialDelRowSave").click(function(){
		if (ds_MT0101List.size() === 0) {
			gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
			return false;
		}else{
			ds_MT0101SubPartsList.removeAtSelectedRows();
		}
	});
	/* Cancel Item. */
	$("#materialCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_MT0101SubPartsList) ;
	});



	//PM구분 버튼 이벤트
	$("input:radio[name=pmTp]").click(function(event) {
		var row = ds_MT0101List.getPosition();

		cf_pmTpCheck(row);
	});

	//엑셀 다운로드
	gf_ContextMenu(mt0101List, "점검마스터") ;
	//gf_ContextMenu(mt0101ListSubGrid, "점검항목") ;
	gf_ContextMenu(mt0101Sub01List, "점검일정") ;

	/*  Tree Expand */
	$("#treeExpand").click(function(){
		cf_treeExpand(treeName) ;
	});


	$(".nav-link").click(function(){
		if($(this).attr("href") == "#treeTabs-Prcs") {
			eqClsDiv = "EQ_PRCS";
			ds_MT0101List.setAllData(ds_MT0101PrcsList.getAllData());
			ds_MT0101List.setPosition(CdRowNumPrcs);
			treeName = 'prcsTree' ;
		} else if($(this).attr("href") == "#treeTabs-Tp") {
			eqClsDiv = "EQ_TP";
			ds_MT0101List.setAllData(ds_MT0101TpList.getAllData());
			ds_MT0101List.setPosition(CdRowNumTp);
			treeName = 'tpTree' ;
		} else if($(this).attr("href") == "#treeTabs-Loc") {
			eqClsDiv = "EQ_LOC";
			ds_MT0101List.setAllData(ds_MT0101LocList.getAllData());
			ds_MT0101List.setPosition(CdRowNumLoc);
			treeName = 'locTree' ;
		} else if($(this).attr("href") == "#treeTabs-My") {
			eqClsDiv = "EQ_MY";
			ds_MT0101List.setAllData(ds_MT0101MyList.getAllData());
			ds_MT0101List.setPosition(CdRowNumMy);
			treeName = 'myTree' ;
		}
		oldFindTreeName = "" ;
	    nodeList = null ;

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

}

/**
 * @class When Form Onload - Form Init
 * @author jason Park
 * @since 2017-02-27
 * @version 1.0
 */
function cf_InitForm() {
	var CONST_FILTER_FIRST_OPTION = {code: "", value: ""};
    var CONST_FILTER_EMPTY = {code: "", value: ""};

    gf_GetCommCds("PERIOD_TYPE", fds_CycleTp);

    gf_GetCommCds("PERIOD_TYPE", ds_CycleTp, function () {
    	ds_CycleTp.insert(0, CONST_FILTER_EMPTY);
    });

//    gf_GetCommCds("WO_GRD", fds_WoGrd, function () {
//    	fds_WoGrd.insert(0, CONST_FILTER_FIRST_OPTION);
//    });

    gf_GetCommCds("WO_GRD", ds_WoGrd, function () {
    	ds_WoGrd.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("WO_GRD", fds_WoGrd);

    gf_GetCommCds("PRIOR_CD", ds_PriorCd, function () {
    	ds_PriorCd.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("WORK_CNDT_CD", ds_WorkCndtCd, function () {
    	ds_WorkCndtCd.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("OCCPT_CD", ds_Craft, function () {
    	ds_Craft.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("PM_TP", ds_PmTp, function () {
    	ds_PmTp.insert(0, CONST_FILTER_EMPTY);
    });

    gf_GetCommCds("WEEK_CD", ds_DayWeek, function () {
    	ds_DayWeek.insert(0, CONST_FILTER_EMPTY);
    });

    ajax(CONST.CALENDER, {}, function (_data) {
        var _dataResult = _data["ds_Calender"];
        _dataResult.forEach(function (obj) {
        	ds_CalenderCd.add(obj);
        });
        ds_CalenderCd.setPosition(0);
    });

    ds_CalenderCd.insert(0, CONST_FILTER_EMPTY);

	$('#fwoGrd').multipleSelect({width: 200});
	$('#fcycleTp').multipleSelect({width: 200});

	$('#lastPmYmd').ax5picker("setValue", 0, newDate.format('YYYY-MM-DD'));

	$('a[href="#tabs-1"]').tab('show');
	$('#tabs-2').attr('class','tab-pane');
	$('#tabs-3').attr('class','tab-pane');

	//설비공정 Tree값	gf_GetCommCds("EQ_PRCS",  ds_PrcsTree);
	//설비종류 Tree값	gf_GetCommCds("EQ_TP",  ds_TpTree);
	//설비위치 Tree값	gf_GetCommCds("EQ_LOC",  ds_LocTree);
	ds_PrcsTree = parent.gds_PrcsTree ;
	ds_TpTree = parent.gds_TpTree ;
	ds_LocTree = parent.gds_LocTree ;
	//My설비 Tree값
	ds_MyTree = parent.gds_MyPrcs // gf_GetCommCds("EQ_MY",  ds_MyTree);

	cf_RetrieveMT0101Tree();

	$('a[href="#treeTabs-Prcs"]').tab('show');
	$('#treeTabs-Tp').attr('class','tab-pane');
	$('#treeTabs-Loc').attr('class','tab-pane');
	$('#treeTabs-My').attr('class','tab-pane');
	
	$("#defaultTable1").attr('class','body collapse');
	$("#toggleBtn1").attr("aria-expanded","false");
	$("#defaultTable2").attr('class','body collapse');
	$("#toggleBtn2").attr("aria-expanded","false");
}

/**
* @class Viewed as a Menu to meet the criteria.
* @author pochul2423
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveMT0101Tree(){
	ds_MT0101List.clear();

	var treeId = ['prcsTree', 'tpTree', 'locTree'];
	var treeDataset = [ds_PrcsTree, ds_TpTree, ds_LocTree];

	var treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_MT0101List
	                , funcName : cf_RetrieveMT0101List
	                , root : ""
	                  }
	cf_treeRender(treeParams);


	// My설비 트리 : 체크버튼 미사용, 우클릭 사용
	treeId = ['myTree'];
	treeDataset = [ds_MyTree];
	treeParams = {treeIdArr : treeId
	                , dataSetArr: treeDataset
	                , oldNode : null
	                , listDataSet : ds_MT0101List
	                , funcName : cf_RetrieveMT0101List
	                , root : ""
	                , checkBtnBl : true
	                , rClickYn : "Y"
	                  }
	cf_treeRender(treeParams);
}

function cf_RetrieveMT0101List() {

	if (clsCd == 'N') return ;

//	if(clsCd == '' && clsCdOne == '') {
//		ds_MT0101List.clearData();
//		return false;
//	}
	var fwoGrd = gf_MultiSelectParam($("#fwoGrd").val());
	var fcycleTp = gf_MultiSelectParam($("#fcycleTp").val());

	var params =  $.extend(
			$("#searchForm").serializeObject(),
			{revNo : gv_revNo},
			{eqNo : clsCd},
			{eqClsDiv : eqClsDiv},
			{clsCdOne : clsCdOne},
			{userId : gv_userId},
			{fwoGrd :fwoGrd},
			{fcycleTp : fcycleTp}
	);

	gf_Transaction("RETRIEVE_MT0101", "/pw/mt/retrieveMT0101.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveMT0101ListSubJob(pmNo){
	var params = {
	        revNo : gv_revNo,
			pmNo : pmNo
		};
		gf_Transaction("RETRIEVE_MT0101SUBJOB", "/pw/mt/retrieveMT0101SubJob.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveMT0101ListSubCraft(pmNo){
	var params = {
	        revNo : gv_revNo,
			pmNo : pmNo
		};
		gf_Transaction("RETRIEVE_MT0101SUBCRAFT", "/pw/mt/retrieveMT0101SubCraft.xpl", params, {}, "f_Callback", true);
}

function cf_RetrieveMT0101ListSubParts(pmNo){
	var params = {
	        revNo : gv_revNo,
			pmNo : pmNo
		};
		gf_Transaction("RETRIEVE_MT0101SUBPARTS", "/pw/mt/retrieveMT0101SubParts.xpl", params, {}, "f_Callback", true);
}


function cf_RetrieveMT0101ListSub2(pmNo){
	var params = {
	    revNo : gv_revNo,
		pmNo : pmNo
	};
	gf_Transaction("RETRIEVE_MT0101SUB2", "/pw/mt/retrieveMT0101Sub2.xpl", params, {}, "f_Callback", true);
}

/**
 * @class 점검마스터 기본정보 Save.
 * @author
 * @since
 * @version 1.0
 */
function cf_Save() {
	var params = {};
	var dataSets = null;

	if (!ds_MT0101List.isUpdate() && !ds_MT0101SubJobList.isUpdate() && !ds_MT0101SubCraftList.isUpdate()) {
		gf_ToastMsg('저장할 데이터가 없습니다', 'danger', 'N') ;
		return;
	}

	//필수 항목 및 자릿수 체크 + cf_dataCheck() Validation을 Check함
	if (!gf_ValChk('mt0101List, mt0101SubJobList, mt0101SubCraftList, mt0101SubPartsList, mt0101Sub01List')) {
		return false ;
	}

    dataSets = {
		ds_MT0101List : ds_MT0101List.getAllData("U"),
		ds_MT0101SubJobList : ds_MT0101SubJobList.getAllData("U"),
		ds_MT0101SubCraftList : ds_MT0101SubCraftList.getAllData("U"),
		ds_MT0101SubPartsList : ds_MT0101SubPartsList.getAllData("U")
	};

	gf_Transaction("SAVE_MT0101LIST", "/pw/mt/saveMT0101List.xpl", params, dataSets, "f_Callback", true);
}

function cf_RetrieveEquipTree(){
	var params = {};
	var dataSets ={
	};

	gf_Transaction("RETRIEVE_MENU_FORM_EQUIP_TREE", "/pw/eq/retrieveEQ0101Tree.xpl", params, dataSets, "f_Callback", true);
}


function cf_ApplyStd(){
	if (ds_MT0101List.size() === 0) {
		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N');
		return false;
	}

//	if (ds_MT0101List.size() < 1) {
//		gf_AlertMsg("bqs.err.actionCondCheck");
//		return false;
//	}

	if($("#stdNo").val() != ''){
		var params = {
	            revNo : gv_revNo,
				stdNo : $("#stdNo").val()
		};

		gf_Transaction("SELECT_STDNO_DATA2", "/pw/mt/retrieveStNo2.xpl", params, {}, f_Callback, true);
		gf_Transaction("SELECT_STDNO_DATA3", "/pw/mt/retrieveStNo3.xpl", params, {}, f_Callback, true);
		gf_Transaction("SELECT_STDNO_DATA4", "/pw/mt/retrieveStNo4.xpl", params, {}, f_Callback, true);

	} else {
		gf_ToastMsg('작업표준서를 먼저 선택해 주세요', 'danger', 'N');
        return false;
	}

}

//TBM UBM 라디오버튼 이벤트
function cf_pmTpCheck(row){
	if($("input:radio[name=pmTp]:checked").val() == "T"){
    	$("#cycleCd").prop("disabled", false);
    	$("#cycleTp").prop("disabled", false);
    	$("#dayWeek").prop("disabled", false);
    	$("#useAmt").prop("disabled", true);
    	$("#unitNm").prop("disabled", true);
    	$("#unitCdBtn").prop("disabled", true);
    	$("#grpYn").prop("disabled", true);
	} else{
    	$("#cycleCd").prop("disabled", true);
    	$("#cycleTp").prop("disabled", true);
    	$("#dayWeek").prop("disabled", true);
    	$("#useAmt").prop("disabled", false);
    	$("#unitNm").prop("disabled", false);
    	$("#unitCdBtn").prop("disabled", false);
    	$("#grpYn").prop("disabled", false);
	}
}

function cf_MT0101Print(){
	var selectRows = ds_MT0101List.getSelectedRows();
	var param1 = "";

	if(ds_MT0101List.getSelectedRows().length === 0){
		gf_ToastMsg('선택된 데이터가 없습니다', 'danger', 'N') ;
		return;
	} else {
		for(var i = 0; i < selectRows.length; i++){
			param1 = param1 + ds_MT0101List.get(selectRows[i],"pmNo") + ',';
		}
	}

	var url = gv_ContextPath + "/pw/jsp/common/report/mt/mt0101Print.jsp" + "?&pmNo=" + param1 + "&revNo=" + gv_revNo;

	var popWidth = 1600;
	var popHeight = 800;

	//==================================================================
	// pop up이 중앙에 위치하게 한다.
	var TopPosition  = (screen.height/2 - popHeight/2);
	var LeftPosition = (screen.width/2 - popWidth/2);

	var pos = "width=" + popWidth + ",height=" + popHeight + "" +
	",top=" + TopPosition + "px,left=" + LeftPosition + "px" +
	",toolbar=no,scrollbars=yes,resizable=no";

	window.open(url, null, pos);
}


/**
 * @class Transaction Callback Function
 * @author Jason
 * @since 2017-03-15
 * @version 1.0
 */
function f_Callback(strSvcId,  resultData) {
	if (!gf_ChkTransaction(strSvcId, resultData, true)) {
		return;
	}

	switch (strSvcId) {
	case "RETRIEVE_MT0101":
		ds_MT0101List.setAllData(resultData.ds_MT0101List);
		if(eqClsDiv == "EQ_PRCS") {
  			ds_MT0101PrcsList.setAllData(resultData.ds_MT0101List);
  		} else if(eqClsDiv == "EQ_TP") {
  			ds_MT0101TpList.setAllData(resultData.ds_MT0101List);
  		} else if(eqClsDiv == "EQ_LOC") {
  			ds_MT0101LocList.setAllData(resultData.ds_MT0101List);
  		} else if(eqClsDiv == "EQ_MY") {
  			ds_MT0101MyList.setAllData(resultData.ds_MT0101List);
  		}
  		gf_SetSort(mt0101List) ;
		//$("#mt0101Cnt1").text("[" + ds_MT0101List.size() + "]");
        if (ds_MT0101List.size() > 0) {
        	ds_MT0101List.setPosition(0);
        } else {
        	ds_MT0101SubJobList.clear();
        	ds_MT0101SubCraftList.clear();
        	ds_MT0101SubPartsList.clear();

        	ds_MT0101Sub01List.clear();
        	//$("#mt0101CntJob2").text("[" + ds_MT0101SubJobList.size() + "]");
        	//$("#mt0101CntCraft2").text("[" + ds_MT0101SubCraftList.size() + "]");
        	//$("#mt0101CntParts2").text("[" + ds_MT0101SubPartsList.size() + "]");
        	//$("#mt0101Cnt3").text("[" + ds_MT0101Sub01List.size() + "]");
        }
        //처음조회시 첫번째 row값 세팅
//        cf_pmTpCheck(0);

		break;
	case "RETRIEVE_MT0101SUBJOB":
		ds_MT0101SubJobList.setAllData(resultData.ds_MT0101SubJobList);
  		gf_SetSort(mt0101SubJobList) ;
		var mt0101ListSubJobSize = ds_MT0101SubJobList.size();
		//$("#mt0101CntJob2").text("[" + mt0101ListSubJobSize + "]")
		if ( mt0101ListSubJobSize > 0){
			ds_MT0101SubJobList.setPosition(0);
		}
		break;
	case "RETRIEVE_MT0101SUBCRAFT":
		ds_MT0101SubCraftList.setAllData(resultData.ds_MT0101SubCraftList);
  		gf_SetSort(mt0101SubCraftList) ;
		var mt0101ListSubCraftSize = ds_MT0101SubCraftList.size();
		//$("#mt0101CntCraft2").text("[" + mt0101ListSubCraftSize + "]")
		if ( mt0101ListSubCraftSize > 0){
			ds_MT0101SubCraftList.setPosition(0);
		}
		break;
	case "RETRIEVE_MT0101SUBPARTS":
		ds_MT0101SubPartsList.setAllData(resultData.ds_MT0101SubPartsList);
  		gf_SetSort(mt0101SubPartsList) ;
		var mt0101ListSubPartsSize = ds_MT0101SubPartsList.size();
		//$("#mt0101CntParts2").text("[" + mt0101ListSubPartsSize + "]")
		if ( mt0101ListSubPartsSize > 0){
			ds_MT0101SubPartsList.setPosition(0);
		}
		break;
	case "RETRIEVE_MT0101SUB2":
		ds_MT0101Sub01List.setAllData(resultData.ds_MT0101Sub01List);
  		gf_SetSort(mt0101Sub01List) ;
		var mt0101ListSubSize2 = ds_MT0101Sub01List.size();
		//$("#mt0101Cnt3").text("[" + mt0101ListSubSize2 + "]")
		if ( mt0101ListSubSize2 > 0){
		   ds_MT0101Sub01List.setPosition(0);
		}
		break;
	case "RETRIEVE_MENU_FORM_EQUIP_TREE":
  		ds_EQ0101Tree.setAllData(resultData.ds_EQ0101Tree);
  		ds_MT0101List.clear();
  		cf_treeRender(treeId, treeDataset, null, ds_MT0101List, cf_RetrieveMT0101List);
		break;
	case "SAVE_MT0101LIST":
		ds_MT0101List.apply();
		ds_MT0101SubJobList.apply();
		ds_MT0101SubCraftList.apply();
		ds_MT0101SubPartsList.apply();

		gf_ToastMsg('bqs.suc.work', 'primary', 'N') ;
		//cf_RetrieveMT0101List();
		break;
	case "SELECT_STDNO_DATA2":
		ds_MT0101SubJobList.setAllData(resultData.ds_StNoListGrid2);
		for (var i = 0, length = ds_MT0101SubJobList.size(); i < length; i++) {
			ds_MT0101SubJobList.set(i, "pmNo", tmpPmno);

			ds_MT0101SubJobList.view()[i].setStatus("INSERT");
		}
		var mt0101ListSubJobSize = ds_MT0101SubJobList.size();
		//$("#mt0101CntJob2").text("[" + mt0101ListSubJobSize + "]")
		if ( mt0101ListSubJobSize > 0){
			ds_MT0101SubJobList.setPosition(0);
		}
		break;
	case "SELECT_STDNO_DATA3":
		ds_MT0101SubCraftList.setAllData(resultData.ds_StNoListGrid3);
		for (var i = 0, length = ds_MT0101SubCraftList.size(); i < length; i++) {
			ds_MT0101SubCraftList.set(i, "pmNo", tmpPmno);

			ds_MT0101SubCraftList.view()[i].setStatus("INSERT");
		}
		var mt0101ListSubCraftSize = ds_MT0101SubCraftList.size();
		//$("#mt0101CntCraft2").text("[" + mt0101ListSubCraftSize + "]")
		if ( mt0101ListSubCraftSize > 0){
			ds_MT0101SubCraftList.setPosition(0);
		}
		break;
	case "SELECT_STDNO_DATA4":
		ds_MT0101SubPartsList.setAllData(resultData.ds_StNoListGrid4);
		for (var i = 0, length = ds_MT0101SubPartsList.size(); i < length; i++) {
			ds_MT0101SubPartsList.set(i, "pmNo", tmpPmno);

			ds_MT0101SubPartsList.view()[i].setStatus("INSERT");
		}
		var mt0101ListSubCraftSize = ds_MT0101SubPartsList.size();
		//$("#mt0101CntCraft2").text("[" + mt0101ListSubCraftSize + "]")
		if ( mt0101ListSubCraftSize > 0){
			ds_MT0101SubPartsList.setPosition(0);
		}
		break;
	default:
		break;
	}
}

function cf_PasteData() {
	   // 변수 : DataSet, onClick : rowIndex, colIndex
	   gf_PasteData(ds_MT0101List, rowIndex, colIndex) ;
}

//Grid환경설정후 Call Back
function cf_GridReSet() {
	location.reload();		// 적용후 프레임 새로고침
}

/**
* @class Input Data Check gf_ValChk() 함수에서 호출함 / 필수및 길이 이외의 Valildation만 체크함
* @author
* @since
* @version 1.0
*/
function cf_dataCheck(){
	var msg = [] ;
	var grdNm = [] ;
	var k = 0 ;
	var row = 0 ;
	for(var i=0 ; i < ds_MT0101List.size(); i++){
		row = i + 1 ;
		if(ds_MT0101List.getStatus(i) == 'NORMAL'||ds_MT0101List.getStatus(i) == 'DELETE') continue ;
		if(ds_MT0101List.get(i, "pmTp") == 'T'){	//TBM인경우
	        if (!gf_Validate("required", ds_MT0101List.get(i, "cycleCd"), "")) {
				msg[k] = '[정비마스터작성] TBM인경우 주기는 필수 항목입니다．[행 : ' + row + ']';
				k++ ;
	        }
	        if (!gf_Validate("required", ds_MT0101List.get(i, "cycleTp"), "")) {
				msg[k] = '[정비마스터작성] TBM인경우 주기유형은 필수 항목입니다．[행 : ' + row + ']';
				k++ ;
	        }
		}else{
	        if (!gf_Validate("required", ds_MT0101List.get(i, "useAmt"), "")) {
				msg[k] = '[정비마스터작성] UBM인 경우 단위수량은 필수 항목입니다．[행 : ' + row + ']';
				k++ ;
	        }
	        if (!gf_Validate("required", ds_MT0101List.get(i, "unitCd"), "")) {
				msg[k] = '[정비마스터작성] UBM인 경우 단위은 필수 항목입니다．[행 : ' + row + ']';
				k++ ;
	        }
		}

		if (ds_MT0101SubJobList.size() === 0){
			msg[k] = '[작업계획] 작업계획tab의 작업계획은 필수 입력사항입니다. [행 : ' + row + ']';
			k++;
		}

		k = k + i ;
	}
	return msg ;
}

/**
 * @class Close Check
 * @author sj.lee
 * @since 2013-12-26
 * @version 1.0
 */
function cf_IsClosed() {
	ds_MT0101List.saveRow();
	ds_MT0101SubJobList.saveRow();
	ds_MT0101SubCraftList.saveRow();
	ds_MT0101SubPartsList.saveRow();
	ds_MT0101Sub01List.saveRow();
	if (ds_MT0101List.isUpdate() || ds_MT0101SubJobList.isUpdate() || ds_MT0101SubCraftList.isUpdate() || ds_MT0101SubPartsList.isUpdate() || ds_MT0101Sub01List.isUpdate()){
		return gf_ConfirmMsg("bqs.cfm.tabClosed");
	}
}
