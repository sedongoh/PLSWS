package com.bqs.sys.usermgmt.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.bqs.sys.usermgmt.service.UserService;

import idr.basis.data.GridData;
import idr.common.excel.service.ExcelService;
import idr.common.utils.RequestUtil;
import idr.extend.config.Constants;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : UserController
 * Description : User registration / modification / deletion of controller Class
 * Author : Jason PARK
 * Created Date : 2013-12-20
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 * @author Jason
 * @version 1.0
 */
@Controller
@RequestMapping("/sys/userMgmt/user/*")
public class UserController {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(UserController.class);

	@Autowired
	private UserService service;

	@Autowired
    private ExcelService service1;

	/**
	 * <pre>
	 *  Organization List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveOrgDrop.*")
	public void retrieveOrgDrop(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		List<Map<String, Object>> orgDrop = service.retrieveOrgDrop(map);
		response.setList("ds_OrgDrop", orgDrop );

	}

	/**
	 * <pre>
	 *  User List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveUserList.*")
	public void retrieveUserList(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		map.put("sysCd", Constants.sysCd);
		List<Map<String, Object>> userList = service.retrieveUserList(map);
		response.setList("ds_UserList", userList);

	}

	/**
	 * <pre>
	 * User Save
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveUser.*")
	public void saveUser(BqsRequest request, BqsResponse response) {
		GridData<HashMap> userList= request.getGridData("ds_UserList", HashMap.class);
		service.saveUser(userList);
	}

	/**
	 * <pre>
	 *  User List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveUserListFromAddr.*")
	public void retrieveUserListFromAddr(BqsRequest request, BqsResponse response) {

		Map<String, Object> map = RequestUtil.getParam(request, WebContext.getRequest());
		map.put("sysCd", Constants.sysCd);
		List<Map<String, Object>> userList = service.retrieveUserListFromAddr(map);
		response.setList("ds_UserList", userList);

	}

	/**
	 * Excel Template Download
	 *
	 * @param request
	 * @return response
	 */
	@RequestMapping("exportCommExcelUserMgmt.*")
	public void exportCommExcel(BqsRequest request, BqsResponse response) throws Exception{

    	Map<String, Object> mapperData = RequestUtil.getParam(request, WebContext.getRequest());
    	List<Map<String,String>> paramList	= request.getMapList("excelData");
    	List<Map<String, Object>> excelData = new ArrayList<Map<String, Object>>();

    	for ( int i = 0; i < paramList.size(); i++ ) {
    		Map <String, Object> map = new HashMap<String, Object>();
    		map.putAll(paramList.get(i));
    		excelData.add(map);
    	}

    	// 서버에 엑셀 파일이 생기는 경로는 dispatcher-import.xml 내의 excel file policy 참조
    	mapperData.put("policy", "excel");   // file ploicy 를 excel 로 맞춘다.

    	 mapperData = service1.makeExcelFile(mapperData, excelData);

    	 mapperData.put("filePath", mapperData.get("filePath").toString().substring( mapperData.get("filePath").toString().indexOf(mapperData.get("policy").toString()) ));
    	 service.exportExcel(mapperData) ;
		response.setMap("downResult", mapperData);
    }
	/**
	 * <pre>
	 *  자동권한생성을 위한 프로시저 호출
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("spHrConv.*")
	public void spHrConv(BqsRequest request, BqsResponse response) {
	    service.spHrConv();
	}
}
