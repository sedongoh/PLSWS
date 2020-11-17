var CONST = {
	CHKDIV: {
        POPUP: "/pw/jsp/common/popup/chkDivPop.jsp",
	},
	ORGCD:{
		POPUP: "/sys/jsp/comp/orgPop.jsp",
	},
	EQUIPNO: {
        POPUP: "/pw/jsp/common/popup/equipNoPop.jsp",
	},
	EQTP: {
        POPUP: "/pw/jsp/common/popup/equipTpPop.jsp",
	},
	USERLIST: {
		POPUP: "/pw/jsp/common/popup/userPop.jsp",
	},
	SCCOMM: {
        POPUP: "/pw/jsp/common/popup/scCommPop.jsp",
	},
	UNITCD:{
		POPUP: "/pw/jsp/common/popup/unitCdPop.jsp",
	},
	STDNO:{
		POPUP: "/pw/jsp/common/popup/stdNoPop.jsp",
	},
	ACTLYMD:{
		POPUP: "/pw/jsp/common/popup/actlYmdListPop.jsp",
	},
	PLANYMD:{
		POPUP: "/pw/jsp/common/popup/planYmdListPop.jsp",
	},
	AFREQ:{
		POPUP: "/pw/jsp/common/popup/afReqPop.jsp",
	},
	MT0401POP:{
		POPUP: "/pw/jsp/common/popup/mt0401Pop.jsp",
	},
	CALENDER:{
        AJAX: "/pw/mt/retrieveCalender.xpl",
	},
	REVISION:{
        AJAX: "/pw/eq/retrieveRevisionList.xpl",
	},
	ST0101CHART:{
		AJAX: "/pw/st/retrieveST0101Chart.xpl",
	},
	ST0201CHART:{
		AJAX: "/pw/st/retrieveST0201Chart.xpl",
	},
	APPRLIST:{
		POPUP: "/pw/jsp/common/popup/afApprPop.jsp",
	}
};

function popup(type, params, func, size) {
	if(type.POPUP.indexOf("chkDivPop") > -1) {
	   size = size || "toolbar=no,scrollbars=no,width=600,height=600 resizable=yes";
	} else if(type.POPUP.indexOf("equipNoPop") > -1) {
	   size = size || "toolbar=no,scrollbars=no,width=1000,height=660 resizable=yes";
	} else if(type.POPUP.indexOf("orgPop") > -1) {
	   size = size || "toolbar=no,scrollbars=no,width=500,height=660 resizable=yes";
	} else if(type.POPUP.indexOf("equipTpPop") > -1) {
	   size = size || "toolbar=no,scrollbars=no,width=500,height=660 resizable=yes";
	} else if(type.POPUP.indexOf("userPop") > -1) {
		   size = size || "toolbar=no,scrollbars=no,width=500,height=660 resizable=yes";
	} else if(type.POPUP.indexOf("scCommPop") > -1) {
	   size = size || "toolbar=no,scrollbars=no,width=600,height=600 resizable=yes";
	} else if(type.POPUP.indexOf("unitCdPop") > -1) {
		   size = size || "toolbar=no,scrollbars=no,width=1000,height=660 resizable=yes";
	} else if(type.POPUP.indexOf("stdNoPop") > -1) {
		   size = size || "toolbar=no,scrollbars=no,width=1020,height=650 resizable=yes";
	} else if(type.POPUP.indexOf("actlYmdListPop") > -1) {
		   size = size || "toolbar=no,scrollbars=no,width=600,height=600 resizable=yes";
	} else if(type.POPUP.indexOf("afReqPop") > -1) {
	   size = size || "toolbar=no,scrollbars=no,width=900,height=940 resizable=yes";
    } else if(type.POPUP.indexOf("planYmdListPop") > -1) {
		   size = size || "toolbar=no,scrollbars=no,width=700,height=550 resizable=yes";
    } else if(type.POPUP.indexOf("mt0401Pop") > -1) {
		   size = size || "toolbar=no,scrollbars=no,width=650,height=400 resizable=yes";
	} else if(type.POPUP.indexOf("afApprPop") > -1) {
		   size = size || "toolbar=no,scrollbars=no,width=675,height=450 resizable=yes";
	} else {
	   size = size || "toolbar=no,scrollbars=no,width=500,height=550 resizable=yes";
	}
	//console.log("size:"+size+", type :"+type);

    gf_PostOpen(type.POPUP, null, size, params, false, true, func);
}


function ajax(type, params, func) {
    $.ajax({
        url: gv_ContextPath + type.AJAX,
        data: params,
        headers: {
            Accept: "application/json+core; charset=utf-8",
            "Content-Type": "application/json+core; charset=utf-8"
        }
    }).done(function (_data) {
        func(_data);
    });
}


function rowFind(target, colNm, value) {
    for (var i = 0; i < target._rows.length; i++) {
        if (target._rows[i].get(colNm) === value)
            return i;
    }
    return -1;
}

