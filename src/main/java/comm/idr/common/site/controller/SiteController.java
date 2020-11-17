package idr.common.site.controller;

import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.site.service.SiteService;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.iam.UserInfo;
import idr.extend.util.DateUtil;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : 공통
 * 프로그램 : SiteController
 * 설    명 : Site을 조회한다.(권한에 따른 Site)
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
@Controller
@RequestMapping("/sy/common/site/*")
public class SiteController {

	@Autowired
	private SiteService service;

	/**
	 * <pre>
	 *  changeSite
	 *  Site 변경시 세션값을 변경한다
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("changeSite.*")
    public void changeSite(BqsRequest request, BqsResponse response) throws Exception {
    	Map<String,Object> inputData = request.getParam();
    	inputData.put("userId", UserInfo.getUserId());
    	inputData.put("today", DateUtil.getCurrentDateString());
    	if ( StringUtil.getText(inputData.get("loclCd")).equals("") ) {
    		inputData.put("loclCd", UserInfo.getLoclCd());
    	}

        Map<String,Object> lRslt = service.changeSite(inputData);
        String strSiteCd = "";
        Set dataKeySet = lRslt.keySet();
        Iterator dataIterator = dataKeySet.iterator();
        while ( dataIterator.hasNext() ) {

            String dataKey = dataIterator.next().toString();
            String str = StringUtil.getText(lRslt.get( dataKey ));
            strSiteCd += dataKey + "=" + str + "|";
        }
        if(strSiteCd.endsWith("|")) strSiteCd = strSiteCd.substring(0, strSiteCd.length() - 1);

        //System.out.print("pjtCd1111->"+idr.extend.util.MapUtil.toMap(UserInfo.getCurSite()).get(0).get("siteCd"));
        response.addParam("cv_sCurSiteCd", strSiteCd);

    }

	/**
	 * <pre>
	 *  retrieveMySite
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveMySite.*")
    public void retrieveMySite(BqsRequest request, BqsResponse response) throws Exception {
		Map<String, Object> inputData = request.getParam();
        List<Map<String, Object>> result = service.retrieveMySite(inputData);
        response.setList("output", result);
    }

	/**
	 * <pre>
	 *  retrieveHqSite
	 *  본부 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveHqSite.*")
    public void retrieveHqSite(BqsRequest request, BqsResponse response) throws Exception {
		Map<String, Object> inputData = request.getParam();
        List<Map<String, Object>> result = service.retrieveHqSite(inputData);
        response.setList("output", result);
    }

	/**
	 * <pre>
	 *  retrieveSite
	 *  Site조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveSite.*")
    public void retrieveSite(BqsRequest request, BqsResponse response) throws Exception {
		Map<String, Object> inputData = request.getParam();
		inputData.put("userId", UserInfo.getUserId());
		inputData.put("today", DateUtil.getCurrentDateString());
		if ( StringUtil.getText(inputData.get("loclCd")).equals("") ) {
    		inputData.put("loclCd", UserInfo.getLoclCd());
    	}
        List<Map<String, Object>> result = service.retrievePrjCode(inputData);
        response.setList("output1", result);
    }

    /**
     * <pre>
     *  changePrivTp
     *  권한별 Site조회범위 유형에 따른 subsql을 세션에 넣는다
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("changePrivTp.*")
    public void changePrivTp(BqsRequest request, BqsResponse response) throws Exception {
        Map<String,Object> inputData = request.getParam();
        UserInfo.getUserInfo().resetSiteWhere();
        UserInfo.getUserInfo().addSiteWhere(StringUtil.getText(inputData.get("qrylang")));
    }
    /**
     * <pre>
     *  changePrivTpPriv
     *  권한별 Site조회범위 유형에 따른 subsql을 세션에 넣는다
     * </pre>
     * @param request
     * @param response
     */
    @RequestMapping("changePrivTpPriv.*")
    public void changePrivTpPriv(BqsRequest request, BqsResponse response) throws Exception {
        Map<String,Object> inputData = request.getParam();
        UserInfo.getUserInfo().resetPrivWhere();
        UserInfo.getUserInfo().addPrivWhere(StringUtil.getText(inputData.get("qrylang")));
    }
}