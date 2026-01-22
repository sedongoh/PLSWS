<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">
<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%><%
%><%@include file="/jsp/comm/include/baseSetting.jsp" %><%
%><%
	response.setHeader("Pragma", "no-cache;");
  	response.setHeader("Expires", "-1;");

  	String contextPath = request.getContextPath();
  	String imagePath =   contextPath + "/images";
  	String cssPath =     contextPath + "/common/css";

	String svrAddr = request.getServerName();
	int svrPort = request.getServerPort();
	String context = request.getContextPath();
	String centerUrl = "http://" + svrAddr + ":" + Integer.toString(svrPort) + context + "/";
	System.out.println("===================== centerUrl :" + centerUrl);

	String error = request.getParameter("error");
%><%
%><html xmlns="http://www.w3.org/1999/xhtml">
<head>
    <meta charset="UTF-8">
    <!--IE Compatibility modes-->
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <!--Mobile first-->
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <!-- The above 3 meta tags *must* come first in the head; any other head content must come *after* these tags -->
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="PLUS-WORKS" name="title"/>
    </jsp:include>

    <meta name="msapplication-TileColor" content="#5bc0de" />
    <meta name="msapplication-TileImage" content="assets/img/metis-tile.png" />

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>
</head>

<body class="login">
	<div class="form-signin">
	<div class="text-center">
		<div class="box">
			<img id="loginLogo" src="${contextPath}/images/login/plusworksLogo.png" alt="Plus-Works" style="width: 90%;" />
		</div>
	</div>
    <hr>
    <div class="tab-content">
        <div id="login" class="tab-pane active">
            <form id='loginFormNew' method='post'>
				<input type='hidden' name='type' />
<!-- 				<input type="hidden" name="rdoLan" value="en_US"/> -->
                <p class="text-muted text-center">
                    Enter your User ID and Password
                </p>
                <input type="text" placeholder="Username" class="form-control top" name="userId" id="userId" value="idrAdmin" />
                <input type="password" placeholder="Password" class="form-control bottom" name="userPwd" id="userPwd" value="idr!23"/>
                <select class="form-control form-control-sm" name="rdoLan" id="rdoLan" style="margin-bottom: 10px;">
                	<option value="ko_KR">한국어</option>
                	<option value="en_US">English</option>
                </select>

                <div class="checkbox">
				  <label>
				    <input type="checkbox" name="rememberId" id="rememberId"> Remember Me
				  </label>
				</div>
                <button  id="loginReq" class="btn btn-lg btn-primary btn-block" type="submit">Sign in</button>
            </form>
        </div>
    </div>
    <br/>
    <div class="text-center">
    	<div class="box">
			<img src="${contextPath}/images/login/companyLogo.png" alt="companyLogo" style="width: 80%;" />
