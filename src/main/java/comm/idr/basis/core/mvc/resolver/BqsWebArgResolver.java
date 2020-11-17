package idr.basis.core.mvc.resolver;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.core.MethodParameter;
import org.springframework.web.bind.support.WebArgumentResolver;
import org.springframework.web.context.request.NativeWebRequest;

import idr.basis.core.CoreChnls;
import idr.basis.core.dataset.converter.DSConverter;
import idr.basis.core.dataset.io.DSReader;
import idr.basis.core.mvc.BqsDSAccessor;
import idr.basis.core.mvc.adaptor.BqsRequestAdapter;
import idr.basis.core.mvc.adaptor.BqsRequestIF;
import idr.basis.core.mvc.adaptor.BqsResponseAdapter;
import idr.basis.core.mvc.adaptor.BqsResponseIF;
import idr.basis.core.mvc.context.BqsRequestContextHolder;

public abstract class BqsWebArgResolver implements WebArgumentResolver {

    protected static final Logger logger = LoggerFactory.getLogger(BqsWebArgResolver.class);

    protected DSConverter dataSetConverter;

    public Object resolveArgument(MethodParameter methodParameter, NativeWebRequest webRequest) throws Exception{
        if(BqsRequestContextHolder.get().getBqsChnlType() == getChnlType()){
            if(BqsRequestAdapter.class.isAssignableFrom(methodParameter.getParameterType())){
                return BeanUtils.instantiateClass(
                        methodParameter.getParameterType().getConstructor(new Class[] { BqsRequestIF.class }),
                        new Object[] { buildBqsRequest(methodParameter, webRequest) });
            }

            if(BqsRequestIF.class.isAssignableFrom(methodParameter.getParameterType())){
                return buildBqsRequest(methodParameter, webRequest);
            }

            if(BqsResponseAdapter.class.isAssignableFrom(methodParameter.getParameterType())){
                return BeanUtils.instantiateClass(
                        methodParameter.getParameterType().getConstructor(new Class[] { BqsResponseIF.class }),
                        new Object[] { buildBqsResponse(webRequest) });
            }

            if(BqsResponseIF.class.isAssignableFrom(methodParameter.getParameterType())){
                return buildBqsResponse(webRequest);
            }

        }

        return UNRESOLVED;
    }

    protected Object buildBqsResponse(NativeWebRequest webRequest){
        BqsResponseIF bqsResponse = getBqsResponse(webRequest);

        ((BqsDSAccessor)bqsResponse).setDSConverter(this.dataSetConverter);

        BqsRequestContextHolder.get().setDSAccessor((BqsDSAccessor)bqsResponse);

        if(logger.isDebugEnabled()){
            logger.trace("[IDR] 파라미터 변환 작업을 수행합니다. : ChnlType={}, Class={}", new Object[] { getChnlType(), getClass() });
        }

        return bqsResponse;
    }

    protected Object buildBqsRequest(MethodParameter methodParameter, NativeWebRequest webRequest){
        if(logger.isDebugEnabled()){
            logger.trace("[IDR] 파라미터 변환 작업을 수행합니다. : ChnlType={}, Class={}", new Object[] { getChnlType(), getClass() });
        }
        return getBqsRequest(webRequest);
    }

    protected abstract CoreChnls getChnlType();

    protected abstract BqsRequestIF getBqsRequest(NativeWebRequest paramNativeWebRequest);

    protected abstract BqsResponseIF getBqsResponse(NativeWebRequest paramNativeWebRequest);

    protected DSReader getDSReader(NativeWebRequest webRequest){
        return BqsRequestContextHolder.get().getDSReader();
    }

    public void setDSConverter(DSConverter dataSetConverter){
        this.dataSetConverter = dataSetConverter;
    }

}