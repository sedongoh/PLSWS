package idr.common.locale.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.basis.data.GridData;
import idr.common.locale.domain.LoclInfo;
import idr.common.locale.service.LocaleService;
import idr.common.utils.RequestUtil;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.iam.UserInfo;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : LocaleController
 * Description : Locale 관련 컨트롤러
 * Author : Jun.
 * Created Date : 2012.04.17
 * History :
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 * 2012.04.12    Jun.    최초  작성1
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */

@Controller
@RequestMapping("/locale/*")
public class LocaleController {

	/**
	 * <pre>
	 *  changeLocale
	 * </pre>
	 * @param request
	 * @param response
	 */
	/**
	 * Service 클래스 이용하기위한 변수
	 */
	@Autowired
	private LocaleService service;

	@RequestMapping("changeLocale.*")
    public void changeLocaleSession(BqsRequest request, BqsResponse response) throws Exception {

		Map<String,Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
        GridData<LoclInfo> mData = request.getGridData("input1", LoclInfo.class);

		UserInfo.getUserInfo().setLoclCd(inputData.get("localeCd").toString());
		service.updateUserLocl(mData);
    }
}
