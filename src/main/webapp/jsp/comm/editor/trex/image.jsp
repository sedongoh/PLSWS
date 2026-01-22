<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@include file="/jsp/comm/include/baseSetting.jsp" %>
<html>
<head>
	<jsp:include page="/jsp/comm/include/clientLib.jsp">
		<jsp:param value="이미지 첨부" name="title"/>
	</jsp:include>

	<ut:script src="${contextPath}/js/framework/daum/popup.js" type="text/javascript"></ut:script>

	<jsp:include page="/jsp/comp/fileupload/uploadComp.jsp" >
		<jsp:param value="ENC" name="drmType"/>
	</jsp:include>
	<style type="text/css">
	/* 스타일 */
	</style>
	<script type="text/javascript">
// 		var filePath = encodeURIComponent("!{filePath}");
// 	    var v_ImageUrl = "${constants.centerUrl}/file/downloadFileStream.xpl?fileAtchId=!{fileAtchId}&fileId=!{fileId}&filePath="+filePath;
	    var v_ImageUrl = "${constants.centerUrl}/file/downloadFileStream.xpl?fileAtchId=!{fileAtchId}&fileId=!{fileId}";

		function initUploader(){
		    var _opener = PopupUtil.getOpener();
		    if (!_opener) {
		        alert('잘못된 경로로 접근하셨습니다.');
		        return;
		    }

		    var _attacher = getAttacher('image', _opener);
		    registerAction(_attacher);
		}

		// 저장버튼 클릭시 수행되는 이벤트 함수
		function f_onSaveBtnClick() {
		/* 	if($(".filedelete a").length > 1){
				for(var i = $(".filedelete a").length -2 ; i >= 0 ; i--){
					$(".filedelete a")[i].click();
				}
			} */

			// 실제 파일 업로드를 수행하는 컴포넌트 함수
			gf_onFileUpload();
		}

		function f_ImageSave(fileAtchId) {

			var attchList = new Array();
			if(typeof(gv_FileAtchId) != "undefined")
			for(var i = 0 ; i < gds_FileList.size(); i++){
				var data = gds_FileList.get(i);
				var url = v_ImageUrl;

				for(var key in data){
					url = url.replace(new RegExp("!{" + key + "}", "g"), data[key]);
				};

				execAttach({
					'imageurl': url,
					'filename': data['fileNm'],
					'filesize': 640,
					'imagealign': 'C',
					'originalurl': url,
					'thumburl': url
				});
			}

			// execAttach(mockdata);
			closeWindow();
		}

		$(function(){
			//gf_InitFileUploadComponent();
			gf_InitFileUploadComponent("image", false);
			gf_SetUploadCompleteCallback("f_ImageSave");

			$("#btnSave").click(function(e){
				f_onSaveBtnClick();
				return false;
			});
			$(".cancel, #btnClose").click(function(e){
				closeWindow();
				return false;
			});

			//$("<input type='hidden' name='type' value='url'>").appendTo($("#uploadForm"));
			//gf_setMode("upload");
		} );
	</script>
</head>

<body id="popup" class="center" onload="initUploader();">
	<div class="header"><!-- header -->
		<strong class="title">Append Photo</strong>
		<a href="javascript:;" class="close" id="btnClose"><img  src="${contextPath}/images/popup/btn_close.png" alt="" class="ico" /></a>
	</div><!-- // header -->

	<div class="container"><!-- container -->
		<div class="wrapper"><!-- wrapper -->
			<div id="sorter"><!-- sorter -->
				<!-- Button -->
				<div class="buttons">
					<button class="button-a s1" id="btnSave">save</button>
					<button class="button-a s1 cancel">cancel</button>
				</div>
			</div>

			<div class="table"><!-- table-wrapper -->
			<!--List-->
				<div name="fileComponent" class="upload" ></div>
			</div>
		</div> <!--//wrapper-->
	</div><!--//container-->
</body>
</html>