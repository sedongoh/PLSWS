<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<!-- Common Library  -->
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="사용자관리" name="title"/>
		<jsp:param value="popup" name="type"/>
	</jsp:include>

	<!-- Bootstrap -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/css/bootstrap.css" rel="stylesheet"></ut:link>

	<!-- Font Awesome -->
	<ut:link href="${contextPath}/js/framework/bootstrap/public/assets/lib/font-awesome/css/font-awesome.css" rel="stylesheet"></ut:link>

    <!-- Metis core stylesheet -->
    <ut:link href="${contextPath}/js/framework/bootstrap/public/assets/css/main.css" rel="stylesheet"></ut:link>

    <!-- Common : Session Info -->
	<ut:script src="${contextPath}/pw/jsp/common/utils/common.js"/>
	<%@include file="/jsp/comm/include/sessionInfo.jsp" %>

	<!-- JavaScript Logic  -->
	<ut:script src="${contextPath}/sys/jsp/userMgmt/userMgmt.js"></ut:script>
	<ut:script src="${contextPath}/pw/jsp/common/tree/commonTree.js"/>

	<!-- HTTP Request Parameter  -->
	<script type="text/javascript">
	</script>


</head>
<body class="  ">
<!--
	Class Name 	: menuForm.jsp
	Description : Menu Management - Add / Delete / Cancel
 -->
	<div class="bg-dark dk" id="wrap">
		<div id="contents">
			<div class="inner bg-light lter">
				<div class="row">
					<div class="col-lg-12">
						<div class="box">
							<header>
								<div class="icons" id="menuFavorites">
									<img id=menuFavoritesImg src="${contextPath}/images/common/favorOff.png"">
								</div>
								<div class="icons" id="menuHelp">
									<img id=menuHelpImg src="${contextPath}/images/common/help.png">
								</div>
								<h5 id="menuPath">시스템관리 > 조직/사용자관리 > 사용자</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="formSave">save</button>
										<button type="button" class="btn btn-primary" id="formRetrieve">retrieve</button>
									</nav>
								</div>
							</header>
						</div>

						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<div class="col-lg-12">
							            <div class="col-lg-6">
										    <label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">회사</label>
										    <div class="col-lg-4">
												<select class="form-control" id="companyCdS" name="companyCdS"></select>
										    </div>
										    <label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">사용자</label>
										    <div class="col-lg-4">
										    	<input class="form-control" name="userNmS" id="userNmS" type="text" style=""/>
										    </div>
										  </div>
									</div>
								</form>
							</div>
						</div>

						<div class="row">
							<div id="treeListId" class="show.bs.collapse collapse in col-lg-3">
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
										<a class="nav-link active in" data-toggle="tab" href="#treeTabs-ORG">조직</a>
									</li>
								</ul>
								<div class="tab-content">
									<div class="tab-pane active" id="treeTabs-ORG">
										<div class="menu-tree-list"><!-- menu-tree-list -->
											<ul id="orgTree" class="ztree" style="overflow: auto; padding:10px;"></ul>
										</div><!-- // menu-tree-list -->
									</div>
								</div>
							</div>

							<div id="toggleId" class="col-lg-9">
								<div class="box ui-sortable-handle">
									<header>
										<div class="icons" href="#treeListId" data-toggle="collapse" class="btn btn-sm btn-default minimize-box" role="button" aria-expanded="true" aria-controls="#treeListId">
											<i id="toggleBtn" class="fa fa-angle-left"></i>
										</div>
										<div>
											<h5>사용자목록</h5>
										</div>
										<div class="" style="text-align:right;">
											<button type="button" class="btn btn-light btn-sm" id="addRowSave">add</button>
											<button type="button" class="btn btn-light btn-sm" id="delRowSave">delete</button>
											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">cancel</button>
										</div>
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:450px;   padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="userList" data-ax5grid="userList" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_UserList', grdNm:'사용자리스트'  }" style="height: 100%;"></div>
								</div>


								<div class="box" style="padding:10px 0px;">
									<div class="row">
										<form id="userForm" action="" >
											<div class="col-lg-12">
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">회사</label>
													<div class="col-lg-7">
														<select class="form-control" name="companyCd" id="companyCd" disabled="disabled"></select>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">사용자ID</label>
													<div class="col-lg-7">
														<input class="form-control" name="userId" id="userId" type="text" style="width:100%;"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">조직</label>
													<div class="col-lg-7">
														<input class="form-control" name="orgNm" id="orgNm" type="text" style="display:inline-block;width:80%;"/>
														<input class="form-control" name="orgCd" id="orgCd" type="hidden"/>
														<a id="btnOrgPop" href="javascript:"><i class="fab fa-sistrix"></i></a>
													</div>
												</div>
											</div>

											<div class="col-lg-12">
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">사용자명</label>
													<div class="col-lg-7">
														<input class="form-control" name="userNm" id="userNm" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">패스워드</label>
													<div class="col-lg-7">
														<input class="form-control" name="pwd" id="pwd" type="password"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">E-mail</label>
													<div class="col-lg-7">
														<input class="form-control" name="email" id="email" type="text"/>
													</div>
												</div>
											</div>


											<div class="col-lg-12">
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">모바일폰</label>
													<div class="col-lg-7">
														<input class="form-control" name="mphoneNo" id="mphoneNo" type="text"/>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">주소</label>
													<div class="col-lg-7">
														<input class="form-control" name="addr" id="addr" type="text"/>

													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">전화번호</label>
													<div class="col-lg-7">
														<input class="form-control" name="telno" id="telno" type="text"/>
													</div>
												</div>
											</div>


											<div class="col-lg-12">
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">국가</label>
													<div class="col-lg-7">
														<select class="form-control" name="natCd" id="natCd"></select>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">언어</label>
													<div class="col-lg-7">
														<select class="form-control" name="loclCd" id="loclCd"></select>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">사용유무</label>
													<div class="col-lg-7">
														<select class="form-control" name="useYn" id="useYn"></select>
													</div>
												</div>
											</div>


											<div class="col-lg-12">
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">거래처</label>
													<div class="col-lg-7">
														<select class="form-control" name="tradeCd" id="tradeCd"></select>
													</div>
												</div>
												<div class="col-lg-4">
													<label class="col-lg-5 col-form-label" style="text-align:right;line-height: 250%;">사용자 유형</label>
													<div class="col-lg-7">
														<select class="form-control" name="userTpCd" id="userTpCd"></select>
													</div>
												</div>
											</div>


										</form>
									</div>
								</div>

							</div>
						</div>

					</div><!-- // contents -->
				</div><!-- // contents -->
			</div><!-- // contents -->
		</div><!-- // contents -->
	</div><!-- // body -->
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap.js"></ut:script>
</body>
</html>