<%-- 			<img src="${contextPath}/images/login/companyLogo.png" alt="companyLogo" style="width: 80%;" /> --%>
		</div>
	</div>
	</div>

	<form id='securityForm' action='${pageContext.request.contextPath}/j_spring_security_check?pt=true' method="post">
	<div>
		<input type="hidden" id="j_username" name="j_username" value="" />
		<input type="hidden" id="j_password" name="j_password" value="" />
		<input type="hidden" id="loclCd" name="loclCd" value="" />

		<input type="hidden" id="menuSysDiv" name="menuSysDiv" value="" />
		<input type="hidden" id="centerUrl" name="centerUrl" value="<%=centerUrl%>" />
		<input type="hidden" id="publicKeyModulus" name="publicKeyModulus" value="<%=request.getAttribute("publicKeyModulus")%>" />
		<input type="hidden" id="publicKeyExponent" name="publicKeyExponent" value="<%=request.getAttribute("publicKeyExponent")%>" />
	</div>
	</form>

	<div id="poppy" style="visiblility:hidden"></div>

   <!--jQuery -->
   <ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/jquery/jquery.js"></ut:script>
   <!--Bootstrap -->
   <ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap.js"></ut:script>

	<ut:script type="text/javascript" src="${contextPath}/js/comm/comcrypto.js"></ut:script>
	<script type="text/javascript" src="<%=centerUrl%>js/framework/jquery.base64.js"></script>
	<script type="text/javascript">
	$(function() {
		var userId = gf_GetCookie('userId');

		if (userId != null && $.trim(userId) !== "") {
			$('#userId').val(userId);
		}
		if (gf_GetCookie('rememberId') == 'true') {
			$('#rememberId')[0].checked = true;
		}
		$('#userId').focus();

	    // RSA key 재생성
	    gf_GetRSAKey(document.getElementById('securityForm'));

	    var login = {
	    		lfm : loginFormNew,
	    		sfm : securityForm,
	    		method : {
	    			req : function(type) {
	        			var lfm = login.lfm;
	        			var userId = lfm.userId;
						var userPwd = lfm.userPwd;

	        			if (userId.value === '') {
	        				gf_AlertMsg('gw.err.noUserId');
	        				userId.focus();
	        				return;
	        			}

	        			if (userPwd.value === '') {
	        				gf_AlertMsg('gw.err.wrongPasswd');
	        				userPwd.focus();
	        				return;
	        			}

	        			if (!login.method.checkUserNm(userId.value)){ return; }

	        			if (!login.method.checkPassword(userId.value, userPwd.value)) { return; }

//	        			if (!login.method.checkPriv(userId.value)){ return; }

	       				var sfm = login.sfm;
	       				var loclCd = lfm.rdoLan.value;
	       				var menuSysDiv = "EMS";
	       				var rememberId = lfm.rememberId.checked;

	       				lfm.type.value = type;
	       				sfm.loclCd.value = loclCd;
	       				sfm.menuSysDiv.value = menuSysDiv;

	       				gf_SetCookie('rememberId', rememberId);
	       				gf_SetCookie('userId', rememberId ? userId.value : '');
	       				gf_SetCookie('loclCd', loclCd);

	       				gf_EncryptedLogin(userId.value ,userPwd.value, sfm, loclCd, menuSysDiv);
	        		},
	        		checkUserNm : function(userId) {

	        			var flag = false;

	        			if (userId !== undefined && userId !== '') {

		        			var params = {
		        				params : {
		        					qId : "loginXP.chkUserLogin",
		        					userId : userId
		        				}
		        			};

		        			$.ajax({
		        			    type: "post",
		        			    url: '<%= request.getContextPath() %>/login/existUserId.xpl',
		        			    data: JSON.stringify(params),
		        			    datatype: "json",
		        			    contentType: "application/json+core; charset=utf-8",
		        			    async : false,
		        			    success: function(data){
		        			    	if (data && data.success) {
		        			    		flag = true;
		        			    	} else {
		        			    		gf_AlertMsg("사용자 ID가 존재하지 않습니다.");
		        			    	}
		        			    },
		        				error: function (xhr, ajaxOptions, thrownError) {
		        					if (xhr.status != 0){
		        						gf_AlertMsg(xhr.status);
		        						gf_AlertMsg(thrownError);
		        					}
		        				}
		        			});
	        			}
	        			return flag;
	        		},
	        		checkPassword : function(userId, userPwd) {

	        			var flag = false;

	        			if (userId !== undefined && userId !== '' && userPwd !== undefined && userPwd !== '') {

	        				var params = {
	   	        				params : {
	   	        					qId : "loginXP.checkPwd",
	   	        					userId : userId,
	   	        					userPwd : userPwd
	   	        				}
	   	        			};

	            			$.ajax({
	            			    type: "post",
	            			    url: '<%= request.getContextPath() %>/login/checkPwd.xpl',
	            			    data: JSON.stringify(params),
	            			    datatype: "json",
	            			    contentType: "application/json+core; charset=utf-8",
	            			    async : false,
	            			    success: function(data){
	            			    	if (data && data.success) {
	            			    		var msg = data.success[0];
	            			    		if (msg == ""){
	            				    		flag = true;
	            			    		} else {
	            				    		gf_AlertMsg(msg);
	            				    	}
	            			    	}
	            			    },
	            				error: function (xhr, ajaxOptions, thrownError) {
	            					if (xhr.status != 0){
	            						gf_AlertMsg(xhr.status);
	            						gf_AlertMsg(thrownError);
	            					}
	            				}
	            			});

	        			}
	        			return flag;
	        		},
	        		checkPriv : function(userId) {

	        			var flag = false;

	        			if (userId !== undefined && userId !== '') {

		        			var params = {
		        				params : {
		        					qId : "loginXP.checkPriv",
		        					userId : userId
		        				}
		        			};

		        			$.ajax({
		        			    type: "post",
		        			    url: '<%= request.getContextPath() %>/login/existUserId.xpl',
		        			    data: JSON.stringify(params),
		        			    datatype: "json",
		        			    contentType: "application/json+core; charset=utf-8",
		        			    async : false,
		        			    success: function(data){
		        			    	if (data && data.success) {
		        			    		flag = true;
		        			    	} else {
		        			    		gf_AlertMsg("사용자 권한이 존재하지 않습니다.");
		        			    	}
		        			    },
		        				error: function (xhr, ajaxOptions, thrownError) {
		        					if (xhr.status != 0){
		        						gf_AlertMsg(xhr.status);
		        						gf_AlertMsg(thrownError);
		        					}
		        				}
		        			});
	        			}
	        			return flag;
	        		}
	    		}
	    };

	    $("#loginFormNew #userId, #loginForm #userPwd").keypress(function(event) {
	    	if (event.which == 13) {
	    		login.method.req('T');
	    	}
		});
	    $("#loginFormNew").on("click", "#loginReq", function(event) {
	    	event.preventDefault();
	    	login.method.req('T');
	    });

	});
	</script>
</body>
</html>