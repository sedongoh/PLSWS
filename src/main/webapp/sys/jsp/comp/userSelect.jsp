<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%
String userNm = request.getParameter("userNm");
String callbackFunc = request.getParameter("callbackFunc");
%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="User Selection" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>
<script type="text/javascript">
$.jgrid.no_legacy_api = true;
$.jgrid.no_legacy_api = true;
$.jgrid.useJSON = true;
var output1 = new DataSet();
var datas = ${param.datas};
var callbackFunc = "";
var v_UserNm = "";
var v_OrgCd = "";

$(document).ready(function() {
	v_UserNm = datas.searchVal;
	v_OrgCd = datas.orgCd;
	callbackFunc = datas.callbackFunc;
	$("input[name='userNm']").val(v_UserNm);
	$("#userNm").bind('keypress', function(e) {
	    if (e.which == 13) {
	    	f_Search();
	    }
	});
	$(".close").click(function(){
		$("#btnClose").trigger("click");
	});

	$("#btnRetrieve").click(function(){
		f_Search();
	});

	$("#btnConfirm").click(function(){
		//$("#userList").trigger("jqGridDblClickRow");
		if ( gf_IsNull($( "#userList" ).getGridParam( "selrow" ))) {
			gf_AlertMsg("sg.inf.notSelectUser");
			return;
		}
		$("#userList").jqGrid("getGridParam", "ondblClickRow").call($("#userList")[0], $( "#userList" ).getGridParam( "selrow" ));
		//self.close();
	});
	$("#btnClose").click(function(){
		self.close();
	});

	$("#userList").jqGrid({
		datatype: "local",
		height: 250,
	   	colNames:[gf_FindLang('No'),gf_FindLang('User ID'), gf_FindLang('User Name'), gf_FindLang("Position"),gf_FindLang('Site/Dept.'),gf_FindLang('Site/Detp Name'),gf_FindLang('Use'),gf_FindLang('Email') ],
	   	colModel:[
// 	  	   	{name:'seq',index:'seq', width:30, sorttype:"int"},
   	        {name:'seq',index:'seq', width:30, align:"center",
	   			formatter:function(val, gOpt, row){
	   				return gOpt.rowId;
  	   			}
  	   		},
	   		{name:'userId',index:'userId', width:55},
	   		{name:'userNm',index:'userNm', width:80,align:"left"},
	   		{name:'positNm',index:'positNm', width:80},
	   		{name:'orgCd',index:'orgCd', width:70},
	   		{name:'orgNm',index:'orgNm', width:150},
	   		{name:'useYn',index:'useYn', width:50,align:"center"},
	   		{name:'email',index:'email', width:150,align:"center"}

	   	],
	   	width:570,
	   	height:230,
	   	sortname: 'seq',
	    //viewrecords: false,
	    //autowidth : false,
	    shrinkToFit : false,	// 그리드 크기에 컬럼을 비율로 맞출지 여부
	    sortorder: "asc",
	   	multiselect: false,		// 멀티ROW셀렉터 사용 여무
//	   	caption: "사용자 목록",
	   	ondblClickRow : function(rowid,iRow,iCol,e){

	   		var row = $(this).getRowData(rowid);
	   		opener.eval(callbackFunc)(row);
	   		window.close();
	   	}
	});
	$("#userList").jqGrid('navGrid','#userListPager',{edit:false,add:false,del:false});
	$("#userList").data("nextVal", 1);

	fn_MlangSet();

	/**
	 * Enter Key Event 처리
	 * - 검색영억에 Focus가 가 있을 때만 Enter Key Event를 처리한다.
	 */
	$("#table_sign_search").bind('keypress', function(e) {
	    if (e.which == 13) {
	    	f_Search();
	    }
	});

	function f_Search(msgFlag){
		msgFlag = gf_IsNull(msgFlag)? true: msgFlag;
		var userNm = $("input[name='userNm']").val();
// 		if(msgFlag && userNm.length == 0 ){
// 			gf_AlertMsg("bqs.info.emptyData");
// 			return;
// 		}

		$.ajax({
			url : gv_ContextPath + "/user/retrieveUserList.xpl",
			data: { searchVal: userNm, orgCd: v_OrgCd },
			headers: {
		        Accept : "application/json+core; charset=utf-8",
		        "Content-Type": "application/json+core; charset=utf-8"
		    }
		}).done(function(data) {
			output1.setAllData(data.output1);
			$("#userList").clearGridData();
			$("#userList").data("nextVal", 1);
			var viewList = output1.view();
			for(var i=0;i<viewList.length;i++){
				viewList[i].seq = i+1;
				$("#userList").jqGrid('addRowData',i+1,viewList[i].get());
			}
			$("#userList").data("nextVal", viewList.length + 1);
		});
	}

	f_Search();
});
</script>
</head>

<body id="popup" class="center">

	<div class="header"><!-- header -->
		<strong class="title">User Selection</strong>
		<a href="#" onclick="return false;" class="close"><img  id="btnClose" src="${contextPath}/images/popup/btn_close.png" alt="" class="ico" /></a>
	</div><!-- // header -->


	<div class="container"><!-- container -->

		<div class="wrapper"><!-- wrapper -->

<!-- 			<div class="title">User Selection</div> -->
		<!--BTN-->

			<div id="sorter"><!-- sorter -->
				<!-- Button -->
				<div class="buttons">
					<button class="button-a s1" id="btnRetrieve">Retrieve</button>
					<button class="button-a s1" id="btnConfirm">Confirm</button>
				</div>

				<div class="table-wrapper"><!-- table-wrapper -->
					<table class="table-sort" cellspacing="0">
					<tr>
						<td>
							<span class="title">User Name
								<input type="text" name="userNm" id="userNm" value="" style="width:150px" class="text"/>
							</span>
						</td>
					</tr>
					</table>

				</div>
			</div>
			<!--//검색설정-->


			<div class="table"><!-- table-wrapper -->
				<div class="title"><span>User</span> List<strong id="listCnt"></strong></div>
			<!--리스트-->
					<table id="userList" style="width: 320px;"></table>
					<div id="userListPager"></div>

			</div>
		</div>

	</div><!--//contents-->
</body>
</html>