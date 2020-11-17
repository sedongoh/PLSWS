package idr.common.org.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.org.domain.OrgInfo;
import idr.common.org.service.CoOrgService;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class : 공통
 * Description : 부서 조회 관련 공통모듈
 * Author : BEQUS
 * Created Date : 2011-12-08
 * History
 * ---------------------------------------------------------------
 * Updated Date 이 름 Reason
 * ---------------------------------------------------------------
 * 2011-12-08 BEQUS 최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
@Controller
@RequestMapping("/org/*")
public class CoOrgController {

	/**
	 * Service 클래스 이용하기위한 변수
	 */
	@Autowired
	private CoOrgService service;

	/**
	 * <pre>
	 * 본부코드/조직트리조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveOnload.*")
	public void retrieveOnload(BqsRequest request, BqsResponse response){
        Map<String, Object> param = RequestUtil.getParam(request, WebContext.getRequest());
        List<OrgInfo> returnData = service.retrieveHqList(param);
        response.setList("output1", returnData);//본부
        returnData = service.retrieveOrgTreeList(param);
        response.setList("output2", returnData);//조직트리
    }

	/**
	 * <pre>
	 * 조직코드조회
	 * </pre>
	 * @param request
	 * @param response
	 */
    @RequestMapping("retrieveOrgList.*")
    public void retrieveOrgList(BqsRequest request, BqsResponse response){
        Map<String, Object> param = RequestUtil.getParam(request, WebContext.getRequest());
        List<OrgInfo> returnData = service.retrieveOrgList(param);
        response.setList("output1", returnData);
    }

	/**
	 * <pre>
	 * 조직코드조회
	 * </pre>
	 * @param request
	 * @param response
	 */
    @RequestMapping("retrieveOrgsList.*")
    public void retrieveOrgsList(BqsRequest request, BqsResponse response){
        Map<String, Object> param = RequestUtil.getParam(request, WebContext.getRequest());
        List<OrgInfo> returnData = service.retrieveOrgsList(param);
        response.setList("output1", returnData);
    }
}