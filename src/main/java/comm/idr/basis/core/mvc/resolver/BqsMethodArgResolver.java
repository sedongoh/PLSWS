package idr.basis.core.mvc.resolver;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.core.MethodParameter;
import org.springframework.web.bind.support.WebDataBinderFactory;
import org.springframework.web.context.request.NativeWebRequest;
import org.springframework.web.method.support.HandlerMethodArgumentResolver;
import org.springframework.web.method.support.ModelAndViewContainer;

import idr.basis.core.CoreChnls;
import idr.basis.core.dataset.converter.DSConverter;
import idr.basis.core.dataset.io.DSReader;
import idr.basis.core.mvc.BqsDSAccessor;
import idr.basis.core.mvc.adaptor.BqsRequestAdapter;
import idr.basis.core.mvc.adaptor.BqsRequestIF;
import idr.basis.core.mvc.adaptor.BqsResponseAdapter;
import idr.basis.core.mvc.adaptor.BqsResponseIF;
import idr.basis.core.mvc.context.BqsRequestContextHolder;

public abstract class BqsMethodArgResolver implements HandlerMethodArgumentResolver {
	protected static final Logger logger = LoggerFactory.getLogger(BqsMethodArgResolver.class);
	protected DSConverter dataSetConverter;

	public boolean supportsParameter(MethodParameter methodParameter) {
		if (BqsRequestContextHolder.get().getBqsChnlType() == this.getChnlType()) {
			if (BqsRequestAdapter.class.isAssignableFrom(methodParameter.getParameterType())) {
				return true;
			}

			if (BqsRequestIF.class.isAssignableFrom(methodParameter.getParameterType())) {
				return true;
			}

			if (BqsResponseAdapter.class.isAssignableFrom(methodParameter.getParameterType())) {
				return true;
			}

			if (BqsResponseIF.class.isAssignableFrom(methodParameter.getParameterType())) {
				return true;
			}
		}

		return false;
	}

	public Object resolveArgument(MethodParameter methodParameter, ModelAndViewContainer mavContainer,
			NativeWebRequest webRequest, WebDataBinderFactory binderFactory) throws Exception {
		if (BqsRequestContextHolder.get().getBqsChnlType() == this.getChnlType()) {
			if (BqsRequestAdapter.class.isAssignableFrom(methodParameter.getParameterType())) {
				return BeanUtils.instantiateClass(methodParameter.getParameterType().getConstructor(BqsRequestIF.class),
						new Object[]{this.buildBqsRequest(methodParameter, webRequest)});
			}

			if (BqsRequestIF.class.isAssignableFrom(methodParameter.getParameterType())) {
				return this.buildBqsRequest(methodParameter, webRequest);
			}

			if (BqsResponseAdapter.class.isAssignableFrom(methodParameter.getParameterType())) {
				return BeanUtils.instantiateClass(
						methodParameter.getParameterType().getConstructor(BqsResponseIF.class),
						new Object[]{this.buildBqsResponse(webRequest)});
			}

			if (BqsResponseIF.class.isAssignableFrom(methodParameter.getParameterType())) {
				return this.buildBqsResponse(webRequest);
			}
		}

		return new Object();
	}

	protected Object buildBqsResponse(NativeWebRequest webRequest) {
		BqsResponseIF bqsResponse = this.getBqsResponse(webRequest);
		((BqsDSAccessor) bqsResponse).setDSConverter(this.dataSetConverter);
		BqsRequestContextHolder.get().setDSAccessor((BqsDSAccessor) bqsResponse);
		if (logger.isDebugEnabled()) {
			logger.trace("[IDR] 파라미터 변환 작업을 수행합니다. : ChnlType={}, Class={}",
					new Object[]{this.getChnlType(), this.getClass()});
		}

		return bqsResponse;
	}

	protected Object buildBqsRequest(MethodParameter methodParameter, NativeWebRequest webRequest) {
		if (logger.isDebugEnabled()) {
			logger.trace("[IDR] 파라미터 변환 작업을 수행합니다. : ChnlType={}, Class={}",
					new Object[]{this.getChnlType(), this.getClass()});
		}

		return this.getBqsRequest(webRequest);
	}

	protected abstract CoreChnls getChnlType();

	protected abstract BqsRequestIF getBqsRequest(NativeWebRequest var1);

	protected abstract BqsResponseIF getBqsResponse(NativeWebRequest var1);

	protected DSReader getDSReader(NativeWebRequest webRequest) {
		return BqsRequestContextHolder.get().getDSReader();
	}

	public void setDSConverter(DSConverter dataSetConverter) {
		this.dataSetConverter = dataSetConverter;
	}
}