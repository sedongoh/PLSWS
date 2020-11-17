/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
var v_signbxNm = "";				//문서함 이름
var tabletLayout = null;

var ds_WdzList = new DataSet(["wdzId", "wdzName", "theme", "html", "script", "baseData", "icons"]);	//문서목록 DataSet
var ds_UserWdzList = new DataSet(["wdzId", "userId", "wdzSeq", "wdzName", "data", "icons", "posX", "posY", "disableYn", "theme", "html", "script"]);	//문서목록 DataSet

var ds_BoxCd = new DataSet();		//문서함 공통 코드
var ds_DutySys = new DataSet();		//업무시스템 공통 코드

var ds_ThemeList = new DataSet(["code", "value"]);
ds_ThemeList.add({code:"basic", value: "Basic"});
ds_ThemeList.add({code:"dark", value: "Dark"});

var portletNum = 0;
var templayer = null;
var v_IsLoadComplate = false;

/**
* @class After completion of the loading screen, perform the initial work required.
*        1. Parameter Init
*        2. Component Init
*        3. Event Listener Init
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

}

/**
* @class When Form Onload - Component Init
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetComponents()
{

	var $Body = $('body');

	tabletLayout = $Body.layout({
		defaults :{
			resizerClass: 'ui-state-default',
			applyDemoStyles: true	//기본으로 제공되는 cssDemo를 사용 % border 1px인것을 0으로 스크립트파일을 변경했음
			//fxSettings: { duration: 500, easing: "bounceInOut" }
		},
		center:{
			paneSelector:	".inner-center",
			//overflow:    "hidden", /* SCROLL */
		},
		west: {
			paneSelector:	".inner-west",
			size: 				221, //메뉴의 width
			spacing_open:		0, //리사이즈 막대의 크기
			spacing_closed:			0,			// wider space when closed
			togglerLength_open: 0,
			togglerLength_closed:	0,			// make toggler 'square' - 21x21
			togglerAlign_closed:	0,
			initClosed:				true,
			//togglerContent_closed:	showBtnTemplate,
			onclose_end : function(a,b,c){
			}
		}
	});
  	
	$(".column, .addColumn").sortable({
		connectWith : ".column",
		cursor:	'move',
		placeholder: "ui-sortable-placeholder ui-corner-all",
		forcePlaceholderSize: true,
	    helper: function (evt, ui) { return $(ui).clone().appendTo('body').show(); },
		start : function(event, ui) {
			if (ui.item.parent().hasClass("addColumn")) {
				var placeholder = ui.item.parent().find(
						".ui-sortable-placeholder");
				var clonelayer = ui.item.clone();
				clonelayer.attr("style", "");
				placeholder.css("display", "none");
				clonelayer.insertAfter(ui.item);
				templayer = ui.item;
	
			} else if (ui.item.parent().hasClass("column")) {
				var placeholder = ui.item.parent().find(
						".ui-sortable-placeholder");
				placeholder.css("display", "block");
			}
		},
		update : function(event, ui) {
			//console.debug("over : " + ui.item.parent().attr("id"));
			if (ui.item.parent().hasClass("addColumn")) {
				var placeholder = ui.item.parent().find(
						".ui-sortable-placeholder");
				placeholder.css("display", "block");
	
			} else if (ui.item.parent().hasClass("column")) {
				var placeholder = ui.item.parent().find(
						".ui-sortable-placeholder");
				placeholder.css("display", "none");
			}
		},
		stop : function(event, ui) {
			//console.debug("end : " + ui.item.parent().attr("id"));
			if (ui.item.hasClass("add-portlet")
				&& !ui.item.parent().hasClass("addColumn")) {
				f_AddPortlet(ui.item.attr("data-wdzId"), ui.item)
			}
	
			if (templayer != null) {
				templayer.remove();
				templayer = null;
			}
		}
	});
    $( ".column" ).disableSelection();
	 

	$(".portlet").addClass("ui-widget ui-widget-content ui-helper-clearfix ui-corner-all")
			.find(".portlet-header").addClass("ui-widget-header ui-corner-all")
			.prepend("<span class='ui-icon ui-icon-minusthick'></span>").end()
			.find(".portlet-content" );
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
* @class When Form Onload - Element/Component Event Init.
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetEventListener()
{
	$( window ).unload(function(){
    	f_WidgetDataMapping();
    	cf_SaveUserWdz(false);
	});
	
	(function(){
		var isSave = true;
		var delay = 60000;
		var turm = 0;
		var saveFunction = function(){
			if(isSave && v_IsLoadComplate){
				console.log("Save Log : " + turm++);
		    	f_WidgetDataMapping();
		    	cf_SaveUserWdz();
			}
			setTimeout(saveFunction, delay);
		};
		
		$(window).focus(function(){
			//console.log("focusin ");
			isSave = true;
		}).blur(function(){
			//console.log("focusout ");
			isSave = false;
		});
		saveFunction();
	})();
 
    $( ".portlet-header .ui-icon" ).click(function() {
      $( this ).toggleClass( "ui-icon-minusthick" ).toggleClass( "ui-icon-plusthick" );
      $( this ).parents( ".portlet:first" ).find( ".portlet-content" ).toggle();
    });
    
    //위젯추가 
    $("#showBaseWidget").click(function(){
    	$("#showBaseWidget").hide();
    	tabletLayout.west.toggler.click();
    });
    $("#hideBaseWidget").click(function(){
    	tabletLayout.west.toggler.click();
    	$("#showBaseWidget").show();
    });
    
    //위젯추가 
    $("#widgetSave").click(function(){
    	f_WidgetDataMapping();
    	cf_SaveUserWdz();
    });
    
    //위젯추가 
    $(".column").on("click", ".portlet #iconClose", function(){
    	var $this = $(this);
    	f_RemovePortlet($this.parents(".portlet:first"));
    });
}

