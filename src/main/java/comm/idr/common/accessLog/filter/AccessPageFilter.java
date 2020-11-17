package idr.common.accessLog.filter;

import java.io.IOException;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.FilterConfig;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.http.HttpServletRequest;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import idr.common.accessLog.service.AccessPageService;
import idr.extend.iam.UserInfo;
import idr.extend.util.StringUtil;

@Service("accessPageFilter")
public class AccessPageFilter implements Filter {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(AccessPageFilter.class);

	@Autowired
	private AccessPageService accessPageService ;
	
	
	public void destroy() {
		// 저장되지 않은 나머지 로그들을 DB로 저장함.
		accessPageService.runSaveAccessTable();
	}

	
	public void doFilter(ServletRequest request, ServletResponse response,
			FilterChain filterChain) throws IOException, ServletException {
		HttpServletRequest req = ((HttpServletRequest)request);
		try{
			String uri = req.getRequestURI(); 
			String queryStr = req.getQueryString();
			Map<String, Object> accessTable = new HashMap<String, Object>();
			HashMap etcInfo = UserInfo.getUserInfo().getEtcInfo();
			String menuArr = ((String)etcInfo.get("JSONMenuAuth_en_US"));

			accessTable.put("userId", UserInfo.getUserId());
			accessTable.put("uri", uri);
			accessTable.put("queryStr", StringUtil.getText(queryStr));
			accessTable.put("accessDt", new Date(System.currentTimeMillis()));
			accessTable.put("accessIp", req.getRemoteAddr());
			
			accessPageService.addAccessTable( accessTable, menuArr);
			
			logger.debug("accessPageFilter : " + uri);
		}catch(Exception e){}
		
		filterChain.doFilter(request, response);
	}

	
	public void init(FilterConfig arg0) throws ServletException {
		// TODO Auto-generated method stub
		
	}

}
