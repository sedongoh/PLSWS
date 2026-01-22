package idr.common.login.controller;

import java.util.Enumeration;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;
import java.util.Properties;
import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.net.URLEncoder;

import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.xml.bind.DatatypeConverter;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.ModelAndView;

import idr.common.login.service.LoginService;
import idr.common.login.service.ProxyLoginService;
import idr.common.login.service.ServletSSOService;
import idr.common.login.ssoutil.SamlException;
import idr.common.login.ssoutil.Util;
import idr.common.utils.RequestUtil;
import idr.common.utils.service.TripleDES;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.util.StringUtil;

import org.apache.commons.lang.StringUtils;
import org.jdom.Content;
import org.jdom.Document;
import org.jdom.Element;
import org.jdom.filter.ElementFilter;


/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : LocaleController
 * Description : Locale 관련 컨트롤러
 * Author : Jun.
 * Created Date : 2012.04.17
 * History :
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 * 2012.04.12    Jun.    최초  작성1
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */

@Controller
@RequestMapping("/login/*")
public class ProxyLoginController {

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;
	@Autowired
	private ServletContext context;

    @Autowired
    private ProxyLoginService proxyLoginService;

    @Autowired
    private ServletSSOService servletSSOService;

    @Autowired
    private LoginService loginService;

	private static final String SAML_REQUEST_TEMPLATE = "AuthnRequestTemplate.xml";

	private static final String SAML_ACSURL_EMS = "https://momtest.ctr.co.kr/kr01/mom/ems-qa/login/ssoEmsLogin.xpl?P2=EMS";

	private static final String SAML_IDENTIFIERID_EMS = "EMS_T";

	private static final String SAML_ACSURL_TMS = "https://momtest.ctr.co.kr/kr01/mom/ems-qa/login/ssoTmsLogin.xpl?P2=TMS";

	private static final String SAML_IDENTIFIERID_TMS = "TMS_T";

	private static final String SAML_SSOURL = "https://login.microsoftonline.com/7626d4cb-4eb7-40ae-96db-5fd0b9c7db8f/saml2"; //saml 요청 보낼곳.
	private static final String SAML_UNIQUEID = "F84D888AA3B44C1B844375A4E8210D9E";

	/**
	 * <pre>
	 *  changeLocale
	 * </pre>
	 * @param request
	 * @param response
	 */

	@RequestMapping("proxyLoginCheck.*")
    public void proxyLoginCheck(BqsRequest request, BqsResponse response) throws Exception {

		Map<String,Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());
		String flag = proxyLoginService.checkUser(inputData);

        StringBuilder sb = new StringBuilder();
        sb.append("<?xml version=\"1.0\" encoding=\"utf-8\"?>");
        sb.append("  <result>" + flag + "</result>");

		response.addParam("xml", sb.toString());