/**
* @class When Form Onload - Form Init
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_InitForm()
{
	/*gf_GetCommCds("CO404", ds_BoxCd);

	//업무구분 Select Box 처리
	gf_GetCommCds("SG200", ds_DutySys, function(CommGrpCd, data){
		dsDutySubSys.insert(0, {code: 'ALL', value: '전체'});
	});*/
	cf_RetrieveWdzList();
	cf_RetrieveUserWdzInitToList();
}

function f_WidgetDataMapping(){
	var portlets = $("#col1 .portlet");
	for(var i = 0 ; i < portlets.size() ; i++){
		var portlet = portlets.eq(i);
		var wdzSeq = portlet.attr("data-wdzSeq");
		var pos = ds_UserWdzList.find("wdzSeq", wdzSeq);
		var saveData = portlet.find(".root").data("saveData");
		var newSaveData = [];
		
		ds_UserWdzList.set(pos, "theme", saveData.theme);
		ds_UserWdzList.set(pos, "posX", 1);
		ds_UserWdzList.set(pos, "posY", (i+1));
		
		for(var name in saveData){
			if(name == "theme" || name == "html" || name == "script")
				continue;
			newSaveData[newSaveData.length] = {name : name, value : saveData[name]};
		}
		ds_UserWdzList.set(pos, "data", JSON.stringify(newSaveData));
	} 
	
	portlets = $("#col2 .portlet");
	for(var i = 0 ; i < portlets.size() ; i++){
		var portlet = portlets.eq(i);
		var wdzSeq = portlet.attr("data-wdzSeq");
		var pos = ds_UserWdzList.find("wdzSeq", wdzSeq);
		var saveData = portlet.find(".root").data("saveData");
		var newSaveData = [];
		
		ds_UserWdzList.set(pos, "theme", saveData.theme);
		ds_UserWdzList.set(pos, "posX", 2);
		ds_UserWdzList.set(pos, "posY", (i+1));
		
		for(var name in saveData){
			if(name == "theme" || name == "html" || name == "script")
				continue;
			newSaveData[newSaveData.length] = {name : name, value : saveData[name]};
		}
		ds_UserWdzList.set(pos, "data", JSON.stringify(newSaveData));
	}
	
	portlets = $("#col3 .portlet");
	for(var i = 0 ; i < portlets.size() ; i++){
		var portlet = portlets.eq(i);
		var wdzSeq = portlet.attr("data-wdzSeq");
		var pos = ds_UserWdzList.find("wdzSeq", wdzSeq);
		var saveData = portlet.find(".root").data("saveData");
		var newSaveData = [];
		
		ds_UserWdzList.set(pos, "theme", saveData.theme);
		ds_UserWdzList.set(pos, "posX", 3);
		ds_UserWdzList.set(pos, "posY", (i+1));
		
		for(var name in saveData){
			if(name == "theme" || name == "html" || name == "script")
				continue;
			newSaveData[newSaveData.length] = {name : name, value : saveData[name]};
		}
		ds_UserWdzList.set(pos, "data", JSON.stringify(newSaveData));
	}
}
function f_RemovePortlet($elm){
	var wdzSeq = $elm.attr("data-wdzSeq");
	var pos = ds_UserWdzList.find("wdzSeq", wdzSeq);
	ds_UserWdzList.remove(pos);
}


