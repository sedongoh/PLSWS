package idr.common.file.controller;


import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.io.PrintWriter;
import java.net.URLEncoder;
import java.text.DecimalFormat;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.apache.poi.openxml4j.opc.OPCPackage;
import org.apache.poi.xssf.usermodel.XSSFCell;
import org.apache.poi.xssf.usermodel.XSSFRow;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

import idr.basis.core.mvc.file.BqsPersistenceManager;
import idr.basis.upload.FileInfo;
import idr.basis.upload.MultiPartInfo;
import idr.basis.upload.handler.DownloadEventHandler;
import idr.basis.upload.handler.UploadEventHandler;
import idr.basis.upload.persistence.PersistenceManager;
import idr.common.converter.JSONConverter;
import idr.common.ecm.service.EcmService;
import idr.common.file.service.FileService;
import idr.common.utils.RequestUtil;
import idr.extend.core.exception.BizException;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.core.persistence.file.CommonPersistenceManager;
import idr.extend.core.persistence.file.policy.FilePolicy;
import idr.extend.core.persistence.file.policy.FilePolicyManager;
import idr.extend.iam.UserInfo;
import idr.extend.util.DateUtil;
import idr.extend.util.ObjUtil;
import idr.extend.util.StringUtil;
import net.sf.json.JSONObject;


/** * <pre>
* ---------------------------------------------------------------
* System Class : 공통
* Program Name : COA0309
* 설 명    : 통합결재  Attachment을 위한 Controller 클래스
* Author : Jun.
* Created Date : 2013-03-21
* History
* ---------------------------------------------------------------
* Updated Date 이 름 Reason
* ---------------------------------------------------------------
* 2011-03-21 Jun. 최초 작성
* ---------------------------------------------------------------
* </pre>
* @version 1.0 */

@Controller
@RequestMapping("/file/*")
public class FileController {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(FileController.class);

	@Autowired
	private FileService service;                // service class

	@Autowired
	private BqsPersistenceManager persistence;  // framework file persistence manager

	@Autowired
	private FilePolicyManager policyManager;    // framework file policy manager

	@Autowired
	private CommonPersistenceManager basePersistence;

	@Autowired
	private EcmService ecmService;


    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

	/**
	  * <pre>
	  * Attachment 목록 조회
	  * </pre>
	  * @param request
	  * @param response
	  * */
	@RequestMapping("retrieveWebFileList.*")
	public void retrieveWebFileList(final BqsRequest request, BqsResponse response) throws Exception {

		Map<String, Object> param = RequestUtil.getParam(request, WebContext.getRequest());

		List<Map<String, Object>> fileList = service.retrieveFilesListInfo(param);

		response.setList("fileList", fileList);
	}


	/**
	  * <pre>
	  * 신규 fileAtchId 조회ㅏ
	  * </pre>
	  * @param request
	  * @param response
	  * */
	@RequestMapping("retrieveFileAtchId.*")
	public void retrieveFileAtchId(final BqsRequest request, BqsResponse response) throws Exception {

		Map<String, Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
		String newFileAtchId = service.retrieveFileAtchId();

		if ( StringUtil.getText(inputData.get("saveYn")).equals("Y") ) {
			service.saveWebFileMaster(newFileAtchId);
		}

		Map<String, Object> fileAtchId = new HashMap<String, Object>();
		fileAtchId.put("fileAtchId", newFileAtchId);
		response.setMap("fileAtchId", fileAtchId);
	}

