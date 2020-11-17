/**
* @class Write global variables used in then program.
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/

/*User Dataset, Authority By User Dataset 예비품(S), 소요자재(M), 소요공기구(E) */
//작업번호
var ds_OrderCdList = new DataSet(["orderCd", "orderName"]);
//작업버전
var ds_OrderVerList = new DataSet(["orderVer", "orderVerName"]);
//대공정 Drop List
var ds_LProcessCdList = new DataSet(["processCd", "processName"]);
//중공정 List
var ds_MProcessCdList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "processName", "highProcessCd", "processDiv", "processLvl", "workCondition", "workConditionName",
                                    "dtlCnt", "cmplCnt", "smatCnt", "mmatCnt", "ematCnt", "manCnt", "fileAtchId"]);
//소공정 List
var ds_SProcessCdList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "processName", "highProcessCd", "processDiv", "processLvl", "workCondition", "workConditionName",
                                     "referenceYn", "worksheetYn", "safeYn", "noticeYn", "performerYn", "parallelYn", "fileAtchId"]);
//자재전체
var ds_MatList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "materialTp", "materialCd", "materialName", "spec", "unit", "planQty", "actQty","rem"]);
//예비품
var ds_SmatList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "materialTp", "materialCd", "materialName", "spec", "unit", "planQty", "actQty","rem"]);
//소요자재
var ds_MmatList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "materialTp", "materialCd", "materialName", "spec", "unit", "planQty", "actQty","rem"]);
//소요공기구
var ds_EmatList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "materialTp", "materialCd", "materialName", "spec", "unit", "planQty", "actQty","rem"]);
//인력
var ds_ManList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "partnerCd", "partnerName", "dutyCd", "dutyName", "gradeCd", "gradeName", "planManhour", "actManhour",
                              "startPlanYyyymmdd", "startPlanYyyymmdd","actPlanYyyymmdd", "actPlanYyyymmdd", "rem"]);
//사고(참고사례)
var ds_ReferenceList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "referenceSeq", "referenceCont"]);
//Work Sheet
var ds_WorksheetList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "worksheetSeq", "worksheetCont","checkYn"]);
//안전요소
var ds_SafeList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "safeSeq", "safeCont","checkYn"]);
//주의사항
var ds_NoiticeList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "noiticeSeq", "noticeCont"]);
//수행자확인
var ds_PerformerList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "performCd", "performName", "performYyyymmdd"]);
//수행자확인
var ds_ParallelList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "parallelOrderVer", "parallelOrderCd", "parallelProcessCd"]);

var CdRowNum = 0 ;
var SCdRowNum = 0;
var mProcessCd = "";

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameters Init
*        2. Components Setting
*        3. Event Listener Setting
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
$(function() {
	cf_InitParam();
	cf_SetComponents();
	cf_SetEventListener();
	cf_SetBinding();
	cf_InitForm();
	fn_MlangSet();
});

