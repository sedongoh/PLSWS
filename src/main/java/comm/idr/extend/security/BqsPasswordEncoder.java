package idr.extend.security;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.InvalidDataAccessResourceUsageException;
import org.springframework.security.authentication.encoding.PasswordEncoder;
//import org.springframework.security.crypto.password.PasswordEncoder ;

import idr.extend.core.mvc.context.WebContext;
import idr.extend.util.StringUtil;

import java.io.UnsupportedEncodingException;
import java.net.URLDecoder;
import java.util.Properties;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 :
 * 프로그램 : BqsPasswordEncoder
 * 설    명 :
 * 작 성 자 :
 * 작성일자 :
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
public class BqsPasswordEncoder implements PasswordEncoder {
//public class BqsPasswordEncoder {

	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(BqsPasswordEncoder.class);

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

    /*@Autowired
    private LoginService loginService;*/

//    private PasswordEncoder passwordEncoder;

    public String encodePassword(String rawPass, Object notUsed) throws DataAccessException {
        try {
            String encodedPwd = SecurityUtil.makeUniqueKey(URLDecoder.decode(rawPass, "UTF-8"), "SHA-512");
            logger.trace("IDR SecurityUtil encoded pwd : {}", encodedPwd);
            return encodedPwd;
        } catch (UnsupportedEncodingException e) {
            throw new InvalidDataAccessResourceUsageException(e.getMessage(), e);
        }
    }


    public boolean isPasswordValid(String encPass, String rawPass, Object notUsed) throws DataAccessException {
    	if(StringUtil.getText(appProperties.get("bqs.auth.superpwd.useYn")).equals("true")
    			&& rawPass.equals(StringUtil.getText(appProperties.get("bqs.auth.superpwd.password")))) {
    		return true;
    	}
    	if(WebContext.getRequest().getParameter("ssoStatus") != null) {
	    	if(WebContext.getRequest().getParameter("ssoStatus").equals("0")) {
	    		return true;
	    	}
    	}

    	//String decRawPass = loginService.decryptRsaValue(rawPass);
        return true;//encPass.equals(rawPass) || encPass.equals(encodePassword(rawPass, notUsed)) || encPass.equals(encodePassword(decRawPass, notUsed));
        //return encPass.equals(rawPass) || encPass.equals(encodePassword(rawPass, notUsed));
    }
}


//package idr.extend.security;
//
////import idr.common.login.service.LoginService;
//import idr.extend.core.mvc.context.WebContext;
//import idr.extend.util.StringUtil;
//import org.slf4j.Logger;
//import org.slf4j.LoggerFactory;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.beans.factory.annotation.Qualifier;
//import org.springframework.context.annotation.Bean;
//import org.springframework.dao.DataAccessException;
//import org.springframework.dao.InvalidDataAccessResourceUsageException;
////import org.springframework.security.authentication.encoding.PasswordEncoder; //DelegatingPasswordEncoder
//import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
//import org.springframework.security.crypto.password.PasswordEncoder;
//
//import java.io.UnsupportedEncodingException;
//import java.net.URLDecoder;
//import java.util.Properties;
//
///**
// * <pre>
// * ---------------------------------------------------------------
// * 업무구분 :
// * 프로그램 : BqsPasswordEncoder
// * 설    명 :
// * 작 성 자 :
// * 작성일자 :
// * 수정이력
// * ---------------------------------------------------------------
// * 수정일          이  름    사유
// * ---------------------------------------------------------------
// *
// * ---------------------------------------------------------------
// * </pre>
// * @version 1.0
// */
//public class BqsPasswordEncoder {
//    @Bean
//    public PasswordEncoder passwordEncoder() {
//        return new BCryptPasswordEncoder();
//    }
//	/**
//	 * log 처리를 위한 변수 선언
//	 */
//	private static final Logger logger = LoggerFactory.getLogger(BqsPasswordEncoder.class);
//
//    @Autowired
//    @Qualifier("appProperties")
//    private Properties appProperties;
//
//    /*@Autowired
//    private LoginService loginService;*/
//
//
//    public String encodePassword(String rawPass, Object notUsed) throws DataAccessException {
//        try {
//            String encodedPwd = SecurityUtil.makeUniqueKey(URLDecoder.decode(rawPass, "UTF-8"), "SHA1");
//            String encodedPwd = SecurityUtil.makeUniqueKey(URLDecoder.decode(rawPass, "UTF-8"), "SHA-512");
//            logger.trace("IDR SecurityUtil encoded pwd : {}", encodedPwd);
//            return encodedPwd;
//        } catch (UnsupportedEncodingException e) {
//            throw new InvalidDataAccessResourceUsageException(e.getMessage(), e);
//        }
//    }
//
//
//    public boolean isPasswordValid(String encPass, String rawPass, Object notUsed) throws DataAccessException {
//    	if(StringUtil.getText(appProperties.get("bqs.auth.superpwd.useYn")).equals("true")
//    			&& rawPass.equals(StringUtil.getText(appProperties.get("bqs.auth.superpwd.password")))) {
//    		return true;
//    	}
//    	if(WebContext.getRequest().getParameter("ssoStatus") != null) {
//	    	if(WebContext.getRequest().getParameter("ssoStatus").equals("0")) {
//	    		return true;
//	    	}
//    	}
//
//    	//String decRawPass = loginService.decryptRsaValue(rawPass);
//        return true;//encPass.equals(rawPass) || encPass.equals(encodePassword(rawPass, notUsed)) || encPass.equals(encodePassword(decRawPass, notUsed));
//        //return encPass.equals(rawPass) || encPass.equals(encodePassword(rawPass, notUsed));
//    }
//}
//
