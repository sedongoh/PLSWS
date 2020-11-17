package idr.common.env.controller;

import java.util.List;
import java.util.Map;
import java.util.Properties;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import idr.common.env.service.EnvService;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;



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
@RequestMapping("/env/*")
public class EnvController {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(EnvController.class);

	@Autowired
	private EnvService service;                // service class

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;
    
	@RequestMapping("retrieveEnvGridInfo.*")
	public void retrieveEnvGridInfo(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> UserEnvSet = service.retrieveEnvGridInfo(map);
		response.setList("ds_UserEnvSet", UserEnvSet);
	}

	@RequestMapping("retrieveEqClsTree.*")
	public void retrieveEqClsTree(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> eqClsTree = service.retrieveEqClsTree(map);
		response.setList("ds_EqClsTree", eqClsTree);
	}
}
