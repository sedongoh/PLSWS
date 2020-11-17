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
package idr.common.openapi.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.openapi.service.CONTRACTNOSchService;

@Controller
@RequestMapping("/sy/common/openapi/*")
public class CONTRACTNOcontroller {

    @Autowired
    private CONTRACTNOSchService service;

//    /* 조회*/
//    @RequestMapping("retrieveContractNo.*")
//    public void retrieveAcquire(BqsRequest request, BqsResponse response){
//        Map<String, Object> requestMap = request.getParam();
//
//        List<Map<String, Object>> returnData = service.retrieveAcquire(requestMap);
//
//        response.setList("output1", returnData);
//    }
}
