<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
    <head>
        <jsp:include page="/jsp/comm/include/clientLib.jsp">
            <jsp:param value="UNM Input" name="title"/>
            <jsp:param value="popup" name="type"/>
        </jsp:include>

        <!-- Bootstrap -->
        <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	    <!-- Font Awesome -->
	    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

        <!-- Metis core stylesheet -->
        <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

        <ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>

	    <ut:script src="${contextPath}/pw/jsp/common/popup/revisionPop.js"/>

	    <script type="text/javascript">
	       var gContextPath = "${contextPath}";
           var datas = ${param.datas};
        </script>
    </head>
    <body>
        <div class="row">
            <div class="col-lg-12">
    	        <div class="box">
		        <header>
		            <div class="icons">
			            <i class="fa fa-th-large"></i>
			        </div>
    			    <h5>마스터 리비전 생성</h5>
	    		    <div class="toolbar">
    	    		    <nav style="padding: 6px;">
	    	    		    <a href="#" onclick="return false;" class="close" id="btnClose" >
		    	    		    <i class="fa fa-window-close" style="font-size:25px;"></i>
			    	    	</a>
        				</nav>
	    		    </div>
		        </header>
	            </div>
            </div>
        </div>
        <div id="content">
	        <div class="row">
		        <div class="col-md-12">
    			    <div class="box">
	    			    <div class="" style="text-align:right; ">
		    			    <button type="button" class="btn btn-primary btn-sm" id="btnSave">신규리비전생성</button>
				        </div>
    			    </div>
	    		    <div class="box" style="padding:5px 0px;">
		    		    <div class="col-md-12" style="display: inline-flex;">
   			    			<label class="col-md-3 col-form-label" style="text-align:right;line-height: 250%;">FROM리비전</label>
    			    		<div class="col-md-3">
	    			    	    <select class="form-control form-control-sm" name="oldRevNo" id="oldRevNo"></select>
		    			    </div>
			    		    <label class="col-md-2 col-form-label" style="text-align:right;line-height: 250%;">FROM시작일</label>
				    	    <div class="col-md-4">
					    	    <input type="text" class="form-control" name="oldStartYmd" id="oldStartYmd"  placeholder="yyyy-mm-dd" readonly="readonly">
					        </div>
   					    </div>
		    	    </div>
	    		    <div class="box" style="padding:5px 0px;">
		    		    <div class="col-md-12" style="display: inline-flex;">
   				    		<label class="col-md-2 col-form-label" style="text-align:right;line-height: 250%;">TO리비전명</label>
    				    	<div class="col-md-4">
	    				    	<input class="form-control form-control-sm" name="newRevNm" id="newRevNm" type="text"/>
		    			    </div>
			    		    <label class="col-md-2 col-form-label" style="text-align:right;line-height: 250%;">TO시작일</label>
				    	    <div class="col-md-4">
					    	    <input type="text" class="form-control" name="startYmd" id="startYmd"  placeholder="yyyy-mm-dd">
					        </div>
	    			    </div>
		    	    </div>
	    	    </div>
	        </div>
        </div>
    </body>
</html>