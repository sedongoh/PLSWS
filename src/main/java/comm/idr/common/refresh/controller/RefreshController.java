package idr.common.refresh.controller;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : 공통
 * 프로그램 : RefreshController
 * 설    명 : WAS 메모리에 cache 되어 있는 자원들을 갱신하기 위한 Controller
 * 작 성 자 : BEQUS
 * 작성일자 : 2013-12-05
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 * 2013-12-07             최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.refresh.service.RefreshService;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * 캐싱되어 있는 자원들의 갱신을 위한 Controller
 */
@Controller
@RequestMapping("/sy/common/refresh/*")
public class RefreshController {

    /**
     * 로그처리를 위한 logger
     */
    private static final Logger logger = LoggerFactory.getLogger(RefreshController.class);

    @Autowired
    private RefreshService service;

    /**
     * WAS 메모리에 cache 되어 있는 자원들을 갱신한다.
     * @param request
     * @param response
     */
    @RequestMapping("refreshCache.*")
    public void refreshCache(BqsRequest request, BqsResponse response){
        service.refreshCache(WebContext.getRequest(), WebContext.getResponse());
        response.setViewName("/jsp/common/dummy.jsp");
    }
}
