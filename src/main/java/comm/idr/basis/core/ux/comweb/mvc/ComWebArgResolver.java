package idr.basis.core.ux.comweb.mvc;

import org.springframework.web.context.request.NativeWebRequest;

import idr.basis.core.CoreChnls;
import idr.basis.core.mvc.adaptor.BqsRequestIF;
import idr.basis.core.mvc.adaptor.BqsResponseIF;
import idr.basis.core.mvc.resolver.BqsWebArgResolver;
import idr.basis.core.ux.comweb.dataset.ComWebDSReader;

/**
 *
 * @author IDR
 *
 */
public class ComWebArgResolver extends BqsWebArgResolver {

    
    protected CoreChnls getChnlType(){
        return CoreChnls.COMWEB;
    }

    
    protected BqsRequestIF getBqsRequest(NativeWebRequest webRequest){
        return new ComWebRequest((ComWebDSReader)getDSReader(webRequest));
    }

    
    protected BqsResponseIF getBqsResponse(NativeWebRequest webRequest){
        return new ComWebResponse();
    }
}
