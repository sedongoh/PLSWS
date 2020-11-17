/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통
 * 프로그램 : SYA0102
 * 설 명 : 메세지 관리를 위한 controller 클래스
 * 작 성 자 :
 * 작성일자 :
 * 수정이력
 * --------------------------------------------------------------
 * 수정일                          이 름          사유
 * --------------------------------------------------------------
 *
 * --------------------------------------------------------------
 * </pre>
 *
 * @version 1.0
 */
package idr.common.seed.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.seed.service.SeedService;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;

@Controller
@RequestMapping("/sy/common/seed/*")
public class SeedController {

    @Autowired
    private SeedService service;

    @RequestMapping("rfcToseed.*")
    public void rfcToseed(BqsRequest request, BqsResponse response) throws Exception{
        Map<String, Object> requestMap = request.getParam();

        List<Map<String, Object>> returnData = service.rfcToseed(requestMap);
        response.setList("output1", returnData);
    }
}
