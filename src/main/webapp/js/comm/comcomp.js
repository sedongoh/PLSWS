﻿var menu;
/*
 * 01. 업무구분 			: 공통
 * 02. 스크립트 설명  	: 공통 component 관련 자바스크립트 라이브러리
 * 03. 작성자 				: PARK.
 * 04. 작성일 				: 2011.11.13
 */


/*----------------------------------------------------------------------------------
 * 설명   :  db 시퀀스 값 getting
 * 파라미터 : v_SequenceNm  -- db 시퀀스명
 * 리턴값   :
 * 작성자 : PARK.
 * 작성일 : 2011.11.13
 ----------------------------------------------------------------------------------------------*/

function gf_GetDBSequence(v_SequenceNm) {
    var returnVal = "";
    var gv_instcId = "";
    var params = {
        seqNm: v_SequenceNm,
         instcCd: gv_instcId
    };
    var ds_Sequence = new DataSet(["seqNum"]);

    var dataSets = {};
    gf_Transaction("SEL_SEQNO", "/util/retrieveSequenceData.xpl", params, dataSets, function (strSvcId, resultData) {

       //transaction determines whether the normal processing.
        if (!gf_ChkTransaction(strSvcId, resultData, true)) {
            return;
        }
        switch (strSvcId) {
            case "SEL_SEQNO" :
//            	ds_Sequence.setAllData(resultData.ds_Sequence);
                returnVal = resultData.ds_Sequence[0].seqNum;
                break;
            default :
                break;
        }

    }, false);

    return returnVal;

    /*var v_sSvcId		= "SEQNO";
     var v_sSvcAct		= "sys/common/util/retrieveSequenceData.xpl";
     var v_sInDataset    = "";
     var v_sOutDataset	= "";
     var instcId = gf_getSValue("EtcInfo", "instcId");

     var v_sArgument		= "seqNm=" + gf_SetQuote(v_SequenceNm)
     + " instcCd=" + instcId;
     var v_sCallback  = "";
     gf_Transaction(v_sSvcId, v_sSvcAct, v_sInDataset, v_sOutDataset, v_sArgument, v_sCallback, false);
     var returnVal = fv_GvSingleData;
     fv_GvSingleData = "";
     gf_Trace('gf_GetDBSequence->'+returnVal);
     return returnVal;*/
}

/*----------------------------------------------------------------------------------
 * 설명 		: param array를 param url로 변환
 *                gf_GetUrlWithParam( ['aaa=bbb,ccc=ddd&' ]);
 * 파라미터	: N/A
 * 리턴값 	    : 변환한 url
 * 작성자 		: 홍두희
 * 작성일 		: 2011.10
 ----------------------------------------------------------------------------------*/
function gf_GetUrlWithParam(params, aGubun) {
    var sGubun = '&';
    if (aGubun)
        sGubun = aGubun;
    var strRslt = "";
    for (var i in params) {
        strRslt += sGubun + i + "=" + gf_Hangle(params[i]);
    }
    if (strRslt.indexOf(sGubun) > -1)
        strRslt = strRslt.substring(sGubun.length, strRslt.length);
    return strRslt;
}

/*----------------------------------------------------------------------------------
 * 설명 		: 데이터셋에 공통코드를 등록한다. -- TODO: 향휴 comcomp.js 파일로 이전해야함
 * 작성자 		: PARK.
 * 작성일 		: 2020.07.14
 ----------------------------------------------------------------------------------*/
function gf_GetCommCds(CommGrpCd, dataSet, callback) {
    gf_GetCommCdsFromCache(CommGrpCd, dataSet, callback);
    /*$.ajax({
     url : "/code/retrieveCommCdComboList.xpl",
     data: { queryCommGrpCd: CommGrpCd, sysCd : "dnls" },
     headers: {
     Accept : "application/json+core; charset=utf-8",
     "Content-Type": "application/json+core; charset=utf-8"
     },
     async : false
     }).done(function(data) {
     //		gf_Trace("data : " + JSON.stringify(data));
     dataSet.setAllData(data.output1);
     if(typeof(callback) != "undefined")
     callback(CommGrpCd, data);
     });*/

    /*var loclCd = gf_GetCookie("loclCd");

     if ( !gf_IsNull(gv_BqsComm.code[loclCd][CommGrpCd]) ) {
     dataSet.setAllData(gv_BqsComm.code[loclCd][CommGrpCd]);
     if(typeof(callback) != "undefined")
     callback(CommGrpCd, gv_BqsComm.code[loclCd][CommGrpCd]);
     }*/
}
/*----------------------------------------------------------------------------------
 * 설명 		: 데이터셋에 다중공통코드를 등록한다.
 * 작성자 		: pochul2423.
 * 작성일 		: 2019.07.19
 ----------------------------------------------------------------------------------*/
function gf_GetMultiCommCds(CommGrpCd, dataSet,cookieId, callback) {
	var loclCd = gf_GetCookie(cookieId);

	try {
		if (!gf_IsNull(gv_BqsComm.code[loclCd][CommGrpCd])) {
			for(var i=0; i<gv_BqsComm.code[loclCd][CommGrpCd].length; i++)
			{
				dataSet.push({value: gv_BqsComm.code[loclCd][CommGrpCd][i].code, text:gv_BqsComm.code[loclCd][CommGrpCd][i].value});
			}
		}
		if (typeof(callback) != "undefined")
		{
			callback();
		}
	}
	catch(e){

	}

}

/*----------------------------------------------------------------------------------
 * 설명 			: script 파일에 캐시된 공통코드를 데이터셑에 가져온다.
 * 작성자 		: PARK.
 * 파라미터		: CommGrpCd : 공통코드 그룹번호
 *       		  dataSet   : 데이터셑 개체
 *                callback  : callback 함수
 * 리턴값 	    : N/A
 * 작성일 		: 2013.03.13
 ----------------------------------------------------------------------------------*/
function gf_GetCommCdsFromCache(CommGrpCd, dataSet, callback) {
    var loclCd = gf_GetCookie("loclCd");
    try {
        if (!gf_IsNull(gv_BqsComm.code[loclCd][CommGrpCd])) {
            dataSet.setAllData(gv_BqsComm.code[loclCd][CommGrpCd]);
        }
        if (typeof(callback) != "undefined")
            callback(CommGrpCd, gv_BqsComm.code[loclCd][CommGrpCd]);
    }
    catch (e) {
        gf_Trace("common code getting error cause " + e.message);
    }

}

/*----------------------------------------------------------------------------------
 * 설명 			: script 파일에 캐시된 공통코드를 데이터셑에 넣어준다. 공통코드성 자료를 즉시 반영 하기 위한 작업
 * 작성자 		: PARK.
 * 파라미터		: commGrpCd : 공통코드 그룹번호
 *       		  dataSet   : 데이터셑 개체
 *       		  findCode   : 찾을 컬럼
 *       		  findValue   : 찾을 값
 *                changeCode : 변경 컬럼
 *                changeValue : 변경 값
 *                callback  : callback 함수
 * 리턴값 	    : N/A
 * 작성일 		: 2013.03.13
 ----------------------------------------------------------------------------------*/
function gf_SetCommCds(commGrpCd, dataSet, findCode, findValue, changeCode, changeValue, callback) {
	//공통코드 재조회후 commCd_ko_KR.js 파일 새로 생성
	gf_Transaction("REFRESH_COMM_CD", "/sys/sysMgmt/commCd/refreshCommCd.xpl", {}, {}, function (strSvcId, resultData) {
        if (!gf_ChkTransaction(strSvcId, resultData, true)) {
            return;
        }
        switch (strSvcId) {
            case "REFRESH_COMM_CD" :
				var loclCd = gf_GetCookie("loclCd");
			    try {
			        if (!gf_IsNull(gv_BqsComm.code[loclCd][commGrpCd])) {		//생성된 js파일을 읽어 값을 넣어준다
			        	var dataSet = gv_BqsComm.code[loclCd][commGrpCd] ;
			        	for(var idx=0; idx< dataSet.length; idx++ ) {
			            	if(dataSet[idx].code == findValue) {
			            		if (gv_BqsComm.code[loclCd][commGrpCd][idx][findCode] == findValue) {
			            			gv_BqsComm.code[loclCd][commGrpCd][idx][changeCode] = changeValue ;
			            			dataSet.setAllData(gv_BqsComm.code[loclCd][CommGrpCd]);
			            			break ;
			            		}
			            	}
			            }
			        }
			        if (typeof(callback) != "undefined") {
			            callback(commGrpCd, gv_BqsComm.code[loclCd][commGrpCd]);
			        }
			    } catch (e) {
			        gf_Trace("common code setting error cause " + e.message);
			    }
                break;
            default :
                break;
        }

    }, false);
}

/*----------------------------------------------------------------------------------
 * 설명   :  공통코드 데이터셑 설정 함수
 * 파라미터 : v_sDsId      -- 데이터셑 아이디 ( 데이터셑 객체 아님 ),
 v_sCommGrpCd -- 공통코드 그룹
 * 리턴값   :
 * 작성자 :
 * 작성일 : 2011.04.13
 ----------------------------------------------------------------------------------------------*/
function gf_SetCommCdDataset(v_sDsId, v_sCommGrpCd, ref1, ref2, ref3, ref4) {
    var refFilter = "";
    if (!gf_IsNull(ref1)) {
        if (gf_IsNull(refFilter)) {
            refFilter = "refCd1 == '" + ref1 + "'";
        }
        else {
            refFilter = " && refCd1 == '" + ref1 + "'";
        }
    }
    if (!gf_IsNull(ref2)) {
        if (gf_IsNull(refFilter)) {
            refFilter = "refCd2 == '" + ref2 + "'";
        }
        else {
            refFilter = " && refCd2 == '" + ref2 + "'";
        }
    }
    if (!gf_IsNull(ref3)) {
        if (gf_IsNull(refFilter)) {
            refFilter = "refCd3 == '" + ref3 + "'";
        }
        else {
            refFilter = " && refCd3 == '" + ref3 + "'";
        }
    }
    if (!gf_IsNull(ref4)) {
        if (gf_IsNull(refFilter)) {
            refFilter = "refCd4 == '" + ref4 + "'";
        }
        else {
            refFilter = " && refCd4 == '" + ref4 + "'";
        }
    }
    var commCdCacheXPlatformUseYn = false;
    if (gf_getSValue('EtcInfo', 'commCdCacheXPlatformUseYn') == 'true') {
        commCdCacheXPlatformUseYn = true;
    }
    if (commCdCacheXPlatformUseYn == true) {
        var filter = "commGrpCd==" + gf_SetQuote(v_sCommGrpCd);
        if (!gf_IsNull(refFilter)) {
            filter += " && " + refFilter;
        }
        gds_CommCd.filter(filter);
        var nRowCnt = eval(v_sDsId).copyData(gds_CommCd, true);
        v_sDsId = gds_CommCd;
        gds_CommCd.filter("");
    } else {
        var v_tmpDs = new Dataset();
        this.addChild("v_tmpDs", v_tmpDs);
        var v_sSvcId = "COMMCD";
        var v_sSvcAct = "sys/common/code/retrieveCommCdComboList.xpl";
        var v_sInDataset = "";
        var v_sOutDataset = "v_tmpDs" + "=output1";
        var v_sArgument = "queryCommGrpCd=" + gf_SetQuote(v_sCommGrpCd)
            + " highLevelGroup="
            + " highLevelCode="
            + " refCd1=" + gf_SetQuote(ref1)
            + " refCd2=" + gf_SetQuote(ref2)
            + " refCd3=" + gf_SetQuote(ref3)
            + " refCd4=" + gf_SetQuote(ref4);
        var v_sCallback = "";
        gf_Transaction(v_sSvcId, v_sSvcAct, v_sInDataset, v_sOutDataset, v_sArgument, v_sCallback, false);
        var filter = "";
        if (!gf_IsNull(refFilter)) {
            filter = refFilter;
        }
        v_tmpDs.filter(filter);
        var nRowCnt = eval(v_sDsId).copyData(v_tmpDs, true);
        v_tmpDs.filter("");
        this.removeChild("v_tmpDs");
    }
}


/*----------------------------------------------------------------------------------
 * 설명   : Dataset의 Row가 바뀔 때 Binding 되어 있는 Key 콤포넌트들의 Enable 여부를 결정한다.
 *           Key 콤포넌트는 Dataset의 rowType이 신규인 경우만 활성화 된다.
 * 파라미터  : ds Dataset
 * 파라미터  : e DSRowPosChangeEventInfo
 * 파라미터  : componentObj 콤포넌트 객체
 * 리턴값 : N/A
 * 작성자 :
 ----------------------------------------------------------------------------------*/
/*function gf_EnableKeyCompForRowChanged(ds:Dataset, e:DSRowPosChangeEventInfo, componentObj)
 {
 if (ds.getRowType(e.newrow) ==  Dataset.ROWTYPE_INSERT)
 {
 componentObj.enable = true;
 }
 else
 {
 componentObj.enable = false;
 }
 }
 */

/*----------------------------------------------------------------------------------
 * 설명   : Combo 객체에 '선택하세요' 항목을 추가해 준다.
 * 파라미터  : v_dsComboObj Combo 객체
 * 파라미터  : v_sValue 추가할 value(name)
 * 파라미터  : v_sCode 추가할 code
 * 파라미터  : v_nRow 추가할 Row Index
 * 파라미터  : v_sValueColumn 추가할 value의 컬럼명
 * 파라미터  : v_sCodeColumn 추가할 code의 컬럼명
 * 리턴값 : N/A
 * 작성자 :
 ----------------------------------------------------------------------------------*/
function gf_InsertDefaultRowForCombo(v_dsComboObj, v_sValue, v_sCode, v_nRow, v_sValueColumn, v_sCodeColumn) {
    var v_sValueColumnSel;
    var v_sCodeColumnSel;
    if (!gf_IsNull(v_nRow)) {
        v_dsComboObj.insertRow(v_nRow);
    } else {
        v_dsComboObj.insertRow(0);
    }
    if (gf_IsNull(v_sValueColumn)) {
        v_sValueColumnSel = 'value';
    } else {
        v_sValueColumnSel = v_sValueColumn;
    }
    if (gf_IsNull(v_sValueColumn)) {
        v_sCodeColumnSel = 'code';
    } else {
        v_sCodeColumnSel = v_sCodeColumn;
    }
    if (!gf_IsNull(v_sValue)) {
        if (v_sValue == '선택') {
            v_sValue == '선택하세요';
        }
        v_dsComboObj.setColumn(0, v_sValueColumnSel, v_sValue);
    } else {
        v_dsComboObj.setColumn(0, v_sValueColumnSel, ' ');
    }
    if (!gf_IsNull(v_sCode)) {
        v_dsComboObj.setColumn(0, v_sCodeColumnSel, v_sCode);
    } else {
        v_dsComboObj.setColumn(0, v_sCodeColumnSel, '');
    }
}


/*----------------------------------------------------------------------------------
 * 설명   :  공통코드 데이터셑 쿼리 주입
 * 파라미터 : v_sDsId  -- 데이터셑 아이디 ( 데이터셑 객체 아님 ),
 v_sQuery -- 처리하고자 하는 쿼리string path 및 쿼리 Param (Get방식 표현식)
 * 리턴값   :
 * 작성자 :
 * 작성일 : 2011.04.13
 ----------------------------------------------------------------------------------------------*/
function gf_SetComboWithQuery(v_sDsId, v_sQuery) {
    var v_sSvcId = "COMMCD";
    var v_sSvcAct = "sys/common/util/retrieveSimpleData.xpl";
    var v_sInDataset = "";
    var v_sOutDataset = v_sDsId + "=output";
    var v_sArgument = "qUrlQuery=" + gf_SetQuote(v_sQuery);
    var v_sCallback = "";
    var v_sUrl = v_sQuery.toLowerCase();
    gf_getAppUrl(v_sUrl);
    //gf_Trace('v_sUrl:' + v_sUrl +  ' / gv_CenterTx:' + gv_CenterTx);
    gf_Transaction(v_sSvcId, v_sSvcAct, v_sInDataset, v_sOutDataset, v_sArgument, v_sCallback, false, gv_CenterTx);
}
/*----------------------------------------------------------------------------------
 * 설명 :    캘린더 컴포넌트 이벤트 주입
 * 파라미터 :    calendar -
 * 리턴값 :  none
 * 작성자 : PARK.
 * 작성일 : 2011.11.11
 ---------------------------------------------------------------------*/
/*function gf_CalendarFromToValidate(calSrce:Calendar, calComp:Calendar, sValidExpr) {
 calSrce._compObj = calComp;
 calSrce._validExpOri = sValidExpr;
 calComp._compObj = calSrce;
 calSrce.canchange.addHandler(
 function(obj:Calendar, e:ChangeEventInfo)
 {
 var calToValue = obj._compObj.value;
 obj.validExp     = obj._validExpOri + calToValue;
 }
 );
 calComp.canchange.addHandler(
 function(obj:Calendar, e:ChangeEventInfo)
 {
 //var calToValue = objCalComp.value;
 obj._compObj.validExp     = obj._compObj._validExpOri + e.postvalue;
 }
 );
 }
 */

/*----------------------------------------------------------------------------------
 * 설명 		: span태그에 사용자검색 컴포넌트를 세팅한다. -- TODO: 향휴 comcomp.js 파일로 이전해야함
 * 작성자 		: PARK.
 * 작성일 		: 2020.07.14
 ----------------------------------------------------------------------------------*/
var gv_ComponentOpenerCallbacks = {};
var gv_MultiSelectGridSetting = {
    datatype: "local",
    colNames: [gf_FindLang('Code'), gf_FindLang('Value'), gf_FindLang('Type')],
    colModel: [
        {name: 'code', index: 'code', width: 40},
        {name: 'value', index: 'value', width: 40},
        {name: 'type', index: 'type', width: 20}
    ],
    shrinkToFit: true,	// 그리드 크기에 컬럼을 비율로 맞출지 여부
    height: 100,
    height: 70,
    sortorder: "asc"
};
function gf_SetMultiSelectComponent(elm, option) {
    var urls = {
        org: "/sys/jsp/comp/orgPop.jsp",
        user: "/sys/jsp/comp/orgUserPop.jsp",
        emp: "/sys/jsp/comp/orgEmpPop.jsp",
        orgByUser: "/sys/jsp/comp/orgUserPop.jsp",
        orgByEmp: "/sys/jsp/comp/orgEmpPop.jsp"
    }
    var dataSet = new DataSet(["code", "value", "type"]); // type: E(사원), U(사용자), O(조직)
    var defaultOption = {
        type: "org",  // org, user, emp, orgByUser, orgByEmp
        view: "layer", // layer, grid
        colNames: null,	// TODO: 받아온 컬럼명으로 그리드를 세팅함.
        allDeleteBtn: true, // grid Type only
        deleteBtn: true, // grid Type only
        callback: null
    };

    var now = $.now();
    var callbackFunc = "callback_" + now;
    var gridId = "grid_" + now;

    option = typeof(option) == "undefined" ? {} : option;
    option = $.extend(defaultOption, option);

    var layerBaseTemplate = "<span class=\"select-view\"></span><img src=\"" + gv_ContextPath + "/images/common/btn_search.png\" class=\"ico ico-search\"/>";
    var gridBaseTemplate = "<div class=\"btn-area\">                                        "
        + "	<a class=\"btn s4 comp-select\"><span>Select</span></a>        "
        + "	<a class=\"btn s4 comp-delete\"><span>Delete</span></a>     "
        + "	<a class=\"btn s4 comp-all-delete\"><span>All Delete</span></a>  "
        + "</div>                                                         ";
    var gridTemplate = "<div style=\"clear:both\"><table id=\"" + gridId + "\"></table></div>";
    var addHtml = "";

    elm.data("dataSet", dataSet);

    if (option.view == "layer") {
        addHtml = layerBaseTemplate + gridTemplate;
    } else {
        addHtml = gridBaseTemplate + gridTemplate;
    }
    elm.css({display: "block"});
    elm.append(addHtml);

    var gridElm = $("#" + gridId);
    gridElm = $("#" + gridId).jqGrid(gv_MultiSelectGridSetting);
    dataSet.bind($("#" + gridId));

    gv_ComponentOpenerCallbacks[callbackFunc] = function (argDataSet) {
        var list = [];
        var size = argDataSet.size();
        for (var i = 0; i < size; i++) {
            var row = argDataSet.get(i);
            if (row.hasOwnProperty("userId")) {
                list.push({
                    code: row.userId,
                    value: row.userNm,
                    type: "u"
                });
            } else if (row.hasOwnProperty("empNo")) {
                list.push({
                    code: row.empNo,
                    value: row.empNm,
                    type: "e"
                });
            } else {
                list.push({
                    code: row.orgCd,
                    value: row.orgNm,
                    type: "o"
                });
            }
        }
        dataSet.setAllData(list);

        if (option.view == "layer") {
            var values = "";
            for (var i = 0; i < dataSet.size(); i++) {
                if (i > 0) values += ", ";
                values += dataSet.get(i, "value");

            }
            elm.find(".select-view").text(values);
        }
    };
    // select pop open
    elm.on("click", ".comp-select,.ico-search", function (e) {
        var paramDatas = dataSet.getAll();
        for (var i = 0; i < paramDatas.length; i++) {
            if (paramDatas[i].type == "u") {
                paramDatas[i] = {
                    userId: paramDatas[i].code,
                    userNm: paramDatas[i].value
                };
            } else if (paramDatas[i].type == "e") {
                paramDatas[i] = {
                    empNo: paramDatas[i].code,
                    empNm: paramDatas[i].value
                };
            } else if (paramDatas[i].type == "o") {
                paramDatas[i] = {
                    orgCd: paramDatas[i].code,
                    orgNm: paramDatas[i].value
                };
            }
        }

        var datas = {};
        var v_Height = 450;

        if (option.type == "user") {
            datas.userDatas = paramDatas;
            datas.type = "user";
            v_Height = 610;
        } else if (option.type == "orgByUser") {
            datas.userDatas = paramDatas;
            v_Height = 500;
        } else if (option.type == "emp") {
            datas.empDatas = paramDatas;
            datas.type = "emp";
            v_Height = 500;
        } else if (option.type == "orgByEmp") {
            datas.empDatas = paramDatas;
            v_Height = 500;
        } else {
            datas.orgDatas = paramDatas;
            v_Height = 550;
        }
        var openerCallback = "gv_ComponentOpenerCallbacks['" + callbackFunc + "']";
        var newWin = gf_PostOpen(urls[option.type], null, "toolbar=no,scrollbars=no,width=700,height=" + v_Height, datas, false, true, openerCallback);
    });
    // delete
    elm.on("click", ".comp-delete", function (e) {
        var pos = dataSet.getPosition();
        if (pos > -1)
            dataSet.remove(pos);
    });
    // delete All
    elm.on("click", ".comp-all-delete", function (e) {
        dataSet.clear();
    });

    if (option.view == "layer") {
        gridElm.parents(".ui-jqgrid:first").hide();
        var elmWidth = elm.width();
        var btnWidth = elm.find(".ui-icon").width();
        elm.find(".select-view").width(elmWidth - btnWidth - 5);
    } else {
        var elmWidth = elm.width();
        $("#" + gridId).setGridWidth(elmWidth);
    }

}
function gf_SetUserComponent(elm, option) {
    var codeWidth = 58;
    var defaultOption = {
        baseId: null,
        id: "_id",
        name: "_name",
        btn: "_btn",
        showValue: true,
        showButton: true,
        callback: null,
        width: null,
        orgCd: ""
    };

    if (typeof(option) != "undefined") {
        if (typeof(option) == "function")
            option = {callback: option};

        option = $.extend(defaultOption, option);
    } else {
        option = $.extend(defaultOption, {});
    }

    if (option.baseId == null)
        option.baseId = elm.attr("id");

    var baseId = option.baseId;
    var width = option.width == null ? elm.width() : option.width;


    var inputElmId = baseId + option.id;
    var inputElmName = baseId + option.name;
    var inputElmBtn = baseId + option.btn;
    var callback = option.callback;
    var callbackFunc = "callback_" + $.now();

    elm.css({
        overflow: "hidden",
        "vertical-align": "middle",
        "display": "inline-block",
        height: 20,
        "white-space": "nowrap"
    });
    width = option.width == null ? elm.width() : option.width;

    var userIdBox = $("<input id=\"" + inputElmId + "\" name=\"" + inputElmId + "\" type=\"text\" class=\"text\" readonly/>")
        .css({width: codeWidth}).addClass("text")
        .appendTo(elm);
    var userNameBox = $("<input id=\"" + inputElmName + "\" name=\"" + inputElmName + "\" type=\"text\" class=\"text\" />")
        .css({width: (width - 15) - codeWidth}).addClass("text")
        .appendTo(elm);
    var userSearchBtn = $("<img id=\"" + inputElmBtn + "\" src=\"" + gv_ContextPath + "/images/common/btn_search.png\" class=\"ico ico-search\"/>")
        .css({width: 12, height: 16, "display": "inline-block"})
        .appendTo(elm);
    userNameBox.attr("parent-org-cd", option.orgCd);

    if (option.showValue == false) {
        var hideWidth = userIdBox.outerWidth();
        userIdBox.css({display: "none"});
        userNameBox.width(userNameBox.width() + hideWidth);
    }
    if (option.showButton == false) {
        var hideWidth = userSearchBtn.outerWidth();
        userSearchBtn.css({display: "none"});
        userNameBox.width(userNameBox.width() + hideWidth);
    }

    $(window).resize(function () {
        elm.hide();
        userIdBox.hide();
        userNameBox.hide();
        userSearchBtn.hide();
        setTimeout(function () {
            elm.show();
            width = option.width == null ? elm.width() : option.width;
            userIdBox.css({width: codeWidth});
            userNameBox.css({width: (width - 15) - codeWidth});
            userSearchBtn.css({width: 12, height: 16});
            userIdBox.show();
            userNameBox.show();
            userSearchBtn.show();

            if (option.showValue == false) {
                var hideWidth = userIdBox.outerWidth();
                userIdBox.css({display: "none"});
                userNameBox.width(userNameBox.width() + codeWidth);
            }
            if (option.showButton == false) {
                var hideWidth = userSearchBtn.outerWidth();
                userSearchBtn.css({display: "none"});
                userNameBox.width(userNameBox.width() + hideWidth);
            }
        }, 1);
    });


    var openerCallback = gv_ComponentOpenerCallbacks[callbackFunc] = function (data) {
        elm.data("data", data);
        userIdBox.val(data.userId);
        userNameBox.val(data.userNm);
        $(userIdBox, userNameBox).trigger("change");

        if (callback != null)
            callback(data.userId, data.userNm, data);
    };

    userNameBox.keyup(function (event) {
        if (event.which == 13) {
            if (userNameBox.val() == "") {
                return;
            }
            var data = {
                searchVal: userNameBox.val(),
                orgCd: userNameBox.attr("parent-org-cd")
            };

            $.ajax({
                url: gv_ContextPath + "/user/retrieveUserList.xpl",
                data: data,
                headers: {
                    Accept: "application/json+core; charset=utf-8",
                    "Content-Type": "application/json+core; charset=utf-8"
                }
            }).done(function (data) {
                var dataLength = (data.output1 == null) ? -1 : data.output1.length;
                switch (dataLength) {
                    //검색 된 사용자가 1건 일 경우
                    case 1 :
                        //데이터 리턴
                        openerCallback({
                            userId: data.output1[0].userId,
                            userNm: data.output1[0].userNm
                        });
                        break;
                    default :
                        userSearchBtn.trigger('click');
                        ;
                        break;
                }
            });
        }
    }).add(userIdBox).dblclick(function () {
        var data = {
            userId: "",
            userNm: ""
        }
        openerCallback(data);
    });

    userSearchBtn.click(function (event) {

        var datas = {
            searchVal: userNameBox.val(),
            orgCd: userNameBox.attr("parent-org-cd")
        };
        var openerCallback = "gv_ComponentOpenerCallbacks['" + callbackFunc + "']";
        var newWin = gf_PostOpen("/sys/jsp/comp/userSelect.jsp", null, "toolbar=no,scrollbars=no,width=600,height=486", datas, false, true, openerCallback);
    });
}

