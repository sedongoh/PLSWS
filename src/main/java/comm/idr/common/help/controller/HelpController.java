package idr.common.help.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.help.service.HelpService;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통
 * 프로그램 : HelpController
 * 설 명 : 시스템 관리 도움말
 * 작 성 자 :
 * 작성일자 :
 * 수정이력
 * --------------------------------------------------------------
 * 수정일                          이 름          사유
 * --------------------------------------------------------------
 * 2013-03-09
 *
 * --------------------------------------------------------------
 * </pre>
 * @version 1.0
 *
 */
@Controller
@RequestMapping("/sy/common/help/*")
public class HelpController {

    @Autowired
    private HelpService helpService;

    /**
     * <PRE>
     * 도움말 변환
     *  (zip 파일로 저장)
     *  1. zip 압축 해재
     *  2. UTF-8 변환
     *  3. 페이징 정보 변경
     * </PRE>
     */
    @RequestMapping("convertHelpFile.*")
    public void convertHelpFile(BqsRequest request, BqsResponse response){
        Map<String, Object> data = request.getParam();
        helpService.convertHelpFile(data);
    }
}
