package idr.common.myprcs.controller;

import java.util.HashMap;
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

import idr.basis.data.GridData;
import idr.common.myprcs.service.MyPrcsService;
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
@RequestMapping("/myprcs/*")
public class MyPrcsController {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(MyPrcsController.class);

	@Autowired
	private MyPrcsService service;                // service class

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

	/**
	 * <pre>
	 *  설비 My 트리 목록 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveEQ0101P.*")
	public void retrieveEQ0101P(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> EQ0101PList = service.retrieveEQ0101P(map);
		response.setList("ds_EQ0101P", EQ0101PList);

	}

	/**
	 * <pre>
	 * Additional Position Save
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveMyPrcs.*")
	public void saveMyPrcs(BqsRequest request, BqsResponse response) {
		GridData<HashMap> myPrcsList= request.getGridData("ds_MyPrcs", HashMap.class);
		service.saveMyPrcs(myPrcsList);
	}
}