/*----------------------------------------------------------------------------------
 * 설명 		: span태그에 사용자검색 컴포넌트를 세팅한다. -- TODO: 향휴 comcomp.js 파일로 이전해야함
 * 작성자 		: PARK.
 * 작성일 		: 2020.07.14
 ----------------------------------------------------------------------------------*/
function gf_SetEmpComponent(elm, option, popTp) {
    var codeWidth = 58;
    var defaultOption = {
        baseId: null,
        id: "_id",
        name: "_name",
        btn: "_btn",
        showValue: true,
        showButton: true,
        callback: null,
        width: null,
        orgCd: "",
        isRtrd: "Y",
        isAllOrg: "N"
    };
    if (typeof(option) != "undefined") {
        if (typeof(option) == "function")
            option = {callback: option};

        option = $.extend(defaultOption, option);
    } else {
        option = $.extend(defaultOption, {});
    }
    if (option.baseId == null)
        option.baseId = elm.attr("id");

    var baseId = option.baseId;
    var width = option.width == null ? elm.width() : option.width;

    var inputElmId = baseId + option.id;
    var inputElmName = baseId + option.name;
    var inputElmBtn = baseId + option.btn;
    var callback = option.callback;
    var callbackFunc = "callback_" + $.now();

    elm.css({overflow: "hidden", "vertical-align": "middle"});

    var empNoBox = $("<input id=\"" + inputElmId + "\" name=\"" + inputElmId + "\" type=\"text\" readonly/>")
        .css({width: codeWidth}).addClass("text")
        .appendTo(elm);
    var empNameBox = $("<input id=\"" + inputElmName + "\" name=\"" + inputElmName + "\" type=\"text\" />")
        .css({width: (width - 20) - codeWidth}).addClass("text")
        .appendTo(elm);
    var empSearchBtn = $("<img id=\"" + inputElmBtn + "\" src=\"" + gv_ContextPath + "/images/common/btn_search.png\" class=\"ico ico-search\"/>")
        .css({width: 12, height: 16, "display": "inline-block"})
        .appendTo(elm);

    empNameBox.attr("parent-org-cd", option.orgCd);

    if (option.showValue == false) {
        var hideWidth = empNoBox.width();
        empNoBox.css({display: "none"});
        empNameBox.width(empNameBox.width() + hideWidth);
    }

    var openerCallback = gv_ComponentOpenerCallbacks[callbackFunc] = function (data) {
        elm.data("data", data);
        empNoBox.val(data.empNo);
        empNameBox.val(data.empNm);
        $(empNoBox, empNameBox).trigger("change");

        if (callback != null)
            callback(data.empNo, data.empNm, data);
    };

    empNameBox.keyup(function (event) {
        if (event.which == 13) {
            if (empNameBox.val() == "") {
                return;
            }
            var datas = {
                empNm: empNameBox.val(),
                orgCd: empNameBox.attr("parent-org-cd"),
                isRtrd: option.isRtrd
            };
            if (option.isAllOrg == "N")
                try {
                    datas.privTp = gf_GetCurMenu().privTp;
                } catch (e) {
                    datas.privTp = null;
                }
            ;

            $.ajax({
                url: gv_ContextPath + "/sys/comp/comp/retrieveCommEmp.xpl",
                data: datas,
                headers: {
                    Accept: "application/json+core; charset=utf-8",
                    "Content-Type": "application/json+core; charset=utf-8"
                }
            }).done(function (data) {
                var dataLength = (data.ds_CommEmp == null) ? -1 : data.ds_CommEmp.length;
                switch (dataLength) {
                    //검색 된 사용자가 1건 일 경우
                    case 1 :
                        //데이터 리턴
                        openerCallback({
                            empNo: data.ds_CommEmp[0].empNo,
                            empNm: data.ds_CommEmp[0].empNm,
                            orgCd: data.ds_CommEmp[0].orgCd,
                            orgNm: data.ds_CommEmp[0].orgNm
                        });
                        break;
                    default :
                        empSearchBtn.trigger('click');
                        ;
                        break;
                }
            });
        }
    }).add(empNoBox).dblclick(function () {
        var data = {
            empNo: "",
            empNm: ""
        };
        openerCallback(data);
    });
    empSearchBtn.click(function (event) {

        var datas = {
            empNm: empNameBox.val(),
            orgCd: empNameBox.attr("parent-org-cd"),
            isRtrd: option.isRtrd
        };
        if (option.isAllOrg == "N")
            try {
                datas.privTp = gf_GetCurMenu().privTp;
            } catch (e) {
                datas.privTp = null;
            }
        ;
        var openerCallback = "gv_ComponentOpenerCallbacks['" + callbackFunc + "']";

        if (popTp == 'S') {
            var newWin = gf_PostOpen("/sys/jsp/comp/empSelect.jsp", null, "toolbar=no,scrollbars=no,width=600,height=486", datas, false, true, openerCallback);
        } else {
            var newWin = gf_PostOpen("/sys/jsp/comp/empCfrmPop.jsp", null, "toolbar=no,scrollbars=no,width=800,height=655", datas, false, true, openerCallback);
        }
    });
}

/*----------------------------------------------------------------------------------
 * 설명 		: span태그에 사용자검색 컴포넌트를 세팅한다. -- TODO: 향휴 comcomp.js 파일로 이전해야함
 * 작성자 		: PARK.
 * 작성일 		: 2020.07.14
 ----------------------------------------------------------------------------------*/
function gf_SetOrgComponent(elm, option, popTp) {
    var codeWidth = 48;
    var defaultOption = {
        baseId: null,
        id: "_id",
        name: "_name",
        btn: "_btn",
        showValue: true,
        showButton: true,
        callback: null,
        width: null,
        beforePopup: null
    };
    if (typeof(option) != "undefined") {
        if (typeof(option) == "function")
            option = {callback: option};

        option = $.extend(defaultOption, option);
    } else {
        option = $.extend(defaultOption, {});
    }
    if (option.baseId == null)
        option.baseId = elm.attr("id");

    var baseId = option.baseId;

    var inputElmId = baseId + option.id;
    var inputElmName = baseId + option.name;
    var inputElmBtn = baseId + option.btn;
    var callback = option.callback;
    var callbackFunc = "callback_" + $.now();

    elm.css({
        height: "100%"
    });
//    var width = option.width == null ? elm.width() : option.width;

    var orgCdBox = $("<input id=\"" + inputElmId + "\" name=\"" + inputElmId + "\" type=\"text\" readonly/>")
        .css({width: "45%", display: "inline-block"}).addClass("form-control form-control-sm")
        .appendTo(elm);
    var orgSearchBtn = $("<a id=\"" + inputElmBtn + "\" ><i class='fab fa-sistrix'></i></a>")
	    .css({cursor:"pointer", display: "inline-block", margin: "0px 3px"})
	    .appendTo(elm);
    var orgNameBox = $("<input id=\"" + inputElmName + "\" name=\"" + inputElmName + "\" type=\"text\" />")
        .css({width: "45%", display: "inline-block"}).addClass("form-control form-control-sm")
        .appendTo(elm);

//    $(window).resize(function () {
//        width = option.width == null ? elm.width() : option.width;
//        orgCdBox.css({width: codeWidth});
//        orgNameBox.css({width: (width - 19) - codeWidth});
//        orgSearchBtn.css({width: 12, height: 16, "display": "inline-block"});
//    });

    if (option.showValue == false) {
        var hideWidth = orgCdBox.width();
        orgCdBox.css({display: "none"});
        orgNameBox.width(orgNameBox.width() + hideWidth);
    }

    var openerCallback = gv_ComponentOpenerCallbacks[callbackFunc] = function (data) {
        elm.data("data", data);
        orgCdBox.val(data.orgCd);
        orgNameBox.val(data.orgNm);
        $(orgCdBox, orgNameBox).trigger("change");

        if (callback != null)
            callback(data.orgCd, data.orgNm, data);
    };

    orgNameBox.keyup(function (event) {
        if (event.which == 13) {
            if (orgNameBox.val() == "") {
                return;
            }
            $.ajax({
                url: gv_ContextPath + "/sys/comp/comp/retrieveCommOrg.xpl",
                data: {orgNm: orgNameBox.val(), privTp: gf_GetCurMenu().privTp},
                headers: {
                    Accept: "application/json+core; charset=utf-8",
                    "Content-Type": "application/json+core; charset=utf-8"
                }
            }).done(function (data) {
                var dataLength = (data.output1 == null) ? -1 : data.output1.length;
                switch (dataLength) {
                    //검색 된 사용자가 1건 일 경우
                    case 1 :
                        //데이터 리턴
                        openerCallback({
                            orgCd: data.output1[0].orgCd,
                            orgNm: data.output1[0].orgNm
                        });
                        break;
                    default :
                        orgSearchBtn.trigger('click');
                        ;
                        break;
                }
            });
        }
    }).add(orgCdBox).dblclick(function () {
        var data = {
            orgCd: "",
            orgNm: ""
        };
        openerCallback(data);
    });

    orgSearchBtn.click(function (event) {
        if (option.beforePopup != null)
            option.beforePopup(option);

        var datas = {
            orgNm: orgNameBox.val(),
            orgTp: option.orgTp
        };
        var openerCallback = "gv_ComponentOpenerCallbacks['" + callbackFunc + "']";
        if (popTp == 'S') {
            var newWin = gf_PostOpen("/sys/jsp/comp/orgSelect.jsp", null, "toolbar=no,scrollbars=no,width=600,height=486", datas, true, true, openerCallback);
        } else {
            var newWin = gf_PostOpen("/sys/jsp/comp/orgPop.jsp", null, "toolbar=no,scrollbars=no,width=500,height=500", datas, true, true, openerCallback);
        }
    });
}

function gf_SetOrgByUserComponent(elm, option) {
    var defaultOption = {
        baseId: null,
        byText: "User ID",

        orgBaseId: "_org",
        orgId: "_id",
        orgName: "_name",
        orgBtn: "_btn",
        orgShowValue: false,
        orgShowButton: true,
        orgCallback: null,

        userBaseId: "_user",
        userId: "_id",
        userName: "_name",
        userBtn: "_btn",
        userShowValue: false,
        userShowButton: true,
        userCallback: null
    };

    if (typeof(option) != "undefined") {
        if (typeof(option) == "function")
            option = {callback: option};

        option = $.extend(defaultOption, option);
    } else {
        option = $.extend(defaultOption, {});
    }
    if (option.baseId == null)
        option.baseId = elm.attr("id");

    var orgOldCallback = option.orgCallback;
    var baseWidth = elm.width();
    var byText = null;

    if (option.byText != "") {
        byText = $("<span>").text(option.byText).css({"margin": "0 5px", "min-width": "0"}).addClass("subject");
        elm.append(byText);
        baseWidth -= byText.width();
        elm.empty();
    }

    baseWidth = baseWidth / 2;

    var oldOrgCd;
    option.orgCallback = function (orgCd, orgNm) {
        var orgCdElm = elm.find("[id~='" + option.orgBaseId + option.orgId + "']");
        var orgNmElm = elm.find("[id~='" + option.orgBaseId + option.orgName + "']");
        var userIdElm = elm.find("[id~='" + option.userBaseId + option.userId + "']");
        var userNmElm = elm.find("[id~='" + option.userBaseId + option.userName + "']");
        if (oldOrgCd != orgCd) {
            oldOrgCd = orgCd;
            userIdElm.val("");
            userNmElm.val("");
            userNmElm.attr("parent-org-cd", orgCd);
        }
        if (orgOldCallback != null) {
            orgOldCallback(orgCd, orgNm);
        }
    };

    var orgOption = {
        baseId: option.baseId + option.orgBaseId,
        id: option.orgId,
        name: option.orgName,
        btn: option.orgBtn,
        showValue: option.orgShowValue,
        showButton: option.orgShowButton,
        callback: option.orgCallback,
        width: baseWidth
    };

    gf_SetOrgComponent(elm, orgOption);
    oldOrgCd = elm.find("[id~='" + option.orgBaseId + option.orgId + "']").val();

    if (byText != null) {
        elm.append(byText);
    }

    var userOption = {
        baseId: option.baseId + option.userBaseId,
        id: option.userId,
        name: option.userName,
        btn: option.userBtn,
        showValue: option.userShowValue,
        showButton: option.userShowButton,
        callback: option.userCallback,
        width: baseWidth
    };
    gf_SetUserComponent(elm, userOption);
    elm.width(baseWidth);
};

function gf_SetOrgByEmpComponent(elm, option) {
    var defaultOption = {
        baseId: null,
        byText: "Emp.No",

        orgBaseId: "_org",
        orgId: "_id",
        orgName: "_name",
        orgBtn: "_btn",
        orgShowValue: false,
        orgShowButton: true,
        orgCallback: null,

        empBaseId: "_emp",
        empId: "_id",
        empName: "_name",
        empBtn: "_btn",
        empShowValue: false,
        empShowButton: true,
        empCallback: null
    };

    if (typeof(option) != "undefined") {
        if (typeof(option) == "function")
            option = {callback: option};

        option = $.extend(defaultOption, option);
    }
    if (option.baseId == null)
        option.baseId = elm.attr("id");

    var orgOldCallback = option.orgCallback;
    var baseWidth = elm.width();
    var byText = null;

    if (option.byText != "") {
        byText = $("<span>").text(option.byText).css({"margin": "0 5px", "min-width": "0"}).addClass("subject");
        elm.append(byText);
        baseWidth -= byText.width();
        elm.empty();
    }

    baseWidth = baseWidth / 2;

    var oldOrgCd;
    option.orgCallback = function (orgCd, orgNm) {
        var orgCdElm = elm.find("[id~='" + option.orgBaseId + option.orgId + "']");
        var orgNmElm = elm.find("[id~='" + option.orgBaseId + option.orgName + "']");
        var empNoElm = elm.find("[id~='" + option.empBaseId + option.empId + "']");
        var empNmElm = elm.find("[id~='" + option.empBaseId + option.empName + "']");
        if (oldOrgCd != orgCd) {
            oldOrgCd = orgCd;
            empNoElm.val("");
            empNmElm.val("");
            empNmElm.attr("parent-org-cd", orgCd);
        }
        if (orgOldCallback != null) {
            orgOldCallback(orgCd, orgNm);
        }
    };

    var orgOption = {
        baseId: option.baseId + option.orgBaseId,
        id: option.orgId,
        name: option.orgName,
        btn: option.orgBtn,
        showValue: option.orgShowValue,
        showButton: option.orgShowButton,
        callback: option.orgCallback,
        width: baseWidth
    };

    gf_SetOrgComponent(elm, orgOption);
    oldOrgCd = elm.find("[id~='" + option.orgBaseId + option.orgId + "']").val();

    if (byText != null) {
        elm.append(byText);
    }

    var empOption = {
        baseId: option.baseId + option.empBaseId,
        id: option.empId,
        name: option.empName,
        btn: option.empBtn,
        showValue: option.empShowValue,
        showButton: option.empShowButton,
        callback: option.empCallback,
        width: baseWidth
    };
    gf_SetEmpComponent(elm, empOption);
    elm.width(baseWidth);
};

/*----------------------------------------------------------------------------------
 * 설명 		: Grid에 셀렉터박스를 삽입함
 * 작성자 		: PARK.
 * 작성일 		: 2020.07.14
 ----------------------------------------------------------------------------------*/
function gf_BindInnerSelect(curVal, opt, select) {
    var index = 0;
    var options = select.options;

    while (index < options.length) {
        if (curVal == options.item(index).text) {
            options.selectedIndex = index;
            $(select).trigger("change");
            break;
        }
        index++;
    }
    if (index == options.length) {
        options.selectedIndex = 0;
        $(select).trigger("change");
    }

    return select;
}

/*----------------------------------------------------------------------------------
 * 설명 		: Grid에 해당 컬럼의 에디터모드가 종료되었을때... 해당 Cell에 데이터를 삽입함.
 * 작성자 		: PARK.
 * 작성일 		: 2020.07.14
 ----------------------------------------------------------------------------------*/
function gf_BindValue(elem, oper, value, opt) {
    opt = typeof(opt) != "undefined" ? opt : {type: "default"};
    if (oper === 'get') {
        if (opt.type == "default") {
            return $(elem).val();
        } else if (opt.type == "date") {
            var val = $(elem).find("input").val();
            ;
            var orgFormat = opt.orgFormat;
            var viewFormat = opt.viewFormat;
            val = $.datepicker.formatDate(viewFormat, $.datepicker.parseDate(orgFormat, val));
            return val;
        }
    }
}

/*----------------------------------------------------------------------------------
 * 설명 		: Grid화면에 출력되는 포맷설정.
 * 				- 일반모드 :  해당 Row가 그려질때 출력될 Cell의 값을 설정
 * 				- 에디터모드 : 해당 Row가 에디터가 끝났을때 Cell의 데이터를 핸들링하는 경우
 * 작성자 		: PARK.
 * 작성일 		: 2020.07.14
 ----------------------------------------------------------------------------------*/
