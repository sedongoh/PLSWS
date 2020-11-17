package idr.common.post.controller;

import java.util.List;
import java.util.Map;
import java.util.Properties;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.login.service.LoginService;
import idr.common.post.service.PostService;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;

/**
 * @author
 * Post 처리를 위한 콘트롤러
 *
 */
@Controller
@RequestMapping("/sy/common/post/*")
public class PostController {
    /**
     * 로그처리를 위한 logger
     */
    private static final Logger logger = LoggerFactory.getLogger(LoginService.class);

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

    @Autowired
    private PostService service;

    /**
     * <PRE>
     *  전보희망지원서 List
     * </PRE>
     * @param request
     * @param response
     */
    @RequestMapping("retrievePostList.*")
    public void retrievePostList(BqsRequest request, BqsResponse response){
        Map<String, Object> requestMap = request.getParam();

        List<Map<String, Object>> returnData = service.retrievePostList(requestMap);

        response.setList("output1", returnData);
    }

}
