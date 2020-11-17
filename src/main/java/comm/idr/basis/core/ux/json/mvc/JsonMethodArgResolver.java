package idr.basis.core.ux.json.mvc;

import org.springframework.web.context.request.NativeWebRequest;

import idr.basis.core.CoreChnls;
import idr.basis.core.mvc.adaptor.BqsRequestIF;
import idr.basis.core.mvc.adaptor.BqsResponseIF;
import idr.basis.core.mvc.resolver.BqsMethodArgResolver;
import idr.basis.core.ux.json.dataset.JsonDSReader;

public class JsonMethodArgResolver extends BqsMethodArgResolver {
	protected BqsRequestIF getBqsRequest(NativeWebRequest webRequest) {
		return new JsonRequest((JsonDSReader) this.getDSReader(webRequest));
	}

	protected BqsResponseIF getBqsResponse(NativeWebRequest webRequest) {
		return new JsonResponse();
	}

	protected CoreChnls getChnlType() {
		return CoreChnls.JSON;
	}
}