/**
* @class Parameters Init
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_InitParam()
{

}

/**
* @class When Form Onload - Component Setting
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetComponents()
{
	//중공정 리스트
	mProcessCdList = new ax5.ui.grid({
        target: $('#mProcessCdList'),
        fixedWidth: true,
        columns: [
                  {key: "processCd", label: "작업코드", width: 150, align: "center"},
                  {key: "processName", label: "작업내용", width: 300, formatter: "textButton", sortable: false},
                  {key: "dtlCnt", label: "세부작업", width: 150, align: "center"},
                  {key: "cmplCnt", label: "완료작업", width: 150, align: "center"},
                  {key: "smatCnt", label: "예비품", width: 150, align: "center"},
                  {key: "mmatCnt", label: "소요자재", width: 150, align: "center"},
                  {key: "ematCnt", label: "소요공기구", width: 150, align: "center"},
                  {key: "manCnt", label: "인력", width: 150, align: "center"},
                  {key: "fileAtchId", label: "File", width: 70, align: "center", formatter: "attchButton", sortable: false},
                  {key: "workConditionName", label: "상태", width: 150, align: "center",
                	  styleClass: function (obj) {
                		  if(obj.index == 0){
                			  return ds_MProcessCdList.get(0, "workCondition") + "_style";
                		  }else {
                    		  if(obj.index){
		        			 	return ds_MProcessCdList.get(obj.index, "workCondition") + "_style";
                    		  }
                		  }
                	  }
                  }
        ]
	});
	//소공정리스트
	sProcessCdList = new ax5.ui.grid({
        target: $('#sProcessCdList'),
        fixedWidth: true,
        columns: [
                  {key: "processCd", label: "작업코드", width: 150, align: "center"},
                  {key: "processName", label: "작업내용", width: 300, formatter: "textButton", sortable: false},
                  {key: "referenceYn", label: "사고사례", width: 150, align: "center"},
                  {key: "worksheetYn", label: "Work Sheet", width: 150, align: "center"},
                  {key: "safeYn", label: "안전요소", width: 150, align: "center"},
                  {key: "noticeYn", label: "주의사항", width: 150, align: "center"},
                  {key: "performerYn", label: "수행자확인", width: 150, align: "center"},
                  {key: "parallelYn", label: "병행처리", width: 150, align: "center"},
                  {key: "fileAtchId", label: "File", width: 70, align: "center", formatter: "attchButton", sortable: false},
                  {key: "workConditionName", label: "상태", width: 150, align: "center",
                	  styleClass: function (obj) {
                		  if(obj.index == 0){
                			  return ds_SProcessCdList.get(0, "workCondition") + "_style";
                		  }else {
                    		  if(obj.index){
		        			 	return ds_SProcessCdList.get(obj.index, "workCondition") + "_style";
                    		  }
                		  }
                	  }
                  }
        ]
	});
	//예비품
	sMatList = new ax5.ui.grid({
        target: $('#sMatList'),
        fixedWidth: true,
        columns: [
                  {key: "materialName", label: "예비품명", width: 300, align: "left", formatter: "textButton", sortable: false},
                  {key: "spec", label: "규격", width: 300, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "unit", label: "단위", width: 300, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "planQty", label: "예상수량", width: 150, align: "center", editor: {type: "text"}, sortable:false},
                  {key: "actQty", label: "실재수량", width: 150, align: "center", editor: {type: "text"}, sortable:false},
                  {key: "rem", label: "비고", width: 150, align: "center", editor: {type: "text"}, sortable:false}
        ]
	});
	//소요자재
	mMatList = new ax5.ui.grid({
        target: $('#mMatList'),
        fixedWidth: true,
        columns: [
                  {key: "materialName", label: "소요자재명", width: 300, align: "left", formatter: "textButton", sortable: false},
                  {key: "spec", label: "규격", width: 300, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "unit", label: "단위", width: 300, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "planQty", label: "예상수량", width: 150, align: "center", editor: {type: "text"}, sortable:false},
                  {key: "actQty", label: "실재수량", width: 150, align: "center", editor: {type: "text"}, sortable:false},
                  {key: "rem", label: "비고", width: 150, align: "center", editor: {type: "text"}, sortable:false}
        ]
	});
	//소요공기구
	eMatList = new ax5.ui.grid({
        target: $('#eMatList'),
        fixedWidth: true,
        columns: [
                  {key: "materialName", label: "소요공기구명", width: 300, align: "left", formatter: "textButton", sortable: false},
                  {key: "spec", label: "규격", width: 300, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "unit", label: "단위", width: 300, align: "left", editor: {type: "text"}, sortable:false},
                  {key: "planQty", label: "예상수량", width: 150, align: "center", editor: {type: "text"}, sortable:false},
                  {key: "actQty", label: "실재수량", width: 150, align: "center", editor: {type: "text"}, sortable:false},
                  {key: "rem", label: "비고", width: 150, align: "center", editor: {type: "text"}, sortable:false}
        ]
	});

	//인력
	manList = new ax5.ui.grid({
        target: $('#manList'),
        fixedWidth: true,
        columns: [
                  {key: "partnerName", label: "성명", width: 150, align: "left", formatter: "textButton", sortable: false},
                  {key: "dutyName", label: "기술분야", width: 150, align: "left"},
                  {key: "gradeName", label: "기술등급", width: 150, align: "left"},
                  {key: "planManhour", label: "투입시간", width: 100, align: "center", editor: {type: "text"}, sortable:false},
                  {key: "startPlanYyyymmdd", label: "예상시작일", width: 150, align: "center", editor: {type: "date"}, config:{format: "yy-mm-dd", parse: "yy-mm-dd"}},
                  {key: "startPlanYyyymmdd", label: "예상시작일", width: 150, align: "center", editor: {type: "date"}, config:{format: "yy-mm-dd", parse: "yy-mm-dd"}},
                  {key: "rem", label: "비고", width: 150, align: "center", editor: {type: "text"}, sortable:false}
        ]
	});

	//Work Sheet
	worksheetList = new ax5.ui.grid({
        target: $('#worksheetList'),
        fixedWidth: true,
        columns: [
                  {key: "worksheetCont", label: "내용", width: 300, editor: {type: "text"}, sortable:false},
                  {key: "checkYn", label: "체크", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}}
        ]
	});

	//안전요소
	safeList = new ax5.ui.grid({
        target: $('#safeList'),
        fixedWidth: true,
        columns: [
                  {key: "safeCont", label: "내용", width: 300, editor: {type: "text"}, sortable:false},
                  {key: "checkYn", label: "체크", width: 80, align: "center", editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}}
        ]
	});

	//수행자확인
	performerList = new ax5.ui.grid({
        target: $('#performerList'),
        fixedWidth: true,
        columns: [
                  {key: "performName", label: "수행자명", width: 150, align: "left", formatter: "textButton", sortable: false},
                  {key: "performYyyymmdd", label: "수행일자", width: 150, editor: {type: "date"}, config:{format: "yy-mm-dd", parse: "yy-mm-dd"}}
        ]
	});

	//병렬
	parallelList = new ax5.ui.grid({
        target: $('#parallelList'),
        fixedWidth: true,
        columns: [
                  {key: "parallelOrderVer", label: "병렬수행 버전", width: 80, align: "center", editor: {type: "text"}},
                  {key: "parallelOrderCd", label: "병렬수행 작업코드", width: 150, align: "center", editor: {type: "text"}},
                  {key: "parallelProcessCd", label: "병렬수행 공정코드", width: 150, align: "left", editor: {type: "text"}}
//                  {key: "parallelProcessCd", label: "병렬수행 공정코드", width: 150, align: "left", formatter: "textButton"}
        ]
	});

	$("#tabs").tabs({active:0});
	$("#tabs1").tabs({active:0});
	//$(".col-left:first, .col-right:first").hide();
	//$(".row").hide();
}

/**
* @class When Form Onload - DataSet Binding
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetBinding()
{
	/*Grid Data Binding, editType Setting.*/
	ds_MProcessCdList.bind(mProcessCdList);
	ds_SProcessCdList.bind(sProcessCdList);


	ds_SmatList.bind(sMatList);
	ds_MmatList.bind(mMatList);
	ds_EmatList.bind(eMatList);
	ds_ManList.bind(manList);

	ds_ReferenceList.bind(referenceForm);		//폼에 바인딩
	ds_WorksheetList.bind(worksheetList);
	ds_SafeList.bind(safeList);
	ds_NoiticeList.bind(noticeForm);			//폼에 바인딩
	ds_PerformerList.bind(performerList);
	ds_ParallelList.bind(parallelList);

	/* Condition Combo box binding*/
	ds_LProcessCdList.bind($("#lProcessCd")[0], {val: "processCd", text: "processName"});
	ds_OrderCdList.bind($("#orderCd")[0], {val: "orderCd", text: "orderName"});
	ds_OrderVerList.bind($("#orderVer")[0], {val: "orderVer", text: "orderVerName"});
}

