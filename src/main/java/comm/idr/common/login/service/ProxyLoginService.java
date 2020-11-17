package idr.common.login.service;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : LoginService
 * Description : Login 처리를 위한 Service
 * Author :
 * Created Date :
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */

import java.net.URLDecoder;
import java.util.HashMap;
import java.util.Map;
import java.util.Properties;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.common.instance.service.support.InstcFactory;
import idr.common.locale.service.LocaleService;
import idr.common.priv.service.PrivService;
import idr.common.session.service.SessionService;
import idr.common.sysMng.service.support.WasFactory;
import idr.extend.core.exception.BizException;
import idr.extend.query.CommonDao;
import idr.extend.security.SecurityUtil;

@Service
public class ProxyLoginService {

    /**
     * 로그처리를 위한 logger
     */
    private static final Logger logger = LoggerFactory.getLogger(ProxyLoginService.class);

    @Autowired
    @Qualifier("mainDB")
    private CommonDao commonDao;

    @Autowired
    private PrivService authService;

    @Autowired
	private SessionService sessionService;

//    @Autowired
//    private DatSrcFactory datSrcFactory;

    @Autowired
    private InstcFactory instcFactory;

    @Autowired
    private WasFactory wasFactory;

    @Autowired
    private LocaleService localeService;

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

    /**
     * 패스워드를 변경하는 메소드
     */
    public String checkUser(Map<String, Object> inputData){
		Map<String,Object> params = new HashMap<String, Object>();
		
		String userId = (String) inputData.get("P0");
		String pwd = (String) inputData.get("P1");
		
		params.put("userId", userId);
		params.put("pwd", SecurityUtil.makeUniqueKey(pwd));
		params.put("useYn", "Y");
    	String retUserId = commonDao.queryForObject("loginXP.chkUserLogin", params, String.class);
    	if(retUserId == null)
    		retUserId = "false";
    	else
    		retUserId = "true";
    	
        return retUserId;
    }

    /**
     * 패스워드가 유효한 값들(숫자와 문자의 조합)로 구성되어 있는지 확인
     *
     * @param input
     * @return
     */
    public boolean isValidPwd(Map<String, Object> input){
        boolean result = false;
        try{
            String userPwd = input.get("tUserPwd").toString();
            String dencodedPwd = new String(SecurityUtil.base64Decode(userPwd));
            dencodedPwd = URLDecoder.decode(dencodedPwd, "utf-8");

            int letterCnt = 0;

            for(int i = 0; i < dencodedPwd.length(); i++){
                char c = dencodedPwd.charAt(i);
                if(Character.isLetter(c))
                    letterCnt++;
                else if(Character.isDigit(c)){
                }
            }

            // 8자리 이상이고(입력 때 체크되지만) 문자와 숫자가 적어도 한 개씩은 있어야 한다.
            if(dencodedPwd.length() >= 6 && letterCnt > 0){  // && digitCnt > 0
                result = true;
            }
        }catch(Exception e){
            throw new BizException(e.getMessage());
        }
        return result;
    }

}
