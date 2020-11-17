package idr.common.favorites.controller;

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
import idr.common.favorites.service.FavoritesService;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;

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
@RequestMapping("/favorites/*")
public class FavoritesController {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(FavoritesController.class);

	@Autowired
	private FavoritesService service;                // service class

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

	/**
	 * <pre>
	 * Additional Position Save
	 * </pre>
	 * @param request
	 * @param response
	 */
	@RequestMapping("saveFavorites.*")
	public void saveFavorites(BqsRequest request, BqsResponse response) {
		GridData<HashMap> favoritesList= request.getGridData("ds_Favorites", HashMap.class);
		service.saveFavorites(favoritesList);
	}
}
