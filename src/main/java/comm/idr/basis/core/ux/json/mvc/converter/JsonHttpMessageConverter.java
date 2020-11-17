package idr.basis.core.ux.json.mvc.converter;

import java.util.Arrays;
import java.util.List;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.springframework.http.MediaType;

import idr.basis.core.CoreChnls;
import idr.basis.core.dataset.io.DSReader;
import idr.basis.core.dataset.io.DSWriter;
import idr.basis.core.mvc.BqsDSAccessor;
import idr.basis.core.mvc.adaptor.BqsRequestIF;
import idr.basis.core.mvc.adaptor.BqsResponseIF;
import idr.basis.core.mvc.converter.BqsHttpMessageConverter;
import idr.basis.core.ux.json.dataset.JsonDSReader;
import idr.basis.core.ux.json.dataset.JsonDSWriter;
import idr.basis.core.ux.json.mvc.JsonRequest;
import idr.basis.core.ux.json.mvc.JsonResponse;

/**
 *
 * @author IDR
 *
 */
public class JsonHttpMessageConverter extends BqsHttpMessageConverter {

	private List<MediaType> mediaTypes = Arrays.asList(new MediaType("application", "json+core"));

	public List<MediaType> getSupportedMediaTypes() {
		return mediaTypes;
	}

	
	protected CoreChnls getChnlType() {
		return CoreChnls.JSON;
	}

	
	protected BqsRequestIF getBqsRequest(DSReader reader) {
		return new JsonRequest((JsonDSReader) reader);
	}

	
	protected BqsResponseIF getBqsResponse() {
		return new JsonResponse();
	}

	
	protected DSReader getDSReader(HttpServletRequest request) {
		return new JsonDSReader(request);
	}

	
	protected DSWriter getDSWriter(HttpServletRequest request, HttpServletResponse response, BqsDSAccessor accessor) {
		return new JsonDSWriter(response, accessor);
	}
}
