package idr.basis.core.mvc.resolver;

import java.util.List;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.support.MessageSourceAccessor;
import org.springframework.core.Ordered;
import org.springframework.http.HttpStatus;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.servlet.HandlerExceptionResolver;
import org.springframework.web.servlet.ModelAndView;

import idr.basis.core.exception.CoreBizException;
import idr.basis.core.mvc.BqsDSAccessor;
import idr.basis.core.mvc.BqsExceptionMessageWriter;
import idr.basis.core.mvc.context.BqsRequestContextHolder;
import idr.basis.core.mvc.handler.BqsExceptionTraceHandler;
import idr.basis.core.mvc.view.BqsView;

/**
 *
 * 시스템에서 발생한 예외를 통합하여 처리한다.
 *
 * @author IDR
 *
 */
public class BqsExceptionViewResolver implements HandlerExceptionResolver , Ordered {

    private static final Logger logger = LoggerFactory.getLogger(BqsExceptionViewResolver.class);

    @Autowired(required = false)
    private MessageSourceAccessor messageSourceAccessor;

    @Autowired(required = false)
    private BqsExceptionTraceHandler traceHandler;

    private List<BqsExceptionMessageWriter> exceptionMessageWriters;

    private BqsExceptionMessageWriter defaultExceptionMessageWriter = new BqsExceptionMessageWriter() {

        public String buildExceptionMessage(MessageSourceAccessor messageSourceAccessor, Exception exception){
            String code = "";
            String defaultMessage = "";
            Object[] arguments = null;
            String message = exception.getMessage();

            if(exception instanceof CoreBizException){
                code = ((CoreBizException)exception).getCode();
                defaultMessage = ((CoreBizException)exception).getDefaultMessage();
                arguments = ((CoreBizException)exception).getArgs();
            }

            if(messageSourceAccessor != null){
                try{
                    message = messageSourceAccessor.getMessage(code, arguments);
                }catch(Exception mex){
                    message = defaultMessage;
                }

                if(!StringUtils.hasText(message)){
                    message = exception.toString();
                }
            }

            return message;
        }

        public boolean accept(Exception exception){
            return true;
        }
    };

    private HttpStatus exceptionStatusCode = HttpStatus.METHOD_FAILURE;

    private int order = Integer.MAX_VALUE - 1000;

    public ModelAndView resolveException(HttpServletRequest request, HttpServletResponse response, Object handler,
            Exception ex){

        if(logger.isDebugEnabled()){
            logger.debug(ex.getMessage());
            ex.getMessage();
        }

        if(ex.getClass().isAnnotationPresent(ResponseStatus.class)){
            response.setStatus(ex.getClass().getAnnotation(ResponseStatus.class).value().value());
        }else{
            response.setStatus(exceptionStatusCode.value());
        }

        BqsDSAccessor bqsDSAccesor = BqsRequestContextHolder.get().getDSAccessor();

        if(!BqsRequestContextHolder.get().isBqsRequest()){
            return null;
        }

        bqsDSAccesor.setExceptionMessage(buildExceptionMessage(messageSourceAccessor, ex));

        BqsRequestContextHolder.get().getDSWriter().setDSAccessor(bqsDSAccesor);

        /*
         * 예외를 이용한 후처리 (ex. 이력처리등..)
         */
        if(traceHandler != null){
            traceHandler.handler(request, response, ex);
        }

        return new ModelAndView(new BqsView());
    }

    /**
     *
     * 발생한 예외에 대한 적절한 예외 메세지를 생성하여 반환한다.
     *
     * @param ex
     * @return
     */
    private String buildExceptionMessage(MessageSourceAccessor messageSourceAccessor, Exception ex){
        BqsExceptionMessageWriter exceptionWriter = defaultExceptionMessageWriter;

        if(exceptionMessageWriters != null){
            for(BqsExceptionMessageWriter w : exceptionMessageWriters){
                if(w.accept(ex)){
                    exceptionWriter = w;
                    break;
                }
            }
        }

        String exceptionMessage = exceptionWriter.buildExceptionMessage(messageSourceAccessor, ex);

        logger.debug(exceptionMessage);
        return exceptionMessage;
    }

    public int getOrder(){
        return order;
    }

    public void setOrder(int order){
        this.order = order;
    }

    public void setExceptionStatusCode(HttpStatus exceptionStatusCode){
        this.exceptionStatusCode = exceptionStatusCode;
    }

    public void setExceptionMessageWriters(List<BqsExceptionMessageWriter> exceptionMessageWriters){
        this.exceptionMessageWriters = exceptionMessageWriters;
    }

    public void setDefaultExceptionMessageWriter(BqsExceptionMessageWriter defaultExceptionMessageWriter){
        this.defaultExceptionMessageWriter = defaultExceptionMessageWriter;
    }
}