		response.setViewName("/jsp/xmlReturn.jsp");
    }

	@RequestMapping("ssoRequestLogin.*")
	public ModelAndView ssoRequestLogin(HttpServletRequest request, HttpServletResponse response, BqsRequest request2, BqsResponse response2) throws Exception {

		Map<String,Object> inputData = RequestUtil.getParam(request2, WebContext.getRequest());

		ModelAndView mav = new ModelAndView();

		response.setHeader("Content-Type", "text/html; charset=UTF-8");
		response.setContentType("text/html; charset=UTF-8");

		// for compute URL
		String ssoURL = SAML_SSOURL;//request.getParameter("loginForm");
		String RelayState = request.getParameter("RelayState");

		// for verify IP's SAML response
		request.getSession().setAttribute("IPType",	request.getParameter("IPType"));
		String uniqueId = "F84D888AA3B44C1B844375A4E8210D9E"; //Util.createID();
		request.getSession().setAttribute("uniqueId", SAML_UNIQUEID);

		String SAMLRequest;
		String redirectURL;

		try {
			// create SAMLRequest
			SAMLRequest = createAuthnRequest(request, uniqueId, (String) inputData.get("P2"));
			request.setAttribute("authnRequest", SAMLRequest);

			// compute URL to forward AuthnRequest to the Identity Provider
			redirectURL = computeURL(ssoURL, SAMLRequest, RelayState);
			request.setAttribute("redirectURL", redirectURL);
			System.out.println("redirectURL =>"+redirectURL);
			response2.addParam("flag", "true");

			response2.setViewName("redirect:"+redirectURL);
			//mav.setViewName("redirect:"+redirectURL);

		} catch (SamlException e) {
			request.setAttribute("error", e.getMessage());
		}

		return mav;
	}



	@RequestMapping("ssoTmsLogin.*")
	public ModelAndView ssoTmsLogin(HttpServletRequest request, HttpServletResponse response, BqsRequest request2, BqsResponse response2) {
		Map<String,Object> inputData = RequestUtil.getParam(request2, WebContext.getRequest());

		ModelAndView mav = new ModelAndView();

		String SAMLResponse = request.getParameter("SAMLResponse");
		String RelayState = request.getParameter("RelayState");
		String domainName = request.getParameter("domainName");
		String ssn_ip_address = request.getRemoteAddr();

		//request 안에 모든 파라미터 확인
		Enumeration params = request.getParameterNames();
		System.out.println("==================================");
		System.out.println("checkSaml parameter check");
		System.out.println("remoteAddr => "+ssn_ip_address);
		while (params.hasMoreElements()){
		    String name = (String)params.nextElement();
		    System.out.println(name + " : " +request.getParameter(name));
		}
		System.out.println("==================================");

		try {

			String requestXmlString = decodeAuthnRequestXML(SAMLResponse);

			System.out.println("requestXmlString 1 step => " +requestXmlString);

			requestXmlString = "<?xml version='1.0' encoding='UTF-8'?>"+requestXmlString;

			String loginid = null;

			System.out.println("requestXmlString 2 step => " +requestXmlString);

			Document doc = Util.createJdomDoc(requestXmlString);

			Iterator itr = doc.getDescendants();

			itr = doc.getDescendants(new ElementFilter());
			while (itr.hasNext()) {
				Content c = (Content) itr.next();
				if (c instanceof Element) {
					Element e = (Element) c;
					System.out.println("e.getName() =>"+e.getName());
					if ("NameID".equals(e.getName())) {
						loginid = e.getText().trim();
						System.out.println("ID는 : " + loginid);
						servletSSOService.checkAuthentication(loginid);
						response2.addParam("flag", "true");
				        Map<String,Object> page = new HashMap<String, Object>();
				        page = loginService.createRSAKey(page);
				        response2.addParam("publicKeyModulus", StringUtil.getText(page.get("publicKeyModulus")));
				        response2.addParam("publicKeyExponent", StringUtil.getText(page.get("publicKeyExponent")));
				        response2.setViewName("/jsp/comm/login/proxyLoginXpl.jsp?userId="+ loginid);
				       // ((ModelAndView) response).setViewName("/jsp/comm/login/openJspSvc.jsp?userId="+ loginid);
						break;
					}
				}
			}

		} catch (SamlException e) {
			e.printStackTrace();
		} catch (Exception e) {
			e.printStackTrace();
		}

		return mav;

	}

	@RequestMapping("ssoEmsLogin.*")
	public ModelAndView ssoEmsLogin(HttpServletRequest request, HttpServletResponse response, BqsRequest request2, BqsResponse response2) {
		Map<String,Object> inputData = RequestUtil.getParam(request2, WebContext.getRequest());

		ModelAndView mav = new ModelAndView();

		String SAMLResponse = request.getParameter("SAMLResponse");
		String RelayState = request.getParameter("RelayState");
		String domainName = request.getParameter("domainName");
		String ssn_ip_address = request.getRemoteAddr();

		//request 안에 모든 파라미터 확인
		Enumeration params = request.getParameterNames();
		System.out.println("==================================");
		System.out.println("checkSaml parameter check");
		System.out.println("remoteAddr => "+ssn_ip_address);
		while (params.hasMoreElements()){
		    String name = (String)params.nextElement();
		    System.out.println(name + " : " +request.getParameter(name));
		}
		System.out.println("==================================");

		try {

			String requestXmlString = decodeAuthnRequestXML(SAMLResponse);

			System.out.println("requestXmlString 1 step => " +requestXmlString);

			requestXmlString = "<?xml version='1.0' encoding='UTF-8'?>"+requestXmlString;

			String loginid = null;

			System.out.println("requestXmlString 2 step => " +requestXmlString);

			Document doc = Util.createJdomDoc(requestXmlString);

			Iterator itr = doc.getDescendants();

			itr = doc.getDescendants(new ElementFilter());
			while (itr.hasNext()) {
				Content c = (Content) itr.next();
				if (c instanceof Element) {
					Element e = (Element) c;
					System.out.println("e.getName() =>"+e.getName());
					if ("NameID".equals(e.getName())) {
						loginid = e.getText().trim();
						System.out.println("ID는 : " + loginid);
						servletSSOService.checkAuthentication(loginid);
						response2.addParam("flag", "true");
				        Map<String,Object> page = new HashMap<String, Object>();
				        page = loginService.createRSAKey(page);
				        response2.addParam("publicKeyModulus", StringUtil.getText(page.get("publicKeyModulus")));
				        response2.addParam("publicKeyExponent", StringUtil.getText(page.get("publicKeyExponent")));
				        response2.setViewName("/jsp/comm/login/proxyLoginXpl.jsp?userId="+ loginid);
				       // ((ModelAndView) response).setViewName("/jsp/comm/login/openJspSvc.jsp?userId="+ loginid);
						break;
					}
				}
			}

		} catch (SamlException e) {
			e.printStackTrace();
		} catch (Exception e) {
			e.printStackTrace();
		}

		return mav;

	}

	@RequestMapping("proxyOn.*")
    public void proxyOn(BqsRequest request, BqsResponse response) throws Exception {

		Map<String,Object> inputData = RequestUtil.getParam(request, WebContext.getRequest());


//		String flag = proxyLoginService.checkUser(inputData);
		System.out.println("프록시"+(String) inputData.get("P1"));
		String convertId = null;
		response.addParam("flag", "true");
		if("SSO".equals((String) inputData.get("P1")))
		{
			String encryptId =(String) inputData.get("P0");
			TripleDES des = new TripleDES("http://www.formationlabs.com");
			convertId = des.soften(encryptId);

			response.addParam("userId", convertId);
		}
		else
		{
			response.addParam("userId", (String) inputData.get("P0"));
		}
		response.addParam("openMenuCds", (String) inputData.get("P1"));
		response.addParam("menuSysDiv", (String) inputData.get("P2"));


        Map<String,Object> page = new HashMap<String, Object>();
        page = loginService.createRSAKey(page);
        response.addParam("publicKeyModulus", StringUtil.getText(page.get("publicKeyModulus")));
        response.addParam("publicKeyExponent", StringUtil.getText(page.get("publicKeyExponent")));

        /*
         * MOM측에서 SSO 관련 jar같은 파일을 주면 뒤에 파라미터는 사용 안함
         */
        if("SSO".equals((String) inputData.get("P1")))
		{
        	servletSSOService.checkAuthentication(convertId);
		}
        else
        {
        	servletSSOService.checkAuthentication((String) inputData.get("P0"));
        }



		if("SSO".equals((String) inputData.get("P1"))){
			//response.setViewName("/jsp/comm/login/proxyLoginXpl.jsp?userId="+(String) inputData.get("P0"));
			response.setViewName("/jsp/comm/login/proxyLoginXpl.jsp?userId="+convertId);
		}
		else {
			response.setViewName("/jsp/comm/login/openJspSvc.jsp?userId="+(String) inputData.get("P0")+"&openMenuCds="+(String) inputData.get("P1"));
		}


//		response.setViewName("/jsp/comm/login/proxyLoginXpl.jsp?userId="+(String) inputData.get("P0")+"&openMenuCds="+(String) inputData.get("P2"));
//		response.setViewName("/jsp/comm/login/proxyLoginXpl.jsp");

    }

	public String decrypt(String encryptId)
	{
		//TripleDES des = new TripleDES(http://www.formationlabs.com);

		return null;

	}

	private String createAuthnRequest(HttpServletRequest req, String uniqueId, String menuSysDiv) throws Exception {

		String filepath = context.getRealPath("/jsp/" + SAML_REQUEST_TEMPLATE);

		String authnRequest = Util.readFileContents(filepath);

		if ( "EMS".equals(menuSysDiv) ) {
			authnRequest = StringUtils.replace(authnRequest, "##ACS_URL##", SAML_ACSURL_EMS);
			authnRequest = StringUtils.replace(authnRequest, "##IDENTIFIERID##", SAML_IDENTIFIERID_EMS);
		} else if ( "TMS".equals(menuSysDiv) ) {
			authnRequest = StringUtils.replace(authnRequest, "##ACS_URL##", SAML_ACSURL_TMS);
			authnRequest = StringUtils.replace(authnRequest, "##IDENTIFIERID##", SAML_IDENTIFIERID_TMS);
		}

		authnRequest = StringUtils.replace(authnRequest, "##AUTHN_ID##", uniqueId);
		authnRequest = StringUtils.replace(authnRequest, "##ISSUE_INSTANT##", Util.getDateAndTime());

		return authnRequest;
	}

	private String computeURL(String ssoURL, String authnRequest, String RelayState) throws SamlException {
		StringBuffer buf = new StringBuffer();
		String retuenURL = new String();
		try {
			buf.append(ssoURL);
            System.out.println("authnRequest => " + authnRequest);
			buf.append("?SAMLRequest=");
			buf.append(RequestUtil.samlEncodeMessage(authnRequest));

			buf.append("&RelayState=");
			if(StringUtils.isNotEmpty(RelayState)){
				buf.append(URLEncoder.encode(RelayState,"UTF-8"));
			}
			retuenURL = buf.toString();
			System.out.println("retuenURL ->"+retuenURL);
			return retuenURL;
		} catch (UnsupportedEncodingException e) {
			throw new SamlException(
					"Error encoding SAML Request into URL: Check encoding scheme - "
							+ e.getMessage());
		} catch (IOException e) {
			throw new SamlException(
					"Error encoding SAML Request into URL: Check encoding scheme - "
							+ e.getMessage());
		}
	}

	@SuppressWarnings("hiding")
	public static String decodeAuthnRequestXML(String encodedRequestXmlString)
			throws SamlException {
		try {

			System.out.println(encodedRequestXmlString);

            byte[] decoded = DatatypeConverter.parseBase64Binary(encodedRequestXmlString);

        	System.out.println("decode =>" + new String(decoded, "UTF-8"));
        	return new String(decoded, "UTF-8");

		} catch (UnsupportedEncodingException e) {
			throw new SamlException("Error decoding AuthnRequest: "
					+ "Check decoding scheme - " + e.getMessage());
		} catch (IOException e) {
			throw new SamlException("Error decoding AuthnRequest: "
					+ "Check decoding scheme - " + e.getMessage());
		}

	}

}
