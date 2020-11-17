/**
* @class Global variables can be used in the program as described below.
* @author inyoung
* @since 2014-02-03
* @version 1.0
*/

var ds_UserInfo = new DataSet(["orgCd","orgNm","userId","userNm","userPositCd","positNm","photoFileAtchId","loginDate","email"]);
var ds_BirthdayList = new DataSet(["orgCd","orgNm","userId","userNm","photoFileAtchId","birthDay"]);
var ds_PopupArticleList = new DataSet(["articleId"]);
var selectedGATabIdx = 0;
var v_NoticeBoardObj;
/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
*        4. Program Inside Form Object Init
*        5. MultiLanguage
* @author inyoung
* @since 2014-02-03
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
* @author inyoung
* @since 2014-02-03
* @version 1.0
*/
function cf_InitParam()
{
}

/**
* @class When Form Onload - Component Init
* @author inyoung
* @since 2014-02-03
* @version 1.0
*/
function cf_SetComponents()
{
	$('div.js-tab').each(function(){
		var $this = $(this);
		var $slide = $this.find('div.slide');
		var $nav = $this.siblings('.section-slide-tab').find('a');
		$nav.on('click', function(e){
			e.preventDefault();
			var $this = $(this);
			var $parent = $this.parents('li');
			var $siblings = $parent.siblings().find('a');
			var _idx = $parent.index();
			if (_idx < 0) return;
			selectedGATabIdx = _idx;
			$this.addClass('active');
			$siblings.removeClass('active');
			$slide.eq(_idx).fadeIn('slow').siblings().fadeOut('fast');
		}).eq(0).trigger('click');
	});
}