	@RequestMapping("uploadWebFileExcel.*")
	public void uploadWebFileExcel(final BqsRequest request, BqsResponse response
			   //,@RequestParam(value = "uploadForm") MultipartFile uploadForm
			   ) throws Exception {
		try {
			HttpServletRequest req = WebContext.getRequest();
			HttpServletResponse res = WebContext.getResponse();
			String contextPath = req.getContextPath();
			String errMsg = null;

			List<Map<String, Object>> list =  new ArrayList<Map<String, Object>>();

			FileInfo excelFile = request.getAttachments().get(0);

			File file = new File("C:\\TEMP\\upload\\"+excelFile.getFolder()+"\\"+excelFile.getCallName());

			if(file != null || !file.exists()) {
				FileInputStream input = null;

				input = new FileInputStream(file);

				OPCPackage opcPackage = OPCPackage.open(input);

				@SuppressWarnings("resource")
				XSSFWorkbook workbook = new XSSFWorkbook(opcPackage);

				// 첫번째 시트
				XSSFSheet sheet = workbook.getSheetAt(0);

				int rowIndex = 0;

				// 첫번째 행(0)은 컬럼 명이기 때문에 두번째 행(1) 부터 검색
				// excel Row Check start
				for (rowIndex = 1; rowIndex < sheet.getLastRowNum() + 1; rowIndex++) {
					//multiInfo.getAttributes();
					Map<String, Object> attr = request.getParam();
					Map<String, Object> map = new HashMap<>();
					map.put("companyCd", attr.get("companyCd"));
					map.put("workUserId", attr.get("workUserId"));
					map.put("workUserNm", attr.get("workUserNm"));
					map.put("orgCd", attr.get("orgCd"));
					map.put("fstRegUserId", UserInfo.getUserId());
					map.put("fnlEditUserId", UserInfo.getUserId());
					int columnIndex = 0;

					XSSFRow row = sheet.getRow(rowIndex);
					String value = "";
					// excel Col Check start
					for (columnIndex = 0; columnIndex < row.getLastCellNum(); columnIndex++) {
						XSSFCell cell = row.getCell(columnIndex);

						String key = sheet.getRow(0).getCell(columnIndex).toString();

						if( cell != null ) {

						    if(key.replaceAll(" ", "").equals("년월일")) {
						    	value += cell.toString().replaceAll(". ", "-");
						    	map.put("startYmd", value);
						    	map.put("startTime", "00:00");
						    	map.put("endYmd", value);
						    	map.put("endTime", "23:59");
						    	value = "";
						    }else if(key.replaceAll(" ", "").equals("설비CODE")) {
						    	value += cell.toString();
						    	map.put("eqNo", value);
						    	value = "";
						    }else if(key.replaceAll(" ", "").equals("수리부명칭")) {
						    	value += cell.toString();
						    	map.put("inputNm", value);
						    	value = "";
						    }else if(key.replaceAll(" ", "").equals("수리내용")) {
						    	//<BR>
						    	value += key+" : "+cell.toString()+"\n";
						    }else if(key.replaceAll(" ", "").equals("금액")) {
						    	if(cell.toString().equals("무상") || cell.toString().equals("")) {
						    		value += key+" : "+cell.toString()+"\n";
						    	}else {
						    		DecimalFormat decFormat = new DecimalFormat("###,###");
						    		value += key+" : "+decFormat.format((int)cell.getNumericCellValue())+"원 \n";
						    	}
						    }else if(key.replaceAll(" ", "").equals("비고")) {
						    	value += key+" : "+cell.toString();
						    	map.put("workDesc", value);
						    	value = "";
						    }
						}
					}// excel Col Check end
					list.add(map);
				}// excel Row Check end
			}

			if(list.size() > 0) {
				for (Map<String, Object> data : list) {
					service.uploadCO0401M(data);
					//ExcelUploadService.getInstance().uploadCO0401M(data);

				}
			}
		}catch (Exception e) {
			e.printStackTrace();
		}

	}