function gf_BindView(changVal, row, gOpt, opt) {
    var type = typeof(opt.type) != "undefined" ? opt.type : "select";
    var curVal = opt.curVal;

    if (typeof(row.tagName) == "undefined") {
        var grid = $("#" + gOpt.gid);
        var rowId = gOpt.rowId;
        var valRow = null;
        var dataSetRow = grid.data(rowId);
        var dataSet = opt.dataSet;
        var val = opt.val;
        var text = opt.text;
        var colId = grid.getGridParam("colModel")[gOpt.pos].name;

        try {
            if (typeof(changVal) == "undefined") {
                if (type == "select") {
                    valRow = dataSet.findRow(val, dataSetRow.get(curVal));
                    changVal = valRow.get(text);
                }
            }

            if (colId == curVal) {
                if (type == "select") {
                    valRow = dataSet.findRow(val, dataSetRow.get(curVal));
                    changVal = valRow.get(text);
                }
            }
        } catch (e) {
            changVal = "";
        }

        return changVal;
    } else if (typeof(row.oper) == "undefined") {
        var grid = $("#" + gOpt.gid);
        var valRow = null;
        var rowId = gOpt.rowId;
        var dataSetRow = grid.data(rowId);

//      if(typeof(changVal) != "undefined" && changVal != "")
        if (typeof(changVal) != "undefined")
            dataSetRow.set(curVal, changVal);
        else
            changVal = dataSetRow.get(curVal);
        //테스트후 사용
        //dataSetRow.getDataSet.set(dataSetRow.getDataSet.dataSetRowTofind(dataSetRow),  curVal, changVal);

        try {
            if (type == "select") {
                var dataSet = opt.dataSet;
                var val = opt.val;
                var text = opt.text;
                var colId = grid.getGridParam("colModel")[gOpt.pos].name;

                valRow = dataSet.findRow(val, dataSetRow.get(curVal));
                if (colId != curVal)
                    dataSetRow.set(colId, valRow.get(text));

                return valRow.get(text);
            } else if (type == "date") {
                var orgFormat = opt.orgFormat;
                var viewFormat = opt.viewFormat;

                valRow = dataSetRow.get(curVal);
                valRow = $.datepicker.formatDate(viewFormat, $.datepicker.parseDate(orgFormat, valRow));
                return valRow;
            }
        } catch (e) {
            return "";
        }
    } else if (row.oper == "edit") {
        var grid = $("#" + gOpt.gid);
        var rowId = gOpt.rowId;
        var name = gOpt.colModel.name;

        grid.jqGrid("setCell", rowId, name, changVal);

    }
}

/*----------------------------------------------------------------------------------
 * 설명 		: Grid화면에 출력되는 포맷설정.
 * 				- 일반모드 :  해당 Row가 그려질때 출력될 Cell의 값을 설정
 * 				- 에디터모드 : 해당 Row가 에디터가 끝났을때 Cell의 데이터를 핸들링하는 경우
 * 작성자 		: PARK.
 * 작성일 		: 2020.07.14
 ----------------------------------------------------------------------------------*/
function gf_ImageView(imgSrc, row, gOpt, opt) {

    if (typeof(row.oper) == "undefined") {
        return "<img src=\"" + gv_ContextPath + imgSrc + "\" >";
    }
}


/*----------------------------------------------------------------------------------
 * 설명 		: Grid화면에 에디터 여부에 따른 색상.
 * 작성자 		: 이광우
 * 작성일 		: 2013.07.11
 ----------------------------------------------------------------------------------*/

function gf_GridStyle(gridElms) {
    var extCellattr = function (oldCellattr, editable, required) {
        /*if(editable == false && required == false)
         return oldCellattr;*/

        return function (rowId, val, rawObject, cm, rdata) {
            var className = " col-default ";
            var attrs = "";

            if (editable)
                className = " col-editable ";

            if (required)
                className = " col-required ";

            if (typeof(oldCellattr) != "undefined") {
                attrs = oldCellattr(rowId, val, rawObject, cm, rdata);
                var classAttr = attrs.match("class=[\"|']?([^\"|^']*)[\"|']?");

                if (classAttr != null) {
                    attrs = attrs.replace(classAttr[0], "");
                    classAttr = $.trim(classAttr[1]);
                } else {
                    classAttr == "";
                }


                classAttr += className;

                if (classAttr != "")
                    classAttr = "class=\"" + classAttr + "\"";

                attrs += classAttr;

            } else {
                attrs = "class=\"" + className + "\"";
            }
            return attrs;
        };
    }

    gridElms = gridElms instanceof Array ? gridElms : [gridElms];

    for (var i = 0; i < gridElms.length; i++) {
        var gridElm = gridElms[i];
        var colModels = gridElm.jqGrid("getGridParam", "colModel");
        for (var j = 0; j < colModels.length; j++) {
            var colModel = colModels[j];
            var editable = typeof(colModel.editable) == "undefined" ? false : colModel.editable;
            var required = typeof(colModel.required) == "undefined" ? false : colModel.required;
            var cellattr = colModel.cellattr;

            colModel.cellattr = extCellattr(cellattr, editable, required);

        }
        gridElm.jqGrid("setGridParam", "colModel", colModels);
    }
}

/*----------------------------------------------------------------------------------
 * 설명 		: Grid화면에 출력되는 문서상태와 결재 상태 색설정.
 * 작성자 		: 이광우
 * 작성일 		: 2013.07.11
 ----------------------------------------------------------------------------------*/

function gf_StatusTextColor(TYPE, val, gOpt, row) {
    if (TYPE == "DOC") {
        var grid = $("#" + gOpt.gid);
        var rowId = gOpt.rowId;
        var dataSetRow = grid.data(rowId);
        var docStsCd = dataSetRow.get("docStsCd");
        var docStsNm = dataSetRow.get("docStsNm");
        if (typeof(row.oper) == "undefined") {
            if (docStsCd == "D04" || docStsCd == "D05")
                return "<span style=\"color:#FF0000;\">" + docStsNm + "</span>";
            else if (docStsCd == "D11" || docStsCd == "D12")
                return "<span style=\"color:#0000FF;\">" + docStsNm + "</span>";
            else if (docStsCd == "D16")
                return "<span style=\"color:#32cd32;\">" + docStsNm + "</span>";
            else if (docStsCd == "D13" || docStsCd == "D14")
                return "<span style=\"color:#008b8b;\">" + docStsNm + "</span>";
            else
                return docStsNm;
        }

    } else if (TYPE == "SIGN") {

        var grid = $("#" + gOpt.gid);
        var rowId = gOpt.rowId;
        var dataSetRow = grid.data(rowId);
        var signStsCd = dataSetRow.get("signStsCd");
        var signStsNm = dataSetRow.get("signStsNm");
        if (typeof(row.oper) == "undefined" || row.oper == "edit") {
            if (signStsCd == "S05" || signStsCd == "S06")
                return "<span style=\"color:#FF0000;\">" + signStsNm + "</span>";
            else if (signStsCd == "S10")
                return "<span style=\"color:#0000FF;\">" + signStsNm + "</span>";
            else
                return signStsNm;
        }
    }
}


/*----------------------------------------------------------------------------------
 * 설명 		: Grid화면에 출력되는 문서상태와 결재 상태 색설정.
 * 작성자 		: 이광우
 * 작성일 		: 2013.07.11
 ----------------------------------------------------------------------------------*/

function gf_CreateGrid(option) {
    var $grid = option.grid;
    var options = option.options;
    var resizer = option.resizer;
    $grid.jqGrid(options);
    gf_GridStyle($grid);

    $.contextMenu({
        selector: "#" + $grid.attr("aria-labelledby") + " .ui-jqgrid-htable th",
        callback: function (key, options) {
            var $this = $(this);
            if (key == "colHide") {
                var colId = $this.attr("id").replace($grid.attr("id") + "_", "");
                $grid.jqGrid("hideCol", colId);
                ;
            } else if (key == "colShow") {
                var colModels = $grid.jqGrid("getGridParam", "colModel");
                for (var i = 0; i < colModels.length; i++) {
                    var colModel = colModels[i];
                    if (typeof(colModel.sHidden) == "undefined" || colModel.sHidden == false)
                        $grid.jqGrid("showCol", colModel["name"]);
                }
            }
        },
        items: {
            "colHide": {name: "Col. Hide"},
            "colShow": {name: "Cols. Show"}
        }
    });

    (function () {
        var $gridBody = $grid.parents(".ui-jqgrid");
        $(document).mousedown(function (e) {
            var savedRows = $grid.getGridParam("savedRow");
            if ($gridBody.find(e.target).size() < 1 && savedRows.length > 0) {
                var dataRow = $grid.data("1");
                var dataSet = dataRow.getDataSet();
                dataSet.saveRow();
            }
        });

    })();

    $(window).bind("resize", function () {
        $grid.setGridWidth(resizer());
    }).trigger('resize');
}

/*----------------------------------------------------------------------------------
 * 설명 		: Grid화면에 출력되는 문서상태와 결재 상태 색설정.
 * 작성자 		: 권준호
 * 작성일 		: 2014.12.11
 ----------------------------------------------------------------------------------*/

function gf_CreateSlickDataViewGrid(option) {
}
function gf_CreateSlickGrid(option) {

    var defaultOptions = {
        enableColumnReorder: false,	// 헤더드래그 앤드랍으로 이동 가능 여부
        editable: true,				// 에디터 사용여부
        enableAddRow: false,		// 추가할 로우 삽입여부
        enableCellNavigation: true,	// 셀가상화 사용여부
        asyncEditorLoading: false,	// 셀에 에디터가 생성되는 것을 비동기화 할것인지 여부
        autoEdit: true,				// 셀이 Active 상태가 되면 바로 에디터모드로 변환할지 여부
        forceFitColumns: false,		// 그리드 너비에 셀 너비 맞춤
        fullWidthRows: true			// 그리드를 감싸고 있는 공간에 테이블의 크기를 가득 채울지 여부 ??? 확인 필요
    };
    var $grid = option.grid;
    var columns = option.columns;
    var options = $.extend(defaultOptions, option.options || {});
    var resizer = option.resizer;

    var undoRedoBuffer = {
        commandQueue: [],
        commandCtr: 0,

        queueAndExecuteCommand: function (editCommand) {
            this.commandQueue[this.commandCtr] = editCommand;
            this.commandCtr++;
            editCommand.execute();
        },

        undo: function () {
            /*if (this.commandCtr == 0)
             return;

             this.commandCtr--;
             var command = this.commandQueue[this.commandCtr];

             if (command && Slick.GlobalEditorLock.cancelCurrentEdit()) {
             command.undo();
             }*/
        },
        redo: function () {
            /*if (this.commandCtr >= this.commandQueue.length)
             return;
             var command = this.commandQueue[this.commandCtr];
             this.commandCtr++;
             if (command && Slick.GlobalEditorLock.cancelCurrentEdit()) {
             command.execute();
             }*/
        }
    };
    var pluginOptions = {
        clipboardCommandHandler: function (editCommand) {
            undoRedoBuffer.queueAndExecuteCommand.call(undoRedoBuffer, editCommand);
        },
        includeHeaderWhenCopying: false,
        isAdd: false

    };
    var gridCopyManager = new Slick.ActiveCellCopyManager(pluginOptions);

    var grid = new Slick.Grid($grid, []
        , columns
        , options
    );
    //grid.setSelectionModel(new Slick.CellSelectionModel());
    grid.setSelectionModel(new Slick.RowSelectionModel());
    grid.registerPlugin(gridCopyManager);

    $($grid).data("grid_instance", grid);
    $($grid).data("grid_copy_manager", gridCopyManager);


    $(window).bind("resize", function () {
        setTimeout(function () {
            if (!$(grid.getContainerNode()).is(":visible"))
                return;

            if (resizer && resizer instanceof Function) resizer();
            else grid.resizeCanvas(true);
        }, 1);

    }).trigger('resize');
    return grid;
}

/*----------------------------------------------------------------------------------
 * 설명 		: Context Menu 공통
 * 작성자 		: Jason PARK
 * 작성일 		: 2019.07.22
 ----------------------------------------------------------------------------------*/
function gf_ContextMenu(dsGrid, titleNm) {
	var $dsGrid = $(dsGrid);
	var $grid = dsGrid.$target ;

	if (!gf_IsPriv("PRINT")) {
		return ;
	}

	if (gf_IsNull(titleNm)) {
		titleNm = "gridToexcel.xls" ;
	} else {
		titleNm = titleNm + ".xls" ;
	}
	var menu ;
    menu = new ax5.ui.menu({
        position: "absolute", // default position is "fixed"
        icons: {
            'arrow': '▸'
        },
        items: [
            {
                 type: 1
               , label: "Excel Down"
            }
        ]
    });
    menu.onClick = function (item) {
    	if(item.type == "1") {
    		$dsGrid[0].exportExcel(titleNm);
    	} else if (item.type == "1") {

    	}
    };
    $grid.bind("contextmenu", function (e) {
        menu.popup(e);
        ax5.util.stopEvent(e);
    });

//	$grid.bind("contextmenu", function (e, grid) {
//        menu = new ax5.ui.menu({
//            position: "absolute", // default position is "fixed"
//            icons: {
//                'arrow': '▸'
//            },
//            items: [
//                {
//                     type: 1
//                   , label: "Excel Down"
//                }
//            ]
//        });
//        menu.onClick = function (item) {
//        	if(item.type == "1") {
//        		$dsGrid[0].exportExcel(titleNm);
//        	}
//        };
//
//        dsGrid.$target.bind("contextmenu", function (e) {
//            menu.popup(e);
//            ax5.util.stopEvent(e);
//        });
//    });
}
/*----------------------------------------------------------------------------------
 * 설명 		: 엑셀 붙여넣기
 * 작성자 		: 박광섭
 * 작성일 		: 2019.07.31
 * 변수  		: gsGrid : 데이타셋, rowIndex : 그리드 클릿 이벤트에서 받은 Row No, colIndex : 컬럼 No
 * dataSet, rowIndex, colIndex
 * 주의사항            : dataSet 선언시 그리드와 컬럼 순번을 똑같이 맞춰줘야 함
 ----------------------------------------------------------------------------------*/
function gf_PasteData(e, params){
	var clipboardData, pastedData;
	var dataSet = params.ds_CO0101DList ;
	var rowIndex = params.rowIndex ;
    var colIndex = params.colIndex ;

	// Stop data actually being pasted into div
	e.stopPropagation();
	e.preventDefault();

	// Get pasted data via clipboard API
	clipboardData = e.clipboardData || window.clipboardData;
	clipboardData = clipboardData.getData('Text');

	var pasteTextReturnArray = [] ;
	var pasteTextTabArray = [];
	var colValue ;
	var rowCntA ;
	var rowIndexA = rowIndex ;
	var colIndexA = colIndex ;
//    var isChrome = navigator.userAgent.indexOf("Chrome") > -1,
//    isSafari = !isChrome && navigator.userAgent.indexOf("Safari") > -1,
//    isIE = /*@cc_on!@*/false || !!document.documentMode; // this works with IE10 and IE11 both

	rowCntA = dataSet.size() - 1 ;
	pasteTextReturnArray = clipboardData.split('\n');				//갱신문자별로  Array 변수에 담는다

	for (var r = 0; r < pasteTextReturnArray.length - 1 ; r++) {	//Array 갯수만큼 for문을 돌린다
		if (rowIndexA > rowCntA) {									//현재의 row수보다 붙여넣는 row수가 많은 경우 그리드에 row를 insert 한다
			row = gf_DataSetAddRow(dataSet) ;
		}
		pasteTextTabArray = pasteTextReturnArray[r].split('\t');	//Tab 문자별로   Array 변수에 담는다
		for (i=0  ; i < pasteTextTabArray.length ; i++) {			//Array 갯수만큼 for문을 돌린다
	    	colNm = dataSet.getColumns()[colIndexA].key ;			//컬럼명을 가져온다
	    	colValue = pasteTextTabArray[i] ;						//컬럼에 값을 가져온다
	    	dataSet.set(rowIndexA, colNm, colValue);				//dataSet에 값을 넣는다
	    	colIndexA = colIndexA + 1 ;								//tab별로 구분된것을 컬럼이라보고 컬럼 순번을 증가시켜준다
		}
		colIndexA = colIndex ;										//두세번 작업 할경우 컬럼 index를 초기화 해준다
		rowIndexA = rowIndexA + 1;									//갱신문자별로 row값을 증가시켜서 다음 row로 값을 설정할 수 있게 해준다
	}
}
/*----------------------------------------------------------------------------------
 * 설명 		: SELECT Box 다중선택시 Param 값 변경 Function
 * 작성자 		: pochul2423
 * 작성일 		: 2019.07.19
 ----------------------------------------------------------------------------------*/
function gf_MultiSelectParam(params){
	if (gf_IsNull(params)) return '' ;
	var CdArray = params.toString().split(',');
	params="";
	for(var i=0; i<CdArray.length; i++)
	{
		params= params+"'"+CdArray[i]+"'";
		if(i+1!=CdArray.length)
		{
			params= params+",";
		}
	}
	return params;
}


/*----------------------------------------------------------------------------------
 * 설명 		: Tree Check Box 다중선택시 Param 값 변경 Function
 * 작성자 		:
 * 작성일 		: 2019.07.19
 ----------------------------------------------------------------------------------*/
function gf_TreeSelectParam(obj, colNm){
	var treeVal ;
	var objNm ;

	params="";
	if (obj.length > 450 ) {
		gf_ToastMsg('450개이상 선택하실수 없습니다.', 'danger', 'Y') ;
		return 'N' ;
	}
//	if (obj.length == 0 ) {
//		return "'0'" ;
//	}
	for(var i=0; i<obj.length; i++)
	{
		treeVal = eval('obj[' + i + '].' + colNm) ;
		params= params+"'"+treeVal+"'";
		if(i+1!=obj.length) params= params+",";
	}

	return params;
}


/*----------------------------------------------------------------------------------
 * 설명 		: Grid Contents 자동생성 공통
 * 작성자 		: Jason PARK
 * 작성일 		: 2019.07.22
 ----------------------------------------------------------------------------------*/
