package idr.basis.core.ux.comweb.mvc.converter;

import java.io.IOException;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.springframework.http.HttpOutputMessage;
import org.springframework.http.MediaType;
import org.springframework.http.converter.FormHttpMessageConverter;
import org.springframework.http.converter.HttpMessageNotWritableException;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.servlet.ModelAndView;

import idr.basis.core.CoreChnls;
import idr.basis.core.dataset.io.DSReader;
import idr.basis.core.dataset.io.DSWriter;
import idr.basis.core.mvc.BqsDSAccessor;
import idr.basis.core.mvc.adaptor.BqsRequestIF;
import idr.basis.core.mvc.adaptor.BqsResponseIF;
import idr.basis.core.mvc.converter.BqsHttpMessageConverter;
import idr.basis.core.ux.comweb.dataset.ComWebDSReader;
import idr.basis.core.ux.comweb.mvc.ComWebRequest;
import idr.basis.core.ux.comweb.mvc.ComWebResponse;

/**
 *
 * @author IDR
 *
 */
public class ComWebHttpMessageConverter extends BqsHttpMessageConverter {

    private FormHttpMessageConverter converter = new FormHttpMessageConverter();

    
    public void write(Object accessor, MediaType contentType, HttpOutputMessage outputMessage) throws IOException,
            HttpMessageNotWritableException{
        ModelAndView modelAndView = ((BqsDSAccessor)accessor).getModelAndView();

        MultiValueMap<String, Object> multiValueMap = new LinkedMultiValueMap<String, Object>(
                (Map)modelAndView.getModelMap());

        converter.write(multiValueMap, contentType, outputMessage);
    }

    
    protected CoreChnls getChnlType(){
        return CoreChnls.COMWEB;
    }

    
    public List<MediaType> getSupportedMediaTypes(){
        return converter.getSupportedMediaTypes();
    }

    
    protected BqsRequestIF getBqsRequest(DSReader reader){
        return new ComWebRequest((ComWebDSReader)reader);
    }

    
    protected BqsResponseIF getBqsResponse(){
        return new ComWebResponse();
    }

    
    protected DSReader getDSReader(HttpServletRequest request){
        return new ComWebDSReader(request, null);
    }

    
    protected DSWriter getDSWriter(HttpServletRequest request, HttpServletResponse response,
            BqsDSAccessor accessor){
        return null;
    }

}
