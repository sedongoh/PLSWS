package idr.common.filemig.controller;

import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.filemig.service.MigFileService;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 :
 * 프로그램 : MigFileController
 * 설    명 : File Migration을 처리하기위한 컨트롤러
 * 작 성 자 : BEQUS
 * 작성일자 : 2013.04.17
 * 수정이력 :
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 * 2013.04.12    BEQUS    최초  작성1
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */

@Controller
@RequestMapping("/sy/common/filemig/*")
public class MigFileController {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(MigFileController.class);

	@Autowired
	private MigFileService service;

	/**
	 * <PRE>
	 * Mig 대상 파일 목록 조회하는 Command
	 * </PRE>
	 * @author
	 */
    @RequestMapping("retrieveMigFileList.*")
    public void retrieveMigFileList(BqsRequest request, BqsResponse response) {
        Map<String, Object> inputData = request.getParam();
        List<Map<String, Object>> mData = service.retrieveMigFileList(inputData);
        List<Map<String, Object>> mData2 = service.retrieveXvarmList(inputData);
        response.setList("output1", mData);
        response.setList("output2", mData2);
    }


    /**
	 * <PRE>
	 * xvarm File 리스트를 조회한다.
	 * </PRE>
	 * @author
	 */
    @RequestMapping("retrieveXvarmList.*")
    public void retrieveXvarmList(BqsRequest request, BqsResponse response) {
        Map<String, Object> inputData = request.getParam();
        List<Map<String, Object>> mData = service.retrieveXvarmList(inputData);
        response.setList("output2", mData);
    }
}
