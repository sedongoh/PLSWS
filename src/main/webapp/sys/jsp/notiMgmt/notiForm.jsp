<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<meta charset="UTF-8">
	<!--IE Compatibility modes-->
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <!--Mobile first-->
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <!-- The above 3 meta tags *must* come first in the head; any other head content must come *after* these tags -->
    <jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="공지사항" name="title"/>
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

	<!-- JavaScript Logic 처리 -->
	<!-- <ut:script src="${contextPath}/pw/jsp/in/IN0201.js"></ut:script> -->
	<ut:script src="${contextPath}/sys/jsp/notiMgmt/notiForm.js"></ut:script>

	<!-- 파일  관리 컴포넌드 -->
	<jsp:include page="/jsp/comp/fileupload/uploadComp.jsp"/>

	<!-- HTTP Request Parameter 처리 -->
	<script type="text/javascript">
		var v_notiNo = "${param.notiNo}";
	</script>

</head>

<body class="  ">
	<div class="bg-dark dk" id="wrap">
		<div id="contents">
			<div class="inner bg-light lter">
				<div class="row">
					<div class="col-lg-12">
						<div class="box">
							<header>
								<div class="icons">
									<i class="fa fa-th-large"></i>
								</div>
								<h5 id="menuPath">시스템관리 > 공지사항 > 공지사항</h5>

								<div class="toolbar">
									<nav style="padding: 6px;">
										<button type="button" class="btn btn-primary" id="formSave">저장</button>
										<button type="button" class="btn btn-primary" id="formRetrieve">조회</button>
									</nav>
								</div>
							</header>
						</div>
						<div class="box">
							<div class="row">
								<form id="searchForm" action="" >
									<input type="hidden" id="notiDiv" name="notiDiv" value="notice" />
									<div class="col-lg-12">
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">검색일자</label>
											<div class="col-lg-9">
												<input type="text" class="form-control" name="fStartDate" id="fStartDate"  placeholder="yyyy-mm-dd" style="width:80%; display: inline-block;">
												<label for="fStartDate"><i class="far fa-calendar-alt" style="cursor:pointer;"></i></label>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">게시유무</label>
											<div class="col-lg-9">
												<select class="form-control" name="fuseYn" id="fuseYn"></select>
											</div>
										</div>
										<div class="col-lg-4">
											<label class="col-lg-3 col-form-label" style="text-align:right;line-height: 250%;">공지자</label>
											<div class="col-lg-9">
												<input class="form-control" name="fUserId" id="fUserId" type="text" style="display:inline-block;width:40%;"/>
												<a id="fUserIdBtn" href="javascript:" style="cursor:pointer;"><i class="fab fa-sistrix"></i></a>
												<input class="form-control" name="fUserNm" id="fUserNm" type="text" readonly="readonly" style="display:inline-block;width:52%;"/>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>
						<div class="row">
							<div class="col-lg-12">
								<div class="box ui-sortable-handle">
									<header>
										<h5>공지사항</h5>
										<div class="" style="text-align:right;">
											<button type="button" class="btn btn-light btn-sm" id="addRowSave">Add</button>
											<button type="button" class="btn btn-light btn-sm" id="delRowSave">Delete</button>
											<button type="button" class="btn btn-light btn-sm" id="cancelBtnSave">Cancel</button>
											<button type="button" class="btn btn-light btn-sm" id="speechBtn" style="display:none;">TTS</button>
											<button type="button" class="btn btn-light btn-sm" id="speechAzureBtn" style="display:none;">STT(Azure)</button>
											<button type="button" class="btn btn-light btn-sm" id="complexBtn" style="display:none;">복합</button>
										</div>
									</header>
								</div>
								<div class="panel-body" style="position:grid; height:290px; padding-top: 5px; padding-right: 0px; padding-left: 0px;">
								    <div id="notiFormListGrid" data-ax5grid="notiFormListGrid" data-ax5grid-config="{ showLineNumber: true, showRowSelector: true, autowidth:true, sortable: false, header: {align:'center',columnHeight: 35}, body: {align:'center',columnHeight: 30}, dsNm:'ds_NotiFormList', grdNm:'공지사항'  }" style="height: 100%;"></div>
								</div>
							</div>
						</div>

						<div class="box">
							<div class="row">
								<form id="notiInputForm" action="" >
									<div class="col-lg-12">
										<div class="col-lg-12">
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">제목</label>
											<div class="col-lg-10">
												<input class="form-control" name="notiNm" id="notiNm" type="text" style="width:96%" maxlength="500"/>
											</div>
										</div>
									</div>

									<div class="col-lg-12">
										<div class="col-lg-6">
											<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">공지자</label>
											<div class="col-lg-8">
												<input class="form-control" name="userId" id="userId" type="text" style="display:inline-block; width:47%;" readonly="readonly" disabled="disabled" />
												<input class="form-control" name="userNm" id="userNm" type="text" style="display:inline-block; width:47%;" readonly="readonly" disabled="disabled" />
											</div>
										</div>
										<div class="col-lg-6">
											<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">게시 여부</label>
											<div class="col-lg-8">
												<select class="form-control" name="useYn" id="useYn" style="width:89%;"></select>
											</div>
										</div>
									</div>

									<div class="col-lg-12">
										<div class="col-lg-6">
											<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">게시 기간</label>
											<div class="col-lg-8">
												<div class="input-group" data-ax5picker="basic">
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="startYmd" name="startYmd">
										            <span class="input-group-addon">~</span>
										            <input type="text" class="form-control" placeholder="yyyy-mm-dd" id="endYmd" name="endYmd">
										            <span class="input-group-addon"><i class="far fa-calendar-alt"></i></span>
										        </div>
									        </div>
										</div>
										<div class="col-lg-6">
											<label class="col-lg-2 col-form-label" style="text-align:right;line-height: 250%;">중요 여부</label>
											<div class="col-lg-8">
												<select class="form-control" name="importYn" id="importYn" style="width:89%;"></select>
											</div>
										</div>
									</div>

									<div class="col-lg-12">
										<div class="col-lg-12">
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">내용</label>
											<div class="col-lg-10">
												<textarea class="form-control" name="cmmnt" id="cmmnt" maxlength="1024" style="width:96%;height:100px;" maxlength="4000"></textarea>
											</div>
										</div>
									</div>

									<div class="col-lg-12">
										<div class="col-lg-12">
											<label class="col-lg-1 col-form-label" style="text-align:right;line-height: 250%;">첨부파일</label>
											<div class="col-lg-10">
												<input class="form-control" name="fileAtchId" id="fileAtchId" type="hidden" style="display:inline-block;width:90%;" readonly="readonly"/>
												<div name="fileComponent" class="upload" style="width:96%;"></div>
											</div>
										</div>
									</div>

								</form>
							</div>
						</div>

					</div>
				</div>
			</div>
		</div><!--//contents-->
	</div>
	<!--Bootstrap -->
	<ut:script src="${contextPath}/js/framework/bootstrap/public/assets/lib/bootstrap/js/bootstrap.js"></ut:script>
</body>
</html>