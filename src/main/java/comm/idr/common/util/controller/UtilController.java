package idr.common.util.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.util.service.UtilService;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : Util
 * Description : Util 처리를 위한 controller 클래스
 * Author : 배태일
 * Created Date :
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
@Controller
@RequestMapping("/util/*")
public class UtilController {

	@Autowired
	private UtilService service;

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

    /**
     * <PRE>
     * DB 조회를 통해 특정 쿼리를 조회
     * </PRE>
     * @author
     */
    @RequestMapping("retrieveSimpleData.*")
    public void retrieveSimpleData(BqsRequest request, BqsResponse response) {
        Map<String, Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
        response.setMapList("output", service.retrieveSimpleData(inputData));
    }

    /**
     * <PRE>
     * DB 조회를 통해 특정 값을 조회
     * </PRE>
     * @author
     */
    @RequestMapping("retrieveSingleData.*")
    public void retrieveSingleData(BqsRequest request, BqsResponse response) {
        Map<String, Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
        response.addParam("fv_GvSingleData", service.retrieveSingleData(inputData));
    }

    /**
     * <PRE>
     * DB 조회를 통해 특정 값을 조회
     * </PRE>
     * @author
     */
    @RequestMapping("retrieveSequenceData.*")
    public void retrieveSequenceData(BqsRequest request, BqsResponse response) {
        Map<String, Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
        List<Map<String, Object>> ds_Sequence = service.retrieveSequenceData(inputData);
		response.setList("ds_Sequence", ds_Sequence);
    }
    /**
     * <PRE>
     * xml 환경 파일로부터 특정 값을 조회
     * </PRE>
     * @author
     */
    @RequestMapping("retrieveConfData.*")
    public void retrieveConfData(BqsRequest request, BqsResponse response) {
        Map<String, Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
        String confId = StringUtil.getText(inputData.get("confId"));
        String strStr = StringUtil.getText(appProperties.getProperty(confId));
        if(strStr.equals("")) strStr = StringUtil.getText(inputData.get("default"));
        List<Map<String, Object>> mData = new ArrayList<Map<String, Object>>();
        HashMap<String, Object> hashMap = new HashMap<String, Object>();
        hashMap.put("strStr", strStr);
        mData.add(hashMap);
        response.setList("output", mData);
    }

    /**
     * <PRE>
     * 우편번호 팝업 조회
     * </PRE>
     * @author
     */
    @RequestMapping("retrieveZpcdListPopup.*")
    public void retrieveZpcdListPopup(BqsRequest request, BqsResponse response) {
        Map<String, Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
        response.setMapList("output", service.retrieveZpcdListPopup(inputData));
    }

    /**
     * <PRE>
     * DB 조회를 통해 시퀀스 값을 조회(일자포함 순번)
     * </PRE>
     * @author
     */
    @RequestMapping("retrieveScSeq.*")
    public void retrieveScSeq(BqsRequest request, BqsResponse response) {
        Map<String, Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
        List<Map<String, Object>> ds_Sequence = service.retrieveScSeq(inputData);
		response.setList("ds_Sequence", ds_Sequence);
    }
}
