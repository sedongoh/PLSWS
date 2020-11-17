package idr.extend.iam.filter;

import javax.servlet.http.HttpServletResponseWrapper;
//import org.springframework.mock.web.MockHttpServletResponse;

public class AutoLoginServletResponse extends HttpServletResponseWrapper {
	public AutoLoginServletResponse() {
		super(null);
//		super(new MockHttpServletResponse());
	}
}