/**
* @class When Form Onload - Element/Component Event Setting.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SetEventListener()
{
	//Tab 로딩후 그리드 다시 그려주기
	$("#tabs").tabs({
		  activate: function( event, ui ) {
			  sMatList.repaint();
			  mMatList.repaint();
			  eMatList.repaint();
			  manList.repaint();
			}
	});

	$("#tabs1").tabs({
		  activate: function( event, ui ) {
			  worksheetList.repaint();
			  safeList.repaint();
			  performerList.repaint();
			  parallelList.repaint();
			}
	});
	/* 세부공정 Delete */
	$("#orderCd").change(function(){
		ds_MProcessCdList.clearData();
		ds_SProcessCdList.clearData();

		cf_RetrieveOrderVerList() ;
	});

	/* 세부공정 Delete */
	$("#orderVer").change(function(){
		ds_MProcessCdList.clearData();
		ds_SProcessCdList.clearData();

		cf_RetrieveLworkProcessList() ;
	});

	/* 세부공정 Delete */
	$("#lProcessCd").change(function(){
		ds_MProcessCdList.clearData();
		ds_SProcessCdList.clearData();
		cf_RetrieveMworkProcessList();
	});

	/* USB 자료 생성 */
	$("#wrkPrcssDtlUsbSave").click(function(){
		f_MakeUsbData() ;
	});
	/* USB 자료 생성 */
	$("#wrkPrcssDtlUsbMSave").click(function(){
		f_SaveUsbData() ;
	});
	/* 절차서 기본 으로 이동 */
	$("#wrkPrcssDtlMove").click(function(){
		var params = {
				  orderCd : $("#orderCd").val()
				, orderVer : $("#orderVer").val()
		} ;
		/* 받는쪽 jsp에 변수 선언
	<script type="text/javascript">
		var orderCd = ${param.orderCd};
		var orderVer = ${param.orderVer};
	</script>
		 */
		parent.f_AddTab("WP01", params);
	});
	/* 중, 소 공정 Retrieve */
	$("#wrkPrcssDtlRetrieve").click(function(){
		cf_RetrieveMworkProcessList();
	});
	/* 중,소 공정 Save */
	$("#wrkPrcssDtlSave").click(function(){
		cf_SaveWorkProcess();
	});

	//중공정 그리드 이벤트
	mProcessCdList.setEvents({
		body: {
			onExtendClick : function(obj){
            	if(obj.key == "processName") {	//공정팝업
	            	var datas = {
	            			bizCd: gv_bizCd
	                		, processDiv: "M"
	        		};
	        		var newWin = gf_PostOpen("/wp/jsp/common/popup/processMstrPop.jsp", "processMstrPop", "toolbar=no,scrollbars=no,width=600,height=600", datas, false, true, function(data){
	        			ds_MProcessCdList.set(obj.dindex, "processCd", data.processCd);
	        			ds_MProcessCdList.set(obj.dindex, "processName", data.processName);
	        			ds_MProcessCdList.set(obj.dindex, "highProcessCd", data.highProcessCd);
	        			ds_MProcessCdList.set(obj.dindex, "processDiv", data.processDiv);
	        			ds_MProcessCdList.set(obj.dindex, "processLvl", data.processLvl);
	        		});
            	}else if(obj.key == "fileAtchId") {	//첨부파일
	   					var param = {
	  	   						fileAttach : obj.item.fileAtchId
	  	   						, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
	  	   					};
	  	   					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallbackM");
            	}
            },
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				CdRowNum = obj.dindex ;

				f_MButtonChk(obj.item.workCondition =="WP") ;	//작업상태가 진행중일경우만 버튼 활성화

				if(ds_MProcessCdList.get(CdRowNum, "processCd") == "") return ;
				cf_RetrieveSworkProcessList();	//소공정
				cf_RetrieveMatList();			//자재
				cf_RetrieveManList();			//인력
	    	},
	    	//컬럼 클릭시 이벤트
			onClick: function(obj){
				ds_SProcessCdList.filter(null);
				if(obj.column.key=="dtlCnt") {
					ds_SProcessCdList.filter(null);
				} else if (obj.column.key=="cmplCnt") {
					ds_SProcessCdList.filter(
			                function (DataSetRow) {
			                    return DataSetRow.get("workCondition").indexOf("WC") === 0;
			                });
				} else if (obj.column.key=="smatCnt") {
					$("#tabs").tabs("option", "active", 0);
				} else if (obj.column.key=="mmatCnt") {
					$("#tabs").tabs("option", "active", 1);
				} else if (obj.column.key=="ematCnt") {
					$("#tabs").tabs("option", "active", 2);
				} else if (obj.column.key=="manCnt") {
					$("#tabs").tabs("option", "active", 3);
				}
	    	}
		}
	});

	//세공정 그리드 이벤트
	sProcessCdList.setEvents({
		body: {
			onExtendClick : function(obj){
            	if(obj.key == "processName") {	//공정팝업
	            	var datas = {
	            			bizCd: gv_bizCd
	                		, processDiv: "S"
	        		};
	        		var newWin = gf_PostOpen("/wp/jsp/common/popup/processMstrPop.jsp", "processMstrPop", "toolbar=no,scrollbars=no,width=600,height=600", datas, false, true, function(data){
	        			ds_SProcessCdList.set(obj.dindex, "processCd", data.processCd);
	        			ds_SProcessCdList.set(obj.dindex, "processName", data.processName);
	        			ds_SProcessCdList.set(obj.dindex, "highProcessCd", data.highProcessCd);
	        			ds_SProcessCdList.set(obj.dindex, "processDiv", data.processDiv);
	        			ds_SProcessCdList.set(obj.dindex, "processLvl", data.processLvl);
	        		});
            	}else if(obj.key == "fileAtchId") {	//첨부파일
	   					var param = {
	  	   						fileAttach : obj.item.fileAtchId
	  	   						, saveYn : gf_IsPriv("SAVE") ? "Y" : "N"	//권한에 따라 저장과 다운로드를 못하도록 설정함
	  	   					};
	  	   					gf_OpenFileAttachPop(true, true, param, "f_gridFilePopCallbackS");
            	}
            },
			//Row 변경시 이벤트
			onRowChanged: function(obj){
				SCdRowNum = obj.dindex ;
				f_SButtonChk(obj.item.workCondition =="WP") ;	//작업상태가 진행중일경우만 버튼 활성화

				cf_RetrieveReferenceList() ;
				cf_RetrieveWorksheetList() ;
				cf_RetrieveSafeList() ;
				cf_RetrieveNoticeList() ;
				cf_RetrievePerformerList() ;
				cf_RetrieveParallelList() ;
	    	},
			onClick: function(obj){
				if(obj.column.key=="referenceYn") {
					$("#tabs1").tabs("option", "active", 0);
				} else if (obj.column.key=="worksheetYn") {
					$("#tabs1").tabs("option", "active", 1);
				} else if (obj.column.key=="safeYn") {
					$("#tabs1").tabs("option", "active", 2);
				} else if (obj.column.key=="noticeYn") {
					$("#tabs1").tabs("option", "active", 3);
				} else if (obj.column.key=="performerYn") {
					$("#tabs1").tabs("option", "active", 4);
				} else if (obj.column.key=="parallelYn") {
					$("#tabs1").tabs("option", "active", 5);
				}
	    	}
		}
	});

	//예비품 그리드 이벤트
	sMatList.setEvents({
		body: {
			onExtendClick : function(a){
            	if(a.key != "materialName") return;
            	var datas = {
            			bizCd: gv_bizCd
                		, materialTp: "S"
        		};
        		var newWin = gf_PostOpen("/wp/jsp/common/popup/materialPop.jsp", "materialPop", "toolbar=no,scrollbars=no,width=600,height=600", datas, false, true, function(data){
        			ds_SmatList.set(a.dindex, "materialCd", data.materialCd);
        			ds_SmatList.set(a.dindex, "materialName", data.materialName);
        			ds_SmatList.set(a.dindex, "spec", data.spec);
        			ds_SmatList.set(a.dindex, "unit", data.unit);
        		});
            }
		}
	});

	//소요자재 그리드 이벤트
	mMatList.setEvents({
		body: {
			onExtendClick : function(a){
            	if(a.key != "materialName") return;
            	var datas = {
            			bizCd: gv_bizCd
                		, materialTp: "M"
        		};
        		var newWin = gf_PostOpen("/wp/jsp/common/popup/materialPop.jsp", "materialPop", "toolbar=no,scrollbars=no,width=600,height=600", datas, false, true, function(data){
        			ds_MmatList.set(a.dindex, "materialCd", data.materialCd);
        			ds_MmatList.set(a.dindex, "materialName", data.materialName);
        			ds_MmatList.set(a.dindex, "spec", data.spec);
        			ds_MmatList.set(a.dindex, "unit", data.unit);
        		});
            }
		}
	});

	//소요공기구 그리드 이벤트
	eMatList.setEvents({
		body: {
			onExtendClick : function(a){
            	if(a.key != "materialName") return;
            	var datas = {
            			bizCd: gv_bizCd
                		, materialTp: "E"
        		};
        		var newWin = gf_PostOpen("/wp/jsp/common/popup/materialPop.jsp", "materialPop", "toolbar=no,scrollbars=no,width=600,height=600", datas, false, true, function(data){
        			ds_EmatList.set(a.dindex, "materialCd", data.materialCd);
        			ds_EmatList.set(a.dindex, "materialName", data.materialName);
        			ds_EmatList.set(a.dindex, "spec", data.spec);
        			ds_EmatList.set(a.dindex, "unit", data.unit);
        		});
            }
		}
	});

	//인력 그리드 이벤트
	manList.setEvents({
		body: {
			onExtendClick : function(a){
            	if(a.key != "partnerName") return;
            	var datas = {
            			bizCd: gv_bizCd
        		};
        		var newWin = gf_PostOpen("/wp/jsp/common/popup/workManPop.jsp", "workManPop", "toolbar=no,scrollbars=no,width=700,height=600", datas, false, true, function(data){
        			ds_ManList.set(a.dindex, "partnerCd", data.partnerCd);
        			ds_ManList.set(a.dindex, "partnerName", data.partnerName);
        			ds_ManList.set(a.dindex, "dutyCd", data.dutyCd);
        			ds_ManList.set(a.dindex, "dutyName", data.dutyName);
        			ds_ManList.set(a.dindex, "gradeCd", data.gradeCd);
        			ds_ManList.set(a.dindex, "gradeName", data.gradeName);
        		});
            }
		}
	});
	//인수행자그리드 이벤트
