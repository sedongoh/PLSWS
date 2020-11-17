/**
4 * Organization Tree List
 */

var v_ReportData = [];
var ds_EmpList = new DataSet();	// Emp List

var v_EmpNm = "";
var v_OrgCd = "";

/**
 * Modal Popup 처리를 위한 필수 변수
 */
var v_CallbackFunc; 	//callback Function
var v_FstLvlPop = true; //Popup Level
var v_IsModal = false; 	//Modal Popup

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. 바인딩 초기화
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author Jun.
* @since 2013-04-04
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
* @class Parameter Init
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_InitParam()
{

	v_ReportData = datas.reportData;
	/**
	 * Modal Popup 처리를 위한 변수 초기화
	 */
	v_CallbackFunc = gf_IsNull(datas.callbackFunc) ? "" : datas.callbackFunc;
	v_FstLvlPop = gf_IsNull(datas.fstLvlPop) ? v_FstLvlPop : eval(datas.fstLvlPop);
	v_IsModal = gf_IsNull(datas.isModal) ? v_IsModal : eval(datas.isModal);
}

/**
* @class 컴포넌트 생성
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetComponents()
{
	// Modal 처리를 위한 공통 함수 호출
	gf_EnableOverlayOpener(false, v_FstLvlPop, v_IsModal);
}

/**
* @class When Form Onload - DataSet Binding
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetBinding()
{
}

/**
* @class Form Elemenet, Data 초기화
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_InitForm()
{
	cf_Loaded(v_ReportData);
	//alert(document.data2);
}

function cf_Loaded(params){
	var oReport = GetfnParamSet();

	/*
	oReport.type = "memo";
	oReport.datatype = "xml";
	oReport.rptname = "ga/signBox";
	oReport.dataset("XMLDS1").xpath = "gubun/test/Rows/Row";

	var dataXml = f_DataSetToXml(cols, datas);
	dataXml = "<gubun><test>" + dataXml + "</test></gubun>";
	oReport.data = dataXml;
	*/

	oReport.title = "Export Preview";
	for(var i = 0 ; i < params.length; i++){
		var param = params[i];
		var rebPage = oReport.reb("reb" + i );
		var rebCon = rebPage.con("XML1");

		rebPage.rptname = param.rptname;
		rebCon.type = "memo";
		rebCon.datatype = "xml";

		//oReport.reb("reb" + i ).dataset(param.dataName).xpath = "gubun/test/Rows/Row";
		rebCon.dataset(param.dataName).xpath = "gubun/test/Rows/Row";

		var dataXml = f_DataSetToXml(param.cols, param.datas);
		dataXml = "<gubun><test>" + dataXml + "</test></gubun>";
		rebCon.data = dataXml;

		if(typeof(param.arg) != "undefined"){
			for(key in param.arg){
				if(key == "cons") continue;
				rebPage.param(key).value = param.arg[key];
			}
		}
	}


	oReport.iframe($("#reportBox")[0]);
}



function f_RptOpenOof(actObj, url, cols, datas, rexparams){
	var dataSets = new Array();
	var dataSetNames = new Array();
	if(typeof(dataSet) != "undefined"){
		dataSets = gf_IsArray(dataSet)? dataSet : [dataSet]; // 배열인지를 확인하여 배열이아닐경우 배열로 변경함.
		dataSetNames = function(e){
								var r=new Array(); for(i in e){r[r.length] = e[i].name} return r
						   }(dataSets); //데이터셋명을 추출하여 배열에 담는다.
	}
	var oofXml = "";	// oof규격의 xml
	var dataXml = f_DataSetToXml(cols, datas);
	oofXml = f_ToRexpertXml(dataXml, url);//, dataSetNames, rexparams);
	return oofXml;
	//actObj.OpenOOF( oofXml ); // 반환된 xml형식의 OOF문구를  ActiveX의 OpenOOF 실행한다.
}

function f_DataSetToXml(cols, datas){
	result = f_DataSetToXmlScriptParser(cols, datas);	// xsl트랜스폼 모듈 로드 실패시 스크립트로 처리
	return result;
}

function f_DataSetToXmlScriptParser(cols, datas)
{
	var colNames = cols;
	var resultXml = "";
	resultXml += "<Rows>";
	resultXml += gf_GetRowXmls(datas, colNames);
	resultXml += "</Rows>";
	return resultXml;
}