function gf_FlexGrid(dsObj, gridId, objForm) {
	var $gridId = gridId.replace("#", "");
	var gridObj = eval($gridId) ;
	var $objForm = objForm ;
	var srcGrid = "" ;
	var srcGridHeader = "" ;
	var srcGridBody = "" ;
	var srcGridGroup = "" ;
	var srcGridGroupBody = "" ;
	var srcGridMerge = "" ;
	var srcGridFooter = "";
	var srcGridFooterOne = '\n' + '], footSum: [' + '\n' + '    [' + '\n' + '         {label: "합계", colspan:columnSumCount, align: "center"},' + '\n' ;
	var colFrozenYn = "N" ;
	var colSpanSumYn = "N" ;
	var colSpanGrpYn = "N" ;
	var srcGridMergeOne =  ',  body:{mergeCells: [' ;
	var srcGridcolColSpan = "";
	var colColspanVal = 0 ;
	var colColspanCnt = 0 ;
	var columnSumCount = 0 ;

	srcGridHeader = 'new ax5.ui.grid({'+ '\n' +
	'target : $("' + gridId +'"),'+ '\n' +
	'fixedWidth: false,'+ '\n' +
    'multiSort: true,'+ '\n' +
    'styleClass: function () {'+ '\n' +
    'return "ABC";},'+ '\n'

	// BODY Script 작성
	for(var i=0; i<dsObj._rows.length; i++)
	{
		var colKey			= dsObj._rows[i]._data.colKey ;				//Grid Key
		var colLabel		= gf_FindLang(dsObj._rows[i]._data.colLabel, gf_GetCookie('loclCd')) ;			//Grid Label
		var colAlign		= dsObj._rows[i]._data.colAlign ;			//Grid Align
		var colWidth		= dsObj._rows[i]._data.colWidth ;			//Grid Width
		var colSortable		= dsObj._rows[i]._data.colSortable ;		//Grid Sortable
		var sortSeq			= dsObj._rows[i]._data.sortSeq ;			//Grid Sort Seq
		var colFormatter	= dsObj._rows[i]._data.colFormatter ;		//Grid colFormatter
		var colOption		= dsObj._rows[i]._data.colOption ;			//Grid colOption
		var colDisable		= dsObj._rows[i]._data.colDisable ;			//Grid colDisable  return this.item.inputTp != 'NUM';
		var colFormatterCon ;
		var colFrozen		= dsObj._rows[i]._data.colFrozen ;			//Grid colFrozen
		var rowCntNum		= i + 1 ;									//Grid 작업해야할 Row 번호
		var colSummary		= dsObj._rows[i]._data.colSummary ;			//Grid colSummary
		var colGroup		= dsObj._rows[i]._data.colGroup ;			//Grid colGroup
		var colHidden		= dsObj._rows[i]._data.colHidden ;			//Grid colHidden
		var keyYn			= dsObj._rows[i]._data.keyYn ;				//Grid keyYn
		var colMax			= dsObj._rows[i]._data.colMax ;				//Grid colMax
		var colReqYn		= dsObj._rows[i]._data.colReqYn ;			//Grid colReqYn
		var colFilter		= dsObj._rows[i]._data.colFilter ;			//Grid colFilter
		var mergeCells		= dsObj._rows[i]._data.mergeCells ;			//Grid mergeCells
		var colColspan		= dsObj._rows[i]._data.colColspan ;			//Grid mergeCells
		var colColor		= dsObj._rows[i]._data.colColor;			//Grid Column Color
		var colStyle		= "" ;
		var j = dsObj._rows.length - 1 ;
		var colSpanCnt		;
		var colMaxCon ;
		var maxAttributes ;
		var keyColor ;
		var colIcon = dsObj._rows[i]._data.colIcon;

		//컬럼 고정 - 첫번째 컬럼고정 true일때만 한번 적용함
		if (colFrozen == "Y" && colFrozenYn == "N") {
			srcGridHeader = srcGridHeader + 'frozenColumnIndex: '+ rowCntNum + ','+ '\n'  ;
			colForzenYn = "Y" ;		//한번만 실행함
		}

		if(colMax != '') {
			maxAttributes = ", attributes: {'maxlength': " + colMax + ",'data-maxlength': " + colMax + "}" ;
		} else {
			maxAttributes = '' ;
		}
		// Grid 환경설정에서 키값으로 설정되었을 경우 base.css에서 컬럼 색을 주입한다.
		if(colDisable != "") colDisable = ', disabled: function (){' + colDisable + '}' ;
		//key값여 여부에 따라 키값일 경우 에디트 안되도록 수정 - 입력모드 일경우는 입력해야 하므로 ax5grid 쪽  'U.isFunction(editor.disabled)' 에서 처리함
		//Header 컬러와  컬럼 컬러 적용
		if(keyYn == "Y") {
			if(colColor == "") {				//임의의 색을 선택 안했을시
				keyColor = ', styleClass: function (obj) {return "grid-cell-keyVal"}' ;
			} else {
				keyColor = ', styleClass: function (obj) {' + colColor + '}' ;
			}
			colDisable = ', disabled: function (){ return true }' ;
			keyYnCon = ', keyYn:true' + ', headerStyleClass: function (obj) {return "grid-cell-blue"}' ;
			colReqYnCon = ', reqYn:true' ;
			eval('$("#' + colKey + '").css("background", "#dcf0f8");') ;				//Form 키값일때 색상변경

//			//FORM이 있을 경우 Form에 key값인 object disalbed 처리함
//			if (typeof($objForm) != "undefined") {			// 폼오브젝트 값을 안념겼을 경우
//				if(eval('$("#' + colKey + '").attr("disabled")')!="disabled") {		//폼에 기존값이 disabled가 아닐경우 키값인 오브젝트는 disabled true로 함
//					eval('$("#' + colKey + '").attr("disabled", true);') ;
//				}
//			}
		} else {
			//Edit 할지 말지 결정
			if(colColor == "") {				//임의의 색을 선택 안했을시
				if(colDisable == "") {
					keyColor = ', styleClass: function (obj) {return "grid-cell-white"}' ;
				} else {
					keyColor = ', styleClass: function (obj) {return "grid-cell-grey"}' ;
				}
			} else {				//임의의 색을 선택 했을시
				keyColor = ', styleClass: function (obj) {' + colColor + '}' ;
			}
			//필수 유무에 따른 Header와 Form 컬러값 세팅
			if(colReqYn == 'Y') {
				colReqYnCon = ', reqYn:true' + ', headerStyleClass: function (obj) {return "grid-cell-blue"}' ;
				eval('$("#' + colKey + '").css("background", "#dcf0f8");') ;			//Form 필수값일때 색상변경
			} else {
				colReqYnCon = ', reqYn:false' ;
			}
			keyYnCon = ', keyYn:false' ;
		}

		//컬럼 포멧
		if (colFormatter == "text") {				//, editor: {type: "text"}
			colFormatterCon = ', editor : {type:"text"' + maxAttributes + colDisable + '}' + keyColor ;
		} else if (colFormatter == "number") {				//, editor: {type: "number"}
			colFormatterCon = ', editor : {type:"number"' + maxAttributes + colDisable + '}' + keyColor;
		} else if (colFormatter == "money") {				//, editor: {type: "number"}
			colFormatterCon = ', editor : {type:"number"' + maxAttributes + colDisable + '}, formatter : "money"' + keyColor;
		} else if (colFormatter == "") {
				if(colColor == "") {
					colFormatterCon = "";
				} else {
					colFormatterCon = keyColor;
				}
		} else if (colFormatter == "select") {		//, editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ds_eqDivCdDs }}
			if (colOption != "") {
				colFormatterCon = ', editor: { type: "select", config: {  columnKeys: { optionValue: "code", optionText: "value" }, options: ' + colOption + '}' + colDisable + '}' + keyColor;
			} else {
				if(colColor == "") {
					colFormatterCon = "";
				} else {
					colFormatterCon = keyColor;
				}
			}
		} else if (colFormatter == "date") {		// , editor: {type:"date"}, config: {parse: "yymmdd",format: "yy-mm-dd"}}
			colFormatterCon = ', editor: { type: "date"' + maxAttributes + ', config: {parse: "yy-mm-dd",format: "yy-mm-dd"}' + colDisable + '}' + keyColor;
		} else if (colFormatter == "checkbox") {	// , editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}}
			colFormatterCon = ', editor: { type: "checkbox", config: {trueValue: "Y", falseValue:"N"}' + colDisable + '}' + keyColor;
		} else  if (colFormatter == "attchButton" || colFormatter == "textButton") {
			colFormatterCon = ', formatter : "' + colFormatter + '"' + keyColor ;
		} else  {		//기타
			colFormatterCon = ', formatter : "' + colFormatter + '"' + keyColor ;
		}
		//컬럼 값 정렬
		if(colAlign != '') {
			colAlignCon = ', align : "' + colAlign + '"' ;
		} else {
			colAlignCon = ', align : "center"' ;
		}
		//컬럼 너비
		if(colWidth != '') {
			if(colWidth.indexOf("%") > 0) {
				colWidthCon = ', width : "' + colWidth +'"';
			} else {
				colWidthCon = ', width : ' + colWidth;
			}
		} else {
			colWidthCon = ', width : 0' ;
		}
		//Sort여부 무조건 가능하도록 설정
		colSortableCon = ', sortable : true' ;

		//컬럼 Hidden 여부 설정
		if(colHidden != '') {
			colHiddenCon = ', hidden : ' + colHidden ;
		} else {
			colHiddenCon = ', hidden : false' ;
		}
		//컬럼 필터 여부 설정
		if(colFilter == 'Y') {
			colFilterCon = ', colFilter:true' ;
		} else {
			colFilterCon = ', colFilter:false' ;
		}

		//컬럼Max값 설정
		if(colMax != '') {
			colMaxCon = ', colMax: ' + colMax ;
		} else {
			colMaxCon = '' ;
		}
		//Sort 순서 설정
		var sortSeq ;
		if(sortSeq != '') {
			sortSeq = ', sortSeq: "' + sortSeq +'"';
		} else {
			sortSeq = ', sortSeq: ""'  ;
		}

		var sort ;
		if(colSortable != '') {
			sort = ', sort: "' + colSortable +'"';
		} else {
			sort = "" ;
		}

		if(colColspan == null || colColspan == "") {			//헤더 머지 구현 - 헤더 머지가 몇개인지 숫자를 판단함
		//Grid Body 부분
			srcGridBody = srcGridBody + '{key : "'+ colKey + '",	label : "' + colLabel +'"' + colAlignCon + colWidthCon + colFormatterCon + colSortableCon + colHiddenCon + keyYnCon + colReqYnCon + colMaxCon + colFilterCon + sortSeq + sort + ', colIcon :"' + colIcon + '"},' + '\n' ;

			colColspanCnt = colColspanCnt + 1 ;		//숫자가 같을떄까지
			if(colColspanCnt == colColspanVal) {
				srcGridBody = srcGridBody + ']},'  + '\n';
			}
		} else {
			colColspanVal = 0 ;
			colColspanCnt = 0 ;
			srcGridBody = srcGridBody + '{label : "' + colLabel +'", columns : [' + '\n' ;	//헤더 생성
			colColspanVal = parseInt(colColspan) ;	//머지할 컬럼 숫자를 변수에 넣음
		}

//		colMergeCells : EX - body:{mergeCells: ["orgCdDesc", "itemNo", "eqNm", "chkNm", "cycleDesc",]}
		if (mergeCells == "Y") {	//셀머지(Row)가 "Y" 면
			srcGridMerge = srcGridMerge + '"' + colKey + '",' ;
		}
		//합계 유형 avg / sum
		if (colSummary !="") {		//합계는 유형이 있으면 무조건 있다고 판단함
			// 합계 글자의 colspan을 정함(For문에서 한번만 돌리기 위해)
			if(colSummary == "non") {
				colSummary = "" ;
			}
			srcGridFooter = srcGridFooter + ' 			{key : "'+ colKey + '",	collector : "' + colSummary + '", formatter : "money", align : "right"},' + '\n' ;
			if(colSpanSumYn == "N") {				// relpace는 한번만 한
				srcGridFooterOne = srcGridFooterOne.replace("columnSumCount", columnSumCount) ;	//머지할 컬럼합을 구한후 Replace 한다
				colSpanSumYn == "Y" ;
			}
		} else {
			if(colHidden != "true" && colColspan == "") {		//히든이거나 헤더 머지를 위한 컬럼은 실제 컬럼으로 인식 하지 않으므로 머지에 포함되지 않는다
				columnSumCount = columnSumCount + 1 ;
			}
		}

// 		소계/ Merge등 구사 한됨 나중에 ... 시간될때 다시 ...
//		//소계여부
//		if (colGroup =="Y") {		//소계는 소계 해야할 컬럼이 있어야 하므로 ..
//			// 합계 글자의 colspan을 정함(For문에서 한번만 돌리기 위해)
//			if (colSpanGrpYn == 'N') {
//				colGroupKey = colKey ;
//				colSpanGroupCnt = colSpanCnt ;
//				colSpanGrpYn = 'Y' ;
//			}
//		}
//
//		if (i == j) {		//마지막 Row이면서
//			if (colSpanGrpYn == 'Y' || colSpanSumYn == 'Y' ) {		//Group 또는 Footer 가 있을 경우
//				srcGridBody = srcGridBody + '], '
//			} else {
//				srcGridBody = srcGridBody + '] '
//			}
//
//			srcGridGroup = srcGridGroup + '\n' +
//			'body: {' + '\n' +
//			'grouping: {' + '\n' + 'by: ["' + colGroupKey +'"],' + '\n' +
//			'columns: ['+ '\n' +
//			'{'+ '\n' +
//			'label: function () {'+ '\n' +
//			'return this.groupBy.labels.join(", ") + " 소계";'+ '\n' +
//			'}, colspan: ' + colSpanGroupCnt +', align: "center"'+ '\n'+
//			'},'+ '\n' ;
//		}
	}
	srcGridHeader = srcGridHeader + 'columns : [ ' + '\n' ;
	if (colSpanGrpYn == 'Y') {			//소계가 있으면
		srcGridGroup = srcGridGroup + srcGridGroupBody + '\n' + ']}}, ' ;
	}
	if (srcGridFooter != "") {			//Footer가 있으면
		srcGridFooter = srcGridFooterOne + srcGridFooter + '\n' + ']' ;
	}
	if (srcGridMerge !="") {
		srcGridMerge = srcGridMergeOne + srcGridMerge + ']}' ;
	}

	//컬럼정보가 없을 경우와 있을 경우를 나누어 처리함
	if (dsObj._rows.length == 0) {	//컬럼정보가 하나도 없을경우 에러 방지를 위해 임의로 컬럼하나를 그려줌
		srcGrid = srcGridHeader + srcGridBody + srcGridMerge + srcGridGroup + srcGridFooter + '{key : "",	label : ""}' + '\n' + ']' + '\n' + '        }); ' ;
	} else {
		srcGrid = srcGridHeader + srcGridBody + srcGridGroup + srcGridFooter + ']'  + srcGridMerge + '\n' + '        }); ' ;
	}

	srcGrid = srcGrid.replace(/\n/g, '');	// IE에서 \n 문자 그대로 출력되어 값 입력이 안되는 현상 때문에 추가
	return srcGrid ;

}

/*----------------------------------------------------------------------------------
 * 설명 		: 환경에 의한 그리드 만들기
 * 작성자 		: Jason PARK
 * 작성일 		: 2019.07.22
 ----------------------------------------------------------------------------------*/
function gf_EnvGrid(envGrd, envForm) {
	var $envGrd = envGrd ;
	var srcGridSelector = envGrd.$target.selector ;
	var $envForm = envForm
	var ds_EnvMngP = new DataSet([]);
	var ds_EnvMngView = new DataSet([]);
    var returnVal = "";
    var gv_instcId = "";
    var gridId = srcGridSelector.replace("#", "");

	var menuCd = gf_GetCurMenu().menuCd ;
	var srcGrid ;

    var dataSets = {};
    ds_EnvMngP.setAllData(parent.gds_EnvGridInfo.getAllData());
    var filter = "menuCd=='" + menuCd + "' && gridId =='" + gridId + "'" ;
    ds_EnvMngP.filter(filter) ;
    ds_EnvMngView.setAllData(ds_EnvMngP.getViewAll());

    srcGrid = gf_FlexGrid(ds_EnvMngView, srcGridSelector, $envForm) ;

	return srcGrid ;
}
/*----------------------------------------------------------------------------------
 * 설명 		: 환경에 의한 그리드 만들기
 * 작성자 		: Jason PARK
 * 작성일 		: 2019.07.22
 ----------------------------------------------------------------------------------*/
function gf_RptGrid(envGrd, rptCd) {
	var $envGrd = envGrd ;
	var srcGridSelector = envGrd.$target.selector ;
	var ds_EnvMngP = new DataSet([]);
    var returnVal = "";
    var gv_instcId = "";
    var gridId = srcGridSelector.replace("#", "");
    var menuCd = rptCd ;

    var params = {
        userId: gv_userId,
        menuCd: menuCd,
    	gridId: gridId
    };
	var srcGrid ;

    var dataSets = {};
	gf_Transaction("RETRIEVE_ENV_MNG_M", "/sys/authmgmt/envMng/retrieveEnvMngP.xpl", params, dataSets, function (strSvcId, resultData, $envGrd) {
        if (!gf_ChkTransaction(strSvcId, resultData, true)) {
            return;
        }
        switch (strSvcId) {
            case "RETRIEVE_ENV_MNG_M" :
            	ds_EnvMngP.setAllData(resultData.ds_EnvMngP);
            	srcGrid = gf_FlexGrid(ds_EnvMngP, srcGridSelector) ;
                break;
            default :
                break;
        }

    }, false);
	return srcGrid ;
}
/*----------------------------------------------------------------------------------
 * 설명 		: 데이타 검증(필수, 자릿수 및 cf_dataCheck 함수 호출
 * 작성자 		: Jason PARK
 * 작성일 		:
 * 작성법              :gf_ValChk('af0101List, symList')
 ----------------------------------------------------------------------------------*/
function gf_ValChk(envGrdStr) {
    var msgMerge = '' ;
    var msgErrYn = "N";
    var msgNum = 0;
	var msg = [] ;
    var envGrdArr = envGrdStr.replace(" ","").toString().split(",");
    for (var k = 0; k < envGrdArr.length; k++) {
    	var self = this ;

    	var envGrd = eval(envGrdArr[k]) ;

    	var srcGridSelector = envGrd.$target.selector ;
    	var ds_EnvMngP = new DataSet([]);
        var gridId = srcGridSelector.replace("#", "");
        var ds = eval(envGrd.config.dsNm) ;
        var grdNm = envGrd.config.grdNm ;
        if(ds == null || ds == "") continue ;

        var params = {
            userId: gv_userId,
            menuCd: gf_GetCurMenu().menuCd,
        	gridId: gridId
        };

        var dataSets = {};
		gf_Transaction("RETRIEVE_ENV_MNG_M", "/sys/authmgmt/envMng/retrieveEnvMngP.xpl", params, dataSets, function (strSvcId, resultData) {
	        if (!gf_ChkTransaction(strSvcId, resultData, true)) {
	            return;
	        }
	        switch (strSvcId) {
	            case "RETRIEVE_ENV_MNG_M" :
	            	ds_EnvMngP.setAllData(resultData.ds_EnvMngP);

	            	// BODY Script 작성
	            	for(var i=0; i<ds_EnvMngP._rows.length; i++)
	            	{
	            		var colKey			= ds_EnvMngP._rows[i]._data.colKey ;			//Grid Key
	            		var colLabel		= gf_FindLang(ds_EnvMngP._rows[i]._data.colLabel) ;			//Grid Label
	            		var keyYn			= ds_EnvMngP._rows[i]._data.keyYn ;				//Grid keyYn
	            		var colMax			= ds_EnvMngP._rows[i]._data.colMax ;			//Grid colMax
	            		var colReqYn		= ds_EnvMngP._rows[i]._data.colReqYn ;			//Grid colReqYn
	            		var colFormatter	= ds_EnvMngP._rows[i]._data.colFormatter ;		//Grid colFormatter
	            		for(var j=0 ; j < ds.size(); j++){
	            			if(ds.getStatus(j) == 'NORMAL'||ds.getStatus(j) == 'DELETE') continue ;
	            			var k = j + 1 ;
	            			if (keyYn == 'Y' || colReqYn == 'Y' ) {
	            				if(!gf_Validate("required", ds.get(j, colKey), "")){//column is mandatory.
	            					msgNum = Number(msgNum) + 1 ;
	            					msgMerge = msgMerge + Number(msgNum) + "．"  + '[' + grdNm + '] ' + colLabel + gf_FindLang("columnMandatory") + k + "] \n" ;
	            					msgErrYn = "Y" ;
	//            					return false;
	//            					break;
	            				}
//	            				if (keyYn == 'Y' ) {
//	        	            		for(var jj=0 ; jj < ds.size(); jj++){
//	        	            			var kk = jj + 1 ;
//	        	            			if (j == jj) continue ;		//자신의 값일때는 체크 안함
//	        	            			var valChk = ds.get(jj, colKey) ;
//	        	            			var valOrg = ds.get(j, colKey) ;
//	        	            			if (valOrg == "") continue ;
//	        	            			if (valChk == valOrg) {
//			            					msgNum = Number(msgNum) + 1 ;
//			            					msgMerge = msgMerge + Number(msgNum) + "．"  + '[' + grdNm + '] ' + valOrg + " 입력값이 중복됩니다．[행 : " + kk + "] \n" ;
//			            					msgErrYn = "Y" ;
//	        	            			}
//	        	            		}
//	            				}
	            			}
	            			if (colMax != '') {
	            				if(!gf_Validate("maxlength", ds.get(j, colKey), colMax)) {
	            					msgNum = Number(msgNum) + 1 ;
	//            					gf_AlertMsg(colLabel + " 컬럼의 최대값은 " + colMax + "자리입니다");
	            					msgMerge = msgMerge + Number(msgNum) + "．"  + '[' + grdNm + '] ' + colLabel + " 컬럼의 최대값은 " + colMax + "자리입니다．[행 : " + k + "] \n" ;
	            					msgErrYn = "Y" ;
	            				}
	            			}
//	            			if (colFormatter == 'date') {
//	            				var pattern = /^(19|20)\d{2}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[0-1])$/;
//	            				var strDate = ds.get(j, colKey) ;
//	            				if (strDate != "") {
//		            				strDate = strDate.substring(0,4) + "-" + strDate.substring(4,6) + "-" + strDate.substring(6,8);
//		            				if (pattern.test(strDate) == false) {
//		            					msgNum = Number(msgNum) + 1 ;
//		            					msgMerge = msgMerge + Number(msgNum) + "．"  + '[' + grdNm + '] ' + colLabel + " : [" + strDate + "]"+ " 날짜형식이 틀립니다 ．[행 : " + k + "] \n" ;
//		            					msgErrYn = "Y" ;
//		            				}
//	            				}
//	            			}
	            		}
	            	}
	                break;
	            default :
	                break;
	        }

	    }, false);
    }

	if( typeof self.cf_dataCheck == 'function' ) {
		msg = self.cf_dataCheck();
	}

	for(var jj=0 ; jj < msg.length ; jj++){
		msgNum = Number(msgNum) + 1 ;
//					gf_AlertMsg(colLabel + " 컬럼의 최대값은 " + colMax + "자리입니다");
		msgMerge = msgMerge + Number(msgNum) + "．" + msg[jj] + " \n" ;
		msgErrYn = "Y" ;
	}

	if (msgErrYn == "Y") {
		gf_AlertMsg(msgMerge) ;
		return false ;
	} else {
		return true ;
	}
}

