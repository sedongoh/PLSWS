/**
* @class 화면에서 사용될 전역변수를 아래에 기술함.
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
var v_signbxNm = "";				//문서함 이름

var ds_WdzList = new DataSet(["wdzId", "wdzName", "theme", "html", "script", "baseData", "icons"]);	//문서목록 DataSet
var ds_ThemeList = new DataSet(["code", "value"]);
ds_ThemeList.add({code:"basic", value: "Basic"});
ds_ThemeList.add({code:"dark", value: "Dark"});

var ds_BoxCd = new DataSet();		//문서함 공통 코드
var ds_DutySys = new DataSet();		//업무시스템 공통 코드

var htmlEditor = null;
var scriptEditor = null;


var iconNum = 0;
var portletNum = 0;
/*var themeList = {
	"basic" : "portlet-header-basic",
	"dark" : "portlet-header-dark"
};*/
var lastEditor = null;
var iconType = ["선택", "click", "toggle"];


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

	v_WdzList = datas.wdzList;

}

/**
* @class When Form Onload - Component Init
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetComponents()
{

    htmlEditor = ace.edit("htmlEditor");
    htmlEditor.setTheme("ace/theme/eclipse");
    htmlEditor.getSession().setMode("ace/mode/html");

    scriptEditor = ace.edit("scriptEditor");
    scriptEditor.setTheme("ace/theme/eclipse");
    scriptEditor.getSession().on("changeMode", function(e){
		$(function() {
			$("#tabs").tabs();
		});
    });
    scriptEditor.getSession().setMode("ace/mode/javascript");

	var count = images.length;
	for(var i = 0 ; i < count; i++){
		var img = $("<span>").css({"float":"left"}).addClass("ui-icon " + images[i]).attr({"title": images[i]}).data("val", images[i]);
		$("#imgBox").append(img);
	}
	$( "#imgBox" ).dialog({
		autoOpen: false,
		height: 300,
		width: 350,
		modal: true,
		buttons: {
			Cancel: function() {
				$( this ).dialog( "close" );
			}
		}
	});

}

/**
* @class When Form Onload - DataSet Binding
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetBinding()
{
	ds_ThemeList.bind($("#theme")[0], {val: "code", text: "value"});
}

/**
* @class When Form Onload - Element/Component Event Init.
* @author Jun.
* @since 2013-04-04
* @version 1.0
*/
function cf_SetEventListener()
{
	$("#wzdSaved").click(function(e){
		saveWdz();
		return false;
	});

	$("#imgBox .ui-icon").on({
		"click": function(e){
			$( "#imgBox" ).data("val", $(this).data("val"));
			$( "#imgBox" ).dialog( "close" );
		},
		"mouseover": function(e) {
			$( this ).addClass( "ui-icon-hover" );
		},
		"mouseout": function(e) {
			$( this ).removeClass( "ui-icon-hover" );
		}
	});

	$("#addIcon").bind("click", function(e){
		var iconId = "icon_" + (iconNum++);
		var addDiv = $("<div>").addClass("icon-add-box");
		var iconEditor = $("<div>");
		var iconTitle = $("<input type='text' name='iconTitle'>").val(iconId);
		var selectBox = function(){
			var selectBox = $("<select name='iconType'>")[0];
			for(var i = 0 ; i < iconType.length ; i++){
				selectBox.options.add(new Option(iconType[i], iconType[i]));
			}
			return selectBox;
		}();

		addDiv.append(iconTitle).append(selectBox).append(iconEditor);

		$(selectBox).bind("change", function(e){
			iconEditor.empty();
			if(e.target.value == "click"){
				var changeIcon = $("<input type='button'>").val("아이콘변경");
				var iconView = $("<span>").addClass("ui-icon ui-icon-border ui-icon-blank").attr({"id": iconId, "title": "ui-icon-blank"});

				var dialogClose = null;
				dialogClose = function(event, ui){
					$( "#imgBox" ).off( "dialogclose",dialogClose);
					iconView.removeClass(iconView.attr("title")).addClass($( "#imgBox" ).data("val")).attr("title", $( "#imgBox" ).data("val"));
				};
				iconEditor.append(iconView).append(changeIcon);

				iconView.bind("click", function(e){
					 if(lastEditor == "scriptEditor" && $("#tabs").tabs("option", "active") == 1){
						var addScript =  '\r\n$("#'+ iconId +'").click(function(e) {'
						   				+'\r\n	$(e.currentTarget).parents(".portlet:first").remove();'
						       			+'\r\n});';
						ace.edit("scriptEditor").insert(addScript);
					}
				});

				changeIcon.bind("click", function(){

					  $( "#imgBox" ).on( "dialogclose",dialogClose);
				      $( "#imgBox" ).dialog( "open" );
				});

			}else if(e.target.value == "toggle"){
				var changeIconBox = $("<span>").attr("id", iconId);
				iconEditor.append(changeIconBox);
				for(var i = 0 ; i < 2; i++){

					(function(){
						var changeIcon = $("<input>").attr({"type": "button"}).val("아이콘변경");
						var iconView = $("<span>").addClass("ui-icon ui-icon-border ui-icon-blank").attr({"title": "ui-icon-blank"});

						var dialogClose = null;
						dialogClose = function(event, ui){
							$( "#imgBox" ).off( "dialogclose",dialogClose);
							iconView.removeClass(iconView.attr("title")).addClass($( "#imgBox" ).data("val")).attr("title", $( "#imgBox" ).data("val"));
						};
						changeIconBox.append(iconView).append(changeIcon);

						iconView.bind("click", function(e){
							 if(lastEditor == "scriptEditor" && $("#tabs").tabs("option", "active") == 1){
								var addScript =  '\r\n$("#'+ iconId +'").click(function(e) {'
								       			+'\r\n	var icons = $(e.currentTarget).find( ".ui-icon" );'
								       			+'\r\n	icons.toggle();'
								       			+'\r\n	var step = $(icons[0]).is(":visible")?0:1;'
								       			+'\r\n	if(step == 0){'
								       			+'\r\n		//원래 상태'
								       			+'\r\n	}else{'
								       			+'\r\n		//변경된 상태'
								       			+'\r\n	}'
								       			+'\r\n});';
								ace.edit("scriptEditor").insert(addScript);
							}
						});

						changeIcon.bind("click", function(){

							  $( "#imgBox" ).on( "dialogclose",dialogClose);
						      $( "#imgBox" ).dialog( "open" );
						});

					}());
				}
			}
		});

		$("#addIcons").append(addDiv);
	});



	htmlEditor.on("blur", function(e){
		lastEditor = "htmlEditor";
		//$(this).data("selection", {start: this.selectionStart, end: this.selectionEnd });
	});
	scriptEditor.on("blur", function(e){
		lastEditor = "scriptEditor";
		//$(this).data("selection", {start: this.selectionStart, end: this.selectionEnd });
	});



	$(".column").sortable({ handle: ".portlet-header" });
	//$(".column").disableSelection();

	$("#testIcon").click(
		function(e) {
			$( "#testIcon span" ).toggle();
	});

	$("#scriptRun").click(function(){
		f_RunWidget($(".column"));
	});

	$("#addSaveData").bind("click", function(e){
		$("#saveDatas").append('<div><input type="text" name="dataName" value="dataName"> : <input type="text" name="dataValue" value="dataValue"></div>');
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
	if(v_WdzList != null){
		ds_WdzList.setAllData([v_WdzList]);
	}else{
		ds_WdzList.add({
			wdzName : "New Widget",
			theme : "basic",
			html : "",
			script : "",
			baseData : "",
			icons : ""
		});
	}

	f_SetWidgetFrom();

	$( "#scriptRun" ).trigger( "click" );
}


/**
* @class 조건에 맞는 결재문서 목록을 조회한다.
* @author BEQUS
* @since 2013-04-04
* @version 1.0
*/
function saveWdz(){
	f_SetWidgetData();
	if(!ds_WdzList.isUpdate()){
		alert("변경된 내용이 없습니다.");
		return;
	}

	var params = {
	};

	var dataSets ={
			ds_WdzList : ds_WdzList.getAllData("U")
	}
	gf_Transaction("SAVE_WDZ", "/sys/comp/comp/saveWdz.xpl", params, dataSets, "f_Callback", true);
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
	  	case "SAVE_WDZ" :
	  		//ds_SignDocList.setAllData(resultData.output1);
	  		ds_WdzList.apply();
			break;
	  	default :
	  		break;
	  }
}

function f_SetWidgetFrom(){
	$("#title").val(ds_WdzList.get(0, "wdzName"));
	$("#theme").val(ds_WdzList.get(0, "theme"));
	htmlEditor.setValue(ds_WdzList.get(0, "html"));
	scriptEditor.setValue(ds_WdzList.get(0, "script"));

	var baseData = [];
	var icons = [];

	try{
		baseData = JSON.parse(ds_WdzList.get(0, "baseData"));
	}catch(e){}
	try{
		icons = JSON.parse(ds_WdzList.get(0, "icons"));
	}catch(e){}

	for(var i = 0 ; i < baseData.length ; i++){
		$("#saveDatas").append('<div><input type="text" name="dataName" value="' + baseData[i].name + '"> : <input type="text" name="dataValue" value="' + baseData[i].value + '"></div>');
	}

	for(var i = 0 ; i < icons.length ; i++){
		$("#addIcon").trigger("click");
		var iconType = icons[0].type;

		$("#addIcons").find("[name='iconTitle']:last").val(icons[0].title);
		$("#addIcons").find("[name='iconType']:last").val(iconType);
		$("#addIcons").find("[name='iconType']:last").trigger("change");
		if(iconType == "click"){
			$(".icon-add-box:last").find(".ui-icon").attr("id", "icon_" + icons[0].id).addClass(icons[0].icon).attr("title", icons[0].icon);
			//iconView.removeClass(iconView.attr("title")).addClass($( "#imgBox" ).data("val")).attr("title", $( "#imgBox" ).data("val"));
		}else if(iconType == "toggle"){
			$(".icon-add-box:last").find(".ui-icon:eq(0)").parent().attr("id", "icon_" + icons[0].id);
			$(".icon-add-box:last").find(".ui-icon:eq(0)").addClass(icons[0].icon1).attr("title", icons[0].icon1);
			$(".icon-add-box:last").find(".ui-icon:eq(1)").addClass(icons[0].icon2).attr("title", icons[0].icon2);
		}

		iconNum = iconNum < Number(icons.id)? Number(icons.id) : iconNum;

	}
}

function f_SetWidgetData(){
	ds_WdzList.set(0, "wdzName", $("#title").val());
	ds_WdzList.set(0, "theme", $("#theme").val());
	ds_WdzList.set(0, "html", htmlEditor.getValue());
	ds_WdzList.set(0, "script", scriptEditor.getValue());

	var saveDatas = [];
	var $saveDatas = $("#saveDatas div");

	for(var i = 0 ; i < $saveDatas.length ; i++){
		var dataName = $saveDatas.eq(i).find("[name='dataName']").val();
		var dataValue = $saveDatas.eq(i).find("[name='dataValue']").val();
		saveDatas.push({name : dataName, value : dataValue});
	}
	ds_WdzList.set(0, "baseData", JSON.stringify(saveDatas));


	var $addIcons = $(".icon-add-box");
	var icons = [];

	for(var i = 0 ; i < $addIcons.length ; i++){
		var iconInfo = {};
		var $addIcon = $addIcons.eq(i);
		var iconId = $addIcon.find("span[id]:first").attr("id");
		iconId = iconId.replace("icon_", "");
		var iconType = $addIcon.find("select[name='iconType']").val();
		var iconTitle = $addIcon.find("input[name='iconTitle']").val();

		if(iconType == "click"){
			iconInfo.icon = $addIcon.find(".ui-icon:first").attr("title");
		}else if(iconType == "toggle"){
			iconInfo.icon1 = $addIcon.find(".ui-icon:eq(0)").attr("title");
			iconInfo.icon2 = $addIcon.find(".ui-icon:eq(1)").attr("title");
		}
		iconInfo.id = iconId;
		iconInfo.type = iconType;
		iconInfo.title = iconTitle;
		icons.push(iconInfo);
	}
	ds_WdzList.set(0, "icons", JSON.stringify(icons));


}

function withBlock(scopeElm){

	var sub$ = SubJQuery.sub(scopeElm);
	return sub$;
}

function f_RunWidget(parentElm){
	parentElm.empty();
	var portletId = "portlet" + (portletNum++);
	var portlet = $("<li>").attr("id", portletId);
	var root = $("<div>").addClass("root");
	var portlet_header = $("<div>");
	var portlet_header_title = $("<span id='portletTitle'>").appendTo(portlet_header);
	var portlet_content = $("<div>");
	var contentBox = $("<div>").addClass("main-content");
	var htmlText = htmlEditor.getValue();
	var scriptText = scriptEditor.getValue();

	portlet.append(root);

	portlet_header_title.text($("input[name='title']").val());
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

	var addIcons = $(".icon-add-box");
	for(var i = 0 ; i < addIcons.length; i++){
		var iconInfo = $(addIcons[i]);
		var iconId = iconInfo.find("input:first").val();
		var iconType = iconInfo.find("select:first").val();
		var iconBox = $("<span>").attr("id", iconId);
		if(iconType == "click"){
			iconBox.addClass("ui-icon " + iconInfo.find("#" + iconId).attr("title"));

		}else if(iconType == "toggle"){
			$("<span>").addClass("ui-icon " + iconInfo.find("#" + iconId +" span:eq(0)").attr("title")).appendTo(iconBox);
			$("<span>").addClass("ui-icon " + iconInfo.find("#" + iconId +" span:eq(1)").attr("title")).css("display", "none").appendTo(iconBox);
		}
		portlet_header.append(iconBox);
	}

	portlet_header.addClass("portlet-header-" + $("#theme").val());
	portlet.appendTo(parentElm);

	var dataNames = $("input[name='dataName']");
	var dataValues = $("input[name='dataValue']");
	var addData = {};
	for(var i = 0 ; i < dataNames.length; i++){
		addData[$(dataNames[i]).val()] = $(dataValues[i]).val();
	}

	sub$ = withBlock(portlet[0]);
	(function($, addData){
		var saveData = {
			seq: 0,
			theme: "basic",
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