
var SubJQuery = $.sub();
	SubJQuery.extend({sub : function(rootContext) {
		var doc = typeof(rootContext) != "undefined"? rootContext: document;
		function jQuerySub( selector, context ) {
			if(typeof(rootContext) != "undefined")
				context = rootContext;
			return new jQuerySub.fn.init( selector, context );
		}
		jQuery.extend( true, jQuerySub, this );
		jQuerySub.superclass = this;
		jQuerySub.fn = jQuerySub.prototype = this();
		jQuerySub.fn.constructor = jQuerySub;
		jQuerySub.sub = this.sub;
		jQuerySub.fn.init = function init( selector, context ) {
			if ( context && context instanceof jQuery && !(context instanceof jQuerySub) ) {
				context = jQuerySub( context );
			}

			return jQuery.fn.init.call( this, selector, context, rootjQuerySub );
		};
		jQuerySub.fn.init.prototype = jQuerySub.fn;
		var rootjQuerySub = jQuerySub(doc);
		return jQuerySub;
	}});
	
	
var defaultIcons = [
    {
    	type: "click",
    	name: "iconClose",
    	id: "iconClose",
    	icon: "ui-icon-closethick",
    	script: '$("#iconClose").click(function(e) {'
				+'	var curPortlet = $(e.currentTarget).parents(".portlet:first"); '
   				+'	curPortlet.hide("slow", function(){curPortlet.remove();})'
       			+'});'
    },
	{
		type: "toggle",
		name: "iconThick",
		id: "iconThick",
		icons: ["ui-icon-minusthick", "ui-icon-plusthick"],
		script: 
			'$("#iconThick").click(function(e) {                                                      '
			+ '	$(e.currentTarget).find( ".ui-icon" ).toggle();                                         '
	        + '                                                                                         '
			+ '	$(e.currentTarget).parents(".portlet:first").find(".portlet-content").toggle();         '
			+ '});                                                                                      '
		
	},
	{
		type: "toggle",
		name: "iconTheme",
		id: "iconTheme",
		icons: ["ui-icon-image", "ui-icon-arrowreturnthick-1-w"],
		script: 
   	        '$("#iconTheme").click(function(e) {                                                  '
			+ '	var curPortlet = $(e.currentTarget).parents(".portlet:first");                      '
			+ '	var view = curPortlet.find(".portlet-content>.theme-change");                       '
			+ '	                                                                                    '
			+ '	$(e.currentTarget).find( ".ui-icon" ).toggle();                                     '
			+ '	if($(view).css("display") == "none"){                                               '
			+ '		$(view).css("display", "");                                                     '
			+ '		$(".main-content").css("display", "none");                           '
			+ '	}else{                                                                              '
			+ '		$(view).css("display", "none");                                                 '
			+ '		$(".main-content").css("display", "");                               '
			+ '	}                                                                                   '
			+ '                                                                                     '
			+ '});                                                                                  '
			+ '$(".theme-change a").click(function(e){                                              '
			+ '	var theme = $(e.currentTarget).attr("href").substring(1);                          '
			+ '	var curTheme = theme;                                                    '
			+ '	var oldTheme = saveData.theme;                                 '
			+ '	saveData.theme = theme;                                                    '
			+ '	                                                                                    '
			+ '	$(".portlet-header").removeClass("portlet-header-" + oldTheme).addClass("portlet-header-" + curTheme);                      '
			+ '	$("#iconTheme").trigger("click");                                                   '
			+ '	return false;                                                                       '
			+ '});                                                                                  '
		,
		html: "<div class=\"theme-change\" style=\"display: none\"><a href=\"#basic\">베이직</a> <a href=\"#dark\">다크</a></div>"
	}
];

