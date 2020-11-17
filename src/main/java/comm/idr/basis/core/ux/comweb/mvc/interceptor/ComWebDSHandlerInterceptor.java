package idr.basis.core.ux.comweb.mvc.interceptor;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.springframework.util.StringUtils;
import org.springframework.web.servlet.ModelAndView;

import idr.basis.core.CoreChnls;
import idr.basis.core.dataset.io.DSReader;
import idr.basis.core.dataset.io.DSWriter;
import idr.basis.core.mvc.BqsDSAccessor;
import idr.basis.core.mvc.context.BqsRequestContextHolder;
import idr.basis.core.mvc.interceptor.BqsDSHandlerInterceptor;
import idr.basis.core.ux.comweb.dataset.ComWebDSReader;
import idr.basis.core.ux.comweb.dataset.ComWebDSWriter;

/**
 *
 * @author IDR
 *
 */
public class ComWebDSHandlerInterceptor extends BqsDSHandlerInterceptor {

    
    public void postHandle(HttpServletRequest request, HttpServletResponse response, Object handler,
            ModelAndView modelAndView) throws Exception{
        if(BqsRequestContextHolder.get().getBqsChnlType() == getChnlType()){
            ModelAndView comweb = getDSAccessor(request).getModelAndView();

            modelAndView.setViewName(comweb.getViewName());
            modelAndView.addAllObjects(comweb.getModelMap());

            if(getDSAccessor(request).isFileProcessing()){
                super.postHandle(request, response, handler, modelAndView);
            }
        }
    }

    
    protected CoreChnls getChnlType(){
        return CoreChnls.COMWEB;
    }

    
    protected DSReader getDSReader(HttpServletRequest request, HttpServletResponse response){
        return new ComWebDSReader(request, getFileOperator());
    }

    /**
     * 스트리밍 채널로 사용
     */
    
    protected DSWriter getDSWriter(HttpServletRequest request, HttpServletResponse response,
            BqsDSAccessor accessor){
        return new ComWebDSWriter(request, response, getFileOperator(), accessor);
    }

    /**
     * 
     */
    
    protected boolean checkBqsRequest(HttpServletRequest request){
        String contentType = request.getHeader("Content-Type");
        String accept = request.getHeader("Accept");
        String agent = request.getHeader("User-Agent");

        if(agent != null && (agent.indexOf("XPLATFORM") != -1)){
            return false;
        } else if ((StringUtils.hasText(contentType) && contentType.indexOf("application/json+core") != -1)
                || (StringUtils.hasText(accept) && accept.indexOf("application/json+core") != -1)) {
            return false;
        }
        return true;
    }
}