function gf_DataSetFilter(_self) {
	if ($("#dialogFilter").length != 0) return ;		//두번 안뛰우기

	var srcGridSelector = _self.$target.selector ;
	var ds_EnvMngV = new DataSet(["dutyCd", "menuCd", "gridId", "userId", "colKey", "colLabel", "colValue"]);
    var gridId = srcGridSelector.replace("#", "");
    var htmlConHeader = 'promptDialog.prompt({input: {' + '\n' ;
    var htmlConBtn = '}, btns: {' + '\n' ;
    var htmlConBtnDeTail = '' ;
    var htmlConDetail = '' ;
    var htmlConDetail1 = '' ;
    var htmlConTail = '' ;
    var htmlConInput = '' ;
    var htmlCon = '' ;
    var saveData = {} ;
    var useCnt = 0;
    var findRow = 0 ;

    var params = {
        userId: gv_userId,
        menuCd: gf_GetCurMenu().menuCd,
    	gridId: gridId,
    	colFilter: "Y",
    	colHidden: "false"
    };

    var dataSets = {};
	gf_Transaction("RETRIEVE_ENV_FILTER", "/sys/authmgmt/envMng/retrieveEnvMngV.xpl", params, dataSets, function (strSvcId, resultData) {
        if (!gf_ChkTransaction(strSvcId, resultData, true)) {
            return;
        }
        switch (strSvcId) {
            case "RETRIEVE_ENV_FILTER" :
            	ds_EnvMngV.setAllData(resultData.ds_EnvMngV);
            	if (ds_EnvMngV._rows.length == 0) return false;
              var promptDialog = new ax5.ui.dialog();
              promptDialog.setConfig({
            	  id: "dialogFilter",
                  title: "Filer 조건",
                  theme: "primary",
                  displayType: "dialogFilter"
              });

                for(var i=0; i<ds_EnvMngV._rows.length; i++) {
                	j = i + 1 ;
                	var v_value = ds_EnvMngV._rows[i]._data.colValue ;
            		var key1 = ds_EnvMngV._rows[i]._data.colKey + '1' ;
            		var key2 = ds_EnvMngV._rows[i]._data.colKey + '2' ;
            		var btn = ds_EnvMngV._rows[i]._data.colKey + 'Find' ;
                	if (j == ds_EnvMngV._rows.length) {
                		htmlConInput = htmlConInput  + '            	  ' + ds_EnvMngV._rows[i]._data.colKey + ': {label: "' + ds_EnvMngV._rows[i]._data.colLabel + '", type: "text", value:"' + v_value + '", key1:"'+ key1 + '", key2:"'+ key2 + '", btn:"'+ btn + '"}' ;
                	} else {
                		htmlConInput = htmlConInput + '            	  '  + ds_EnvMngV._rows[i]._data.colKey + ': {label: "' + ds_EnvMngV._rows[i]._data.colLabel + '", type: "text", value:"' + v_value + '", key1:"'+ key1 + '", key2:"'+ key2 + '", btn:"'+ btn + '"},'  + '\n' ;
                	}
            		htmlConBtnDeTail = htmlConBtnDeTail + '            	  ' + ds_EnvMngV._rows[i]._data.colKey + 'Find: {label: "찾기"},'  + '\n' ;
                }
                htmlConBtnDeTail = htmlConBtnDeTail
				+ '            	  ok: {label: "적용"},'  + '\n'
				+ '            	  cancel: {label: "초기화"},'  + '\n'
				+ '            	  close: {label: "종료"}'  + '\n'

                htmlConTail = '}}, function () { ' + '\n'
				+ 'if(this.key == "ok"){ ' + '\n'
				+ '	htmlConDetail = "";' + '\n'
				+ '	useCnt = "N";' + '\n'
				+ '	for(var i=0; i<ds_EnvMngV._rows.length; i++) { ' + '\n'
            	+ '		j = i + 1 ;' + '\n'
				+ '		var value = eval("this." + ds_EnvMngV._rows[i]._data.colKey); ' + '\n'
				+ '		var valueArry = value.replace(" ","").toString().split(","); ' + '\n'
				+ '		var condAnd = eval("this." + ds_EnvMngV._rows[i]._data.colKey+"1"); ' + '\n'
				+ '		var condIn = eval("this." + ds_EnvMngV._rows[i]._data.colKey+"2"); ' + '\n'
				+ '		var condAndArry = "||" ; ' + '\n'
				+ '		if  (condIn == "!=") condAndArry = "&&" ; ' + '\n'
				+ '		if (i == 0) { ' + '\n'
				+ '			if(value != "") { ' + '\n'
				+ '				for (var k = 0; k < valueArry.length; k++) { ' + '\n'
				+ '					if (k == 0) { ' + '\n'
				+ '						htmlConDetail = htmlConDetail + ds_EnvMngV._rows[i]._data.colKey + condIn + "' + "'" + '" +  valueArry[k] +"' + "'" + '" ; ' + '\n'
				+ '					} else { ' + '\n'
				+ '						htmlConDetail = htmlConDetail + condAndArry + ds_EnvMngV._rows[i]._data.colKey + condIn + "' + "'" + '" +  valueArry[k] +"' + "'" + '" ; ' + '\n'
	    		+ '					} ' + '\n'
				+ '				} ' + '\n'
				+ '				useCnt = "Y" ; ' + '\n'
				+ '			}' + '\n'
				+ '		} else {' + '\n'
				+ '			if(value != "") { ' + '\n'
				+ '				if (useCnt == "Y" ) { ' + '\n'
				+ '					for (var k = 0; k < valueArry.length; k++) { ' + '\n'
				+ '						if (k == 0) { ' + '\n'
				+ '							htmlConDetail = htmlConDetail + condAnd + ds_EnvMngV._rows[i]._data.colKey + condIn + "' + "'" + '" +  valueArry[k] +"' + "'" + '" ; ' + '\n'
				+ '						} else { ' + '\n'
				+ '							htmlConDetail = htmlConDetail + condAndArry + ds_EnvMngV._rows[i]._data.colKey + condIn + "' + "'" + '" +  valueArry[k] +"' + "'" + '" ; ' + '\n'
	    		+ '						} ' + '\n'
				+ '					} ' + '\n'
				+ '				} else { ' + '\n'
				+ '					for (var k = 0; k < valueArry.length; k++) { ' + '\n'
				+ '						if (k == 0) { ' + '\n'
				+ '							htmlConDetail = htmlConDetail + ds_EnvMngV._rows[i]._data.colKey + condIn + "' + "'" + '" +  valueArry[k] +"' + "'" + '" ; ' + '\n'
				+ '						} else { ' + '\n'
				+ '							htmlConDetail = htmlConDetail + condAndArry + ds_EnvMngV._rows[i]._data.colKey + condIn + "' + "'" + '" +  valueArry[k] +"' + "'" + '" ; ' + '\n'
	    		+ '						} ' + '\n'
				+ '					} ' + '\n'
				+ '				} ' + '\n'
				+ '				useCnt = "Y" ; ' + '\n'
				+ '			}' + '\n'
				+ '		}' + '\n'
				+ '		console.log(htmlConDetail);' + '\n'
				+ '	ds_EnvMngV.set(i, "colValue", value) ;' + '\n'
				+ '	} ' + '\n'
				+ '	dataSets = {ds_EnvMngV : ds_EnvMngV.getAllData("U")};' + '\n'
				+ '	gf_Transaction("SAVE_ENV_MNG", "/sys/authmgmt/envMng/saveEnvMngV.xpl", params, dataSets, "f_Callback", true);' + '\n'
				+ "		eval('" + _self.config.dsNm + '.filter("' + "' + htmlConDetail + " + "'" + '")' + "');" + '\n'
				+ '	} else if(this.key == "cancel"){ ' + '\n'
				+ '		' + _self.config.dsNm + '.filter("");' + '\n'
				+ '		 findRow = 0 ;' + '\n'
				+ '	} else { ' + '\n'
				+ '		colNm = this.key.replace("Find", "") ;' + '\n'
				+ '		colVal = eval(' + "'this.'" + ' + colNm) ;' + '\n'
				+ '		htmlFindStr = colNm + ' + '"==' + "'" + '" + colVal + ' + '"' + "'" + '" ;' + '\n'
				+ '		if (findRow > 0) findRow = findRow + 1 ;' + '\n'
				+ '		findRow = eval('+ "'" + _self.config.dsNm + '.findExpr("' + "' + htmlFindStr + '" + '", ' + "' + findRow + ')') ;"  + '\n'
				+ '			' + _self.config.dsNm + '.setPosition(findRow) ;' + '\n'
                + '}})' ;
                htmlCon = htmlConHeader + htmlConInput + '\n' + htmlConBtn + htmlConBtnDeTail + htmlConTail ;
                eval(htmlCon) ;		//팝업 뛰우기





                break;
            default :
                break;
        }

    }, false);

	// =======================================================================================================================
//	              promptDialog.prompt({input: {
//	        	  itemNo: {label: "설비번호", type: "text", value:"", key1:"itemNo1", key2:"itemNo2", btn:"itemNoFind"},
//	        	  eqNm: {label: "설비명", type: "text", value:"", key1:"eqNm1", key2:"eqNm2", btn:"eqNmFind"},
//	        	  eqSts: {label: "설비상태", type: "text", value:"", key1:"eqSts1", key2:"eqSts2", btn:"eqStsFind"},
//	        	  locNo: {label: "기능위치", type: "text", value:"1000012", key1:"locNo1", key2:"locNo2", btn:"locNoFind"},
//	        	  mnfctrVndr: {label: "제작사", type: "text", value:"", key1:"mnfctrVndr1", key2:"mnfctrVndr2", btn:"mnfctrVndrFind"}
	//}, btns: {
//	        	  itemNoFind: {label: "Find"},
//	        	  eqNmFind: {label: "Find"},
//	        	  eqStsFind: {label: "Find"},
//	        	  locNoFind: {label: "Find"},
//	        	  mnfctrVndrFind: {label: "Find"},
//	        	  ok: {label: "ok"},
//	        	  cancel: {label: "cancel"},
//	        	  close: {label: "close"}
	//}}, function () {
	//if(this.key == "ok"){
	//htmlConDetail = "";
	//useCnt = "N";
	//for(var i=0; i<ds_EnvMngV._rows.length; i++) {
//		j = i + 1 ;
//		var value = eval("this." + ds_EnvMngV._rows[i]._data.colKey);
//		var valueArry = value.replace(" ","").toString().split(",");
//		var condAnd = eval("this." + ds_EnvMngV._rows[i]._data.colKey+"1");
//		var condIn = eval("this." + ds_EnvMngV._rows[i]._data.colKey+"2");
//		var condAndArry = "||" ;
//		if  (condIn == "!=") condAndArry = "&&" ;
//		if (i == 0) {
//			if(value != "") {
//				for (var k = 0; k < valueArry.length; k++) {
//					if (k == 0) {
//						htmlConDetail = htmlConDetail + ds_EnvMngV._rows[i]._data.colKey + condIn + "'" +  valueArry[k] +"'" ;
//					} else {
//						htmlConDetail = htmlConDetail + condAndArry + ds_EnvMngV._rows[i]._data.colKey + condIn + "'" +  valueArry[k] +"'" ;
//					}
//				}
//				useCnt = "Y" ;
//			}
//		} else {
//			if(value != "") {
//				if (useCnt == "Y" ) {
//					for (var k = 0; k < valueArry.length; k++) {
//						if (k == 0) {
//							htmlConDetail = htmlConDetail + condAnd + ds_EnvMngV._rows[i]._data.colKey + condIn + "'" +  valueArry[k] +"'" ;
//						} else {
//							htmlConDetail = htmlConDetail + condAndArry + ds_EnvMngV._rows[i]._data.colKey + condIn + "'" +  valueArry[k] +"'" ;
//						}
//					}
//				} else {
//					for (var k = 0; k < valueArry.length; k++) {
//						if (k == 0) {
//							htmlConDetail = htmlConDetail + ds_EnvMngV._rows[i]._data.colKey + condIn + "'" +  valueArry[k] +"'" ;
//						} else {
//							htmlConDetail = htmlConDetail + condAndArry + ds_EnvMngV._rows[i]._data.colKey + condIn + "'" +  valueArry[k] +"'" ;
//						}
//					}
//				}
//				useCnt = "Y" ;
//			}
//		}
//		console.log(htmlConDetail);
	//ds_EnvMngV.set(i, "colValue", value) ;
	//}
	//dataSets = {ds_EnvMngV : ds_EnvMngV.getAllData("U")};
	//gf_Transaction("SAVE_ENV_MNG", "/sys/authmgmt/envMng/saveEnvMngV.xpl", params, dataSets, "f_Callback", true);
//		eval('ds_EQ0101List.filter("' + htmlConDetail + '")');
	//} else if(this.key == "cancel"){
//		ds_EQ0101List.filter("");
//		findRow = 0 ;
	//} else {
//		colNm = this.key.replace("Find", "") ;
//		colVal = eval('this.' + colNm) ;
//		htmlFindStr = colNm + "=='" + colVal + "'" ;
//		if (findRow > 0) findRow = findRow + 1 ;
//		findRow = eval('ds_EQ0101List.findExpr("' + htmlFindStr + '", ' + findRow + ')') ;
//		ds_EQ0101List.setPosition(findRow) ;
	//}})
	//======================================================================================================================


}

function gf_SetSort(gridObj) {
    var sortInfo = {} ;
    for (var k = 0, l = gridObj.colGroup.length; k < l; k++) {
        if (typeof gridObj.colGroup[k].sort !== "undefined") {
            if (!sortInfo[gridObj.colGroup[k].key]) {
                sortInfo[gridObj.colGroup[k].key] = {
                    seq: Number(gridObj.colGroup[k].sortSeq),
                    orderBy: gridObj.colGroup[k].sort,
                    formatter: gridObj.colGroup[k].formatter
                };
            }
        }
    }
    gridObj.setColumnSort(sortInfo);
//	gridObj.setColumnSort({locNo:{seq:0, orderBy:"asc"}, itemNo:{seq:1, orderBy:"desc"}});
}
// KeyYn이 True인경우 키값이므로 최초 수정하지 못하도록 작업해줌
function gf_InitObj(gridObj) {
	//키값인 경우 disabled 세팅
	for (var i = gridObj.columns.length - 1; i >= 0; i--) {		//박광섭 수정 Row 변경시 키값인 경우  disabled
		if (gridObj.columns[i].keyYn == true) {
			eval('$("#' + gridObj.columns[i].key + '").attr("disabled", true);') ;
		}
	}
}
//KeyYn이 True인경우 키값이므로 최초 수정하지 못하도록 작업해줌
function gf_KeyObj(gridObj) {
	//키값인 경우 disabled 세팅
	for (var i = gridObj.columns.length - 1; i >= 0; i--) {		//박광섭 수정 Row 변경시 키값인 경우  disabled 해제
		if (gridObj.columns[i].keyYn == true) {
			eval('$("#' + gridObj.columns[i].key + '").attr("disabled", false);') ;
		}
	}
}
//번역기 - kakao API 활용
function gf_Translation(sSrcLang, sTargetLang, sTranText, callback) {
    var callbacks = $.Callbacks();
    var callFunction = null;

	var srcLang = sSrcLang;
	var targetLang = sTargetLang;
	var tranText = sTranText;
	var rtnTranText ;

	if (srcLang == ""||srcLang == null) srcLang = "kr" ;
	if (targetLang == ""||targetLang == null) targetLang = "en" ;
	if (tranText == ""||tranText == null) {
		return "" ;
	}
    if (!gf_IsNull(callback)) {
        if (typeof(callback) == "string") {
            callFunction = eval(callback);

            if (typeof callFunction != "function") {
                gf_AlertMsg("call back function " + callback + "is not defined!!");
                return;
            }
        } else {
            callFunction = callback;
        }
    }
	if(false==Kakao.isInitialized())
	{
		Kakao.init('d3e90042fa38b33a312904df8e07bc53');
	}

	Kakao.API.request({
		  url: '/v1/translation/translate',
		  data:{
			 src_lang : srcLang,
			 target_lang : targetLang,
			 query  : tranText
		  },
		  success: function(response) {
	        if (!gf_IsNull(callFunction)) {
	            callbacks.add(callFunction);
	            callbacks.fire(response.translated_text[0]);
	        }
		  },
		  fail: function(error) {
		    console.log(error);
		  },
    });
}
//번역 공통 팝업 뛰우기
function gf_TranslationPopup(sSrcText, callback) {
	if ($("#dialogTrans").length != 0) return ;		//두번 안뛰우기
    var callbacks = $.Callbacks();
    var callFunction = null;
    var promptDialog = new ax5.ui.dialog();
    var rtnText ;

    if (!gf_IsNull(callback)) {
        if (typeof(callback) == "string") {
            callFunction = eval(callback);

            if (typeof callFunction != "function") {
                gf_AlertMsg("call back function " + callback + "is not defined!!");
                return;
            }
        } else {
            callFunction = callback;
        }
    }
    promptDialog.setConfig({
  	    id: "dialogTrans",
        title: "번역기",
        theme: "primary",
        displayType: "dialogTrans"
    });
        promptDialog.prompt({
            input: {
	        	transData: {labelSrcLang: "Source 언어", labelTargetLang: "Target 언어", labelSrcText: "Source 문장", labelTargetText: "번역문장", keySrcLang : "keySrcLang", keyTargetLang : "keyTargetLang", keySrcText : "keySrcText", valueSrcText : sSrcText, keyTargetText : "keyTargetText", valueTargetText : ""}
            }, btns: {
          	  trans: {label: "번역"},
          	  ok: {label: "적용"},
//        	  cancel: {label: "취소"},
        	  close: {label: "종료"}
            }
        }, function () {
        	if(this.key == "trans"){
        		gf_Translation($("#keySrcLang").val(), $("#keyTargetLang").val(), $("#keySrcText").val(), function(tranText) {
        			$("#keyTargetText").val(tranText) ;
        		}) ;
        	} else if(this.key == "cancel"){
            		gf_Translation($("#keySrcLang").val(), $("#keyTargetLang").val(), $("#keySrcText").val(), function(tranText) {
            			$("#keyTargetText").val("") ;
            		}) ;
        	} else if (this.key == "ok"){
        		gf_Translation($("#keySrcLang").val(), $("#keyTargetLang").val(), $("#keySrcText").val(), function(tranText) {
//	    			$("#keyTargetText").val(tranText) ;
	    	        if (!gf_IsNull(callFunction)) {
	    	            callbacks.add(callFunction);
	    	            callbacks.fire($("#keyTargetText").val());
	    	        }
        		}) ;
        	}
        });
        $("#keySrcText").attr( 'disabled', true );
        $(".ax5-ui-dialog").draggable();		//dialog 움직일수 있도록
}

//TTS Text-To-Speach 크롬
function gf_Text2Speach(sLang, sText) {
	var msg = new SpeechSynthesisUtterance();
	msg.rate = 0.4 ;
	msg.pitch = 1.5 ;
	msg.text = sText ;
	msg.lang = sLang ;

	speechSynthesis.speak(msg);
}

//TTS 공통 팝업 뛰우기
function gf_Text2SpeachPopup(sOrgnText) {
	if ($("#dialogTTS").length != 0) return ;		//두번 안뛰우기

    var promptDialog = new ax5.ui.dialog();

    promptDialog.setConfig({
  	    id: "dialogTTS",
        title: "Text To Speach",
        theme: "primary",
        displayType: "dialogTTS"
    });
        promptDialog.prompt({
            input: {
	        	speachData: {labelSpeachLang: "언어", keySpeachLang : "keySpeachLang", keySpeachText : "keySpeachText", valueSpeachText : sOrgnText}
            }, btns: {
              addSpeach: {label: "듣기"},
        	  close: {label: "종료"}
            }
        }, function () {
        	if(this.key == "addSpeach"){
        		gf_Text2Speach($("#keySpeachLang").val(), $("#keySpeachText").val()) ;
        	}
        });
        $(".ax5-ui-dialog").draggable();		//dialog 움직일수 있도록
}


//STT Speach-To-Text
//sSpchLang : Speach 언어, sDivComp : Azure/Google/Kakao
function gf_Speach2Text(sSpchLang, callback) {
    var callbacks = $.Callbacks();
    var callFunction = null;
    var useConnect = "Azure" ;


    if (!gf_IsNull(callback)) {
        if (typeof(callback) == "string") {
            callFunction = eval(callback);

            if (typeof callFunction != "function") {
                gf_AlertMsg("call back function " + callback + "is not defined!!");
                return;
            }
        } else {
            callFunction = callback;
        }
    }

	var divComp = useConnect ;
	if (divComp == "" || divComp == null) divComp = useConnect ; //Default로 Azure 세팅함

	if (divComp == useConnect) {
		if (!!window.SpeechSDK) {

	        SpeechSDK = window.SpeechSDK;
	        /*startRecognizeOnceAsyncButton.disabled = false;

	        document.getElementById('content').style.display = 'block';
	        document.getElementById('warning').style.display = 'none';*/

	        // in case we have a function for getting an authorization token, call it.
	        if (typeof RequestAuthorizationToken === "function") {
	            RequestAuthorizationToken();
	        }
	      }

		var subscriptionKey, serviceRegion,authorizationToken,SpeechSDK,recognizer;

		subscriptionKey='6a2ba964aaf24e41aab2a0dc9ae0607b';
		serviceRegion='koreacentral';


	    // if we got an authorization token, use the token. Otherwise use the provided subscription key
	    var speechConfig;
	    if (authorizationToken) {
	      speechConfig = SpeechSDK.SpeechConfig.fromAuthorizationToken(authorizationToken, serviceRegion.value);
	    } else {
	      if (subscriptionKey.value === "" || subscriptionKey.value === "subscription") {
	        alert("Please enter your Microsoft Cognitive Services Speech subscription key!");
	        return;
	      }
	      speechConfig = SpeechSDK.SpeechConfig.fromSubscription(subscriptionKey, serviceRegion);
	    }
	    speechConfig.speechRecognitionLanguage = sSpchLang;
	    var audioConfig  = SpeechSDK.AudioConfig.fromDefaultMicrophoneInput();
	    recognizer = new SpeechSDK.SpeechRecognizer(speechConfig, audioConfig);
	    //alert(recognizer);
	    recognizer.recognizeOnceAsync(
	      function (result) {
	        if (!gf_IsNull(callFunction)) {
	            callbacks.add(callFunction);
	            callbacks.fire(result.text);
	        }
	        recognizer.close();
	        recognizer = undefined;
	      },
	      function (err) {
	    	  alert(err);
	        window.console.log(err);

	        recognizer.close();
	        recognizer = undefined;
	      });
	}
}
//STT 공통 팝업 뛰우기
function gf_Speach2TextPopup(sOrgnText, callback) {
	if ($("#dialogSTT").length != 0) return ;		//두번 안뛰우기

    var callbacks = $.Callbacks();
    var callFunction = null;
    var promptDialog = new ax5.ui.dialog();

    if (!gf_IsNull(callback)) {
        if (typeof(callback) == "string") {
            callFunction = eval(callback);

            if (typeof callFunction != "function") {
                gf_AlertMsg("call back function " + callback + "is not defined!!");
                return;
            }
        } else {
            callFunction = callback;
        }
    }
    promptDialog.setConfig({
  	    id: "dialogSTT",
        title: "Speach To Text",
        theme: "primary",
        displayType: "dialogSTT"
    });
        promptDialog.prompt({
            input: {
	        	speachData: {labelSpeachLang: "언어", keySpeachLang : "keySpeachLang", keySpeachText : "keySpeachText", valueSpeachText : sOrgnText}
            }, btns: {
//              speach: {label: "말하기"},
              addSpeach: {label: "말하기"},
          	  ok: {label: "적용"},
        	  close: {label: "종료"}
            }
        }, function () {
        	if(this.key == "addSpeach"){
        		gf_Speach2Text($("#keySpeachLang").val(), function(speachText) {
        			var concatText = $("#keySpeachText").val() + " " + speachText ;
        			$("#keySpeachText").val(concatText) ;
        		}) ;
        	} else if(this.key == "speach"){
        		gf_Speach2Text($("#keySpeachLang").val(), function(speachText) {
        			$("#keySpeachText").val(speachText) ;
        		}) ;
        	} else if(this.key == "cancel"){
        		gf_Speach2Text($("#keySpeachLang").val(), function(speachText) {
            			$("#keyTargetText").val("") ;
            		}) ;
        	} else if (this.key == "ok"){
	    	        if (!gf_IsNull(callFunction)) {
	    	            callbacks.add(callFunction);
	    	            callbacks.fire($("#keySpeachText").val());
	    	        }
//        		}) ;
        	}
        });
        $(".ax5-ui-dialog").draggable();		//dialog 움직일수 있도록
}

//STT,TTS,Trans 공통 팝업 뛰우기
function gf_SpeachTranslationPopup(sOrgnText, callback) {
	alert(parent.v_menuCd) ;
	if ($("#dialogTrans").length != 0) return ;		//두번 안뛰우기
    var callbacks = $.Callbacks();
    var callFunction = null;
    var promptDialog = new ax5.ui.dialog();
    var rtnText ;

    if (!gf_IsNull(callback)) {
        if (typeof(callback) == "string") {
            callFunction = eval(callback);

            if (typeof callFunction != "function") {
                gf_AlertMsg("call back function " + callback + "is not defined!!");
                return;
            }
        } else {
            callFunction = callback;
        }
    }
    promptDialog.setConfig({
  	    id: "dialogSpchTrans",
        title: "Speach & Translation",
        theme: "primary",
        displayType: "dialogSpchTrans"
    });
        promptDialog.prompt({
            input: {
	        	transData: {labelSrcLang: "Source 언어", labelTargetLang: "Target 언어", labelSrcText: "Source 문장", labelTargetText: "Target 문장", keySrcLang : "keySrcLang", keyTargetLang : "keyTargetLang", keySrcText : "keySrcText", valueSrcText : sOrgnText, keyTargetText : "keyTargetText", valueTargetText : ""}
            }, btns: {
                srcSpeach: {label: "말하기"},
                srcListen: {label: "듣기"},
                srcTrans: {label: "번역"},
          	    srcOk: {label: "적용"},
                targetSpeach: {label: "말하기"},
                targetListen: {label: "듣기"},
                targetTrans: {label: "번역"},
                targetOk: {label: "적용"},
        	    close: {label: "종료"}
            }
        }, function () {
        	if(this.key == "srcTrans"){		//Source 번역
        		//언어변경 필요 ... gf_LangTrans(sOrgnLang) {return transLang}
        		gf_Translation(gf_LangTrans($("#keySrcLang").val()), gf_LangTrans($("#keyTargetLang").val()), $("#keySrcText").val(), function(tranText) {
        			$("#keyTargetText").val(tranText) ;
        		}) ;
        	} else if(this.key == "srcSpeach"){		//Source에 말하기
        		gf_Speach2Text($("#keySrcLang").val(), function(speachText) {
        			var concatText = $("#keySrcText").val() + " " + speachText ;
        			$("#keySrcText").val(concatText) ;
        		}) ;
        	} else if(this.key == "srcListen"){		//Source 듣기
        		gf_Text2Speach($("#keySrcLang").val(), $("#keySrcText").val()) ;
        	} else if (this.key == "srcOk"){		//Source 적용
    	        if (!gf_IsNull(callFunction)) {
    	            callbacks.add(callFunction);
    	            callbacks.fire($("#keySrcText").val());
    	        }
        	} else if(this.key == "targetTrans"){		//target 번역
        		//언어변경 필요 ... gf_LangTrans(sOrgnLang) {return transLang}
        		gf_Translation(gf_LangTrans($("#keyTargetLang").val()), gf_LangTrans($("#keySrcLang").val()), $("#keyTargetText").val(), function(tranText) {
        			$("#keySrcText").val(tranText) ;
        		}) ;
        	} else if(this.key == "targetSpeach"){		//target 말하기
        		gf_Speach2Text($("#keyTargetLang").val(), function(speachText) {
        			var concatText = $("#keyTargetText").val() + " " + speachText ;
        			$("#keyTargetText").val(concatText) ;
        		}) ;
        	} else if(this.key == "targetListen"){		//target 듣기
        		gf_Text2Speach($("#keyTargetLang").val(), $("#keyTargetText").val()) ;
        	} else if (this.key == "targetOk"){		//target 적용
    	        if (!gf_IsNull(callFunction)) {
    	            callbacks.add(callFunction);
    	            callbacks.fire($("#keyTargetText").val());
    	        }
        	}

        });
//        $("#keySrcText").attr( 'disabled', true );
        $(".ax5-ui-dialog").draggable();		//dialog 움직일수 있도록
}