//	var ds_PerformerList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "performCd", "performName", "performYyyymmdd"]);
	performerList.setEvents({
		body: {
			onExtendClick : function(a){
            	if(a.key != "performName") return;
            	var datas = {
            			bizCd: gv_bizCd
        		};
        		var newWin = gf_PostOpen("/wp/jsp/common/popup/workManPop.jsp", "workManPop", "toolbar=no,scrollbars=no,width=700,height=600", datas, false, true, function(data){
        			ds_PerformerList.set(a.dindex, "performCd", data.partnerCd);
        			ds_PerformerList.set(a.dindex, "performName", data.partnerName);
        		});
            }
		}
	});
	//Grid Insert / Delete / Cancel 버튼 이벤트
	//세공정 그리드 이벤트

	//var ds_ParallelList = new DataSet(["bizCd", "orderVer", "orderCd", "processCd", "parallelOrderVer", "parallelOrderCd", "parallelProcessCd"]);
//	parallelList.setEvents({
//		body: {
//			onExtendClick : function(obj){
//            	if(obj.key == "processCd") {	//공정팝업
//	            	var datas = {
//	            			bizCd: gv_bizCd
//	                		, processDiv: "S"
//	        		};
//	        		var newWin = gf_PostOpen("/wp/jsp/common/popup/processMstrPop.jsp", "processMstrPop", "toolbar=no,scrollbars=no,width=600,height=600", datas, false, true, function(data){
//	        			ds_ParallelList.set(obj.dindex, "bizCd", ds_SProcessCdList.get(SCdRowNum, "bizCd"));
//	        			ds_ParallelList.set(obj.dindex, "orderVer", ds_SProcessCdList.get(SCdRowNum, "orderVer"));
//	        			ds_ParallelList.set(obj.dindex, "orderCd", ds_SProcessCdList.get(SCdRowNum, "orderCd"));
//	        			ds_ParallelList.set(obj.dindex, "processCd", ds_SProcessCdList.get(SCdRowNum, "processCd"));
//
//	        			ds_ParallelList.set(obj.dindex, "parallelOrderVer", ds_SProcessCdList.get(SCdRowNum, "orderVer"));
//	        			ds_ParallelList.set(obj.dindex, "parallelOrderCd", data.orderCd);
//	        			ds_ParallelList.set(obj.dindex, "parallelProcessCd", data.processCd);
//	        		});
//            	}
//            },
//		}
//	});

	/* 중공정  */
	$("#mAddRowSave").click(function(){
		var row = gf_DataSetInsRow(ds_MProcessCdList) ;
		ds_MProcessCdList.set(row, "bizCd", gv_bizCd);
		ds_MProcessCdList.set(row, "orderVer", $("#orderVer").val());
		ds_MProcessCdList.set(row, "orderCd", $("#orderCd").val());
		ds_MProcessCdList.set(row, "highProcessCd", $("#processCd").val());
		ds_MProcessCdList.set(row, "processDiv", 'M');
		ds_MProcessCdList.set(row, "processLvl", 2);
	});

	/* Delete Row Item. */
	$("#mDelRowSave").click(function(){
		ds_MProcessCdList.removeAtSelectedRows();
	});
	/* Cancel Item. */
	$("#mCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_MProcessCdList) ;
	});

	/* 소공정  */
	$("#sAddRowSave").click(function(){
		var row = gf_DataSetInsRow(ds_SProcessCdList) ;
		ds_SProcessCdList.set(row, "bizCd", ds_MProcessCdList.get(CdRowNum, "bizCd"));
		ds_SProcessCdList.set(row, "orderVer", ds_MProcessCdList.get(CdRowNum, "orderVer"));
		ds_SProcessCdList.set(row, "orderCd", ds_MProcessCdList.get(CdRowNum, "orderCd"));
		ds_SProcessCdList.set(row, "highProcessCd", ds_MProcessCdList.get(CdRowNum, "processCd"));
		ds_SProcessCdList.set(row, "processDiv", 'S');
		ds_SProcessCdList.set(row, "processLvl", 3);
	});

	/* Delete Row Item. */
	$("#sDelRowSave").click(function(){
		ds_SProcessCdList.removeAtSelectedRows();
	});
	/* Cancel Item. */
	$("#sCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_SProcessCdList) ;
	});

	/* 예비품  */
	$("#sMatAddRowSave").click(function(){
		var row = gf_DataSetInsRow(ds_SmatList) ;
		ds_SmatList.set(row, "bizCd", ds_MProcessCdList.get(CdRowNum, "bizCd"));
		ds_SmatList.set(row, "orderVer", ds_MProcessCdList.get(CdRowNum, "orderVer"));
		ds_SmatList.set(row, "orderCd", ds_MProcessCdList.get(CdRowNum, "orderCd"));
		ds_SmatList.set(row, "processCd", ds_MProcessCdList.get(CdRowNum, "processCd"));
	});

	/* Delete Row Item. */
	$("#sMatDelRowSave").click(function(){
		ds_SmatList.removeAtSelectedRows();
	});
	/* Cancel Item. */
	$("#sMatCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_SmatList) ;
	});

	/* 소비자재  */
	$("#mMatAddRowSave").click(function(){
		var row = gf_DataSetInsRow(ds_MmatList) ;
		ds_MmatList.set(row, "bizCd", ds_MProcessCdList.get(CdRowNum, "bizCd"));
		ds_MmatList.set(row, "orderVer", ds_MProcessCdList.get(CdRowNum, "orderVer"));
		ds_MmatList.set(row, "orderCd", ds_MProcessCdList.get(CdRowNum, "orderCd"));
		ds_MmatList.set(row, "processCd", ds_MProcessCdList.get(CdRowNum, "processCd"));
	});

	/* Delete Row Item. */
	$("#mMatDelRowSave").click(function(){
		ds_MmatList.removeAtSelectedRows();
	});
	/* Cancel Item. */
	$("#mMatCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_MmatList) ;
	});

	/* 소요공구  */
	$("#eMatAddRowSave").click(function(){
		var row = gf_DataSetInsRow(ds_EmatList) ;
		ds_EmatList.set(row, "bizCd", ds_MProcessCdList.get(CdRowNum, "bizCd"));
		ds_EmatList.set(row, "orderVer", ds_MProcessCdList.get(CdRowNum, "orderVer"));
		ds_EmatList.set(row, "orderCd", ds_MProcessCdList.get(CdRowNum, "orderCd"));
		ds_EmatList.set(row, "processCd", ds_MProcessCdList.get(CdRowNum, "processCd"));
	});

	/* Delete Row Item. */
	$("#eMatDelRowSave").click(function(){
		ds_EmatList.removeAtSelectedRows();
	});
	/* Cancel Item. */
	$("#eMatCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_EmatList) ;
	});

	/* 인력  */
	$("#manAddRowSave").click(function(){
		var row = gf_DataSetInsRow(ds_ManList) ;
		ds_ManList.set(row, "bizCd", ds_MProcessCdList.get(CdRowNum, "bizCd"));
		ds_ManList.set(row, "orderVer", ds_MProcessCdList.get(CdRowNum, "orderVer"));
		ds_ManList.set(row, "orderCd", ds_MProcessCdList.get(CdRowNum, "orderCd"));
		ds_ManList.set(row, "processCd", ds_MProcessCdList.get(CdRowNum, "processCd"));
	});

	/* Delete Row Item. */
	$("#manDelRowSave").click(function(){
		ds_ManList.removeAtSelectedRows();
	});
	/* Cancel Item. */
	$("#manCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_ManList) ;
	});

	/* 사고사례  */
	$("#referenceAddRowSave").click(function(){
		if(ds_ReferenceList.size() > 0) {
			gf_AlertMsg("bqs.info.noOneOver");
			return false ;
		}
		var row = gf_DataSetInsRow(ds_ReferenceList) ;
		ds_ReferenceList.set(row, "bizCd", ds_SProcessCdList.get(SCdRowNum, "bizCd"));
		ds_ReferenceList.set(row, "orderVer", ds_SProcessCdList.get(SCdRowNum, "orderVer"));
		ds_ReferenceList.set(row, "orderCd", ds_SProcessCdList.get(SCdRowNum, "orderCd"));
		ds_ReferenceList.set(row, "processCd", ds_SProcessCdList.get(SCdRowNum, "processCd"));
		ds_ReferenceList.set(row, "referenceSeq", 1);
		$("#referenceCont").attr("disabled", false);
	});

	/* Delete Row Item. */
	$("#referenceDelRowSave").click(function(){
		if(ds_ReferenceList.size() > 0) {
			ds_ReferenceList.remove(0) ;
			$("#referenceCont").val("");
			$("#referenceCont").attr("disabled", true);
			return true ;
		} else {
			gf_AlertMsg("bqs.err.noDeleteData");
			return false ;
		}
	});
	/* Cancel Item. */
	$("#referenceCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_ReferenceList) ;
		if(ds_ReferenceList.size() > 0) {
			$("#referenceCont").attr("disabled", false);
			return true ;
		} else {
			$("#referenceCont").attr("disabled", true);
			return false ;
		}
	});

	/* work sheet  */
	$("#worksheetAddRowSave").click(function(){
		var row = gf_DataSetInsRow(ds_WorksheetList) ;
		ds_WorksheetList.set(row, "bizCd", ds_SProcessCdList.get(SCdRowNum, "bizCd"));
		ds_WorksheetList.set(row, "orderVer", ds_SProcessCdList.get(SCdRowNum, "orderVer"));
		ds_WorksheetList.set(row, "orderCd", ds_SProcessCdList.get(SCdRowNum, "orderCd"));
		ds_WorksheetList.set(row, "processCd", ds_SProcessCdList.get(SCdRowNum, "processCd"));
		ds_WorksheetList.set(row, "worksheetSeq", ds_WorksheetList.size() + 1);
	});

	/* Delete Row Item. */
	$("#worksheetDelRowSave").click(function(){
		ds_WorksheetList.removeAtSelectedRows();
	});
	/* Cancel Item. */
	$("#worksheetCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_WorksheetList) ;
	});

	/* 주의사항  */
	$("#noticeAddRowSave").click(function(){
		if(ds_NoiticeList.size() > 0) {
			gf_AlertMsg("bqs.info.noOneOver");
			return false ;
		}
		var row = gf_DataSetInsRow(ds_NoiticeList) ;
		ds_NoiticeList.set(row, "bizCd", ds_SProcessCdList.get(SCdRowNum, "bizCd"));
		ds_NoiticeList.set(row, "orderVer", ds_SProcessCdList.get(SCdRowNum, "orderVer"));
		ds_NoiticeList.set(row, "orderCd", ds_SProcessCdList.get(SCdRowNum, "orderCd"));
		ds_NoiticeList.set(row, "processCd", ds_SProcessCdList.get(SCdRowNum, "processCd"));
		ds_NoiticeList.set(row, "noiticeSeq", 1);
		$("#noticeCont").attr("disabled", false);
	});

	/* Delete Row Item. */
	$("#noticeDelRowSave").click(function(){
		if(ds_NoiticeList.size() > 0) {
			ds_NoiticeList.remove(0) ;
			$("#noticeCont").val("");
			$("#noticeCont").attr("disabled", true);
			return true ;
		} else {
			gf_AlertMsg("bqs.err.noDeleteData");
			return false ;
		}
	});
	/* Cancel Item. */
	$("#noticeCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_NoiticeList) ;
		if(ds_NoiticeList.size() > 0) {
			$("#noticeCont").attr("disabled", false);
			return true ;
		} else {
			$("#noticeCont").attr("disabled", true);
			return false ;
		}
	});

	/* 안전  */
	$("#safeAddRowSave").click(function(){
		var row = gf_DataSetInsRow(ds_SafeList) ;
		ds_SafeList.set(row, "bizCd", ds_SProcessCdList.get(SCdRowNum, "bizCd"));
		ds_SafeList.set(row, "orderVer", ds_SProcessCdList.get(SCdRowNum, "orderVer"));
		ds_SafeList.set(row, "orderCd", ds_SProcessCdList.get(SCdRowNum, "orderCd"));
		ds_SafeList.set(row, "processCd", ds_SProcessCdList.get(SCdRowNum, "processCd"));
		ds_SafeList.set(row, "safeSeq", ds_SafeList.size() + 1);
	});

	/* Delete Row Item. */
	$("#safeDelRowSave").click(function(){
		ds_SafeList.removeAtSelectedRows();
	});
	/* Cancel Item. */
	$("#safeCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_SafeList) ;
	});

	/* 수행자확인  */
	$("#performerAddRowSave").click(function(){
		if(ds_PerformerList.size() > 0) {
			gf_AlertMsg("bqs.info.noOneOver");
			return false ;
		}
		var row = gf_DataSetInsRow(ds_PerformerList) ;
		ds_PerformerList.set(row, "bizCd", ds_SProcessCdList.get(SCdRowNum, "bizCd"));
		ds_PerformerList.set(row, "orderVer", ds_SProcessCdList.get(SCdRowNum, "orderVer"));
		ds_PerformerList.set(row, "orderCd", ds_SProcessCdList.get(SCdRowNum, "orderCd"));
		ds_PerformerList.set(row, "processCd", ds_SProcessCdList.get(SCdRowNum, "processCd"));
	});

	/* Delete Row Item. */
	$("#performerDelRowSave").click(function(){
		ds_PerformerList.removeAtSelectedRows();
	});
	/* Cancel Item. */
	$("#performerCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_PerformerList) ;
	});

	/* 병행수행 parallelList  */
	$("#parallelAddRowSave").click(function(){
		if(ds_ParallelList.size() > 0) {
			gf_AlertMsg("bqs.info.noOneOver");
			return false ;
		}
		var row = gf_DataSetInsRow(ds_ParallelList) ;
		ds_ParallelList.set(row, "bizCd", ds_SProcessCdList.get(SCdRowNum, "bizCd"));
		ds_ParallelList.set(row, "orderVer", ds_SProcessCdList.get(SCdRowNum, "orderVer"));
		ds_ParallelList.set(row, "orderCd", ds_SProcessCdList.get(SCdRowNum, "orderCd"));
		ds_ParallelList.set(row, "processCd", ds_SProcessCdList.get(SCdRowNum, "processCd"));
	});

	/* Delete Row Item. */
	$("#parallelDelRowSave").click(function(){
		ds_ParallelList.removeAtSelectedRows();
	});
	/* Cancel Item. */
	$("#performerCancelBtnSave").click(function(){
		gf_DataSetCancRow(ds_ParallelList) ;
	});



	$('#usbMakeFile').bind('change', function(event){
	    var me = this;              // pointer to ourselves
        me.ready = false;       // set ready to false
        // the files, reader and string handler
        var files = event.target.files;
        if(window.FileReader){
	        var reader = new FileReader();

	        // parse the file - reader is async
	        reader.onload = function(theFile) {


	            var str = theFile.target.result;            // load file values
	            var datas = $.csv.toObjects(str);
	            me.ready = true;
	        	testList = new DataSet(datas);
	        }
	        reader.onerror = function() { console.log('Error reading file');};       // error message
	        reader.readAsText(files[0]); // start reading the text, async
        }else{

            var str = "";            // load file values
        	 var fso = new ActiveXObject("Scripting.FileSystemObject");

    	    // Open the text file at the specified location with append mode
    	    // 파라메터
    	    // 1. 파일 경로
    	    // 2. [1:ForReading, 2:ForWriting, 8:ForAppending ]
    	    // 3. 생성여부
    	    // 4. 파일포맷
    	    var txtFile = fso.OpenTextFile(me.value, 1, false, 0);
    	    str = txtFile.ReadAll();
    	    txtFile.Close();

            var datas = $.csv.toObjects(str);
            me.ready = true;
        	testList = new DataSet(datas);
        }
	});

	$("#file").change(function(e){
		var files = e.target.files;
		for(var i = 0 ; i < files.length; i++){
			var file = files[i];
		    var reader = new FileReader();
		    reader.onload = (function(theFile) {
		        return function(e) {
//		        	console.log(e);
		        	var jsonObj = JSON.parse(e.target.result)
		        	ds_SProcessCdList.setAllData(jsonObj)
		        };
		    })(file);
		    reader.readAsText(file);
		}

	});
}