/**
* @class When Form Onload - DataSet Binding
* @author inyoung
* @since 2014-02-03
* @version 1.0
*/
function cf_SetBinding()
{
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author inyoung
* @since 2014-02-03
* @version 1.0
*/
function cf_SetEventListener()
{
	var v_MenuCd = "GW0808";
	$("#btnMore").click(function(){
		switch (selectedGATabIdx) {
			case 0 :
				v_MenuCd = "GW081104"; //Residents history
				break;
			case 1 :
				v_MenuCd = "GW0810"; //Incoming/Outgoing
				break;
			case 2 :
				v_MenuCd = "GW0810"; //Incoming/Outgoing
				break;
		}

		parent.f_TopMenu("GW08", function(){
			parent.f_AddTab(v_MenuCd);
		});
	});
	$("#morePending").click(function(){
		parent.f_TopMenu("GW03", function(){
			parent.f_AddTab("GW0102");
		});

	});


	$("#noticeBoardMore").click(function(){
		parent.f_TopMenu("GW09");
		var menu = {
				menuCd : "board_" + v_NoticeBoardObj.boardId,
				parentCd : "0",
				menuNm : v_NoticeBoardObj.boardNmEn,
				menuUrl: gv_ContextPath + "/gw/jsp/board/articleList.jsp"
		};
		var params = {
				rootBoardId : v_NoticeBoardObj.rootId,
				boardId : v_NoticeBoardObj.boardId,
				boardNmEn : v_NoticeBoardObj.boardNmEn,
				authYn : v_NoticeBoardObj.authYn,
				authTp : v_NoticeBoardObj.authTp,
				addYn : v_NoticeBoardObj.addYn,
				replyYn : v_NoticeBoardObj.replyYn,
				basRetentionDl : v_NoticeBoardObj.basRetentionDl,
				basDelDl : v_NoticeBoardObj.basDelDl
		};
		parent.f_AddTab(menu, params);

	});

	//mail inBox
	$("#aMail").click(function(){
		parent.f_TopMenu("GW04", function(){
			parent.f_AddTab("GW0404");
		});

	});

	//Pending Approval
	$("#aApproval").click(function(){
		parent.f_TopMenu("GW03", function(){
			parent.f_AddTab("GW0102");
		});

	});

	//link to Recieved Box
	$("#aView").click(function(){
		parent.f_TopMenu("GW03", function(){
			parent.f_AddTab("GW0105");
		});

	});

	//
	$("#aNotice").click(function(){
		parent.f_TopMenu("GW09", function(){
			var menu = {
					menuCd : "board_" + v_NoticeBoardObj.boardId,
					parentCd : "0",
					menuNm : v_NoticeBoardObj.boardNmEn,
					menuUrl: gv_ContextPath + "/gw/jsp/board/articleList.jsp"
			};
			var params = {
					rootBoardId : v_NoticeBoardObj.rootId,
					boardId : v_NoticeBoardObj.boardId,
					boardNmEn : v_NoticeBoardObj.boardNmEn,
					authYn : v_NoticeBoardObj.authYn,
					authTp : v_NoticeBoardObj.authTp,
					addYn : v_NoticeBoardObj.addYn,
					replyYn : v_NoticeBoardObj.replyYn,
					basRetentionDl : v_NoticeBoardObj.basRetentionDl,
					basDelDl : v_NoticeBoardObj.basDelDl
			};
			parent.f_AddTab(menu, params);
		});

	});

	$("#manualBtn>a").click(function(){
		$(document).trigger("click");
		var menu = $(this).next().show().position({
			my : "left top",
			at : "left bottom",
			of : this
		});
		$(document).one("click", function() {
			menu.hide();
		});
		return false;
	}).next().hide().menu();
}

/**
 * @class When Form Onload - Form Init
 * @author inyoung
 * @since 2014-02-03
 * @version 1.0
 */
function cf_InitForm()
{
	cf_RetrieveUserInfo();
	cf_RetrieveBirthdayList();
	f_RetrieveUnreadNoticeCount();
	f_RetrieveNewMailCount();
	f_RetrieveNoticeBoardId();
	f_RetrieveMailUsage();
	parent.cf_PushSignCount();
	f_RetrievePopupArticleList();
}

/**
* @class get notice board id
* @author Park ChongKwan
* @since 2014-02-24
* @version 1.0
*/
function f_RetrievePopupArticleList(){
	var params = {
	};
	gf_Transaction("RETRIEVE_POPUP_ARTICLE_LIST", "/gw/article/retrievePopupArticleList.xpl", params, {}, "f_Callback", true);
}

/**
* @class get notice board id
* @author Park ChongKwan
* @since 2014-02-24
* @version 1.0
*/
function f_RetrieveNoticeBoardId(){
	var params = {
	};
	gf_Transaction("RETRIEVE_NOTICE_BOARD_ID", "/gw/board/retrieveNoticeBoardId.xpl", params, {}, "f_Callback", true);
}

/**
* @class get mail usage
* @author Park ChongKwan
* @since 2014-02-24
* @version 1.0
*/
function f_RetrieveMailUsage(){
//	alert("aa");
	var params = {
	};
	gf_Transaction("RETRIEVE_MAIL_USAGE", "/gw/mail/retrieveMailUsage.xpl", params, {}, "f_Callback", false);
}

/**
* @class get unread notice count
* @author Park ChongKwan
* @since 2014-02-24
* @version 1.0
*/
function f_RetrieveUnreadNoticeCount(){
	var params = {
	};
	gf_Transaction("RETRIEVE_UNREAD_ARTICLE_COUNT", "/gw/article/retrieveUnreadNoticeCount.xpl", params, {}, "f_Callback", true);
}

/**
* @class get new mail count
* @author Park ChongKwan
* @since 2014-02-24
* @version 1.0
*/
function f_RetrieveNewMailCount(){
	var params = {
	};
	gf_Transaction("RETRIEVE_NEW_MAIL_COUNT", "/gw/mail/retrieveMailCount.xpl", params, {}, "f_Callback", false);
}

/**
* @class Retrieve User Information
* @author inyoung.
* @since 2014-01-28
* @version 1.0
*/
function cf_RetrieveUserInfo(){
	var params = {
		gv_userId : gv_userId
	};
	gf_Transaction("RETRIEVE_USER_INFO", "/sys/sysMgmt/main/retrieveUserInfo.xpl", params, {}, "f_Callback", false);
}

/**
* @class Retrieve Birthday List
* @author inyoung.
* @since 2014-01-28
* @version 1.0
*/
function cf_RetrieveBirthdayList(){

	var params = {
			orgCd : gv_orgCd
	};
	gf_Transaction("RETRIEVE_BIRTHDAY_LIST", "/sys/sysMgmt/main/retrieveBirthdayList.xpl", params, {}, "f_Callback", true);
}


/**
* @class Transaction Callback Function
* @author inyoung
* @since 2014-02-03
* @version 1.0
*/
function f_Callback(strSvcId, resultData){

	  // transaction determines whether the normal processing.
	  if (!gf_ChkTransaction(strSvcId, resultData, true )) {
		  return;
	  }
	  switch(strSvcId) {
	  	case "RETRIEVE_USER_INFO" :
	  		ds_UserInfo.setAllData(resultData.ds_UserInfo);
	  		$("#usrOrgNm").text( ds_UserInfo.get(0, "orgNm") );
	  		$("#usrNm").text( ds_UserInfo.get(0,"userNm") );
	  		$("#positNm").text( ds_UserInfo.get(0,"positNm") );
	  		$("#email").text( ds_UserInfo.get(0,"email") );
	  		$("#loginDate").text( ds_UserInfo.get(0,"loginDate") );

	  		f_imegePicView() ;
	  		break;

	  	case "RETRIEVE_BIRTHDAY_LIST" :
	  		ds_BirthdayList.setAllData(resultData.ds_BirthdayList);
	  		var content;
	  	    if(ds_BirthdayList.size() > 0)
	  	    {
	  	    	for (var i = 0; i < ds_BirthdayList.size(); i++){
	  	    		var v_BirthPhotoFileAtchId = ds_BirthdayList.get(i, "photoFileAtchId") ;
	  	    		var imageUrl = "";
	  	    		if(!gf_IsNull(v_BirthPhotoFileAtchId)) {
	  	    			imageUrl = v_ImageUrl + "?fileAtchId=" + v_BirthPhotoFileAtchId + "&fileId=1";
	  	    		}
	  	    		content = "<div class='row who slide'>";
	  	    		content += "<div class='col col-left'>";
	  	    		content += "<img src='" + imageUrl + "' class='thumb' style='width: 50px; height: 50px;' />";
	  	    		content += "</div>";
	  	    		content += "<div class='col col-right'>";
	  	    		content += "<p class='dept'>";
	  	    		content += "<span id='birthOrgNm'>"+ds_BirthdayList.get(i, "orgNm")+"</span>";
	  	    		content += "</p>";
	  	    		content += "<p class='name'>";
	  	    		content += "<strong id='birthNm'>"+ds_BirthdayList.get(i, "userNm")+"</strong>";
	  	    		content += "</p>";
	  	    		content += "<p class='date'>";
	  	    		content += "<span id='birthDate'>"+ds_BirthdayList.get(i, "birthDay")+"</span>";
	  	    		content += "</p>";
	  	    		content += "</div>";
	  	    		content += "</div>";

	  	    		$("#slides").append(content);
	  	    	}
	  	    	ds_BirthdayList.setPosition(0);

	  	    	if(ds_BirthdayList.size() > 1){
	  	          $("#slides").slidesjs({
	  	         	navigation: {
	  	         	      active: false
	  	         	    },
	          	    pagination: {
	          	        active: false
	          	      },
	  	             play: {
	  	                 active: false,
	  	                 auto: true,
	  	                 interval: 10000,
	  	                 swap: true
	  	               },
	  	         });
	  	    	}
	  	    }
	  	    else {
	  	    	$("#slides").append("<span id='birthOrgNm'>"+"No Data</span>");
	  	    }
	  		break;
	  	case "RETRIEVE_UNREAD_ARTICLE_COUNT" :
	  		var unreadNoticeCnt = resultData.articleCntMap[0].nCnt;
	  		$("#notice").text( unreadNoticeCnt );
	  		break;
	  	case "RETRIEVE_NEW_MAIL_COUNT" :
	  		var newMailCnt = resultData.mailMap[0].nCnt;
	  		$("#mail").text( newMailCnt );
	  		break;
	  	case "RETRIEVE_NOTICE_BOARD_ID" :
	  		v_NoticeBoardObj = resultData.boardMap[0];
	  		break;
	  	case "RETRIEVE_MAIL_USAGE" :
	  		//var mailUsage = resultData.mailUsageMap[0].usagePerView;
	  		var mailUsagePer = resultData.mailUsageMap[0].usagePer;

	  		mailUsagePer = typeof(mailUsagePer) == "undefined" ? 0 : parseInt(mailUsagePer);

	  		//mailUsagePer = 30;
			$(".ui-progress", "#progress_bar").css("width", mailUsagePer + "%");
			/*if (Math.ceil(mailUsagePer) < 15 && $('.ui-label').is(":visible")) {
	        	$('.ui-label').hide();
	        } else {
				if ($('.ui-label').is(":hidden")) {
					$('.ui-label').fadeIn();
				};
	        }*/
	        $('.value').text(Math.ceil(mailUsagePer) + '%');
	  		break;
	  	case "RETRIEVE_POPUP_ARTICLE_LIST" :
	  		ds_PopupArticleList.setAllData(resultData.popupArticleList);
	  		$.each(ds_PopupArticleList.view(), function(i, row){
	  			var aId = row.get("articleId");
	  			if (gf_GetCookie("nPop"+aId) != "checked") {
	  				var datas = {
	  					articleId : aId,
	  					popNoticeYn : "Y"
		  			};
		  			var newWin = gf_PostOpen('/sys/jsp/main/articleViewPop.jsp', null, 'toolbar=no,scrollbars=yes,width=920,height=550', datas, false, true);
	  			}
	  		});
	  		break;
	  	default :
	  		break;
	  }
}

//Picture View
function f_imegePicView() {
	var v_PhotoFileAtchId = ds_UserInfo.get(0, "photoFileAtchId") ;
	if(!gf_IsNull(v_PhotoFileAtchId)) {
		var imageUrl = v_ImageUrl + "?fileAtchId=" + v_PhotoFileAtchId + "&fileId=1";
		$("#photoFileAtchId").attr("src", imageUrl);
	}
}