/**
* @class 조건에 맞는 결재문서 목록을 조회한다.
* @author BEQUS
* @since 2013-04-04
* @version 1.0
*/
function cf_SaveUserWdz(async){
	async = typeof(async) == "undefined" ? true: async;
	
	if(!ds_UserWdzList.isUpdate())
		return;
	
	v_IsLoadComplate = false;
	
	var params = {};
	
	ds_UserWdzList.setColumns(["wdzId", "userId", "wdzSeq", "wdzName", "data", "icons", "posX", "posY", "disableYn", "theme"]);
	var dataSets ={
		ds_UserWdzList : ds_UserWdzList.getAllData("U")
	};
	ds_UserWdzList.setColumns(["wdzId", "userId", "wdzSeq", "wdzName", "data", "icons", "posX", "posY", "disableYn", "theme", "html", "script"]);
	
	gf_Transaction("SELECT_SAVE_USER_WDZ", "/sys/comp/comp/saveUserWdz.xpl", params, dataSets, "f_Callback", async);
}


/**
* @class 조건에 맞는 결재문서 목록을 조회한다.
* @author BEQUS
* @since 2013-04-04
* @version 1.0
*/
function cf_RetrieveUserWdzInitToList(){
	v_IsLoadComplate = false;
	var params = {};
	var dataSets ={};
	
	gf_Transaction("SELECT_USER_WDZ_INIT_TO_LIST", "/sys/comp/comp/retrieveUserWdzInitToList.xpl", params, dataSets, "f_Callback", true);
}


/**
* @class 조건에 맞는 결재문서 목록을 조회한다.
* @author BEQUS
* @since 2013-04-04
* @version 1.0
*/
function cf_RetrieveWdzList(){
	var params = {
			disableYn : "N"
	};
	var dataSets ={};
	
	gf_Transaction("SELECT_WDZ_LIST", "/sys/comp/comp/retrieveWdzList.xpl", params, dataSets, "f_Callback", true);
}