/**
* @class When Form Onload - Form Init
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_InitForm()
{
	//작업코드, 대공정 Combo List Retrieve
	cf_RetrieveOrderCdList() ;
}


/**
* @class 작업코드 Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveOrderCdList(){
	var params = {
			bizCd : gv_bizCd
	};

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_ORDERCD", "/wp/wk/retrieveWkPrcssOrderCd.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 작업버전 Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveOrderVerList(){
	var params = {
			bizCd : gv_bizCd,
			orderCd : $("#orderCd").val()
	};

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_ORDERVER", "/wp/wk/retrieveWkPrcssOrderVer.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 대공정 Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveLworkProcessList(){
	var params = {
			bizCd : gv_bizCd,
			orderCd : $("#orderCd").val(),
			orderVer : $("#orderVer").val(),
			processDiv : "L"
	};

	var dataSets ={
	};
	gf_Transaction("RETRIEVE_LPROCESSCD", "/wp/wk/retrieveWkPrcssPrcssCd.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 중공정 Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveMworkProcessList(params){
	var params = {
			bizCd : gv_bizCd,
			orderCd : $("#orderCd").val(),
			orderVer : $("#orderVer").val(),
			highProcessCd : $("#lProcessCd").val()
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_MPROCESSCD", "/wp/wk/retrieveWkMPrcss.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 소공정 Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveSworkProcessList(params){
	//if(ds_MProcessCdList.get(CdRowNum, "processCd") == "") return  ;
	var params = {
			bizCd : gv_bizCd,
			orderCd : $("#orderCd").val(),
			orderVer : $("#orderVer").val(),
			highProcessCd : ds_MProcessCdList.get(CdRowNum, "processCd")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_SPROCESSCD", "/wp/wk/retrieveWkSPrcss.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 자재 Retrieve. 한번만 조회하고 조회 Callback에서 필터로 작업함
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveMatList(params){
	var params = {
			bizCd : gv_bizCd,
			orderCd : $("#orderCd").val(),
			orderVer : $("#orderVer").val(),
			processCd : ds_MProcessCdList.get(CdRowNum, "processCd")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_WORKMAT", "/wp/wk/retrieveWorkMat.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 인력 Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveManList(params){
	var params = {
			bizCd : gv_bizCd,
			orderCd : $("#orderCd").val(),
			orderVer : $("#orderVer").val(),
			processCd : ds_MProcessCdList.get(CdRowNum, "processCd")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_WORKMAN", "/wp/wk/retrieveWorkMan.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 사고사계 Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveReferenceList(params){
	var params = {
			bizCd : gv_bizCd,
			orderCd : $("#orderCd").val(),
			orderVer : $("#orderVer").val(),
			processCd : ds_SProcessCdList.get(SCdRowNum, "processCd")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_REFERENCE", "/wp/wk/retrieveReference.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Work Sheet Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveWorksheetList(params){
	var params = {
			bizCd : gv_bizCd,
			orderCd : $("#orderCd").val(),
			orderVer : $("#orderVer").val(),
			processCd : ds_SProcessCdList.get(SCdRowNum, "processCd")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_WORKSHEET", "/wp/wk/retrieveWorksheet.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 안전요소 Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveSafeList(params){
	var params = {
			bizCd : gv_bizCd,
			orderCd : $("#orderCd").val(),
			orderVer : $("#orderVer").val(),
			processCd : ds_SProcessCdList.get(SCdRowNum, "processCd")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_SAFE", "/wp/wk/retrieveSafe.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 주의사항 Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveNoticeList(params){
	var params = {
			bizCd : gv_bizCd,
			orderCd : $("#orderCd").val(),
			orderVer : $("#orderVer").val(),
			processCd : ds_SProcessCdList.get(SCdRowNum, "processCd")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_NOTICE", "/wp/wk/retrieveNotice.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 수행자확인 Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrievePerformerList(params){
	var params = {
			bizCd : gv_bizCd,
			orderCd : $("#orderCd").val(),
			orderVer : $("#orderVer").val(),
			processCd : ds_SProcessCdList.get(SCdRowNum, "processCd")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_PERFORMER", "/wp/wk/retrievePerformer.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class 병행확인 Retrieve.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_RetrieveParallelList(params){
	var params = {
			bizCd : gv_bizCd,
			orderCd : $("#orderCd").val(),
			orderVer : $("#orderVer").val(),
			processCd : ds_SProcessCdList.get(SCdRowNum, "processCd")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_PARALLEL", "/wp/wk/retrieveParallel.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Authority By User Save.
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function cf_SaveWorkProcess(){
	if(!ds_MProcessCdList.isUpdate() && !ds_SProcessCdList.isUpdate()
			 && !ds_SmatList.isUpdate() && !ds_MmatList.isUpdate() && !ds_EmatList.isUpdate() && !ds_ManList.isUpdate()
			 && !ds_ReferenceList.isUpdate() && !ds_WorksheetList.isUpdate() && !ds_SafeList.isUpdate()
			 && !ds_NoiticeList.isUpdate() && !ds_PerformerList.isUpdate() && !ds_ParallelList.isUpdate()){
		gf_AlertMsg("bqs.err.noSaveData");			//There is no data to be saved.
		return;
	}

//	if(!f_dataCheck()){	//Mandatory Column Digit Check
//		return false;
//	}

	var params = {};
	var dataSets = {
			ds_SProcessCdList : ds_SProcessCdList.getAllData("U")
			, ds_SmatList : ds_SmatList.getAllData("U")
			, ds_MmatList : ds_MmatList.getAllData("U")
			, ds_EmatList : ds_EmatList.getAllData("U")
			, ds_ManList : ds_ManList.getAllData("U")
			, ds_ReferenceList : ds_ReferenceList.getAllData("U")
			, ds_WorksheetList : ds_WorksheetList.getAllData("U")
			, ds_SafeList : ds_SafeList.getAllData("U")
			, ds_NoiticeList : ds_NoiticeList.getAllData("U")
			, ds_PerformerList : ds_PerformerList.getAllData("U")
			, ds_ParallelList : ds_ParallelList.getAllData("U")
	};


	gf_Transaction("SAVE_WORK_PROCESS", "/wp/wk/saveWorkProcessAll.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
* @author Jason Park PARK
* @since 2017-03-08
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

		// Transaction Result Value
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	case "RETRIEVE_ORDERCD" :
	  		ds_OrderCdList.setAllData(resultData.ds_OrderCdList);
	  		if(ds_OrderCdList.size() > 0) {
//	  			ds_OrderCdList.setPosition(0);
	  			cf_RetrieveOrderVerList() ;
	  		}
			break;
	  	case "RETRIEVE_ORDERVER" :
	  		ds_OrderVerList.setAllData(resultData.ds_OrderVerList);
	  		if(ds_OrderVerList.size() > -1) {
	  			ds_OrderVerList.setPosition(0);
	  			cf_RetrieveLworkProcessList() ;
	  		}
			break;
	  	case "RETRIEVE_LPROCESSCD" :
	  		ds_LProcessCdList.setAllData(resultData.ds_LProcessCdList);
	  		if(ds_LProcessCdList.size() > 0) {
	  			ds_LProcessCdList.setPosition(1);
	  			cf_RetrieveMworkProcessList();
	  		}
			break;
	  	case "RETRIEVE_MPROCESSCD" :
	  		ds_MProcessCdList.setAllData(resultData.ds_WkPrcss);
	  		if(ds_MProcessCdList.size() > 0) {
	  			ds_MProcessCdList.setPosition(1);
	  			cf_RetrieveSworkProcessList() ;
	  		}
			break;
	  	case "RETRIEVE_SPROCESSCD" :
	  		ds_SProcessCdList.setAllData(resultData.ds_WkPrcss);
	  		if(ds_SProcessCdList.size() > 0) {
	  			ds_SProcessCdList.setPosition(0);
	  		} else {
	  			ds_ReferenceList.clearData() ;
	  			ds_WorksheetList.clearData() ;
	  			ds_SafeList.clearData() ;
	  			ds_NoiticeList.clearData() ;
	  			ds_PerformerList.clearData() ;
	  			ds_ParallelList.clearData() ;
	  		}
			break;
	  	case "RETRIEVE_WORKMAT" :		//자재
	  		ds_SmatList.setAllData(resultData.ds_MatList);
	  		//예비품
	  		ds_SmatList.filter(
	                function (DataSetRow) {
	                    return DataSetRow.get("materialTp").indexOf("S") === 0;
	                });
	  		//소요자재
	  		ds_MmatList.setAllData(resultData.ds_MatList);
	  		ds_MmatList.filter(
	                function (DataSetRow) {
	                    return DataSetRow.get("materialTp").indexOf("M") === 0;
	                });
	  		//소요공기구
	  		ds_EmatList.setAllData(resultData.ds_MatList);
	  		ds_EmatList.filter(
	                function (DataSetRow) {
	                    return DataSetRow.get("materialTp").indexOf("E") === 0;
	                });
			break;
	  	case "RETRIEVE_WORKMAN" :		//인력
	  		ds_ManList.setAllData(resultData.ds_ManList);

			break;
	  	case "RETRIEVE_REFERENCE" :		//사고(참고사례)
	  		ds_ReferenceList.setAllData(resultData.ds_ReferenceList);

			break;
	  	case "RETRIEVE_WORKSHEET" :		//Work Sheet
	  		ds_WorksheetList.setAllData(resultData.ds_WorksheetList);

			break;
	  	case "RETRIEVE_SAFE" :		//안전요소
	  		ds_SafeList.setAllData(resultData.ds_SafeList);

			break;
	  	case "RETRIEVE_NOTICE" :		//주의사항
	  		ds_NoiticeList.setAllData(resultData.ds_NoiticeList);

			break;
	  	case "RETRIEVE_PERFORMER" :		//수행자확인
	  		ds_PerformerList.setAllData(resultData.ds_PerformerList);

			break;
	  	case "RETRIEVE_PARALLEL" :		//병행확인
	  		ds_ParallelList.setAllData(resultData.ds_ParallelList);

			break;
	  	case "RETRIEVE_MAKEUSB" :		//USB 데이타 만들기
	  		var jsonData = JSON.stringify(resultData.ds_WkPrcss) ;		//Json Data로 받음
	  		//a Tag로 Save As 뛰우기 위해 작업
            var uri = "data:text/json," + jsonData ;
	  		var anchor = document.body.appendChild(document.createElement("a"));
	  		var fileName = "Process.json";
            if ("download" in anchor) {
                anchor.download = fileName;
                anchor.href = uri ;
                anchor.click();
                document.body.removeChild(anchor);
            }
			break;
	  	case "SAVE_WORK_PROCESS" :
	  		ds_MProcessCdList.apply();
	  		ds_SProcessCdList.apply();
	  		ds_SmatList.apply();
	  		ds_MmatList.apply();
	  		ds_EmatList.apply();
	  		ds_ManList.apply();
	  		ds_ReferenceList.apply();
	  		ds_WorksheetList.apply();
	  		ds_SafeList.apply();
	  		ds_NoiticeList.apply();
	  		ds_PerformerList.apply();
	  		ds_ParallelList.apply();
	  		gf_ToastMsg('bqs_suc_save', 'primary', 'N') ;
			break;
	  	default :
	  		break;
	  }
}

/**
* @class Usb 자료생성
* @author Jason Park PARK
* @since 2017-03-20
* @version 1.0
*/
function f_MakeUsbData(params){
	var params = {
			bizCd : gv_bizCd,
			orderCd : $("#orderCd").val(),
			orderVer : $("#orderVer").val(),
			highProcessCd : ds_MProcessCdList.get(CdRowNum, "processCd")
	};
	var dataSets ={
	};
	gf_Transaction("RETRIEVE_MAKEUSB", "/wp/wk/retrieveWkSPrcss.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Usb 자료저장
* @author Jason Park PARK
* @since 2017-03-20
* @version 1.0
*/
function f_SaveUsbData(){
	ds_SProcessCdList.clearData() ;
    var fileObj = document.getElementsByName("file");
    fileObj[0].click();
}

/**
* @class Input Data Check
* @author Jason Park
* @since 2017-03-08
* @version 1.0
*/
function f_dataCheck(){
	for(var i=0 ; i < ds_AuthByUserList.size(); i++){
		if(ds_AuthByUserList.getStatus(i) == 'NORMAL'||ds_AuthByUserList.getStatus(i) == 'DELETE') continue ;
			if(!gf_Validate("required", ds_AuthByUserList.get(i, "userId"), "")){
				gf_AlertMsg("bqs.err.required", [gf_FindLang('User ID')]);
				return false;
				break;
			}

			if(!gf_Validate("required", ds_AuthByUserList.get(i, "privCd"), "")){
				gf_AlertMsg("bqs.err.required", [gf_FindLang('Authority')]);
				return false;
				break;
			}

			if(!gf_Validate("required", ds_AuthByUserList.get(i, "privStYmd"), "")){
				gf_AlertMsg("bqs.err.required", [gf_FindLang('Auth. Start Date')]);
				return false;
				break;
			}
			if(!gf_Validate("required", ds_AuthByUserList.get(i, "privEdYmd"), "")){
				gf_AlertMsg("bqs.err.required", [gf_FindLang('Auth. End Date')]);
				return false;
				break;
			}
		 }
	return true;
}

/**
* @class 버튼 Control
* @author
* @since 2017-03-08
* @version 1.0
*/
function f_MButtonChk(disabled){
	if(disabled == false) {
		$("#sAddRowSave").hide();
		$("#sDelRowSave").hide();
		$("#sCancelBtnSave").hide();

		$("#sMatAddRowSave").hide();
		$("#sMatDelRowSave").hide();
		$("#sMatCancelBtnSave").hide();
		$("#mMatAddRowSave").hide();
		$("#mMatDelRowSave").hide();
		$("#mMatCancelBtnSave").hide();
		$("#eMatAddRowSave").hide();
		$("#eMatDelRowSave").hide();
		$("#eMatCancelBtnSave").hide();
		$("#manAddRowSave").hide();
		$("#manDelRowSave").hide();
		$("#manCancelBtnSave").hide();
	} else {
		$("#sAddRowSave").show();
		$("#sDelRowSave").show();
		$("#sCancelBtnSave").show();

		$("#sMatAddRowSave").show();
		$("#sMatDelRowSave").show();
		$("#sMatCancelBtnSave").show();
		$("#mMatAddRowSave").show();
		$("#mMatDelRowSave").show();
		$("#mMatCancelBtnSave").show();
		$("#eMatAddRowSave").show();
		$("#eMatDelRowSave").show();
		$("#eMatCancelBtnSave").show();
		$("#manAddRowSave").show();
		$("#manDelRowSave").show();
		$("#manCancelBtnSave").show();
	}
}

/**
* @class 버튼 Control
* @author
* @since 2017-03-08
* @version 1.0
*/
function f_SButtonChk(disabled){
	if(disabled == false) {
		$("#referenceAddRowSave").hide();
		$("#referenceDelRowSave").hide();
		$("#referenceCancelBtnSave").hide();

		$("#worksheetAddRowSave").hide();
		$("#worksheetDelRowSave").hide();
		$("#worksheetCancelBtnSave").hide();

		$("#noticeAddRowSave").hide();
		$("#noticeDelRowSave").hide();
		$("#noticeCancelBtnSave").hide();

		$("#safeAddRowSave").hide();
		$("#safeDelRowSave").hide();
		$("#safeCancelBtnSave").hide();

		$("#performerAddRowSave").hide();
		$("#performerDelRowSave").hide();
		$("#performerCancelBtnSave").hide();

		$("#parallelAddRowSave").hide();
		$("#parallelDelRowSave").hide();
		$("#parallelCancelBtnSave").hide();
	} else {
		$("#referenceAddRowSave").show();
		$("#referenceDelRowSave").show();
		$("#referenceCancelBtnSave").show();

		$("#worksheetAddRowSave").show();
		$("#worksheetDelRowSave").show();
		$("#worksheetCancelBtnSave").show();

		$("#noticeAddRowSave").show();
		$("#noticeDelRowSave").show();
		$("#noticeCancelBtnSave").show();

		$("#safeAddRowSave").show();
		$("#safeDelRowSave").show();
		$("#safeCancelBtnSave").show();

		$("#performerAddRowSave").show();
		$("#performerDelRowSave").show();
		$("#performerCancelBtnSave").show();

		$("#parallelAddRowSave").show();
		$("#parallelDelRowSave").show();
		$("#parallelCancelBtnSave").show();
	}
}

/**
* @class Grid Attach File Popup Callback
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function f_gridFilePopCallbackM(ds_FileAttach){
	ds_MProcessCdList.set(ds_MProcessCdList.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
}

/**
* @class Grid Attach File Popup Callback
* @author Jason PARK
* @since 2017-03-08
* @version 1.0
*/
function f_gridFilePopCallbackS(ds_FileAttach){
	ds_SProcessCdList.set(ds_SProcessCdList.getPosition(), "fileAtchId", ds_FileAttach.get(0,"fileAtchId"));
}

/**
* @class Close Check
* @author
* @since 2017-03-08
* @version 1.0
*/
function cf_IsClosed(){
	if(!ds_MProcessCdList.isUpdate() || ds_SProcessCdList.isUpdate() ){
    	return gf_ConfirmMsg("bqs.cfm.tabClosed");
    }
}
