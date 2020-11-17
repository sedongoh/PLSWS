package idr.common.file.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.file.domain.CoFileDownLog;
import idr.common.file.service.FileDownLogService;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;


/** * <pre>
* ---------------------------------------------------------------
* System Class : 공통
* Program Name :
* 설 명    : Attachment 다운로드 로그를 위한 Controller 클래스
* Author : Jun.
* Created Date : 2012-11-26
* History
* ---------------------------------------------------------------
* Updated Date 이 름 Reason
* ---------------------------------------------------------------
* ---------------------------------------------------------------
* </pre>
* @version 1.0 */


@Controller
@RequestMapping("/filelog/*")
public class FileDownLogController {

	/**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(FileDownLogController.class);

    @Autowired
	private FileDownLogService service;                // service class


    /**
	  * <pre>
	  * Attachment 마스터 정보 저장
	  * </pre>
	  * @param request
	  * @param response
	  * */
    @RequestMapping("insertFileDownLog.*")
    public void insertFileMaster(BqsRequest request, BqsResponse response) {
    	CoFileDownLog downLog = request.get("input1", CoFileDownLog.class);
        service.insertCoFileDownLog(downLog);
   }

}