//말하기, 듣기 언어셋을 번역 언어셋으로 변경
function gf_LangTrans(sOrgnLang) {
	var transLang ;
	if (sOrgnLang == "ko-KR") {
		transLang = "kr" ;
	} else if (sOrgnLang == "en-US") {
		transLang = "en" ;
	} else if (sOrgnLang == "en-GB") {
		transLang = "en" ;
	} else if (sOrgnLang == "zh-CN") {
		transLang = "cn" ;
	} else if (sOrgnLang == "zh-HK") {
		transLang = "cn" ;
	} else if (sOrgnLang == "ja-JP") {
		transLang = "jp" ;
	} else if (sOrgnLang == "de-DE") {
		transLang = "de" ;
	} else if (sOrgnLang == "fr-FR") {
		transLang = "fr" ;
	} else if (sOrgnLang == "it-IT") {
		transLang = "it" ;
	} else if (sOrgnLang == "ru-RU") {
		transLang = "ru" ;
	} else if (sOrgnLang == "th-TH") {
		transLang = "th" ;
	} else if (sOrgnLang == "tr-TR") {
		transLang = "tr" ;
	} else if (sOrgnLang == "nl-NL") {
		transLang = "nl" ;
	} else if (sOrgnLang == "pt-PT") {
		transLang = "pt" ;
	}
	return transLang ;
}
//Websocket Message를  Alert으로 보여주기 공통
function gf_WebSocket(sMsg) {
	if(idrWebSocket){
		idrWebSocket.send(sMsg);
	}
}

//Websocket Message를  팝업으로 보여주기 공통
function gf_WebSocketPopup(sMsg, callback) {
//	if ($("#dialogWebSocket").length != 0) return ;		//두번 안뛰우기
    var callbacks = $.Callbacks();
    var callFunction = null;
    var promptDialog = new ax5.ui.dialog();

    if (!gf_IsNull(callback)) {
        if (typeof(callback) == "string") {
            callFunction = eval(callback);

            if (typeof callFunction != "function") {
                gf_AlertMsg("call back function " + callback + "is not defined!!");
                return;
            }
        } else {
            callFunction = callback;
        }
    }
    promptDialog.setConfig({
  	    id: "dialogWebSocket",
        title: "Notice",
        theme: "primary",
        position: "center",
        displayType: "dialogWebSocket"
    });
        promptDialog.prompt({
            input: {
	        	WebsocketData: {labelWebSocket: "", keyWebSocket: "keyWebSocket", valueWebSocket : sMsg}
            }, btns: {
//          	  ok: {label: "확인"},
        	  close: {label: "종료"}
            }
        }, function () {
        	if (this.key == "ok"){
    	        if (!gf_IsNull(callFunction)) {
    	            callbacks.add(callFunction);
    	            callbacks.fire($("#keyWebSocket").val());
    	        }
        	}
        });
        $(".ax5-ui-dialog").draggable();		//dialog 움직일수 있도록
}

//조회 공통 팝업 뛰우기
function gf_RtrnCond() {
	if ($("#dialogRtrvCond").length != 0) return ;		//두번 안뛰우기

	var htmlData = "" ;


  var promptDialog = new ax5.ui.dialog();

  promptDialog.setConfig({
	    id: "dialogRtrvCond",
      title: "조회 공통",
      theme: "primary",
      displayType: "dialogRtrvCond"
  });
      promptDialog.prompt({
          input: {
	        	htmlData: htmlData
          }, btns: {
            addRetrieve: {label: "조회"},
      	  close: {label: "종료"}
          }
      }, function () {
      	if(this.key == "addRetrieve"){
//      		gf_Text2Speach($("#keySpeachLang").val(), $("#keySpeachText").val()) ;
      		alert("조회버튼 트리거") ;
      	}
      });
      $(".ax5-ui-dialog").draggable();		//dialog 움직일수 있도록
}

/*----------------------------------------------------------------------------------
 * 설명   :   컴포넌트 이벤트 주입
 * 작성자 		: PARK.
 * 작성일 		: 2020.07.14
 ----------------------------------------------------------------------------------*/
function gf_SetComponent(sComponentDiv) {
	if (sComponentDiv == "site") {			//조직
		eval('gf_SetOrgComponent($("#' + sComponentDiv + '"), {id : "id", name : "name"});') ;
	} else if (sComponentDiv == "user") {

	}
}
function gf_GetUserDS(ds, sSql, sDiv) {
    var params = {
    		sSql: sSql
    };

    var dataSets = {};
    gf_Transaction("DS", "/sys/comp/comp/retrieveUserDs.xpl", params, dataSets, function (strSvcId, resultData) {

       //transaction determines whether the normal processing.
        if (!gf_ChkTransaction(strSvcId, resultData, true)) {
            return;
        }
        switch (strSvcId) {
            case "DS" :
            	ds.setAllData(resultData.ds);
            	if(sDiv =="select") {
            		ds.insert(0, {code: "",value : ""});
            	}
                break;
            default :
                break;
        }

    }, false);
}

