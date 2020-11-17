<%@ page language="java" contentType="text/html; charset=UTF-8"
         pageEncoding="UTF-8" %>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
        <jsp:param value="Equip No" name="title"/>
        <jsp:param value="popup" name="type"/>
    </jsp:include>

    <!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
	<c:set var="isSessionTree" value="true" />
    <%@include file="/jsp/comm/include/sessionInfo.jsp" %>
	<ut:script src="${contextPath}/pw/jsp/common/tree/commonTree.js"/>
    <ut:script src="${contextPath}/pw/jsp/common/popup/equipNoPop.js"/>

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
			<h5>설비</h5>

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
					<button type="button" class="btn btn-primary btn-sm" id="btnRetrieve">Retrieve</button>
					<button type="button" class="btn btn-primary btn-sm" id="btnConfirm">Confirm</button>
				</div>
			</div>
			<div class="box" style="padding:5px 0px;">
				<div class="row">
					<form id="searchForm" action="">
						<div class="col-md-12">
							<label class="col-md-2 col-form-label" style="text-align:right;line-height: 250%;">설비번호</label>
							<div class="col-md-4">
								<input class="form-control form-control-sm" name="eqNoS" id="eqNoS" type="text"/>
							</div>
							<label class="col-md-1 col-form-label" style="text-align:right;line-height: 250%;">설비명</label>
							<div class="col-md-4">
								<input class="form-control form-control-sm" name="eqNmS" id="eqNmS" type="text"/>
							</div>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>

	<div class="row">
		<div class="col-md-12">
			<div id="treeListId" class="show.bs.collapse collapse in col-md-4">
				<div class="box">
					<div class="" style="text-align:right;">
						<a class="btn btn-sm btn-default minimize-box" id="treePrev" title="이전찾기">
							<i class="fas fa-step-backward" style="cursor:pointer;"></i>
						</a>
						<input name="findTreeName" id="findTreeName" type="text" style="width:30%; border-radius: 4px; border: 1px solid #ccc; line-height: 25px;"/>
						<a class="btn btn-sm btn-default minimize-box" id="treeNext" title="다음찾기">
							<i class="fas fa-step-forward" style="cursor:pointer;"></i>
						</a>
						<a class="btn btn-sm btn-default minimize-box" id="treeExpand" title="펼치기">
							<i class="far fa-plus-square" style="cursor:pointer;"></i>
						</a>
						<a class="btn btn-sm btn-default minimize-box" id="treeInit" title="초기화">
							<i class="fas fa-undo" style="cursor:pointer;"></i>
						</a>
					</div>
				</div>
				
				<ul class="nav nav-tabs" id="treeTabs">
					<li class="nav-item">
						<a class="nav-link active in" data-toggle="tab" href="#treeTabs-Prcs">공정</a>
					</li>
					<li class="nav-item">
						<a class="nav-link" data-toggle="tab" href="#treeTabs-Tp">종류</a>
					</li>
					<li class="nav-item">
						<a class="nav-link" data-toggle="tab" href="#treeTabs-Loc">위치</a>
					</li>
				</ul>
				
				<div class="tab-content">
					<div class="tab-pane fade active" id="treeTabs-Prcs">
						<div class="menu-tree-list"><!-- menu-tree-list -->
							<ul id="prcsTree" class="ztree" style="overflow: auto; max-height: 400px; padding:10px;"></ul>
						</div><!-- // menu-tree-list -->
					</div>
					<div class="tab-pane show" id="treeTabs-Tp">
						<div class="menu-tree-list"><!-- menu-tree-list -->
							<ul id="tpTree" class="ztree" style="overflow: auto; max-height: 400px; padding:10px;"></ul>
						</div><!-- // menu-tree-list -->
					</div>
					<div class="tab-pane show" id="treeTabs-Loc">
						<div class="menu-tree-list"><!-- menu-tree-list -->
							<ul id="locTree" class="ztree" style="overflow: auto; max-height: 400px; padding:10px;"></ul>
						</div><!-- // menu-tree-list -->
					</div>
				</div>
			</div>
			<div class="col-md-8">
				<div style="position: grid;height:485px; margin-bottom:5px;">
				    <div id="equipNoGrid" data-ax5grid="equipNoGrid" data-ax5grid-config="{ showLineNumber: true, autowidth:true, sortable: false, header: {align:'center'} }" style="height: 100%;"></div>
				</div>
			</div>
		</div>
	</div>

</div>



<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap.js"></ut:script>
</body>
</html>