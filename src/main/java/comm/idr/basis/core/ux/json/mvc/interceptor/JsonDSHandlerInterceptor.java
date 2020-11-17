package idr.basis.core.ux.json.mvc.interceptor;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.springframework.util.StringUtils;

import idr.basis.core.CoreChnls;
import idr.basis.core.dataset.io.DSReader;
import idr.basis.core.dataset.io.DSWriter;
import idr.basis.core.mvc.BqsDSAccessor;
import idr.basis.core.mvc.interceptor.BqsDSHandlerInterceptor;
import idr.basis.core.ux.json.dataset.JsonDSReader;
import idr.basis.core.ux.json.dataset.JsonDSWriter;

/**
 *
 * @author IDR
 *
 */
public class JsonDSHandlerInterceptor extends BqsDSHandlerInterceptor {

	protected CoreChnls getChnlType() {
		return CoreChnls.JSON;
	}

	protected DSReader getDSReader(HttpServletRequest request, HttpServletResponse response) {
		return new JsonDSReader(request);
	}

	protected DSWriter getDSWriter(HttpServletRequest request, HttpServletResponse response, BqsDSAccessor accessor) {
		return new JsonDSWriter(response, accessor);
	}

	protected boolean checkBqsRequest(HttpServletRequest request) {
		String contentType = request.getHeader("Content-Type");
		String accept = request.getHeader("Accept");

		if ((StringUtils.hasText(contentType) && contentType.indexOf("application/json+core") != -1)
				|| (StringUtils.hasText(accept) && accept.indexOf("application/json+core") != -1)) {
			return true;
		} else {
			return false;
		}
	}
}
