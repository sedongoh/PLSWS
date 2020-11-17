package idr.common.config.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.config.service.ConfigService;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class : 공통
 * Program Name : ConfigController
 * Description : 설정 정보(대우건설 정보)를 db에 업데이트 처리
 * Author :
 * Created Date : 2012-03-19
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 * 2012-03-19             최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
@Controller
@RequestMapping("/config/*")
public class ConfigController {

	/**
	 * 로그처리를 위한 logger
	 */
	private static final Logger logger = LoggerFactory.getLogger(ConfigController.class);

	/**
	 * Service 클래스 이용하기위한 변수
	 */
	@Autowired
	private ConfigService service;

	/**
	 * <pre>
	 *  etax에 환경 정보를 업데이트 한다.
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("updateConfig.*")
	public void updateConfig(BqsRequest request, BqsResponse response){
	    service.updateConfig();
	}

    /**
     * <pre>
     *  환경 정보를 조회한다.
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("retrieveConfig.*")
    public void retrieveConfig(BqsRequest request, BqsResponse response){
        String msg = service.retrieveConfig(request.getParam());
        response.addSuccessMessage(msg);
    }
}