function gf_GetRowXmls(datas, colNames)
{
	var rowCount = datas.length;
	var rowXmls = "";
	for(var i = 0 ; i < rowCount ; i++)
	{
		var rowXml = "<Row>";
		rowXml += gf_GetColXmls(datas, colNames, i);
		rowXml += "</Row>";
		rowXmls += rowXml;
	}
	return rowXmls;
}

function gf_GetColXmls(datas, colNames, rowIdx)
{
	var colXmls = "";
	for(var i = 0 ; i < colNames.length ; i++)
	{
		var colXml = "<"+colNames[i]+">";
		var value = datas[rowIdx][colNames[i]];
		value = typeof(value) == "undefined"? "" : value;
		colXml += f_ValueToCdata(value);
		colXml += "</"+colNames[i]+">";
		colXmls += colXml;
	}
	return colXmls;
}
function f_ValueToCdata(value){
	return "<"+"!["+"CDATA[" + value + "]" + "]" + ">";
}

function f_ToRexpertXml(xmlStr, url, datasetName, rexparams) {
	var sData = "";
	/*var xmlStrs = gf_IsArray(xmlStr)? xmlStr : [xmlStr];
	var datasetNames = gf_IsArray(datasetName)? datasetName : [datasetName];
	rexparams = typeof(rexparams) == "undefined"? {} : rexparams;*/
	sData = "<?xml version='1.0' encoding='utf-8'?>";
	sData += "<oof version ='3.0'>";
	sData += "<document title='report' enable-thread='0'>";
	sData += "<file-list>";
	sData += "<file type='reb' path='/RexServer30/rebfiles/" + url + ".reb'></file>";
	sData += "</file-list>";
	sData += "<connection-list>";
	sData += "<connection type='memo' namespace='*'>";
	sData += "<config-param-list>";
	sData += "<config-param name='data'>";
	sData += "<gubun>";
	/*for(var i = 0 ; i < datasetNames.length ; i ++){
		sData += "<" + datasetNames[i] +">";
		sData += xmlStrs[i];
		sData += "</" + datasetNames[i] +">";
	}*/
	sData += "<test>";
	sData += xmlStr;
	sData += "</test>";
	sData += "</gubun>";
	sData += "</config-param>";
	sData += "</config-param-list>";
	//for(var i = 0 ; i < datasetNames.length ; i ++){
		sData += "<content content-type='xml' namespace='test'>";
		sData += "<content-param name='root'>gubun/";
		sData += "test/Rows/Row</content-param>";
		sData += "<content-param name='preservedwhitespace'>1</content-param><content-param name='bindmode'>name</content-param></content>";
	//}
	sData += "</connection>";
	sData += "</connection-list>";
	sData += "<field-list>";
	/*for(key in rexparams){
		sData += "<field name=\""+key+"\"><![CDATA["+rexparams[key]+"]]]]><![CDATA[></field>";
	}*/
	sData += "</field-list>";
	sData += "<plugin-list>";
	sData += "</plugin-list>";
	sData += "</document>";
	sData += "</oof>";
	return sData;
}

/**
* @class Element, Compoment Event 처리
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetEventListener(){

	// 현재 지정된 회람목록을 결재문서에 사용함.ㅣ
	$("#btnConfirm").click(function(){
		f_Confirm();
	});

	// 회람목록 선택을 취소함
	$("#btnClose").click(function(){
		f_Close();
	});

	/**
	 * 팝업 close 이벤트 설정 및 정의
	 * child window를 모두 close 처리 하고 modal 일경우 부모창을 비활성화 시킨 것을 다시 활성화 처리 한다.
	 */
    gf_SetPopCloseEvent(v_IsModal, v_FstLvlPop);
    gf_EnableOverlayOpener(false, v_FstLvlPop, v_IsModal);
}

/**
* @class Transaction Callback 처리
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }

	  switch(strSvcId) {
	  	default :
	  		break;
	  }
}

/**
* @class 닫기 버튼 클릭시 수행되는 이벤트 함수
* @author
* @since 2013-04-12
* @version 1.0
*/
function f_Close() {

	self.close();
}