	/**
	  * <pre>
	  * Attachment 업로드 및 파일 정보 저장
	  * </pre>
	  * @param request
	  * @param response
	  * */
   @RequestMapping("uploadWebFile.*")
   public void uploadWebFile(final BqsRequest request, BqsResponse response
		   ) throws Exception {

	   try {
   		/*
   		 * @TODO 파일관리 정책은 약속된 Parameter 로 수신합니다. example) request.getParam("...")
   		 */
		HttpServletRequest req = WebContext.getRequest();
		HttpServletResponse res = WebContext.getResponse();
		String contextPath = req.getContextPath();
		String errMsg = null;
		final Map<String, Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());

		final String fileAtchId = ObjUtil.isNull(inputData.get("fileAtchId"))  ? service.retrieveFileAtchId() : inputData.get("fileAtchId").toString();
		final String  policyId     = ObjUtil.isNull(inputData.get("policy"))  ? "default" : inputData.get("policy").toString();     // 특정 값이 넘어오지 않는다면 default policy 를 따른다.
		final boolean dateFolder   = false;           // 날자 형식의 폴더는 무조건 fasle;
		final String  endDirectory = DateUtil.getCurrentDateString("yyyy") + "/" + DateUtil.getCurrentDateString("MMdd");

        // 이부분은 DEXTUploadX 를 사용할때만 동작한다.
		// 이미 저장된 파일 정보의 재저장시 삭제된 파일에 대한 정보를 처리한다.
		if ( !ObjUtil.isNull(inputData.get("fileAtchId")) ) {
			// DextuploadX 에서 삭제 한 파일의 정보가 넘어옴 input map 의 DEXTUploadX_Deleted_Uploaded 라는 key 값으로 String[] 이 넘어옴
			if ( !ObjUtil.isNull(inputData.get("DEXTUploadX_Deleted_Uploaded")) ) {
				if ( inputData.get("DEXTUploadX_Deleted_Uploaded") instanceof String[] ) {
					String[] deleteUploaded = (String[]) inputData.get("DEXTUploadX_Deleted_Uploaded");
					for ( int i = 0; i < deleteUploaded.length; i++ ) {
						// 삭제 처리된 파일에 대해 DB 삭제를 수행함  실제 파일의 삭제는 수행하지 않음 Database 의 use_yn 컬럼 업데이트
						Map<String, Object> param = new HashMap<String, Object>();
						param.put("fileAtchId", inputData.get("fileAtchId"));
						param.put("fileId", deleteUploaded[i]);
						service.deleteFileInfo(param);
					}
				}
				else if ( inputData.get("DEXTUploadX_Deleted_Uploaded") instanceof String ) {
					String deleteUploaded = (String) inputData.get("DEXTUploadX_Deleted_Uploaded");
					// 삭제 처리된 파일에 대해 DB 삭제를 수행함  실제 파일의 삭제는 수행하지 않음 Database 의 use_yn 컬럼 업데이트
					Map<String, Object> param = new HashMap<String, Object>();
					param.put("fileAtchId", inputData.get("fileAtchId"));
					param.put("fileId", deleteUploaded);
					service.deleteFileInfo(param);
				}
			}
		}

		if ( ObjUtil.isNull(inputData.get("fileAtchId")) ) {
			service.saveWebFileMaster(fileAtchId);
		}





		   try {
		request.handleIfMultipart(new UploadEventHandler() {

			public void prepareStorage(PersistenceManager persistenceManager, String folder) {
				/*
				 * 파일을 저장하기 전 기존 파일 삭제등의 작업을 수행한다.
				 */
			}

			public void postprocess(String folder, MultiPartInfo info, PersistenceManager persistenceManager) {
				/*
				 * 파일업로드 작업과 함께 처리되어야하는 후속작업(파일과 함께 전달된 폼필드 처리등..)을 수행함.
				 * - DB에 파일의 정보를 인서트 하는 로직이 있으므로.. 이곳에서 해당 서비스를 호출합니다.
				 *
				 * - 정책적용후 변경된 파일 이름을 필요로하므로.. 변경된 파일정보를 수신합니다.
				 *   MultiPartInfo.getFileInfos()로 변경된 파일 정보가 전달됩니다.
				 */

				try {
					service.saveWebFileInfo(fileAtchId, inputData, request.getAttachments(), info.getFileInfos());
				} catch (Exception e) {
					throw new BizException (e.getMessage());
				}
			}

			public long getMaxUploadSize() {
				// 정책에 정의된 최대 파일 사이즈를 가져온다.
				return policyManager.getFilePolicy(policyId).getMaxSize();
			}

			public String getFolder(HttpServletRequest request) {
				// 정책에 의해 현재 업로드된 파일이 저장된 경로를 지정한다.
				String plcy = policyId;
				policyManager.getFilePolicy(plcy).setCurrDateFolder(dateFolder);
				policyManager.getFilePolicy(plcy).setEndDirectory(endDirectory);
				String rsle = policyManager.getFilePolicy(plcy).getSubDirectory();
				rsle = rsle.replace('\\', '/');
				return rsle;
			}

			public String createFileNameIfAccepted(String folder, FileInfo fileInfo) {
				// 정책에 의한 업로드 파일명을 생성한다
				FilePolicy policy = policyManager.getFilePolicy(policyId);

				/*
				 *  파일관리 정책상의 위반여부를 체크함. 위반시 예외(@see FilePolicyViolationException)발생.
				 */
				policyManager.checkFilePolicy(fileInfo, policy);
				return policyManager.getNameEvaluator().buildIndividualFileName(policy.getRenamePattern(), fileInfo.getCallName(), policy.overriding());
			}
		}, persistence);

		   }catch (Exception ex) {
			   errMsg = ex.getMessage();
			logger.debug(ex.getMessage());
		}

		/*response.addParam("safasfdas", "sdafs33333");
		response.addSuccessMessage("hello");
		response.setViewName("/jsp/comm/dummy.jsp");*/
		PrintWriter pw = res.getWriter();


		try {

			if ( ObjUtil.isNull(inputData.get("type")) || inputData.get("type").toString().equals("ui")  ) {
				// Attachment 컴포넌트를 통한 업로드인경우 이 루틴을 탄다.
				res.setContentType("application/json");
				Map<String, Object> jsonMap = new HashMap<String, Object>();
				if(errMsg != null){
					jsonMap.put("callFunc", "alert('"+errMsg+"')");
				}else{
					jsonMap.put("fileAtchId", fileAtchId);
					jsonMap.put("callFunc", "gf_UploadCallback('"+fileAtchId+"')");
				}
				pw.write(JSONConverter.convertMap2Json(jsonMap).toString());
				pw.flush();
			}
			else if ( inputData.get("type").toString().equals("url") ) {
				// Attachment 컴포넌트를 통한 업로드인경우 이 루틴을 탄다.
				res.setContentType("application/json");
				Map<String, Object> jsonMap = new HashMap<String, Object>();
				String downloadUrl = StringUtil.getText(appProperties.get("bqs.serverInfo.url.context"))+"/file/downloadFileStream.xpl?fileAtchId="+fileAtchId+"&fileId=1";

				if(errMsg != null){
					jsonMap.put("callFunc", "alert('"+errMsg+"')");
				}else{
					jsonMap.put("callFunc", "gf_UploadUrlCallback('"+downloadUrl+"')");
				}
				pw.write(JSONConverter.convertMap2Json(jsonMap).toString());
				pw.flush();
			}
			else if ( inputData.get("type").toString().equals("editor") ) {
				// CK Editor의 이미지 업로드인경우 이 루틴을 탄다.
				String CKEditorFuncNum = inputData.get("CKEditorFuncNum").toString();
				String downloadUrl = StringUtil.getText(appProperties.get("bqs.serverInfo.url.context"))+"/file/downloadFileStream.xpl?fileAtchId="+fileAtchId+"&fileId=1";
				String returnScript = "<script type=\"text/javascript\"> ";
				if(errMsg != null){
					returnScript += " alert("+errMsg+"');";
				}else{
					returnScript += " window.parent.CKEDITOR.tools.callFunction("+CKEditorFuncNum+", '"+downloadUrl+"');";
				}
				returnScript += " </script> ";
				pw.write(returnScript);
				pw.flush();
			}
			else if ( inputData.get("type").toString().equals("geditor") ) {
				// good editor 이미지 업로드인경우 이 루틴을 탄다
				String downloadUrl = StringUtil.getText(appProperties.get("bqs.serverInfo.url.context")) + "/file/downloadFileStream.xpl?fileAtchId="+fileAtchId+"&fileId=1";
				pw.write(downloadUrl);
				pw.flush();
			}
			else if ( inputData.get("type").toString().equals("jsonp") ) {
				// script를 실행시킴.
				Map<String, Object> jsonMap = new HashMap<String, Object>();

				String returnScript = "<script type=\"text/javascript\"> ";
				if(errMsg != null){
					jsonMap.put("callFunc", "alert('"+errMsg+"')");
					returnScript += " onloadEndHandler({'target' : {'responseText' : '"+JSONConverter.convertMap2Json(jsonMap).toString()+"'}})";
				}else{
					jsonMap.put("fileAtchId", fileAtchId);
					jsonMap.put("callFunc", "gf_UploadCallback('"+fileAtchId+"')");
					returnScript += " onloadEndHandler({'target' : {'responseText' : '"+JSONConverter.convertMap2Json(jsonMap).toString()+"'}})";
				}
				returnScript += " </script> ";
				pw.write(returnScript);
				pw.flush();
			}
			else if ( inputData.get("type").toString().equals("frame") ) {
				// script를 실행시킴.
				Map<String, Object> jsonMap = new HashMap<String, Object>();
				JSONObject target = new JSONObject();
				JSONObject responseText = new JSONObject();
				JSONObject jsonObject = new JSONObject();
				if(errMsg != null){
					jsonObject.put("callFunc", "alert("+errMsg+")");
					responseText.put("responseText", jsonObject);
					responseText.put("status", "200");
				}else{
					jsonObject.put("fileAtchId", fileAtchId);
					jsonObject.put("callFunc", "gf_UploadCallback("+fileAtchId+")");
					responseText.put("responseText", jsonObject);
					responseText.put("status", "200");
				}
				target.put("target", responseText);

				String returnScript = "<script type=\"text/javascript\"> ";
				returnScript += " parent.onloadEndHandler("+target.toString()+")";
				returnScript += " </script> ";
				pw.write(returnScript);
				pw.flush();
			}
		}
		catch (Exception ex) {
			logger.debug(ex.getMessage());
		}
		finally {
			pw.close();
		}
		/*

		javax.servlet.ServletOutputStream sos = res.getOutputStream();
		try {
			Map<String, Object> jsonMap = new HashMap<String, Object>();

			jsonMap.put("fileAtchId", fileAtchId);
			jsonMap.put("callFunc", "gf_UploadCallback('"+fileAtchId+"')");
			sos.println(JSONConverter.convertMap2Json(jsonMap).toString());
			sos.flush();
		}
		catch (IOException ex) {
			logger.debug(ex.getMessage());
		}
		finally {
			sos.close();
		}
		*/
		response.setViewName("/jsp/comm/dummy3.jsp");
	   }
	   catch (Exception exx) {
		   System.out.println(exx.getMessage());
		   System.out.println(exx.getCause());
		   System.out.println(exx.toString());
	   }
   }

	/**
	  * <pre>
	  * Attachment 업로드 및 파일 정보 저장
	  * </pre>
	  * @param request
	  * @param response
	  * */
	 @RequestMapping("uploadToHtml.*")
	 public void uploadToHtml(final BqsRequest request, BqsResponse response) throws Exception {

 		/*
 		 * @TODO 파일관리 정책은 약속된 Parameter 로 수신합니다. example) request.getParam("...")
 		 */

		final Map<String, Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());

		final StringBuilder html = new StringBuilder();
		final String  policyId     = "default";       // 무조건 default policy 를 따른다.
		final boolean dateFolder   = false;           // 날자 형식의 폴더는 무조건 fasle;
		final String  endDirectory = DateUtil.getCurrentDateString("yyyy") + "/" + DateUtil.getCurrentDateString("MMdd");

		request.handleIfMultipart(new UploadEventHandler() {

			public void prepareStorage(PersistenceManager persistenceManager, String folder) {
				/*
				 * 파일을 저장하기 전 기존 파일 삭제등의 작업을 수행한다.
				 */
			}

			public void postprocess(String folder, MultiPartInfo info, PersistenceManager persistenceManager) {
				/*
				 * 파일업로드 작업과 함께 처리되어야하는 후속작업(파일과 함께 전달된 폼필드 처리등..)을 수행함.
				 * - DB에 파일의 정보를 인서트 하는 로직이 있으므로.. 이곳에서 해당 서비스를 호출합니다.
				 *
				 * - 정책적용후 변경된 파일 이름을 필요로하므로.. 변경된 파일정보를 수신합니다.
				 *   MultiPartInfo.getFileInfos()로 변경된 파일 정보가 전달됩니다.
				 */
				FileInfo fileInfo = info.getFileInfos().get(0);
				String filePath = fileInfo.getFolder() + "/" + fileInfo.getName();
				File file = new File(filePath);

				ByteArrayOutputStream outputStream = null;
				InputStream inputStream = null;
				try {
					outputStream = new ByteArrayOutputStream();
					inputStream = new BufferedInputStream(new FileInputStream(file));
					byte[] bufferd = new byte[2048];
					int length = -1;
					while((length = inputStream.read(bufferd)) > 0){
						outputStream.write(bufferd, 0, length);
					}

					html.append(new String(outputStream.toByteArray()));
				} catch (FileNotFoundException e) {
				} catch (IOException e) {
				} finally{
					try {
						inputStream.close();
					} catch (IOException e1) {
						// TODO Auto-generated catch block
						e1.printStackTrace();
					}
					try {
						outputStream.close();
					} catch (IOException e) {}
				}

				if(!file.delete())
					file.deleteOnExit();
			}

			public long getMaxUploadSize() {
				// 정책에 정의된 최대 파일 사이즈를 가져온다.
				return policyManager.getFilePolicy(policyId).getMaxSize();
			}

			public String getFolder(HttpServletRequest request) {
				// 정책에 의해 현재 업로드된 파일이 저장된 경로를 지정한다.
				return null;
			}

			public String createFileNameIfAccepted(String folder, FileInfo fileInfo) {
				// 정책에 의한 업로드 파일명을 생성한다
				FilePolicy policy = policyManager.getFilePolicy(policyId);

				/*
				 *  파일관리 정책상의 위반여부를 체크함. 위반시 예외(@see FilePolicyViolationException)발생.
				 */
				policyManager.checkFilePolicy(fileInfo, policy);
				return policyManager.getNameEvaluator().buildIndividualFileName(policy.getRenamePattern(), fileInfo.getCallName(), policy.overriding());
			}
		}, persistence);

		HttpServletResponse res = WebContext.getResponse();
		PrintWriter pw = res.getWriter();


		try {
			res.setContentType("application/json");
			Map<String, Object> jsonMap = new HashMap<String, Object>();

			jsonMap.put("callFunc", "gf_UploadCallback('"+html.toString()+"')");
			pw.write(JSONConverter.convertMap2Json(jsonMap).toString());
			pw.flush();
		}
		catch (Exception ex) {
			logger.debug(ex.getMessage());
		}
		finally {
			pw.close();
		}
 	}



    /**
	  * <pre>
	  *  Attachment 다운로드
	  * </pre>
	  * @param request
	  * @param response
	  * */
    @RequestMapping("downloadUploadedFile.*")
    public void downloadUploadedFile(BqsRequest request, BqsResponse response)  throws Exception {

    	Map<String, Object> data = RequestUtil.getParam(request, WebContext.getRequest());
    	HttpServletResponse res = WebContext.getResponse();
   		HttpServletRequest req = WebContext.getRequest();
   		//WebContext.g

   		BufferedInputStream fin = null;
	    BufferedOutputStream outs = null;
	    // 다운로드 구분 ecm , nonecm
	    String downGbn = "";

   		try{

   			Map<String, Object> result;
   			if(data.containsKey("filePath"))
   				result = new HashMap<String, Object>(data);
   			else
   				result = service.retrieveFileInfo(data);

           	String browserType = getBrowser(req);
      		String fileName = StringUtil.getText(result.get("fileNm"));
      		String filePath = StringUtil.getText(result.get("filePath"));
   			if (browserType.contains("Firefox")) {
   				logger.debug("Fire Fox Browser encode");
   	   	        String docName = new String(fileName.getBytes("UTF-8"), "ISO-8859-1");
	   	   	    res.setHeader("Content-Disposition", "attachment; filename=\"" + docName + "\"");
	   	   	} else if (browserType.contains("Opera")) {
	   	   		logger.debug("Opera Browser encode");
	   	   		String docName = new String(fileName.getBytes("UTF-8"), "ISO-8859-1");
	   	   		res.setHeader("Content-Disposition", "attachment; filename=\"" + docName + "\"");
	   	   	} else if (browserType.contains("Chrome")) {
	   	   		logger.debug("Chrome Browser encode");
	   	   	    String docName = new String(fileName.getBytes("UTF-8"), "ISO-8859-1");
	   	   	    res.setHeader("Content-Disposition", "attachment; filename=\"" + docName + "\"");
	   	   	}
	   	   	else  {
	   	   		logger.debug("MSIE Browser encode");
   				String docName = URLEncoder.encode(fileName,"UTF-8").replaceAll("\\+", "%20");
   	   	       	res.setHeader("Content-Disposition", "attachment; filename=\"" + docName + "\"");
	   	   	}

   			String baseDir = basePersistence.getBaseDirectory();


   			if( StringUtil.getText(result.get("sysCd")).toUpperCase().equals("ACPF")) {
   				logger.debug("ACPF system download");
   				baseDir = StringUtil.getText(appProperties.get("bqs.serverInfo.upload.acpf"));
   	        }

   			if ( StringUtil.getText(result.get("sysCd")).toUpperCase().equals("ADVS") ) {
   				logger.debug("ADVS system ecm download");
			    // 	자문 시스템의 경우 ecm을 사용하기 때문에 경로값에 자문시스템에서 등록한 ecm no를 받아 ecm download 로 처리 한다.
   				downGbn = "ECM";
   				ecmService.init("100");	//UserInfo.getInstanceId());
   				String mElementId = result.get("filePath").toString();
   				ByteArrayOutputStream fileOut = ecmService.downloadStream(mElementId);
   				byte[] buffer = fileOut.toByteArray();

	   			outs = new BufferedOutputStream(res.getOutputStream());
   				outs.write(buffer, 0, buffer.length);
  			}
   			else {
   				logger.debug("Normal download");
   				downGbn = "NONECM";
	   			filePath = baseDir + "/" + filePath;

	   			File file = new File(filePath);

	   			InputStream is = new FileInputStream(file);

	   			//Content-Type 설정을 위해 파일 확장자를 추출
	   			String tempFileName = fileName.substring(fileName.length()-3, fileName.length());
	   			logger.debug("fileName : {}", tempFileName);

	   			String cType = "application/octet-stream";

//	   			if(tempFileName == "xls"){
//	   				cType = "application/vnd.ms-excel";
//	   			}else if(tempFileName == "txt"){
//	   				cType = "text/plain";
//	   			}else if(tempFileName == "doc"){
//		   				cType = "application/vnd.ms-word";
//	   			}else{
//	   				cType = "application/octet-stream";
//	   			}

	   			res.setHeader("Content-Type", cType);
	   			res.setContentLength((int)file.length());
	   			res.setHeader("Cache-Control", "public");
	   			res.setHeader("Content-Transfer-Encoding", "binary;");
	   			res.setHeader("Pragma", "no-cache;");
	   			res.setHeader("Expires", "-1;");

	   			fin = new BufferedInputStream(is);
	   			outs = new BufferedOutputStream(res.getOutputStream());

	   			byte[] buffer = new byte[8192];
	   			int read = 0;
	   			while ((read = fin.read(buffer)) != -1) {
	   				logger.debug("writing files" + Integer.toString(read));
	   				outs.write(buffer, 0, read);
	   			}
   			}
   		}catch(IOException io){
   			logger.debug("error!!!:" + io);
   			throw new Exception("simple download Exception " + io.getMessage());
       	}
   		finally
       	{
   			try {
   			   outs.flush();
    		   outs.close();
    	    } catch (Exception ex1) {    }

   			try {
   				fin.close();
    	    } catch (Exception ex2) {    }

       	}
   		response.setViewName("/jsp/comm/dummy2.jsp?gubn="+downGbn);



    	/*Map<String, Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
    	Map<String, Object> fileInfo = service.retrieveFileInfo(inputData);
        if (ObjUtil.isNull(fileInfo)) {
        	// 파일이 없음을 Exception 으로 처리한다.
        	throw new BizException("co.err.filedownload");
        }

        final String policyId 	= ObjUtil.isNull(inputData.get("policy"))  ? "default" : inputData.get("policy").toString();
        String filePath 		= fileInfo.get("filePath").toString();
        final String fileNm 	= fileInfo.get("fileNm").toString();

        if( StringUtil.getText(fileInfo.get("sysCd")).toUpperCase().equals("ACPF")) {
        	basePersistence.setBaseDirectory(StringUtil.getText(appProperties.get("bqs.serverInfo.upload.acpf")));
        }

        int index = filePath.lastIndexOf("/");

        String folder = "";
        String fileName = filePath;
        if(index > -1)	{
        	folder = filePath.substring(0, index);
        	fileName = filePath.substring(index + 1);
        }

        //fileName = URLDecoder.decode(fileName, "UTF-8");//URLEncoder.(fileName, "UTF-8");
        response.setDownloadFile(new DownloadEventHandler() {
        	public String createFileName(FileInfo fileInfo)	{
        		return fileNm;
        	}
			public void preprocess(FileInfo fileInfo) {
				FilePolicy policy = policyManager.getFilePolicy(policyId);

				 //  파일관리 정책상의 위반여부를 체크함. 위반시 예외(@see FilePolicyViolationException)발생.
				policyManager.checkFilePolicy(fileInfo, policy);
			}
		}, new FileInfo(folder, fileName));*/

        //response.setViewName("/jsp/comm/dummy.jsp");
    }

    /**
	  * <pre>
	  *  Attachment 다운로드
	  * </pre>
	  * @param request
	  * @param response
	  * */
   @RequestMapping("downloadFileStream.*")
   public void downloadFileStream(BqsRequest request, BqsResponse response)  throws Exception {

   		Map<String, Object> data = RequestUtil.getParam(request, WebContext.getRequest());

   		HttpServletResponse res = WebContext.getResponse();
   		HttpServletRequest req = WebContext.getRequest();

   		javax.servlet.ServletOutputStream servletoutputstream = res.getOutputStream();

   		String spec;
   		final String policyId = "default";
   		String serverFileName;
   		String clientFileName;
   		try{

           Map<String, Object> result = service.retrieveFileInfo(data);
           res.setContentType(service.getType(StringUtil.getText(data.get("fileNm"))));

           serverFileName = result.get("filePath").toString();
           clientFileName = result.get("fileNm").toString();
           int index = serverFileName.lastIndexOf("/");

           String folder = "";
           String fileName = serverFileName;

           if(index > -1)	{
           	folder = serverFileName.substring(0, index);
           	fileName = serverFileName.substring(index + 1);
           }

           persistence.getFileLoader(folder, fileName).sendFile(servletoutputstream);
           response.setViewName("/jsp/comm/dummy2.jsp");
       }catch(IOException io){
           logger.debug("error!!!:" + io);
           throw new Exception("fileErr");
       }
       finally
       {
           servletoutputstream.flush();
           servletoutputstream.close();
       }
   }



    /**
	  * <pre>
	  *  파일 마스터 정보  삭제
	  * </pre>
	  * @param request
	  * @param response
	  * */
    @RequestMapping("deleteFileMasterInfo.*")
    public void deleteFileMasterInfo(BqsRequest request, BqsResponse response) throws Exception {

    	Map<String, Object> param = RequestUtil.getParam(request, WebContext.getRequest());
    	// 파일 마스터 정보 삭제
    	// 마스터 정보 삭제시 detail 정보도 삭제됨
    	// 실제 파일의 삭제는 수행하지 않음 Database 의 use_yn 컬럼 업데이트
    	service.deleteFileMasterInfo(param);

    }

    /**
	  * <pre>
	  *  파일 상세 정보 삭제
	  * </pre>
	  * @param request
	  * @param response
	  * */
   @RequestMapping("deleteFileInfo.*")
   public void deleteFileInfo(BqsRequest request, BqsResponse response) throws Exception {

   		Map<String, Object> param = RequestUtil.getParam(request, WebContext.getRequest());
   		// 파일 정보 삭제
   		// 실제 파일의 삭제는 수행하지 않음 Database 의 use_yn 컬럼 업데이트
   		service.deleteFileInfo(param);
   }


   /**
	  * <pre>
	  *  파일 상세 정보 삭제
	  * </pre>
	  * @param request
	  * @param response
	  * */
 @RequestMapping("initFileSeq.*")
 public void initFileSeq(BqsRequest request, BqsResponse response) throws Exception {

 		Map<String, Object> param = RequestUtil.getParam(request, WebContext.getRequest());
 		// 파일 정보 삭제
 		// 실제 파일의 삭제는 수행하지 않음 Database 의 use_yn 컬럼 업데이트
 		for ( int i = 0; i < 73000; i++ ) {
 			service.retrieveFileAtchId();
 			System.out.println("i->"+Integer.toString(i));
 		}

 		response.setViewName("/jsp/comm/dummy.jsp");

 }

   /**
	  * <pre>
	  *  엑셀 다운로드를 위한 다운로드 서비스
	  * </pre>
	  * @param request
	  * @param response
	  * */
   @RequestMapping("downloadStream4Excel.*")
   public void downloadStream4Excel( BqsRequest request, BqsResponse response ) throws Exception {

	   Map<String, Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());

	   final String policyId 	= ObjUtil.isNull(inputData.get("policy"))  ? "excel" : inputData.get("policy").toString();
       String filePath 			= inputData.get("filePath").toString();
       final String fileNm 		= inputData.get("fileNm").toString();


       int index = filePath.lastIndexOf("/");

       String folder = "";
       String fileName = filePath;
       if(index > -1)	{
       	folder = filePath.substring(0, index);
       	fileName = filePath.substring(index + 1);
       }
       //folder = "excel";
       fileName = fileNm;
       response.setDownloadFile(new DownloadEventHandler() {
       	public String createFileName(FileInfo fileInfo)	{
       		return fileNm;
       	}
			public void preprocess(FileInfo fileInfo) {
				FilePolicy policy = policyManager.getFilePolicy(policyId);

				 //  파일관리 정책상의 위반여부를 체크함. 위반시 예외(@see FilePolicyViolationException)발생.
				policyManager.checkFilePolicy(fileInfo, policy);
			}
		}, new FileInfo(folder, fileName));

       //response.setViewName("/jsp/comm/dummy2.jsp");
	}


   	private String getBrowser(HttpServletRequest request) {

       String header =request.getHeader("User-Agent");

       if (header.contains("MSIE")) {

              return "MSIE";

       } else if(header.contains("Chrome")) {

              return "Chrome";

       } else if(header.contains("Opera")) {

              return "Opera";

       }

       return "Firefox";

 }




}