var images = [ "ui-icon-blank", "ui-icon-carat-1-n", "ui-icon-carat-1-ne", "ui-icon-carat-1-e",
		"ui-icon-carat-1-se", "ui-icon-carat-1-s", "ui-icon-carat-1-sw", "ui-icon-carat-1-w",
		"ui-icon-carat-1-nw", "ui-icon-carat-2-n-s", "ui-icon-carat-2-e-w", "ui-icon-triangle-1-n",
		"ui-icon-triangle-1-ne", "ui-icon-triangle-1-e", "ui-icon-triangle-1-se", "ui-icon-triangle-1-s",
		"ui-icon-triangle-1-sw", "ui-icon-triangle-1-w", "ui-icon-triangle-1-nw", "ui-icon-triangle-2-n-s",
		"ui-icon-triangle-2-e-w", "ui-icon-arrow-1-n", "ui-icon-arrow-1-ne", "ui-icon-arrow-1-e",
		"ui-icon-arrow-1-se", "ui-icon-arrow-1-s", "ui-icon-arrow-1-sw", "ui-icon-arrow-1-w",
		"ui-icon-arrow-1-nw", "ui-icon-arrow-2-n-s", "ui-icon-arrow-2-ne-sw", "ui-icon-arrow-2-e-w",
		"ui-icon-arrow-2-se-nw", "ui-icon-arrowstop-1-n", "ui-icon-arrowstop-1-e", "ui-icon-arrowstop-1-s",
		"ui-icon-arrowstop-1-w", "ui-icon-arrowthick-1-n", "ui-icon-arrowthick-1-ne", "ui-icon-arrowthick-1-e",
		"ui-icon-arrowthick-1-se", "ui-icon-arrowthick-1-s", "ui-icon-arrowthick-1-sw", "ui-icon-arrowthick-1-w",
		"ui-icon-arrowthick-1-nw", "ui-icon-arrowthick-2-n-s", "ui-icon-arrowthick-2-ne-sw", "ui-icon-arrowthick-2-e-w",
		"ui-icon-arrowthick-2-se-nw", "ui-icon-arrowthickstop-1-n", "ui-icon-arrowthickstop-1-e", "ui-icon-arrowthickstop-1-s",
		"ui-icon-arrowthickstop-1-w", "ui-icon-arrowreturnthick-1-w", "ui-icon-arrowreturnthick-1-n", "ui-icon-arrowreturnthick-1-e",
		"ui-icon-arrowreturnthick-1-s", "ui-icon-arrowreturn-1-w", "ui-icon-arrowreturn-1-n", "ui-icon-arrowreturn-1-e",
		"ui-icon-arrowreturn-1-s", "ui-icon-arrowrefresh-1-w", "ui-icon-arrowrefresh-1-n", "ui-icon-arrowrefresh-1-e",
		"ui-icon-arrowrefresh-1-s", "ui-icon-arrow-4", "ui-icon-arrow-4-diag", "ui-icon-extlink",
		"ui-icon-newwin", "ui-icon-refresh", "ui-icon-shuffle", "ui-icon-transfer-e-w", "ui-icon-transferthick-e-w",
		"ui-icon-folder-collapsed", "ui-icon-folder-open", "ui-icon-document", "ui-icon-document-b", "ui-icon-note",
		"ui-icon-mail-closed", "ui-icon-mail-open", "ui-icon-suitcase", "ui-icon-comment", "ui-icon-person",
		"ui-icon-print", "ui-icon-trash", "ui-icon-locked", "ui-icon-unlocked", "ui-icon-bookmark", "ui-icon-tag",
		"ui-icon-home", "ui-icon-flag", "ui-icon-calendar", "ui-icon-cart", "ui-icon-pencil", "ui-icon-clock",
		"ui-icon-disk", "ui-icon-calculator", "ui-icon-zoomin", "ui-icon-zoomout", "ui-icon-search", "ui-icon-wrench",
		"ui-icon-gear", "ui-icon-heart", "ui-icon-star", "ui-icon-link", "ui-icon-cancel", "ui-icon-plus",
		"ui-icon-plusthick", "ui-icon-minus", "ui-icon-minusthick", "ui-icon-close", "ui-icon-closethick", "ui-icon-key",
		"ui-icon-lightbulb", "ui-icon-scissors", "ui-icon-clipboard", "ui-icon-copy", "ui-icon-contact",
		"ui-icon-image", "ui-icon-video", "ui-icon-script", "ui-icon-alert", "ui-icon-info", "ui-icon-notice",
		"ui-icon-help", "ui-icon-check", "ui-icon-bullet", "ui-icon-radio-on", "ui-icon-radio-off", "ui-icon-pin-w",
		"ui-icon-pin-s", "ui-icon-play", "ui-icon-pause", "ui-icon-seek-next", "ui-icon-seek-prev",
		"ui-icon-seek-end", "ui-icon-seek-start", "ui-icon-seek-first", "ui-icon-stop", "ui-icon-eject",
		"ui-icon-volume-off", "ui-icon-volume-on", "ui-icon-power", "ui-icon-signal-diag", "ui-icon-signal",
		"ui-icon-battery-0", "ui-icon-battery-1", "ui-icon-battery-2", "ui-icon-battery-3",
		"ui-icon-circle-plus", "ui-icon-circle-minus", "ui-icon-circle-close", "ui-icon-circle-triangle-e",
		"ui-icon-circle-triangle-s", "ui-icon-circle-triangle-w", "ui-icon-circle-triangle-n", "ui-icon-circle-arrow-e",
		"ui-icon-circle-arrow-s", "ui-icon-circle-arrow-w", "ui-icon-circle-arrow-n", "ui-icon-circle-zoomin",
		"ui-icon-circle-zoomout", "ui-icon-circle-check", "ui-icon-circlesmall-plus", "ui-icon-circlesmall-minus",
		"ui-icon-circlesmall-close", "ui-icon-squaresmall-plus", "ui-icon-squaresmall-minus", "ui-icon-squaresmall-close",
		"ui-icon-grip-dotted-vertical", "ui-icon-grip-dotted-horizontal", "ui-icon-grip-solid-vertical",
		"ui-icon-grip-solid-horizontal", "ui-icon-gripsmall-diagonal-se", "ui-icon-grip-diagonal-seA" ];