//조건 HTML Append
function gf_ConditionAppend(sFrom, sMenuCd) {
	var gds_ConditoinList = new DataSet(["dutyCd", "menuCd", "rptKey", "rptObj", "rptCondition", "rptConditionNm", "rptConditionTp", "useYn", "objTitle", "objTitle","rptConditionCont"]);
	var ds_ConditoinList = new DataSet(["dutyCd", "menuCd", "rptKey", "rptObj", "rptCondition", "rptConditionNm", "rptConditionTp", "useYn", "objTitle", "objTitle","rptConditionCont"]);
	var menuCd = "" ;
	if (sMenuCd == "" || sMenuCd == undefined) {
		menuCd = gf_GetCurMenu().menuCd ;
	} else {
		menuCd = sMenuCd ;
	}
	var params =  {
				menuCd : menuCd,
				userId: gv_userId
			} ;
	var dataSets ={};

	ds_ConditoinList.setAllData(parent.gds_EnvSearchInfo.getAllData());
    var filter = "menuCd=='" + menuCd + "' && useYn == 'Y'" ;
    ds_ConditoinList.filter(filter) ;
    gds_ConditoinList.setAllData(ds_ConditoinList.getViewAll());

	    		//조건에 있는 오브젝트 생성
	    		var searchForm = eval('$("#' + sFrom + '");');		//append를 $("#searchForm")에 하기 위해 Object를 변수어 넣음
	    		var templateText = [];					//조건이 text인경우 html을 만들기위한 변수
	    		var templateSelect = [];				//조건이 select인경우 html을 만들기위한 변수
	    		var templateMultiSelect = [];			//조건이 multiselect인경우 html을 만들기위한 변수
	    		var templateDate = [];					//조건이 date인경우 html을 만들기위한 변수
	    		var templateMultiDate = [];				//조건이 multidate인경우 html을 만들기위한 변수
	    		var templateMultiDate1 = [];				//조건이 multidate인경우 html을 만들기위한 변수
	    		var templateMultiDate2 = [];				//조건이 multidate인경우 html을 만들기위한 변수
	    		var templateRadio = [];					//조건이 Radio인경우 html을 만들기위한 변수
	    		var templateRadioTail = [];				//조건이 Radio인경우 html을 만들기위한 변수 Tail
	    		var templateCheckBox = [];				//조건이 CheckBox인경우 html을 만들기위한 변수
	    		var templateCheckBoxTail = [];			//조건이 CheckBox인경우 html을 만들기위한 변수 Tail
	    		var templateComponent = [];				//조건이 Component인경우 html을 만들기위한 변수
	    		var templated = "" ;					//조건들을 concat하여 값을 받기위한 변수
	    		var templatedAll = "" ;					//최종 조건을 변수에 넣음
	    		var templateHeader = [];				//조건을 3개씩나누어 주기위한 변수
	    		var temlateHeaderString = '				<div class="col-lg-12">' ; //조건을 3개씩나누어 주기위한 div값 세팅
	    		var templateTail = [];					//조건을 3개씩나누어 주기위한 변수
	    		var temlateTailString   = '				</div>' ;
	    		var mod = 0 ;

	    		templateHeader.push(temlateHeaderString);
	    		templateTail.push(temlateTailString);

	    		var div1 ;
	    		var div2 ;
	    		var div3 ;
	    		var divide ;

	    		if (gds_ConditoinList.size() == 3 || gds_ConditoinList.size() == 5 || gds_ConditoinList.size() >= 6 ) {
	    			div1 = "4" ;
	    			div2 = "4" ;
	    			div3 = "8" ;
	    			divide = 3 ;
	    		} else {
	    			div1 = "6" ;
	    			div2 = "4" ;
	    			div3 = "8" ;
	    			divide = 2 ;
	    		}

	    		//text 템플릿
	    		templateText.push('					<div class="col-lg-' + div1 + '">');
	    		templateText.push('						<label class="col-lg-' + div2 + ' col-form-label" style="text-align:right;line-height: 250%;">#{objTitle}</label>');
	    		templateText.push('						<div class="col-lg-' + div3 + '">');
	    		templateText.push('							<input type="text" id="#{rptObj}" class="form-control" style="text-align:left;">');
	    		templateText.push('						</div>');
	    		templateText.push('					</div>');

	    		//select 템플릿
	    		templateSelect.push('					<div class="col-lg-' + div1 + '">');
	    		templateSelect.push('						<label class="col-lg-' + div2 + ' col-form-label" style="text-align:right;line-height: 250%;">#{objTitle}</label>');
	    		templateSelect.push('						<div class="col-lg-' + div3 + '">');
	    		templateSelect.push('							<select class="form-control" name="#{rptObj}" id="#{rptObj}"></select>');
	    		templateSelect.push('						</div>');
	    		templateSelect.push('					</div>');

	    		//multiselect 템플릿
	    		templateMultiSelect.push('					<div class="col-lg-' + div1 + '">');
	    		templateMultiSelect.push('						<label class="col-lg-' + div2 + ' col-form-label" style="text-align:right;line-height: 250%;">#{objTitle}</label>');
	    		templateMultiSelect.push('						<div class="col-lg-' + div3 + '">');
	    		templateMultiSelect.push('							<select class="sel_st1" name="#{rptObj}" id="#{rptObj}" multiple="multiple" ></select>');
	    		templateMultiSelect.push('						</div>');
	    		templateMultiSelect.push('					</div>');

	    		//date 템플릿
	    		templateDate.push('					<div class="col-lg-' + div1 + '">');
	    		templateDate.push('						<label class="col-lg-' + div2 + ' col-form-label" style="text-align:right;line-height: 250%;">#{objTitle}</label>');
	    		templateDate.push('						<div class="col-lg-' + div3 + '">');
	    		templateDate.push('							<input type="text" class="form-control" name="#{rptObj}" id="#{rptObj}"  placeholder="yyyy-mm-dd" style="width:80%; display: inline-block;">');
	    		templateDate.push('						<label for="#{rptObj}"><i class="far fa-calendar-alt fa-w-14" style="cursor:pointer;"></i></label>');
	    		templateDate.push('						</div>');
	    		templateDate.push('					</div>');

	    		//multidate 템플릿
	    		templateMultiDate.push('					<div class="col-lg-6">');
	    		templateMultiDate.push('						<div class="col-lg-12">');
	    		templateMultiDate.push('							<label class="col-lg-4 col-form-label;" style="text-align:right;">#{objTitle}</label>');
	    		templateMultiDate.push('							<div id="#{rptObj}" class="input-group" data-ax5picker="basic">');
	    		templateMultiDate.push('								<input type="text" class="form-control" placeholder="yyyy-mm-dd" id="#{frptObj}">');
	    		templateMultiDate.push('								<span class="input-group-addon">~</span>');
	    		templateMultiDate.push('								<input type="text" class="form-control" placeholder="yyyy-mm-dd" id="#{trptObj}">');
	    		templateMultiDate.push('								<span class="input-group-addon"><i class="far fa-calendar-alt fa-w-14"></i></span>');
	    		templateMultiDate.push('							</div>');
	    		templateMultiDate.push('						</div>');
	    		templateMultiDate.push('					</div>');

	    		//multidate 템플릿
	    		templateMultiDate1.push('					<div class="col-lg-6">');
	    		templateMultiDate1.push('						<div class="col-lg-12">');
	    		templateMultiDate1.push('							<label class="col-lg-3 col-form-label;" style="text-align:right;">#{objTitle}</label>');
	    		templateMultiDate1.push('							<div id="#{rptObj}" class="input-group" data-ax5picker="basic">');
	    		templateMultiDate1.push('								<input type="text" class="form-control" placeholder="yyyy-mm-dd" id="#{frptObj}">');
	    		templateMultiDate1.push('								<span class="input-group-addon">~</span>');
	    		templateMultiDate1.push('								<input type="text" class="form-control" placeholder="yyyy-mm-dd" id="#{trptObj}">');
	    		templateMultiDate1.push('								<span class="input-group-addon"><i class="far fa-calendar-alt fa-w-14"></i></span>');
	    		templateMultiDate1.push('							</div>');
	    		templateMultiDate1.push('						</div>');
	    		templateMultiDate1.push('					</div>');

	    		//multidate 템플릿
	    		templateMultiDate2.push('					<div class="col-lg-8">');
	    		templateMultiDate2.push('						<div class="col-lg-12">');
	    		templateMultiDate2.push('							<label class="col-lg-2 col-form-label;" style="text-align:right;">#{objTitle}</label>');
	    		templateMultiDate2.push('							<div id="#{rptObj}" class="input-group" data-ax5picker="basic">');
	    		templateMultiDate2.push('								<input type="text" class="form-control" placeholder="yyyy-mm-dd" id="#{frptObj}">');
	    		templateMultiDate2.push('								<span class="input-group-addon">~</span>');
	    		templateMultiDate2.push('								<input type="text" class="form-control" placeholder="yyyy-mm-dd" id="#{trptObj}">');
	    		templateMultiDate2.push('								<span class="input-group-addon"><i class="far fa-calendar-alt fa-w-14"></i></span>');
	    		templateMultiDate2.push('							</div>');
	    		templateMultiDate2.push('						</div>');
	    		templateMultiDate2.push('					</div>');

	    		//radio 템플릿
	    		templateRadio.push('					<div class="col-lg-8">');
	    		templateRadio.push('						<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">#{objTitle}</label>');
	    		templateRadio.push('						<div class="col-lg-10" style="margin-top: 8px;">');

	    		//radio 템플릿
	    		templateCheckBox.push('					<div class="col-lg-8">');
	    		templateCheckBox.push('						<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">#{objTitle}</label>');
	    		templateCheckBox.push('						<div class="col-lg-10" style="margin-top: 8px;">');

	    		//component 템플릿
	    		templateComponent.push('					<div class="col-lg-' + div1 + '">');
	    		templateComponent.push('						<label class="col-lg-' + div2 + ' col-form-label" style="text-align:right;line-height: 250%;">#{objTitle}</label>');
	    		templateComponent.push('						<div class="col-lg-' + div3 + '">');
	    		templateComponent.push('							<span id="#{rptObj}" style="width:150px"></span>');
	    		templateComponent.push('						</div>');
	    		templateComponent.push('					</div>');

	    		eval('$("#' + sFrom + ' *").remove();');		//기존 조건 삭제
//	    		$("#searchForm *").remove();		//기존 조건 삭제
	    		for(var i=0 ; i < gds_ConditoinList.size(); i++){
	    			var objTitle =  gds_ConditoinList.get(i, "objTitle");
	    			var rptConditionTp =  gds_ConditoinList.get(i, "rptConditionTp");
	    			var rptConditionCont = gds_ConditoinList.get(i, "rptConditionCont");
	    			var rptObj = gds_ConditoinList.get(i, "rptObj");
	    			var frptObj = 'f' +rptObj;
	    			var trptObj = 't' +rptObj;

	    			if (rptConditionTp == "multidate") {
	    				if(((mod + 1) % 3) == 0) {		// 두칸 잡아 먹으니깐 하나 더 더해준다.
	    					templated =  templated + "" + templateTail.join("");	//첫번쨰나 3개 끝나면  종료</div> 추 가
	    				}
	    				if(divide == 3) {
	    					mod = mod + 2 ;
	    				} else {
	    					mod = mod + 1 ;
	    				}
	    			} else {
	    				mod = mod + 1 ;
	    			}

	    			if ((mod % divide == 1)) {		//최초 작업이든가 조건이 3개가 넘을시
	    				templated = templated + "" + templateHeader.join("");		//첫번쨰나 3개 넘으면  시작 <div> 추 가

	    				if (rptConditionTp == "select") {
	    					templated =  templated + "" + templateSelect.join("");
	    				} else if (rptConditionTp == "multiselect") {
	    					templated =  templated + "" + templateMultiSelect.join("");
	    				} else if (rptConditionTp == "text") {
	    					templated =  templated + "" + templateText.join("");
	    				} else if (rptConditionTp == "date") {
	    					templated =  templated + "" + templateDate.join("");
	    				} else if (rptConditionTp == "multidate") {
	    					if(gds_ConditoinList.size() == 2) {
	    						templated =  templated + "" + templateMultiDate.join("");
	    					} else {
	    						templated =  templated + "" + templateMultiDate2.join("");
	    					}
	    				} else if (rptConditionTp == "radio" || rptConditionTp == "checkbox") {
	    					eval("var ds_"+ rptObj + '= new DataSet(["code", "value"]);') ;
	    					if(rptConditionCont.indexOf("SELECT ") > -1) {
	    						eval('gf_GetUserDS(ds_' + rptObj + ', rptConditionCont, rptConditionTp) ;') ;
	    					} else {
	    						eval('gf_GetCommCds("' + rptConditionCont.toUpperCase() + '", ds_' + rptObj + ")") ;
	    					}
    						if(rptConditionTp == "radio") {
    							templated =  templated + "" + templateRadio.join("");

	    						var rptObjSeq = "";
		    					for(var r=0 ; r < eval('ds_' + rptObj + '.size()'); r++){
		    						var code = eval('ds_' + rptObj + '.get(' + r + ', "code")') ;
		    						var value = eval('ds_' + rptObj + '.get(' + r + ', "value")') ;
		    						rptObjSeq = rptObj + r;
		    						templateRadioTail.push('							<label><input class="uniform" style="margin-right:4px;" type="radio" id="' + rptObjSeq + '" name="#{rptObj}" value="' + code + '">' + value + '</label>');
		    					}
		    		    		templateRadioTail.push('						</div>');
		    		    		templateRadioTail.push('					</div>');
		    		    		templated =  templated + "" + templateRadioTail.join("");
    						} else if (rptConditionTp == "checkbox") {
       							templated =  templated + "" + templateCheckBox.join("");

	    						var rptObjSeq = "";
		    					for(var r=0 ; r < eval('ds_' + rptObj + '.size()'); r++){
		    						var code = eval('ds_' + rptObj + '.get(' + r + ', "code")') ;
		    						var value = eval('ds_' + rptObj + '.get(' + r + ', "value")') ;
		    						rptObjSeq = rptObj + r;
		    						templateCheckBoxTail.push('							<label><input style="margin-right:4px;" type="checkbox" id="' + rptObjSeq + '" name="#{rptObj}" value="' + code + '">' + value + '</label>');
		    					}
		    					templateCheckBoxTail.push('						</div>');
		    					templateCheckBoxTail.push('					</div>');
		    		    		templated =  templated + "" + templateCheckBoxTail.join("");
    						}
	    				} else if (rptConditionTp == "component") {
	    					templated =  templated + "" + templateComponent.join("");
	    				}
	    			} else if ((mod % divide == 0 || i == gds_ConditoinList.size()-1)) {		//3개이든가 마지막이면
	    				if (rptConditionTp == "select") {
	    					templated =  templated + "" + templateSelect.join("");
	    				} else if (rptConditionTp == "multiselect") {
	    					templated =  templated + "" + templateMultiSelect.join("");
	    				} else if (rptConditionTp == "text") {
	    					templated =  templated + "" + templateText.join("");
	    				} else if (rptConditionTp == "date") {
	    					templated =  templated + "" + templateDate.join("");
	    				} else if (rptConditionTp == "multidate") {
	    					templated =  templated + "" + templateMultiDate.join("");
	    				} else if (rptConditionTp == "radio" || rptConditionTp == "checkbox") {
	    					eval("var ds_"+ rptObj + '= new DataSet(["code", "value"]);') ;
	    					if(rptConditionCont.indexOf("SELECT ") > -1) {
	    						eval('gf_GetUserDS(ds_' + rptObj + ', rptConditionCont, rptConditionTp) ;') ;
	    					} else {
	    						eval('gf_GetCommCds("' + rptConditionCont.toUpperCase() + '", ds_' + rptObj + ")") ;
	    					}
    						if(rptConditionTp == "radio") {
    							templated =  templated + "" + templateRadio.join("");
	    						var rptObjSeq = "";

		    					for(var r=0 ; r < eval('ds_' + rptObj + '.size()'); r++){
		    						var code = eval('ds_' + rptObj + '.get(' + r + ', "code")') ;
		    						var value = eval('ds_' + rptObj + '.get(' + r + ', "value")') ;
		    						rptObjSeq = rptObj + r;
		    						templateRadioTail.push('							<label><input class="uniform" style="margin-right:4px;" type="radio" id="' + rptObjSeq + '" name="#{rptObj}" value="' + code + '">' + value + '</label>');
		    					}
		    		    		templateRadioTail.push('						</div>');
		    		    		templateRadioTail.push('					</div>');
		    		    		templated =  templated + "" + templateRadioTail.join("");
    						} else if (rptConditionTp == "checkbox") {
       							templated =  templated + "" + templateCheckBox.join("");
	    						var rptObjSeq = "";

		    					for(var r=0 ; r < eval('ds_' + rptObj + '.size()'); r++){
		    						var code = eval('ds_' + rptObj + '.get(' + r + ', "code")') ;
		    						var value = eval('ds_' + rptObj + '.get(' + r + ', "value")') ;
		    						rptObjSeq = rptObj + r;
		    						templateCheckBoxTail.push('							<label><input style="margin-right:4px;" type="checkbox" id="' + rptObjSeq + '" name="#{rptObj}" value="' + code + '">' + value + '</label>');
		    					}
		    					templateCheckBoxTail.push('						</div>');
		    					templateCheckBoxTail.push('					</div>');
		    		    		templated =  templated + "" + templateCheckBoxTail.join("");
    						}
	    				} else if (rptConditionTp == "component") {
	    					templated =  templated + "" + templateComponent.join("");
	    				}
	    				templated =  templated + "" + templateTail.join("");	//첫번쨰나 3개 끝나면  종료</div> 추 가
	    			} else {
	    				if (rptConditionTp == "select") {
	    					templated =  templated + "" + templateSelect.join("");
	    				} else if (rptConditionTp == "multiselect") {
	    					templated =  templated + "" + templateMultiSelect.join("");
	    				} else if (rptConditionTp == "text") {
	    					templated =  templated + "" + templateText.join("");
	    				} else if (rptConditionTp == "date") {
	    					templated =  templated + "" + templateDate.join("");
	    				} else if (rptConditionTp == "multidate") {
	    					templated =  templated + "" + templateMultiDate1.join("");
	    				} else if (rptConditionTp == "radio" || rptConditionTp == "checkbox") {
	    					eval("var ds_"+ rptObj + '= new DataSet(["code", "value"]);') ;
	    					if(rptConditionCont.indexOf("SELECT ") > -1) {
	    						eval('gf_GetUserDS(ds_' + rptObj + ', rptConditionCont, rptConditionTp) ;') ;
	    					} else {
	    						eval('gf_GetCommCds("' + rptConditionCont.toUpperCase() + '", ds_' + rptObj + ")") ;
	    					}
    						if(rptConditionTp == "radio") {
    							templated =  templated + "" + templateRadio.join("");
	    						var rptObjSeq = "";

		    					for(var r=0 ; r < eval('ds_' + rptObj + '.size()'); r++){
		    						var code = eval('ds_' + rptObj + '.get(' + r + ', "code")') ;
		    						var value = eval('ds_' + rptObj + '.get(' + r + ', "value")') ;
		    						rptObjSeq = rptObj + r;
		    						templateRadioTail.push('							<label><input class="uniform" style="margin-right:4px;" type="radio" id="' + rptObjSeq + '" name="#{rptObj}" value="' + code + '">' + value + '</label>');
		    					}
		    		    		templateRadioTail.push('						</div>');
		    		    		templateRadioTail.push('					</div>');
		    		    		templated =  templated + "" + templateRadioTail.join("");
    						} else if (rptConditionTp == "checkbox") {
       							templated =  templated + "" + templateCheckBox.join("");
	    						var rptObjSeq = "";

		    					for(var r=0 ; r < eval('ds_' + rptObj + '.size()'); r++){
		    						var code = eval('ds_' + rptObj + '.get(' + r + ', "code")') ;
		    						var value = eval('ds_' + rptObj + '.get(' + r + ', "value")') ;
		    						rptObjSeq = rptObj + r;
		    						templateCheckBoxTail.push('							<label><input style="margin-right:4px;" type="checkbox" id="' + rptObjSeq + '" name="#{rptObj}" value="' + code + '">' + value + '</label>');
		    					}
		    					templateCheckBoxTail.push('						</div>');
		    					templateCheckBoxTail.push('					</div>');
		    		    		templated =  templated + "" + templateCheckBoxTail.join("");
    						}
	    				} else if (rptConditionTp == "component") {
	    					templated =  templated + "" + templateComponent.join("");
	    				}
	    			}
	    			//frptObj/trptObj 이값은 multidate의 FROM/TO값 세팅을 위함
	    			templatedAll = templatedAll + templated.replace( /#\{objTitle\}/g, objTitle ).replace( /#\{rptObj\}/g, rptObj ).replace( /#\{frptObj\}/g, frptObj ).replace( /#\{trptObj\}/g, trptObj );
	    			templated = "" ;
	    		}
	    		searchForm.append(templatedAll);
	    		templatedAll = "" ;
	    		gf_ObjectSetting(gds_ConditoinList);

	return gds_ConditoinList ;
}

//조건 세팅 select or multiselect시 값 삽입하는것은 공통코드로 있을 경우만 가능하며  rptObj(SC_ENV_R - RPT_OBJ값을 UPPER로 값을 가져옴)
function gf_ObjectSetting(gds_ConditoinList) {
	var rptObj = "" ;
	var rptVal = "" ;
	var rptConditionTp = "";
	var rptConditionCont = "" ;
	var frptObj = "";
	var trptObj = "";

	for(var i=0 ; i < gds_ConditoinList.size(); i++){
		rptConditionTp = gds_ConditoinList.get(i, "rptConditionTp");
		rptObj = gds_ConditoinList.get(i, "rptObj");
		rptConditionCont = gds_ConditoinList.get(i, "rptConditionCont");
		frptObj = 'f' +rptObj;
		trptObj = 't' +rptObj;

		if (rptConditionTp == "select") {			//타입이 select 타입인경우
			eval("var ds_"+ rptObj + '= new DataSet(["code", "value"]);') ;
			eval("ds_"+ rptObj + '.bind($("#' + rptObj + '")[0], {val: "code", text: "value"});') ;
			if(rptConditionCont.indexOf("SELECT ") > -1) {
				eval('gf_GetUserDS(ds_' + rptObj + ', rptConditionCont, rptConditionTp) ;') ;
			} else {
				eval('gf_GetCommCds("' + rptConditionCont.toUpperCase() + '", ds_' + rptObj + ", function(){ds_" + rptObj + '.insert(0, {code: "", value : ""});});') ;
			}
		} else if (rptConditionTp == "multiselect") {
			eval("var ds_"+ rptObj + '= new DataSet(["code", "value"]);') ;
			eval("ds_"+ rptObj + '.bind($("#' + rptObj + '")[0], {val: "code", text: "value"});') ;
			if(rptConditionCont.indexOf("SELECT ") > -1) {
				eval('gf_GetUserDS(ds_' + rptObj + ', rptConditionCont, rptConditionTp) ;') ;
			} else {
				eval('gf_GetCommCds("' + rptConditionCont.toUpperCase() + '", ds_' + rptObj + ")") ;
			}
			eval("$('#" + rptObj + "').multipleSelect({width: 300});");
		} else if (rptConditionTp == "date") {
			eval("$('#" + rptObj + "').ax5picker({direction: 'top', content: {type: 'date'}});");
			eval("$('#" + rptObj + "').ax5picker('setValue', 0, newDate.format('YYYY-MM-DD'));");
		} else if (rptConditionTp == "multidate") {
			eval("picker.bind({target: $('[data-ax5picker=" + '"' + 'basic"' + "]'), direction: 'top', content: {type: 'date'}});") ;
			eval("$('#" + trptObj + "').val(newDate.format('YYYY-MM-DD'));");
			eval("$('#" + frptObj + "').val(newDate.before(0, 0, 7).format('YYYY-MM-DD'));");
		} else if (rptConditionTp == "component") {
			eval('gf_SetComponent("' + rptObj + '");') ;
		}
	}
}

//조건 값 세팅
function gf_SQLCondition(gds_ConditoinList) {
	sqlCondition = "" ;
	var rptObj = "" ;
	var frptObj = "" ;
	var trptObj = "" ;
	var rptVal = "" ;
	var frptVal = "" ;
	var trptVal = "" ;

	for(var i=0 ; i < gds_ConditoinList.size(); i++){
		rptObj = gds_ConditoinList.get(i, "rptObj");
		rptConditionTp = gds_ConditoinList.get(i, "rptConditionTp");
		var replaceText = "" ;
		frptObj = "" ;
		trptObj = "" ;
		rptVal = "" ;
		frptVal = "" ;
		trptVal = "" ;
		//라인조건이 있는지 없는지 확인후 추가
		if (eval('$("#' + rptObj + '").length')) {
			// 조건식 값 가죠오기
			if (rptConditionTp == "multiselect") {
				rptVal = eval("gf_MultiSelectParam($('#" + rptObj + "').val());") ;
			} else if (rptConditionTp == "component") {		//컨퍼넌트에는 id와 name 두개의 값이 있으므로 임의로 id값을 가져오는 로직이 있어야 함
				rptVal = eval('$("#' + rptObj + 'id'  + '").val()') ;
			} else if (rptConditionTp == "multidate") {
				frptObj = 'f' + rptObj;
				trptObj = 't' + rptObj;
				frptVal = eval('$("#' + frptObj + '").val()') ;
				trptVal = eval('$("#' + trptObj + '").val()') ;
			} else if (rptConditionTp == "radio") {
				rptVal = eval('$("input:radio[name=' + rptObj + ']:checked").val()') ;
			} else if (rptConditionTp == "checkbox") {
				var rptValConcat = "" ;
				var cnt = 0 ;
				eval('$("input:checkbox[name=' + rptObj + ']")').each(function() {		//Loop를 돌리면서 값 만들어준다.
				      if(this.checked){	//checked 처리된 항목의 값
				    	  cnt = cnt + 1 ;
				    	  if (cnt == 1) {
				    		  rptValConcat = "'" + this.value ;
				    	  } else {
				    		  rptValConcat = rptValConcat + ", " + this.value ;
				    	  }
				      }

				 });
				if (rptValConcat != "") rptValConcat = rptValConcat + "'" ;

				rptVal = eval("gf_MultiSelectParam(" + rptValConcat + ");") ;
			} else {
				rptVal = eval('$("#' + rptObj + '").val()') ;
			}
			if ((rptVal != "" && rptVal != undefined) || frptVal != "") {
				if (rptConditionTp == "multiselect" || rptConditionTp == "checkbox") {
					sqlCondition = sqlCondition + " " + gds_ConditoinList.get(i, "rptCondition");
					replaceText = 'sqlCondition = sqlCondition.replace(":' + rptObj + '", "(' + rptVal + ')") ;' ;
				} else if (rptConditionTp == "multidate") {
					sqlCondition = sqlCondition + " " + gds_ConditoinList.get(i, "rptCondition");
					replaceText = 'sqlCondition = sqlCondition.replace(":' + frptObj + '", "' + "'" + frptVal + "'" + '").replace(":' + trptObj + '", "' + "'" + trptVal + "'" + '") ;' ;
				} else if (rptConditionTp == "component") {
					sqlCondition = sqlCondition + " " + gds_ConditoinList.get(i, "rptCondition");
					replaceText = 'sqlCondition = sqlCondition.replace(":' + rptObj + 'id' + '", "' + "'" + rptVal + "'" + '") ;' ;
				} else {
					sqlCondition = sqlCondition + " " + gds_ConditoinList.get(i, "rptCondition");
					replaceText = 'sqlCondition = sqlCondition.replace(":' + rptObj + '", "' + "'" + rptVal + "'" + '") ;' ;
				}
				eval(replaceText) ;
			}
		}
	}
	return sqlCondition ;
}

//Input HTML Append
function gf_InputAppend(sFrom) {
	var gds_InputList = new DataSet(["dutyCd", "menuCd", "rptKey", "rptObj", "rptCondition", "rptConditionNm", "rptConditionTp", "useYn", "objTitle", "objTitle","rptConditionCont"]);
	var ds_InputList = new DataSet(["dutyCd", "menuCd", "rptKey", "rptObj", "rptCondition", "rptConditionNm", "rptConditionTp", "useYn", "objTitle", "objTitle","rptConditionCont"]);
	var params =  {menuCd : gf_GetCurMenu().menuCd} ;
	var dataSets ={};

	ds_InputList.setAllData(parent.gv_EnvInputInfoStr);
    var filter = "menuCd=='" + gf_GetCurMenu().menuCd + "'" ;
    ds_InputList.filter(filter) ;
    gds_InputList.setAllData(ds_InputList.getViewAll());


	        	//gds_InputList.setAllData(resultData.gds_InputList);
	    		//조건에 있는 오브젝트 생성
//	    		var inputForm = $("#inputForm");		//append를 $("#searchForm")에 하기 위해 Object를 변수어 넣음
	    		var inputForm = eval('$("#' + sFrom + '");');		//append를 $("#searchForm")에 하기 위해 Object를 변수어 넣음
	    		var templateText = [];					//조건이 text인경우 html을 만들기위한 변수
	    		var templateSelect = [];				//조건이 select인경우 html을 만들기위한 변수
	    		var templateMultiSelect = [];			//조건이 multiselect인경우 html을 만들기위한 변수
	    		var templateDate = [];					//조건이 date인경우 html을 만들기위한 변수
	    		var templateMultiDate = [];				//조건이 multidate인경우 html을 만들기위한 변수
	    		var templateMultiDate1 = [];				//조건이 multidate인경우 html을 만들기위한 변수
	    		var templateRadio = [];					//조건이 Radio인경우 html을 만들기위한 변수
	    		var templateRadioTail = [];				//조건이 Radio인경우 html을 만들기위한 변수 Tail
	    		var templateCheckBox = [];				//조건이 CheckBox인경우 html을 만들기위한 변수
	    		var templateCheckBoxTail = [];			//조건이 CheckBox인경우 html을 만들기위한 변수 Tail
	    		var templateComponent = [];				//조건이 Component인경우 html을 만들기위한 변수
	    		var templated = "" ;					//조건들을 concat하여 값을 받기위한 변수
	    		var templatedAll = "" ;					//최종 조건을 변수에 넣음
	    		var templateHeader = [];				//조건을 3개씩나누어 주기위한 변수
	    		var temlateHeaderString = '				<div class="col-lg-12">' ; //조건을 3개씩나누어 주기위한 div값 세팅
	    		var templateTail = [];					//조건을 3개씩나누어 주기위한 변수
	    		var temlateTailString   = '				</div>' ;
	    		var mod = 0 ;

	    		templateHeader.push(temlateHeaderString);
	    		templateTail.push(temlateTailString);

	    		//text 템플릿
	    		templateText.push('					<div class="col-lg-6">');
	    		templateText.push('						<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">#{objTitle}</label>');
	    		templateText.push('						<div class="col-lg-8">');
	    		templateText.push('							<input type="text" name="#{rptObj}" id="#{rptObj}" class="form-control" style="text-align:left;">');
	    		templateText.push('						</div>');
	    		templateText.push('					</div>');

	    		//select 템플릿
	    		templateSelect.push('					<div class="col-lg-6">');
	    		templateSelect.push('						<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">#{objTitle}</label>');
	    		templateSelect.push('						<div class="col-lg-8">');
	    		templateSelect.push('							<select class="form-control" name="#{rptObj}" id="#{rptObj}"></select>');
	    		templateSelect.push('						</div>');
	    		templateSelect.push('					</div>');

	    		//multiselect 템플릿
	    		templateMultiSelect.push('					<div class="col-lg-6">');
	    		templateMultiSelect.push('						<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">#{objTitle}</label>');
	    		templateMultiSelect.push('						<div class="col-lg-8">');
	    		templateMultiSelect.push('							<select class="sel_st1" name="#{rptObj}" id="#{rptObj}" multiple="multiple" ></select>');
	    		templateMultiSelect.push('						</div>');
	    		templateMultiSelect.push('					</div>');

	    		//radio 템플릿
	    		templateRadio.push('					<div class="col-lg-6">');
	    		templateRadio.push('						<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">#{objTitle}</label>');
	    		templateRadio.push('						<div class="col-lg-8" style="margin-top: 8px;">');

	    		//radio 템플릿
	    		templateCheckBox.push('					<div class="col-lg-6">');
	    		templateCheckBox.push('						<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">#{objTitle}</label>');
	    		templateCheckBox.push('						<div class="col-lg-8" style="margin-top: 8px;">');

	    		//date 템플릿
	    		templateDate.push('					<div class="col-lg-6">');
	    		templateDate.push('						<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">#{objTitle}</label>');
	    		templateDate.push('						<div class="col-lg-8">');
	    		templateDate.push('							<input type="text" class="form-control" name="#{rptObj}" id="#{rptObj}"  placeholder="yyyy-mm-dd" style="width:80%; display: inline-block;">');
	    		templateDate.push('						<label for="#{rptObj}"><i class="far fa-calendar-alt fa-w-14" style="cursor:pointer;"></i></label>');
	    		templateDate.push('						</div>');
	    		templateDate.push('					</div>');

	    		//multidate 템플릿
	    		templateMultiDate.push('					<div class="col-lg-8">');
	    		templateMultiDate.push('						<div class="col-lg-8">');
	    		templateMultiDate.push('							<label class="col-lg-4 col-form-label;" style="text-align:right;">#{objTitle}</label>');
	    		templateMultiDate.push('							<div id="#{rptObj}" name="#{rptObj}" class="input-group" data-ax5picker="basic">');
	    		templateMultiDate.push('								<input type="text" class="form-control" placeholder="yyyy-mm-dd" name="#{frptObj}" id="#{frptObj}">');
	    		templateMultiDate.push('								<span class="input-group-addon">~</span>');
	    		templateMultiDate.push('								<input type="text" class="form-control" placeholder="yyyy-mm-dd" name="#{trptObj}" id="#{trptObj}">');
	    		templateMultiDate.push('								<span class="input-group-addon"><i class="far fa-calendar-alt fa-w-14"></i></span>');
	    		templateMultiDate.push('							</div>');
	    		templateMultiDate.push('						</div>');
	    		templateMultiDate.push('					</div>');

	    		//multidate 템플릿
	    		templateMultiDate1.push('					<div class="col-lg-8">');
	    		templateMultiDate1.push('						<div class="col-lg-8">');
	    		templateMultiDate1.push('							<label class="col-lg-3 col-form-label;" style="text-align:right;">#{objTitle}</label>');
	    		templateMultiDate1.push('							<div id="#{rptObj}" name="#{rptObj}" class="input-group" data-ax5picker="basic">');
	    		templateMultiDate1.push('								<input type="text" class="form-control" placeholder="yyyy-mm-dd" name="#{frptObj}" id="#{frptObj}">');
	    		templateMultiDate1.push('								<span class="input-group-addon">~</span>');
	    		templateMultiDate1.push('								<input type="text" class="form-control" placeholder="yyyy-mm-dd" name="#{trptObj}" id="#{trptObj}">');
	    		templateMultiDate1.push('								<span class="input-group-addon"><i class="far fa-calendar-alt fa-w-14"></i></span>');
	    		templateMultiDate1.push('							</div>');
	    		templateMultiDate1.push('						</div>');
	    		templateMultiDate1.push('					</div>');

	    		//component 템플릿
	    		templateComponent.push('					<div class="col-lg-6">');
	    		templateComponent.push('						<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">#{objTitle}</label>');
	    		templateComponent.push('						<div class="col-lg-8">');
	    		templateComponent.push('							<span name="#{rptObj}" id="#{rptObj}" style="width:150px"></span>');
	    		templateComponent.push('						</div>');
	    		templateComponent.push('					</div>');

//	    		$("#inputForm *").remove();		//기존 조건 삭제
	    		eval('$("#' + sFrom + ' *").remove();');		//기존 조건 삭제
	    		for(var i=0 ; i < gds_InputList.size(); i++){
	    			var objTitle =  gds_InputList.get(i, "objTitle");
	    			var rptConditionTp =  gds_InputList.get(i, "rptConditionTp");
	    			var rptConditionCont = gds_InputList.get(i, "rptConditionCont");
	    			var rptObj = gds_InputList.get(i, "rptObj");
	    			var frptObj = 'f' +rptObj;
	    			var trptObj = 't' +rptObj;
	    			if (rptConditionTp == "multidate") {
	    				if(((mod + 1) % 3) == 0) {		// 두칸 잡아 먹으니깐 하나 더 더해준다.
	    					templated =  templated + "" + templateTail.join("");	//첫번쨰나 3개 끝나면  종료</div> 추 가
	    				}
	    				mod = mod + 2 ;
	    			} else {
	    				mod = mod + 1 ;
	    			}

	    			if ((mod % 2 == 1)) {		//최초 작업이든가 조건이 3개가 넘을시
	    				templated = templated + "" + templateHeader.join("");		//첫번쨰나 3개 넘으면  시작 <div> 추 가

	    				if (rptConditionTp == "select") {
	    					templated =  templated + "" + templateSelect.join("");
	    				} else if (rptConditionTp == "multiselect") {
	    					templated =  templated + "" + templateMultiSelect.join("");
	    				} else if (rptConditionTp == "text") {
	    					templated =  templated + "" + templateText.join("");
	    				} else if (rptConditionTp == "date") {
	    					templated =  templated + "" + templateDate.join("");
	    				} else if (rptConditionTp == "multidate") {
	    					templated =  templated + "" + templateMultiDate1.join("");
	    				} else if (rptConditionTp == "radio" || rptConditionTp == "checkbox") {
	    					eval("var ds_"+ rptObj + '= new DataSet(["code", "value"]);') ;
	    					if(rptConditionCont.indexOf("SELECT ") > -1) {
	    						eval('gf_GetUserDS(ds_' + rptObj + ', rptConditionCont, rptConditionTp) ;') ;
	    					} else {
	    						eval('gf_GetCommCds("' + rptConditionCont.toUpperCase() + '", ds_' + rptObj + ")") ;
	    					}
    						if(rptConditionTp == "radio") {
    							templated =  templated + "" + templateRadio.join("");
	    						var rptObjSeq = "";

		    					for(var r=0 ; r < eval('ds_' + rptObj + '.size()'); r++){
		    						var code = eval('ds_' + rptObj + '.get(' + r + ', "code")') ;
		    						var value = eval('ds_' + rptObj + '.get(' + r + ', "value")') ;
		    						rptObjSeq = rptObj + r;
		    						templateRadioTail.push('							<label><input class="uniform" style="margin-right:4px;" type="radio" id="' + rptObjSeq + '" name="#{rptObj}" value="' + code + '">' + value + '</label>');
		    					}
		    		    		templateRadioTail.push('						</div>');
		    		    		templateRadioTail.push('					</div>');
		    		    		templated =  templated + "" + templateRadioTail.join("");
    						} else if (rptConditionTp == "checkbox") {
       							templated =  templated + "" + templateCheckBox.join("");

		    					for(var r=0 ; r < eval('ds_' + rptObj + '.size()'); r++){
		    						var code = eval('ds_' + rptObj + '.get(' + r + ', "code")') ;
		    						var value = eval('ds_' + rptObj + '.get(' + r + ', "value")') ;
		    						rptObjSeq = rptObj + r;
		    						templateCheckBoxTail.push('							<label><input style="margin-right:4px;" type="checkbox" id="' + rptObjSeq + '" name="#{rptObj}" value="' + code + '">' + value + '</label>');
		    					}
		    					templateCheckBoxTail.push('						</div>');
		    					templateCheckBoxTail.push('					</div>');
		    		    		templated =  templated + "" + templateCheckBoxTail.join("");
    						}
	    				} else if (rptConditionTp == "component") {
	    					templated =  templated + "" + templateComponent.join("");
	    				}
	    			} else if ((mod % 2 == 0 || i == gds_InputList.size()-1)) {		//3개이든가 마지막이면
	    				if (rptConditionTp == "select") {
	    					templated =  templated + "" + templateSelect.join("");
	    				} else if (rptConditionTp == "multiselect") {
	    					templated =  templated + "" + templateMultiSelect.join("");
	    				} else if (rptConditionTp == "text") {
	    					templated =  templated + "" + templateText.join("");
	    				} else if (rptConditionTp == "date") {
	    					templated =  templated + "" + templateDate.join("");
	    				} else if (rptConditionTp == "multidate") {
	    					templated =  templated + "" + templateMultiDate1.join("");
	    				} else if (rptConditionTp == "radio" || rptConditionTp == "checkbox") {
	    					eval("var ds_"+ rptObj + '= new DataSet(["code", "value"]);') ;
	    					if(rptConditionCont.indexOf("SELECT ") > -1) {
	    						eval('gf_GetUserDS(ds_' + rptObj + ', rptConditionCont, rptConditionTp) ;') ;
	    					} else {
	    						eval('gf_GetCommCds("' + rptConditionCont.toUpperCase() + '", ds_' + rptObj + ")") ;
	    					}
    						if(rptConditionTp == "radio") {
    							templated =  templated + "" + templateRadio.join("");
	    						var rptObjSeq = "";

		    					for(var r=0 ; r < eval('ds_' + rptObj + '.size()'); r++){
		    						var code = eval('ds_' + rptObj + '.get(' + r + ', "code")') ;
		    						var value = eval('ds_' + rptObj + '.get(' + r + ', "value")') ;
		    						rptObjSeq = rptObj + r;
		    						templateRadioTail.push('							<label><input class="uniform" style="margin-right:4px;" type="radio" id="' + rptObjSeq + '" name="#{rptObj}" value="' + code + '">' + value + '</label>');
		    					}
		    		    		templateRadioTail.push('						</div>');
		    		    		templateRadioTail.push('					</div>');
		    		    		templated =  templated + "" + templateRadioTail.join("");
    						} else if (rptConditionTp == "checkbox") {
       							templated =  templated + "" + templateCheckBox.join("");
	    						var rptObjSeq = "";

		    					for(var r=0 ; r < eval('ds_' + rptObj + '.size()'); r++){
		    						var code = eval('ds_' + rptObj + '.get(' + r + ', "code")') ;
		    						var value = eval('ds_' + rptObj + '.get(' + r + ', "value")') ;
		    						rptObjSeq = rptObj + r;
		    						templateCheckBoxTail.push('							<label><input style="margin-right:4px;" type="checkbox" id="' + rptObjSeq + '" name="#{rptObj}" value="' + code + '">' + value + '</label>');
		    					}
		    					templateCheckBoxTail.push('						</div>');
		    					templateCheckBoxTail.push('					</div>');
		    		    		templated =  templated + "" + templateCheckBoxTail.join("");
    						}
	    				} else if (rptConditionTp == "component") {
	    					templated =  templated + "" + templateComponent.join("");
	    				}
	    				templated =  templated + "" + templateTail.join("");	//첫번쨰나 3개 끝나면  종료</div> 추 가
	    			} else {
	    				if (rptConditionTp == "select") {
	    					templated =  templated + "" + templateSelect.join("");
	    				} else if (rptConditionTp == "multiselect") {
	    					templated =  templated + "" + templateMultiSelect.join("");
	    				} else if (rptConditionTp == "text") {
	    					templated =  templated + "" + templateText.join("");
	    				} else if (rptConditionTp == "date") {
	    					templated =  templated + "" + templateDate.join("");
	    				} else if (rptConditionTp == "multidate") {
	    					templated =  templated + "" + templateMultiDate1.join("");
	    				} else if (rptConditionTp == "radio" || rptConditionTp == "checkbox") {
	    					eval("var ds_"+ rptObj + '= new DataSet(["code", "value"]);') ;
	    					if(rptConditionCont.indexOf("SELECT ") > -1) {
	    						eval('gf_GetUserDS(ds_' + rptObj + ', rptConditionCont, rptConditionTp) ;') ;
	    					} else {
	    						eval('gf_GetCommCds("' + rptConditionCont.toUpperCase() + '", ds_' + rptObj + ")") ;
	    					}
    						if(rptConditionTp == "radio") {
    							templated =  templated + "" + templateRadio.join("");
	    						var rptObjSeq = "";

		    					for(var r=0 ; r < eval('ds_' + rptObj + '.size()'); r++){
		    						var code = eval('ds_' + rptObj + '.get(' + r + ', "code")') ;
		    						var value = eval('ds_' + rptObj + '.get(' + r + ', "value")') ;
		    						rptObjSeq = rptObj + r;
		    						templateRadioTail.push('							<label><input class="uniform" style="margin-right:4px;" type="radio" id="' + rptObjSeq + '" name="#{rptObj}" value="' + code + '">' + value + '</label>');
		    					}
		    		    		templateRadioTail.push('						</div>');
		    		    		templateRadioTail.push('					</div>');
		    		    		templated =  templated + "" + templateRadioTail.join("");
    						} else if (rptConditionTp == "checkbox") {
       							templated =  templated + "" + templateCheckBox.join("");
	    						var rptObjSeq = "";

		    					for(var r=0 ; r < eval('ds_' + rptObj + '.size()'); r++){
		    						var code = eval('ds_' + rptObj + '.get(' + r + ', "code")') ;
		    						var value = eval('ds_' + rptObj + '.get(' + r + ', "value")') ;
		    						rptObjSeq = rptObj + r;
//		    						templateCheckBoxTail.push('							<label><input style="margin-right:4px;" type="checkbox" id="' + rptObjSeq + '" name="#{rptObj}" value="' + code + '">' + value + '</label>');
		    						templateCheckBoxTail.push('							<label><input style="margin-right:4px;" type="checkbox" id="' + rptObjSeq + '" name="#{rptObj}" value="' + code + '">' + value + '</label>');
		    					}
		    					templateCheckBoxTail.push('						</div>');
		    					templateCheckBoxTail.push('					</div>');
		    		    		templated =  templated + "" + templateCheckBoxTail.join("");
    						}
	    				} else if (rptConditionTp == "component") {
	    					templated =  templated + "" + templateComponent.join("");
	    				}
	    			}
	    			//frptObj/trptObj 이값은 multidate의 FROM/TO값 세팅을 위함
	    			templatedAll = templatedAll + templated.replace( /#\{objTitle\}/g, objTitle ).replace( /#\{rptObj\}/g, rptObj ).replace( /#\{frptObj\}/g, frptObj ).replace( /#\{trptObj\}/g, trptObj );
	    			templated = "" ;
	    		}
	    		inputForm.append(templatedAll);
	    		templatedAll = "" ;
	return gds_InputList ;
}

//조건 세팅 select or multiselect시 값 삽입하는것은 공통코드로 있을 경우만 가능하며  rptObj(SC_ENV_R - RPT_OBJ값을 UPPER로 값을 가져옴)
function gf_InObjectSetting(grd, gds_InputList) {
	var rptObj = "" ;
	var rptVal = "" ;
	var rptConditionTp = "";
	var rptConditionCont = "" ;
	var frptObj = "";
	var trptObj = "";
	var varString = "" ;

	for(var i=0 ; i < gds_InputList.size(); i++){
		rptConditionTp = gds_InputList.get(i, "rptConditionTp");
		rptObj = gds_InputList.get(i, "rptObj");
		rptConditionCont = gds_InputList.get(i, "rptConditionCont");
		frptObj = 'f' +rptObj;
		trptObj = 't' +rptObj;

		if (rptConditionTp == "select") {			//타입이 select dataset을 쓰는경우
			eval("var ds_"+ rptObj + '= new DataSet(["code", "value"]);') ;
			eval("ds_"+ rptObj + '.bind($("#' + rptObj + '")[0], {val: "code", text: "value"});') ;
			if(rptConditionCont.indexOf("SELECT ") > -1) {
				eval('gf_GetUserDS(ds_' + rptObj + ', rptConditionCont, rptConditionTp) ;') ;
			} else {
				eval('gf_GetCommCds("' + rptConditionCont.toUpperCase() + '", ds_' + rptObj + ", function(){ds_" + rptObj + '.insert(0, {code: "", value : ""});});') ;
			}
		} else if (rptConditionTp == "radio"||rptConditionTp == "checkbox") {			//타입이 radio, checkbox등 dataset을 쓰는경우
				eval("var ds_"+ rptObj + '= new DataSet(["code", "value"]);') ;
				if(rptConditionCont.indexOf("SELECT ") > -1) {
					eval('gf_GetUserDS(ds_' + rptObj + ', rptConditionCont, rptConditionTp) ;') ;
				} else {
					eval('gf_GetCommCds("' + rptConditionCont.toUpperCase() + '", ds_' + rptObj + ", function(){ds_" + rptObj + '.insert(0, {code: "", value : ""});});') ;
				}
		} else if (rptConditionTp == "multiselect") {
			eval("var ds_"+ rptObj + '= new DataSet(["code", "value"]);') ;
			eval("ds_"+ rptObj + '.bind($("#' + rptObj + '")[0], {val: "code", text: "value"});') ;
			if(rptConditionCont.indexOf("SELECT ") > -1) {
				eval('gf_GetUserDS(ds_' + rptObj + ', rptConditionCont, rptConditionTp) ;') ;
			} else {
				eval('gf_GetCommCds("' + rptConditionCont.toUpperCase() + '", ds_' + rptObj + ")") ;
			}
			eval("$('#" + rptObj + "').multipleSelect({width: 200});");
		} else if (rptConditionTp == "date") {
			eval("$('#" + rptObj + "').ax5picker({direction: 'top', content: {type: 'date'}});");
			eval("$('#" + rptObj + "').ax5picker('setValue', 0, newDate.format('YYYY-MM-DD'));");
		} else if (rptConditionTp == "multidate") {
			eval("picker.bind({target: $('[data-ax5picker=" + '"' + 'basic"' + "]'), direction: 'top', content: {type: 'date'}});") ;
			eval("$('#" + trptObj + "').val(newDate.format('YYYY-MM-DD'));");
			eval("$('#" + frptObj + "').val(newDate.before(0, 0, 7).format('YYYY-MM-DD'));");
		} else if (rptConditionTp == "component") {
			eval('gf_SetComponent("' + rptObj + '");') ;
		}
	}
	return makeGrid = eval(gf_EnvGrid(grd)) ;
}

//Grid 앞에 체크박스 체크되어진  Row값을 Return 한다.
//  사용  방법
//		var selectRow = gf_SelectorYn(wo0201List) ;
//	    var selectArr = selectRow.toString().split(",");
//
//	    for (var k = 0; k < selectArr.length ; k++) {
//	    	alert(ds_WO0201List.get(selectArr[k], "woNo")) ;
//	    }

function gf_SelectorYn(grd) {
	var returnArry = "" ;
	for(var i=0 ; i < grd.data._rows.length; i++){
		if(grd.data._view[i].__selected__ == true) {
			returnArry = returnArry + i + "," ;
		}
    }
    if(returnArry.length != 0) {
        returnArry = returnArry.substring(0, returnArry.length -1) ;
    } else {
        returnArry = "" ;
    }

	return returnArry;
}
// 화면 초기 세팅 (화면상단 Setting)
function gf_PostSetInit() {
	//즐겨찾기
	$("#menuFavorites").css("cursor","pointer");
	var findExp = "menuCd == '" + gf_GetCurMenu().menuCd + "'" ;
	var findRow = parent.gds_MenuPriv.findExpr(findExp) ;
	var getCurFavorites = parent.gds_MenuPriv.get(findRow, "favorites") ;

	if(getCurFavorites == "Y") {
		$("#menuFavoritesImg").attr("src", gv_ContextPath + "/images/common/favorOn.png");

		eval('$("#menuFavorites").click(function(){ if(!gf_ConfirmMsg("즐겨찾기 작업을 해제하시겠습니까 ?")) { return true }' +
		' else { gf_favoritesSave()} ; });'
		     ) ;
	} else {

		eval('$("#menuFavorites").click(function(){ if(!gf_ConfirmMsg("즐겨찾기 작업을 작업 하시겠습니까 ?")) { return true }' +
		' else { gf_favoritesSave()} ; });'
		     ) ;
	}
	//Help
	$("#menuHelp").css("cursor","pointer");
	$("#menuHelp").click(function(){
//		gf_PostOpen("/pw/jsp/common/popup/helpPdfPop.jsp", "helpPdfPop", "toolbar=no,scrollbars=no,width=1000,height=auto", "", false, true, function(data){});
		var pageNumber = gf_GetCurMenu().helpUri ;  //SC_MENU테이블의 HELP_URI에 페이정보를 입력후 페이지 설정을 한다.
		if(pageNumber == "") pageNumber = "1" ;	  	//SC_MENU테이블의 HELP_URI에 자료등록이 안되어 있으면 1페이지로 이동하도록 설정
		//var helpURI = "/js/helpPdf/web/viewer.jsp?file=" + "/help/PlusWorks.pdf#page="+ pageNumber;
		var helpURI = "" ;
		if (gv_menuSysDiv == "TMS") {
			helpURI = "/js/helpPdf/web/viewer.jsp?file=" + gv_ContextPath +  "/help/TMS.pdf#page="+ pageNumber;
		} else {
			helpURI = "/js/helpPdf/web/viewer.jsp?file=" + gv_ContextPath +  "/help/PlusWorks.pdf#page="+ pageNumber;
		}
		//gv_ContextPath
		gf_PostOpen(helpURI, "helpPdfPop", "toolbar=no, menubar=no, status=no, location=no, addressbar=no, scrollbars=no,width=1100,height=660", "", false, true, function(data){});
// 	    gf_PostOpen(helpURI, "helpPdfPop", "toolbar=no, location=no, ascrollbars=no,width=1100,height=660", "", false, true, function(data){});

	}) ;
	//메뉴 Path
	$("#menuPath").text(gf_GetCurMenu().menuPath);
}
//즐겨찾기 CRUD
function gf_favoritesSave() {
	var ds_Favorites = new DataSet(["userId", "menuCd"]);
	ds_Favorites.clear() ;
	var addRow = gf_DataSetAddRow(ds_Favorites) ;
	ds_Favorites.set(addRow, "userId", gv_userId);				//사용자 ID
	ds_Favorites.set(addRow, "menuCd", gf_GetCurMenu().menuCd);	//메뉴코드
	var srcF = $("#menuFavoritesImg").attr("src") ;

	if( srcF == "/images/common/favorOn.png") {			//기존에 즐겨찾기 등록되어 있을 경우(즐겨찾기 삭제)
		ds_Favorites.setStatus(0, "DELETE") ;
	} else {										//기존에 즐겨찾기 등록되어 안되어 있었을 경우(즐겨찾기 추가)
		ds_Favorites.setStatus(0, "INSERT") ;
	}
    var params = {
        userId: gv_userId,
        menuCd: gf_GetCurMenu().menuCd
    };
	dataSets = {ds_Favorites : ds_Favorites.getAllData("U")};
	gf_Transaction("SAVE_FAVORITES", "/favorites/saveFavorites.xpl", params, dataSets, function (strSvcId, resultData, $envGrd) {
        if (!gf_ChkTransaction(strSvcId, resultData, true)) {
            return;
        }
        switch (strSvcId) {
            case "SAVE_FAVORITES" :
				var filterExp = "menuCd == '" + gf_GetCurMenu().menuCd + "'" ;
        		var findRow = parent.gds_MenuPriv.findExpr(filterExp) ;
            	if( srcF == "/images/common/favorOn.png") {			//즐겨찾기 해제
					$("#menuFavoritesImg").attr("src", gv_ContextPath + "/images/common/favorOff.png");
            		parent.gds_MenuPriv.set(findRow, "favorites", "N") ;
            		gf_ToastMsg('즐겨찾기 해제 완료', 'danger', 'N') ;
            	} else {
					$("#menuFavoritesImg").attr("src", gv_ContextPath + "/images/common/favorOn.png");
            		parent.gds_MenuPriv.set(findRow, "favorites", "Y") ;	//즐겨찾기 등록
            		gf_ToastMsg('즐겨찾기 추가 완료', 'primary', 'N') ;
            	}
            	// =========== My메뉴 DataSet Setting =============
				parent.gds_MenuPriv.filter("favorites == 'Y'") ;
				parent.gds_MyMenuPriv.setAllData(parent.gds_MenuPriv.getViewAll());
				parent.gds_MenuPriv.filter("") ;
				parent.f_DrowMyMenu() ;
            	// =========== My메뉴 조회 함수 호출 =============

                break;
            default :
                break;
        }

    }, false);
}

function gf_GetTreeData(eqCls) {
	ds_EqClsTree = new DataSet(["commGrpCd", "code", "value", "hgrCommCd", "refCd1", "refCd2", "refCd3", "refCd4", "refCd5", "icon"]);
    var params = {
    		userId: gv_userId,
    		treeOrgCd : gv_treeOrgCd,
    		companyCd : gv_companyCd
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
	            	ds_EqClsTree.filter("commGrpCd == 'EQ_PRCS_M'") ;
	            	parent.gds_PrcsTreeM.setAllData(ds_EqClsTree.getViewAll());

	            	ds_EqClsTree.filter("commGrpCd == 'EQ_TP_M'") ;
	            	parent.gds_TpTreeM.setAllData(ds_EqClsTree.getViewAll());

					ds_EqClsTree.filter("commGrpCd == 'EQ_LOC_M'") ;
	            	parent.gds_LocTreeM.setAllData(ds_EqClsTree.getViewAll());
/*
	            	ds_EqClsTree.filter("commGrpCd == 'EQ_PRCS_M' && eqCls == 'EQ_PRCS'") ;
	            	parent.gds_PrcsTree.setAllData(ds_EqClsTree.getViewAll());

	            	ds_EqClsTree.filter("commGrpCd == 'EQ_TP_M' && eqCls == 'EQ_TP'") ;
	            	parent.gds_TpTree.setAllData(ds_EqClsTree.getViewAll());

	            	ds_EqClsTree.filter("commGrpCd == 'EQ_LOC_M' && eqCls == 'EQ_LOC'") ;
	            	parent.gds_LocTree.setAllData(ds_EqClsTree.getViewAll());
*/
					ds_EqClsTree.filter("commGrpCd == 'EQ_MY'") ;
	            	parent.gds_MyPrcs.setAllData(ds_EqClsTree.getViewAll());

	            	ds_EqClsTree.filter("commGrpCd == 'JT_TP_M'") ;
	            	parent.gds_JtTpTree.setAllData(ds_EqClsTree.getViewAll());

	            	//ds_EqClsTree.filter("commGrpCd == 'MD_TP_M'") ;
	            	//parent.gds_MdTpTree.setAllData(ds_EqClsTree.getViewAll());
                break;
            default :
                break;
        }

    }, false);
}


