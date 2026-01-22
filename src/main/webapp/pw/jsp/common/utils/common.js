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
	},
	LINE:{
        AJAX: "/pw/eq/retrieveLineCd.xpl",
	},
	CHK_ORG:{
        AJAX: "/pw/in/retrieveChkOrgList.xpl",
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


/**
* 숫자만 입력 시 사용하는 함수
* 설비마스터 - 규격탭 - 사용전압 항목에 적용
*/
function delHangle(event) { // 한글을 지우는 부분, keyup부분에 넣어준다
	var objTarget = event.srcElement || event.target ;
	var _value = event.srcElement.value ;
	if( /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/g.test(_value)) {
		objTarget.value = null;
	}
}

function isNumberKey(event) {	// 숫자를 제외한 값을 입력하지 못하게 한다
	var charCode = (event.which) ? event.which : event.keyCode ;
	var _value = event.srcElement.value ;

	if(event.keyCode < 48 || event.keyCode > 57 ) {
		if(event.keyCode != 46 ) { // 숫자와 . 만 입력 가능
			return false ;
		}
	}

	// 소수점(.)이 두번 이상 나오지 못하게
	var _pattern0 = /^\d*[.]\d*$/ ; // 현재 value값에 소수점(.)이 있으면 . 입력 불가
	if(_pattern0.test(_value)) {
		if(charCode == 46) {
			return false ;
		}
	}

	return true ;

}


/**
* 금액 입력 시 사용하는 함수 - 세자리마다 콤마(,)
* 설비마스터 - 규격탭 - 제작금액 항목에 적용
*/
function numberWithCommas(event) {
  x = event.srcElement.value.replace(/[^0-9]/g,'');   // 입력값이 숫자가 아니면 공백
  x = x.replace(/,/g,'');          // ,값 공백처리
  $("input[name=" + event.srcElement.name + "]").val(x.replace(/\B(?=(\d{3})+(?!\d))/g, ",")); // 정규식을 이용해서 3자리 마다 , 추가
}

/**
* 날짜 입력 시 사용하는 함수 - 두자리마다 하이픈(-) 표시
* 예방점검마스터 기준점검일에 사용
*/
function numberWithHyphen(event) {
  x = event.srcElement.value.replace(/[^0-9]/g,'');   // 입력값이 숫자가 아니면 공백
  x = x.replace(/,/g,'');          // ,값 공백처리
  $("input[name=" + event.srcElement.name + "]").val(x.replace(/\B(?=(\d{2})+(?!\d))/g, "-")); // 정규식을 이용해서 3자리 마다 , 추가
}

function dateCheck(event) {
	x = event.srcElement.value;

	if(x.length > 0) {
		var today = new Date();
		var year = today.getFullYear();
		var tmpDate = year+"-"+x;

		var result = true;
		try {
		    var date = tmpDate.split("-");
		    var y = parseInt(date[0], 10),
		        m = parseInt(date[1], 10),
		        d = parseInt(date[2], 10);

		    var dateRegex = /^(?=\d)(?:(?:31(?!.(?:0?[2469]|11))|(?:30|29)(?!.0?2)|29(?=.0?2.(?:(?:(?:1[6-9]|[2-9]\d)?(?:0[48]|[2468][048]|[13579][26])|(?:(?:16|[2468][048]|[3579][26])00)))(?:\x20|$))|(?:2[0-8]|1\d|0?[1-9]))([-.\/])(?:1[012]|0?[1-9])\1(?:1[6-9]|[2-9]\d)?\d\d(?:(?=\x20\d)\x20|$))?(((0?[1-9]|1[012])(:[0-5]\d){0,2}(\x20[AP]M))|([01]\d|2[0-3])(:[0-5]\d){1,2})?$/;
		    result = dateRegex.test(d+'-'+m+'-'+y);
		} catch (err) {
			result = false;
		}

	    if(!result) {
	    	alert("날짜형식이 잘못되었습니다.");
	    	$("#"+event.srcElement.id).val("");
	    }

	}
}

// hh:mm 인 경우 시작시간 종료시간 비교
function timeValidate(sYmd,sTime,eYmd,eTime) {
	var sTimeVal = $("#"+sTime).val().replaceAll(":","");
	var eTimeVal = $("#"+eTime).val().replaceAll(":","");
	var sYmdVal = $("#"+sYmd).val().replaceAll("-","");
	var eYmdVal = $("#"+eYmd).val().replaceAll("-","");

	if(sYmdVal.length == 8 && eYmdVal.length == 8) {
		if(sTimeVal.length == 4 && eTimeVal.length == 4) {
			if( eYmdVal >= sYmdVal) {
				if( sTimeVal > eTimeVal) {
					alert("시작시간이 종료시간보다 큽니다");
					$("#"+eTime).val("");
					return;
				}
			} else {
				alert("시작일이 종료일보다 큽니다");
				$("#"+eYmdVal).val("");
				return;
			}
		}
	} else if(sYmdVal.length != 8) {
		$("#"+sTime).val("");
	} else if(eYmdVal.length != 8) {
		$("#"+eTime).val("");
	}

}

/**
* 시간 입력 시 자동으로 콜론(:) 붙여줌
*/
function timeColon(time) {
	var replaceTime = time.value.replace(/\:/g, "");

	if(replaceTime.length >= 4 && replaceTime.length < 5) {
		// 시간을 추출
        var hours = replaceTime.substring(0, 2);

        // 분을 추출
        var minute = replaceTime.substring(2, 4);

        // 시간은 24:00를 넘길 수 없게 세팅
        if(hours + minute > 2359) {
            gf_ToastMsg("bqs.err.exceedHour", 'primary', 'N') ;
            time.value = "23:59";
            return false;
        }

        // 분은 60분을 넘길 수 없게 세팅
        if(minute > 60) {
            gf_ToastMsg("bqs.err.exceedMin", 'primary', 'N') ;
            time.value = hours + ":00";
            return false;
        }

        // 콜론을 넣어 시간을 완성하고 반환한다.
        time.value = hours + ":" + minute;
	}
}


// 공백이 있나 없나 체크
function checkSpace(str) {
	if(str.search(/\s/) != -1) {
		return true;
	} else {
		return false;
	}
}
// 특수 문자가 있나 없나 체크
function checkSpecial(str) {
	var special_pattern = /[,~!@#$%^&*|\\\'\";:\/?]/gi;
	if(special_pattern.test(str) == true) {
		return true;
	} else {
		return false;
	}
}

function inputDbclick(elementParam) {
	$("#" + elementParam).val('');
}