function deleteRow(target) {

    var _length = target.size();

    var delCnt = 0;
    var delIndex = -1;
    for (var i = 0; i < _length; i++) {
        delIndex = i - delCnt;
        if (target.get(delIndex, "chk") === "Y") {
            target.remove(delIndex, false);
            delCnt++;
        }
    }
}

//=================================================
//브라우저가 IE 인지 판단
var agent=window.navigator.userAgent.toLowerCase();
var isIE=false;
if (agent.indexOf("msie 7")>-1 ||
 agent.indexOf("msie 8")>-1 ||
 agent.indexOf("msie 9")>-1)
{isIE = true;}
//=================================================

/**
 * 숫자만 입력 가능하게 한다.(소수 가능)
 * keyDown 이벤트에 입력한다.
 * true : 가능키, false : 입력불가
 */
function onlyNumberInput(event)
{
    if(!event) event = window.event;
	var code = getKeyCode(event);
	// ctrl key 인식 ctrl+v, ctrl+c 가능
	if (event.ctrlKey == true) return false;
//alert(code);
	// del, back, 방향키 전, 후 의 키는 숫자키와 같이 인식 되게 한다.
	// back:8, space:32, del:46, 방향전:37, 방향후:39, Tab:9, .:190(소수점추가), .:110(오른쪽 key pad)
	if (code != 46 && code != 8 &&
		code !=37 && code != 39 && code != 9 && code != 190 && code != 110)
    {
		// 메인키보드 숫자 48 ~ 57
		if (code < 45 || code > 57 || code == 190)
		{
	        // 숫자키 패드 인식 가능하게 추가 96 ~ 105 까지
	        if (code < 96 || code > 105 || code == 190)
	        {
			    if (event.preventDefault) event.preventDefault();    // Fierfox
			    else event.returnValue = false;  // IE
			    return false;
			}
		}
	}
	return true;
}

function onlyNumber(event)
{
    if(!event) event = window.event;
	var code = getKeyCode(event);
	// ctrl key 인식 ctrl+v, ctrl+c 가능
	if (event.ctrlKey == true) return false;
//alert(code);
	// del, back, 방향키 전, 후 의 키는 숫자키와 같이 인식 되게 한다.
	// back:8, space:32, del:46, 방향전:37, 방향후:39, Tab:9, .:190(소수점추가), .:110(오른쪽 key pad)
	if (code != 46 && code != 8 &&
		code !=37 && code != 39 && code != 9)
    {
		// 메인키보드 숫자 48 ~ 57
		if (code < 45 || code > 57)
		{
	        // 숫자키 패드 인식 가능하게 추가 96 ~ 105 까지
	        if (code < 96 || code > 105)
	        {
			    if (event.preventDefault) event.preventDefault();    // Fierfox
			    else event.returnValue = false;  // IE
			    return false;
			}
		}
	}
	return true;
}

/**
 * event의 keycode
 */
function getKeyCode(e)
{
	var result;
	if(isIE) result = window.event.keyCode;
	else if(e) result = e.which;
	return result;
}

/**
 * 날짜 입력시 keyPress event에 준다.
 */
function timeFormat(t, _event)
{
    if (!onlyNumberInput(_event)) return;

    var code = getKeyCode(_event);

    // back:8, del:46, 방향전:37, 방향후:39 아래코드 진행 안되게 한다.
    if (code == 46 || code == 8 || code == 37 || code == 39 ) return;

 	var  time = parseInt(t.value.replace(/\:/g,""));
 	var  ns = (t.value.replace(/\:/g,"")).toString();

 	var nLength = 0;
 	var str="";

 	if(isNaN(time))
  	return "";

 	nLength = ns.length;
 	if(nLength > 0)
 	{
  		for(i = 0 ; i < nLength ; i++)
  		{
	   		if((i == 1))
	    		str += ns.substr(i,1) + ":";
	   		else if(i == 3 && nLength > 4)
	    		str += ns.substr(i,1) + ":";
	   		else
	   			str += ns.substr(i,1);
	  	}
 	}
 	t.value = str;

// 	if(nLength == 4)
// 	 if(!chkTime2(str)) t.value = "";

 	return true;
}

function dateFormatMonth(dateObj, e)
{

    var e = e || window.event;
    if (e.keyCode) code = e.keyCode;
    else if (e.which) code = e.which;

	if( code == 9 || code == 16 || (code >= 37 && code <= 40) )
	{
		dateObj.focus();
		return;
	}
	var str  = onlyNum(dateObj.value);

	var leng = str.length;
	var n = dateObj.name;
	var f = "document.frm.";
	if (dateObj.value.length != 7)
	{
		switch(leng)
		{
			case 0 :
			case 1 :
		  	case 2 :
		  	case 3 :
		  	case 4 : dateObj.value = str; break;
		  	case 5 : break;
		  	case 6 : dateObj.value = str.substring(0, 4) + "-" + str.substring(4);
					 break;
		}
	}
}

function onlyNum(val)
{
	var num = val;
	var tmp = "";
	for (var i=0; i<num.length; i++)
	{
  		if (num.charAt(i) >= 0 && num.charAt(i) <= 9)
   			tmp = tmp + num.charAt(i);
  		else
   			continue;
	}
	return tmp;
}


