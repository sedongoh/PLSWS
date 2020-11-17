package idr.common.org.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.org.domain.OrgInfo;
import idr.common.org.service.SyOrgService;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.util.StringUtil;
/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : 공통
 * 설    명 : 부서 조회 관련 공통모듈
 * 작 성 자 : BEQUS
 * 작성일자 : 2013-12-08
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일 이 름 사유
 * ---------------------------------------------------------------
 * 2013-12-08 BEQUS 최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
@Controller
@RequestMapping("/sy/common/org/*")
public class SyOrgController {

	/**
	 * Service 클래스 이용하기위한 변수
	 */
	@Autowired
	private SyOrgService service;
	/**
	 * <pre>
	 * 조직코드조회
	 * </pre>
	 * @param request
	 * @param response
	 */
    @RequestMapping("retrieveOrgList.*")
    public void retrieveOrgList(BqsRequest request, BqsResponse response){
        Map<String, Object> param = request.getParam();
        List<OrgInfo> returnData = service.retrieveOrgList(param);
        response.setList("output1", returnData);
    }

    /**
     * <pre>
     * 조직트리조회
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("retrieveOrgTreeList.*")
    public void retrieveOrgTreeList(BqsRequest request, BqsResponse response){
        Map<String, Object> param = request.getParam();
        List<Map<String, Object>> returnData = service.retrieveOrgTreeList(param);
        response.setList("output1", returnData);
    }

    /**
     * <pre>
     * 조직트리조회
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("retrieveOrgEmpList.*")
    public void retrieveOrgEmpList(BqsRequest request, BqsResponse response){
        Map<String, Object> param = request.getParam();
        List<Map<String, Object>> returnData = service.retrieveOrgEmpList(param);
        response.setList("output1", returnData);
    }

    /**
     * <PRE>
     * 조직표 Org Chart
     * </PRE>
     * @author
     * @return
     * @return
     */
    @RequestMapping("orgChart.*")
    public void admLogin(BqsRequest request, BqsResponse response) {
        Map<String, Object> requestMap = request.getParam();
       response.set("selectedId", StringUtil.getText(requestMap.get("selectedId")) );
       response.set("selectedLvl", requestMap.get("selectedLvl") );
       response.setViewName("/jsp/common/orgChartTest.jsp");//REDIRECT JSP 세팅

    }

    /**
     * <pre>
     * 조직트리사원조회
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("retrieveOrgEmpListForChart.*")
    public void retrieveOrgTreeListForChart(BqsRequest request, BqsResponse response){
        Map<String,Object> param = request.get("params", HashMap.class);
        List<Map<String, Object>> returnData = service.retrieveOrgEmpListForChart(param);
        response.setList("output1", returnData);
    }

    /**
     * <pre>
     * 조직트리조회
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("retrieveOrgListForChart.*")
    public void retrieveOrgListForChart(BqsRequest request, BqsResponse response){
        Map<String,Object> param = request.get("params", HashMap.class);
        List<Map<String, Object>> returnData = service.retrieveOrgListForChart(param);
        response.setList("output1", returnData);
    }
    /**
     * <pre>
     * 조직 Drop List 조회
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("retrieveOrgDropList.*")
    public void retrieveOrgDropList(BqsRequest request, BqsResponse response){
        Map<String, Object> param = request.getParam();
        List<Map<String, Object>> returnData = service.retrieveOrgDropList(param);
        response.setList("output1", returnData);
    }


}