package idr.common.code.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.code.CodeData;
import idr.common.code.service.CodeService;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.iam.UserInfo;
import idr.extend.util.DateUtil;
import idr.extend.util.ObjUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : CodeController
 * Description : 공통코드 처리를 위한 controller 클래스 1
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
@RequestMapping("/code/*")
public class CodeController {

	@Autowired
	private CodeService service;

	@Autowired
	private CodeData codeData;

	/**
	 * <pre>
	 *  공통콤보리스트 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveCommCdComboList.*")
	public void retrieveCommCdComboList(BqsRequest request, BqsResponse response) {

		Map<String, Object> data = RequestUtil.getParam(request, WebContext.getRequest());
		// data.put("userId", UserInfo.getUserId());
		// data.put("today", DateUtil.getCurrentDateString());

		List<Map<String, Object>> mData;
		if (ObjUtil.isNull(data.get("highLevelGroup"))) {
			mData = codeData.codeList(data.get("queryCommGrpCd").toString());
		} else {
			data.put("commGrpCd", data.get("queryCommGrpCd"));
			mData = service.codeValueList(data);
		}

		List<Map<String, Object>> mData2 = service.retrieveCodeList(data);

		response.setMapList("output1", mData);
		response.setMapList("output2", mData2);
	}

	/**
	 * <pre>
	 *  공통 코드 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveCommCdList.*")
	public void retrieveCommCdList(BqsRequest request, BqsResponse response) {
		Map<String, Object> data = RequestUtil.getParam(request, WebContext.getRequest());
		data.put("userId", UserInfo.getUserId());
		data.put("today", DateUtil.getCurrentDateString());
		List<Map<String, Object>> mData = service.retrieveCodeList(data);
		response.setMapList("output1", mData);
	}

	/**
	 * <pre>
	 *  공통 코드 조회
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveSingleCommCd.*")
	public void retrieveSingleCommCd(BqsRequest request, BqsResponse response) {
		Map<String, Object> data = RequestUtil.getParam(request, WebContext.getRequest());
		data.put("userId", UserInfo.getUserId());
		data.put("today", DateUtil.getCurrentDateString());
		List<Map<String, Object>> mData = service.retrieveCodeList(data);
		response.setMapList("output1", mData);
	}
}