package idr.basis.core.mvc.view;

import java.util.Map;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.servlet.view.AbstractView;

import idr.basis.core.dataset.io.DSWriter;
import idr.basis.core.mvc.context.BqsRequestContextHolder;

/**
*
* 요청 처리중 생성된 데이터를 클라이언트로 전송한다.
*
* @author IDR
*
*/
public class BqsView extends AbstractView {

    private static final Logger logger = LoggerFactory.getLogger(BqsView.class);

    /*
     * (non-Javadoc)
     * @see org.springframework.web.servlet.view.AbstractView#renderMergedOutputModel(java.util.Map, javax.servlet.http.HttpServletRequest, javax.servlet.http.HttpServletResponse)
     */
    protected void renderMergedOutputModel(Map<String, Object> model, HttpServletRequest request,
            HttpServletResponse response) throws Exception{

        if(logger.isDebugEnabled()){
            logger.trace("[IDR] {} 응답 데이터 렌더링 작업을 수행합니다.", new Object[] { BqsRequestContextHolder.get()
                    .getBqsChnlType() });
        }

        if(!response.isCommitted()){
            DSWriter writer = BqsRequestContextHolder.get().getDSWriter();

            if(writer != null){
                writer.write();
            }
        }
    }

}