/**
* @class Transaction Callback Function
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
	  	case "SELECT_WDZ_LIST" :
	  		ds_WdzList.setAllData(resultData.ds_WdzList);
	  		markBasePortlet();
			break;
	  	case "SELECT_USER_WDZ_INIT_TO_LIST" :
	  		ds_UserWdzList.setAllData(resultData.ds_UserWdzList);
	  		markPortlets();
	  		v_IsLoadComplate = true;
			break;
	  	case "SELECT_SAVE_USER_WDZ" :
	  		ds_UserWdzList.setAllData(resultData.ds_UserWdzList);
	  		f_SetWdzSeq();
	  		v_IsLoadComplate = true;
			break;
	  	default :
	  		break;
	  }
}
function f_SetWdzSeq(){
	var $portlets = $(".column .portlet");
	var size = $portlets.size();
	for(var i = 0 ; i < size ; i++){
		var $portlet = $portlets.eq(i);
		var $column = $portlet.parents(".column:first");
		var wdzSeq = $portlet.attr("data-wdzSeq");
		var posX = 0;
		var posY = 0;
		
		if((""+wdzSeq).indexOf("NEW_") != 0)
			continue;
		
		if($column.attr("id") == "col1")
			posX = 1;
		else if($column.attr("id") == "col2")
			posX = 2;
		else if($column.attr("id") == "col3")
			posX = 3;
		
		posY = $column.find(".portlet").index($portlet) + 1;
		
		ds_UserWdzList.filter(function(row){
			if(row.get("posX") == posX && row.get("posY") == posY)
				return true;
			return false;
		});
		$portlet.attr("data-wdzSeq", ds_UserWdzList.get(0, "wdzSeq"));
		
		ds_UserWdzList.filter(null);
	}
	ds_UserWdzList.apply();
}

function withBlock(scopeElm){
	
	var sub$ = SubJQuery.sub(scopeElm);
	return sub$;
}

function f_AddPortlet(wdzId, afterElm){
	var size = ds_WdzList.size();
	var pos = ds_WdzList.find("wdzId", wdzId);
	var posX = 0 ;
	
	if(afterElm.parents(".column:first").attr("id") == "col1"){
		posX = 1;
	}else if(afterElm.parents(".column:first").attr("id") == "col2"){
		posX = 2;
	}else if(afterElm.parents(".column:first").attr("id") == "col3"){
		posX = 3;
	}
	
	posY = afterElm.parents(".column:first").index(afterElm) + 1;
	
	
	var userWdzPos = ds_UserWdzList.add({
		wdzId: ds_WdzList.get(pos, "wdzId"),
		userId: gv_userId,
		wdzSeq: "NEW_" + (new Date()).getTime(),
		wdzName: ds_WdzList.get(pos, "wdzName"),
		data: ds_WdzList.get(pos, "baseData"),
		icons: ds_WdzList.get(pos, "icons"),
		posX: posX,
		posY: posY,
		disableYn: "N",
		theme: ds_WdzList.get(pos, "theme"),
		html: ds_WdzList.get(pos, "html"),
		script: ds_WdzList.get(pos, "script")
	});
	markPortlet(ds_UserWdzList.get(userWdzPos), afterElm);
	
}
  
function markPortlets(){
	var portletList1 = [];
	var portletList2 = [];
	var portletList3 = [];
	for(var i = 0 ; i < ds_UserWdzList.size(); i++){
		var userWdz = ds_UserWdzList.get(i);
		if(userWdz.posX == 1)
			portletList1.push(userWdz);
		else if(userWdz.posX == 2)
			portletList2.push(userWdz);
		else if(userWdz.posX == 3)
			portletList3.push(userWdz);
	}
	
	portletList1.sort(function(prev, next){
		return prev.posY - next.posY;
	});
	portletList2.sort(function(prev, next){
		return prev.posY - next.posY;
	});
	portletList3.sort(function(prev, next){
		return prev.posY - next.posY;
	});
	
	for(var i = 0 ; i < portletList1.length; i++)
		markPortlet(portletList1[i], $("#col1"));
	for(var i = 0 ; i < portletList2.length; i++)
		markPortlet(portletList2[i], $("#col2"));
	for(var i = 0 ; i < portletList3.length; i++)
		markPortlet(portletList3[i], $("#col3"));
	
}

function markBasePortlet(){
	var size = ds_WdzList.size();
	var $column = $("#col0");
	for(var i = 0 ; i < size; i++){
		var portlet = $("<li>");
		var portlet_header = $("<div>");

		portlet.addClass("portlet add-portlet").addClass( "ui-widget ui-widget-content ui-helper-clearfix ui-corner-all" );
		portlet_header.addClass("portlet-header").addClass( "ui-widget-header ui-corner-all" );
		portlet_header.addClass("portlet-header-" +ds_WdzList.get(i, "theme"));
		
		portlet.attr("data-wdzId", ds_WdzList.get(i, "wdzId"));
		portlet_header.text(ds_WdzList.get(i, "wdzName"));
		portlet.append(portlet_header);
		$column.append(portlet);
	}
}
  
function markPortlet(portletMap, parentElm){
	var portletId = "portlet" + (portletNum++);
	var portlet = $("<li>").attr("id", portletId);
	var root = $("<div>").addClass("root");
	var portlet_header = $("<div>");
	var portlet_header_title = $("<span id='portletTitle'>").appendTo(portlet_header);
	var portlet_content = $("<div>");
	var contentBox = $("<div>").addClass("main-content");
	var theme = portletMap.theme;
	var htmlText = portletMap.html;
	var scriptText = portletMap.script;
	
	portlet.append(root);

	portlet_header_title.text(portletMap.wdzName);
	portlet_header.appendTo(root);
	root.append(portlet_content);
	
	portlet.addClass("portlet").addClass( "ui-widget ui-widget-content ui-helper-clearfix ui-corner-all" );
	portlet_header.addClass("portlet-header").addClass( "ui-widget-header ui-corner-all" );
	portlet_content.addClass("portlet-content").append(contentBox);
	
	for(var i = 0 ; i < defaultIcons.length; i++){
		var iconInfo = defaultIcons[i];
		var iconBox = $("<span>").attr("id", iconInfo.id);
		if(iconInfo.type == "click"){
			iconBox.addClass("ui-icon " + iconInfo.icon);    			
		}else if(iconInfo.type == "toggle"){
			$("<span>").addClass("ui-icon " + iconInfo.icons[0]).appendTo(iconBox);
			$("<span>").addClass("ui-icon " + iconInfo.icons[1]).css("display", "none").appendTo(iconBox);
		}
		portlet_header.append(iconBox);
	}

	var addIcons = JSON.parse(portletMap.icons);
	for(var i = 0 ; i < addIcons.length; i++){
		var iconInfo = addIcons[i];
		var iconId = iconInfo.title;
		var iconType = iconInfo.type;
		var iconBox = $("<span>").attr("id", iconId);
		if(iconType == "click"){
			iconBox.addClass("ui-icon " + iconInfo.icon);
			
		}else if(iconType == "toggle"){
			$("<span>").addClass("ui-icon " + iconInfo.icon1).appendTo(iconBox);
			$("<span>").addClass("ui-icon " + iconInfo.icon2).css("display", "none").appendTo(iconBox);
		}
		portlet_header.append(iconBox);
	}
	
	portlet_header.addClass("portlet-header-" + portletMap.theme);
	
	if(parentElm.hasClass("column"))
		portlet.appendTo(parentElm);
	else{
		portlet.insertAfter(parentElm);
	}

	portlet.attr("data-wdzSeq", portletMap.wdzSeq);
	
	var datas = JSON.parse(portletMap.data);
	var addData = {};
	for(var i = 0 ; i < datas.length; i++){
		addData[datas[i].name] = datas[i].value;
	}
	
	sub$ = withBlock(portlet[0]);
	(function($, addData){
		var saveData = {
			theme: theme,
			html: htmlText,
			script: scriptText
		};
		var consData = {};

		function wdz_Transaction(strSvcID, strSvcAct, paramerters, jsonParameter, strCallbackFunc, bAsync )
		{
			if(typeof(strCallbackFunc) != "undefined"){
				strCallbackFunc = typeof(strCallbackFunc) == "string" ? eval(strCallbackFunc) : strCallbackFunc;
			}
			gf_Transaction(strSvcID, strSvcAct, paramerters, jsonParameter, strCallbackFunc, bAsync);
		}
		
		$.extend(saveData, addData);
		
        $(".root").data("saveData", saveData);                                                   
        $(".root").data("consData", consData);
        
    	contentBox.html(htmlText );
		
    	for(var i = 0 ; i < defaultIcons.length; i++){
    		if(typeof(defaultIcons[i].html) != "undefined")
    			portlet_content.append(defaultIcons[i].html);
    		eval(defaultIcons[i].script);
    	}
    	eval(scriptText);

	})(sub$, addData);
}