/*----------------------------------------------------------------------------------
 * 설명   :  db 시퀀스 값 getting
 * 파라미터 : v_menuId  -- db 시퀀스명
 * 리턴값   :
 * 작성자 : PARK.
 * 작성일 : 2011.11.13
 ----------------------------------------------------------------------------------------------*/

function gf_GetScSeq(v_menuId, v_condition) {
    var returnVal = "";
    var params = {
        menuId: v_menuId
      , condition: v_condition
    };

    var dataSets = {};
    gf_Transaction("SC_SEQ", "/util/retrieveScSeq.xpl", params, dataSets, function (strSvcId, resultData) {

       //transaction determines whether the normal processing.
        if (!gf_ChkTransaction(strSvcId, resultData, true)) {
            return;
        }
        switch (strSvcId) {
            case "SC_SEQ" :
                returnVal = resultData.ds_Sequence[0].seq;
                break;
            default :
                break;
        }

    }, false);

    return returnVal;

}


/*----------------------------------------------------------------------------------
 * 설명 		: 결재등 저장 이후 프로세스를 넘기는 기능에 대하여 데이타 검증(필수, 자릿수 및 cf_dataCheck 함수 호출
 * 작성자 		: SDS
 * 작성일 		: 2021-12-28
 * 작성법              :gf_ApprChk('af0101List, symList')
 ----------------------------------------------------------------------------------*/
function gf_ApprChk(envGrdStr, chkArry) {
    var msgMerge = '' ;
    var msgErrYn = "N";
    var msgNum = 0;
	var msg = [] ;
    var envGrdArr = envGrdStr.replace(" ","").toString().split(",");
    for (var k = 0; k < envGrdArr.length; k++) {
    	var self = this ;

    	var envGrd = eval(envGrdArr[k]) ;

    	var srcGridSelector = envGrd.$target.selector ;
    	var ds_EnvMngP = new DataSet([]);
        var gridId = srcGridSelector.replace("#", "");
        var ds = eval(envGrd.config.dsNm) ;
        var grdNm = envGrd.config.grdNm ;
        if(ds == null || ds == "") continue ;

        var params = {
            userId: gv_userId,
            menuCd: gf_GetCurMenu().menuCd,
        	gridId: gridId
        };

        var dataSets = {};
		gf_Transaction("RETRIEVE_ENV_MNG_M", "/sys/authmgmt/envMng/retrieveEnvMngP.xpl", params, dataSets, function (strSvcId, resultData) {
	        if (!gf_ChkTransaction(strSvcId, resultData, true)) {
	            return;
	        }
	        switch (strSvcId) {
	            case "RETRIEVE_ENV_MNG_M" :
	            	ds_EnvMngP.setAllData(resultData.ds_EnvMngP);

	            	// BODY Script 작성
	            	for(var i=0; i<ds_EnvMngP._rows.length; i++)
	            	{
	            		var colKey			= ds_EnvMngP._rows[i]._data.colKey ;			//Grid Key
	            		var colLabel		= gf_FindLang(ds_EnvMngP._rows[i]._data.colLabel) ;			//Grid Label
	            		var keyYn			= ds_EnvMngP._rows[i]._data.keyYn ;				//Grid keyYn
	            		var colMax			= ds_EnvMngP._rows[i]._data.colMax ;			//Grid colMax
	            		var colReqYn		= ds_EnvMngP._rows[i]._data.colReqYn ;			//Grid colReqYn
	            		var colFormatter	= ds_EnvMngP._rows[i]._data.colFormatter ;		//Grid colFormatter
	            		for(var j=0 ; j < chkArry.length; j++){
	            			var k = chkArry[j] + 1 ;
	            			if (keyYn == 'Y' || colReqYn == 'Y' ) {
	            				if(!gf_Validate("required", ds.get(chkArry[j], colKey), "")){//column is mandatory.
	            					msgNum = Number(msgNum) + 1 ;
	            					msgMerge = msgMerge + Number(msgNum) + "．"  + '[' + grdNm + '] ' + colLabel + gf_FindLang("columnMandatory") + chkArry[j] + "] \n" ;
	            					msgErrYn = "Y" ;
	            				}
	            			}
	            			if (colMax != '') {
	            				if(!gf_Validate("maxlength", ds.get(chkArry[j], colKey), colMax)) {
	            					msgNum = Number(msgNum) + 1 ;
	            					msgMerge = msgMerge + Number(msgNum) + "．"  + '[' + grdNm + '] ' + colLabel + " 컬럼의 최대값은 " + colMax + "자리입니다．[행 : " + chkArry[j] + "] \n" ;
	            					msgErrYn = "Y" ;
	            				}
	            			}
	            		}
	            	}
	                break;
	            default :
	                break;
	        }

	    }, false);
    }

	if( typeof self.cf_dataCheck == 'function' ) {
		msg = self.cf_dataCheck();
	}

	for(var jj=0 ; jj < msg.length ; jj++){
		msgNum = Number(msgNum) + 1 ;
//					gf_AlertMsg(colLabel + " 컬럼의 최대값은 " + colMax + "자리입니다");
		msgMerge = msgMerge + Number(msgNum) + "．" + msg[jj] + " \n" ;
		msgErrYn = "Y" ;
	}

	if (msgErrYn == "Y") {
		gf_AlertMsg(msgMerge) ;
		return false ;
	} else {
		return true ;
	}
}