package idr.common.session.service;

import java.lang.reflect.Method;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.Set;

import org.apache.commons.lang.math.NumberUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.basis.data.GridData;
import idr.common.config.service.ConfigService;
import idr.common.instance.service.support.InstcFactory;
import idr.common.login.domain.LoginInfo;
import idr.common.menu.service.MenuService;
import idr.common.priv.service.PrivService;
import idr.common.session.domain.CoMenuBkmrk;
import idr.common.utils.CollectionUtil;
import idr.extend.config.Constants;
import idr.extend.core.exception.BizException;
import idr.extend.core.message.MessageCodes;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.iam.UserInfo;
import idr.extend.iam.authentication.UserDefinition;
import idr.extend.query.CommonDao;
import idr.extend.query.callback.AbstractRowStatusCallback;
import idr.extend.util.ClassUtils;
import idr.extend.util.DateUtil;
import idr.extend.util.MapUtil;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : SessionService
 * Description :  사용자 세션 조회를 위한 Service Class
 * Author :
 * Created Date :
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 *
 * @version 1.0
 */
@Service("SessionSysService")
public class SessionService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(SessionService.class);

	/**
	 * DB 처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao commonDao;

	 @Autowired
	 @Qualifier("appProperties")
	 private Properties appProperties;

    @Autowired
    private PrivService authService;

    //@Autowired
    //private SiteService siteService;

    @Autowired
    private MenuService menuXPService;

	/**
	 * <pre>
	 * 사용자 세션 조회를 위한 메소드
	 * </pre>
	 *
	 * @param input
	 * @return List<Map<String, Object>>
	 * @throws Exception
	 */
	public List<Map<String, Object>> retrieveSessionList(Map<String, Object> input) {
        List<Map<String, Object>> mData = new ArrayList<Map<String, Object>>();
		try {
            UserDefinition userData = UserInfo.getUserInfo();
            mData = convertObj2Map(userData, mData);
            LoginInfo loginInfo = (LoginInfo)UserInfo.getLoginInfo();
            mData = convertObj2Map(loginInfo, mData);

            @SuppressWarnings("unchecked")
    		List<Map<String,Object>> sysList = (List<Map<String,Object>>)input.get("sysList");
            // 어드민 권한 여부 확인

			String adminSystemList = "";
			String isSystemAdmin = "false";
			for ( int i = 0; i < sysList.size(); i++ ) {
				if (sysList.get(i).containsValue(Constants.sysCd)) {
					isSystemAdmin = "true";
				}
				adminSystemList += sysList.get(i).get("sysCd").toString() + "|";
			}

			mData.add(mData.size(), setValue("userSession", "isSystemAdmin", isSystemAdmin));
			if (adminSystemList.endsWith("|")) {
				adminSystemList = adminSystemList.substring(0, adminSystemList.length() - 1);
				mData.add(mData.size(), setValue("userSession", "adminSystemList", adminSystemList));
			}

			// 초기화
            UserInfo.setLoginInfo(null);
		} catch (Exception e) {
		    logger.error(e.getMessage());
		}
		return mData;
	}

    /**
     * <pre>
     * 오브젝트를 맵형태로 변경
     * </pre>
     *
     * @param input
     * @return List<Map<String, Object>>
     */
    public List<Map<String, Object>> convertObj2Map(Object sourceObj, List<Map<String, Object>> mData) {
        try {
            Method methods[] = null;
            if(sourceObj.getClass().getSimpleName().equals("UserDefinition")) {
                UserDefinition userData = (UserDefinition)sourceObj;
                methods = userData.getClass().getMethods();
            } else {
                LoginInfo loginInfo = (LoginInfo)sourceObj;
                methods = loginInfo.getClass().getMethods();
            }
            for (int i = 0; i < methods.length; i++) {
                try {
                    String rtype = methods[i].getReturnType().getSimpleName();
                    String methodNm = methods[i].getName();
                    Class[] param = methods[i].getParameterTypes();
                    if (param.length == 0 && !methodNm.equals("wait") && !methodNm.equals("reset")
                            && !methodNm.equals("notify") && !methodNm.equals("notifyAll") && !methodNm.equals("getAuthorityString")
                            && !methodNm.equals("hashCode") && !methodNm.startsWith("reset")) {
                        String value = "";
                        Object obj = ClassUtils.invokeSimple(sourceObj, methodNm);
                        if (rtype.equals("int")) {
                            value = Integer.toString((Integer) obj);
                        } else if (rtype.equals("String")) {
                            value = (String) obj;
                        } else if (rtype.equals("List")) {
                            value = CollectionUtil.listToString(obj);
                        } else if (rtype.equals("boolean")) {
                            value = obj.toString();
                        } else if (rtype.equals("HashMap")) {
                            Map objList = (Map) obj;
                            String listValues = "";
                            if (objList != null) {
                                listValues = CollectionUtil.mapToString(objList);
                            }
                            value = listValues;
                        } else if (rtype.equals("List<Map<String, Object>>")) {
                            List<Map<String, Object>> objList = (List<Map<String, Object>>) obj;
                            String listValues = "";
                            if (objList != null) {
                                for (int j = 0; j < objList.size(); j++) {
                                    listValues += CollectionUtil.mapToString((HashMap) objList.get(j)) + "<br>";
                                }
                                if (listValues.indexOf("<br>") > 0) {
                                    listValues = listValues.substring(0, listValues.length() - 3);
                                }
                            }
                            value = listValues;
                        } else {
                            logger.debug(obj.toString());
                        }
                        mData.add(mData.size(), setValue("userSession", methodNm, value));
                    }
                } catch (Exception e) {
                    logger.error(e.getMessage());
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage());
        }
        return mData;
    }

	/**
	 * <pre>
	 * 맵에 값 넣기
	 * </pre>
	 *
	 * @param
	 * @return
	 */
	public Map<String, Object> setValue(String aType, String aName, String aValue) {
		Map<String, Object> mData = new HashMap<String, Object>();
		aName = aName.trim();
		mData.put("type", "userSession");
		if (aName.startsWith("get")) {
			aName = aName.substring(3, aName.length());
		} else if (aName.startsWith("is")) {
			aName = aName.substring(2, aName.length());
		}
		mData.put("name", aName);
		mData.put("value", aValue);
		return mData;
	}

	/**
	 * <pre>
	 * CO메뉴즐겨찾기를 조건에 의한 자료 조회한다.
	 * </pre>
	 *
	 * @param requestMap
	 * @return CO메뉴즐겨찾기리스트
	 */
	public List<CoMenuBkmrk> retrieveCoMenuBkmrkList(Map<String, Object> requestMap) {
		return commonDao.queryForList("Session.selectCoMenuBkmrkList", requestMap, CoMenuBkmrk.class);
	}

	/**
	 * <pre>
	 * CO메뉴즐겨찾기 LIST를 저장
	 * </pre>
	 *
	 * @param gridData
	 */
	public void saveCoMenuBkmrkList(GridData<CoMenuBkmrk> gridData) {
		logger.debug("gridData.size()=" + gridData.size());
		gridData.forEachRow(new AbstractRowStatusCallback<CoMenuBkmrk>() {

			public void insert(CoMenuBkmrk record, int rowNum) {
				record.setUserId(UserInfo.getUserId());// 최초등록자
				record.setFstRegUserId(UserInfo.getUserId());// 최초등록자
				record.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
				commonDao.update("Session.insertCoMenuBkmrk", record);
			}

			public void update(CoMenuBkmrk updatedRecord, CoMenuBkmrk oldRecord, int rowNum) {
				updatedRecord.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
				commonDao.update("Session.updateCoMenuBkmrk", updatedRecord);
			}

			public void delete(CoMenuBkmrk record, int rowNum) {
				commonDao.update("Session.deleteCoMenuBkmrk", record);
			}
		});
	}

    /**
     * <pre>
     * changeSession 업무 좌측상위 조직 및 권한 변경시 세션값 변경
     * </pre>
     * @param inputData
     * @return
     */
    public void changeSession(Map<String, Object> inputData)  {
	    String userTpCd = UserInfo.getUserInfo().getUserTpCd();
		inputData.put("orgCd", StringUtil.getText(inputData.get("orgCd")));
		inputData.put("userId", UserInfo.getUserInfo().getUserId());

		if (userTpCd.equals("01") || userTpCd.equals("02")) {	//내부사용자, 내부임시사용자
			//사용자 직위,직급, 직책정보 Session 추가
			Map<String, Object> uData = commonDao.queryForMap("loginXP.userEtcInfoChg", inputData);
			UserInfo.getUserInfo().setTitleInfo((HashMap)uData);
		}

		UserInfo.getUserInfo().setOrgCd(StringUtil.getText(inputData.get("orgCd")));
		List<Map<String, Object>> mDataO = commonDao.queryForMapList("loginXP.retrieveOrgList", inputData);
		UserInfo.getUserInfo().setOrgInfo(mDataO);

    }

    /**
     * <pre>
     * changePriv
     * 권한변경
     * </pre>
     * @param inputData
     * @return
     */
    public List<Map<String, Object>> changePriv(Map<String, Object> inputData)  {
        try {
            String privCd = StringUtil.getText(inputData.get("privCd"));
            String orgCd = "" ;
            if (privCd.equals("")) { // 최초 로그인
                inputData.put("userId", UserInfo.getUserId());
                if (WebContext.getRequest().getAttribute("auth") != null) {
                    privCd = (String) WebContext.getRequest().getAttribute("auth");
                }
                if (!privCd.equals("")) {
                    UserInfo.getUserInfo().setCurPriv(privCd);
                }
                privCd = UserInfo.getCurPriv();
            } else {
            	orgCd = inputData.get("orgCd").toString();
            }
            logger.debug("changePriv privCd :" + privCd);

            // 현재의 권한 및 현장을 세션에 담음
            inputData.put("privCd", StringUtil.convertArray(privCd, "+"));

            //사용자 개인권한
            List<Map<String, Object>> result = new ArrayList<Map<String, Object>>();
            inputData.put("userId", UserInfo.getUserId());
            inputData.put("today", DateUtil.getCurrentDateString());  //권한시작일, 종료일 비교
            result = authService.retrieveMyAllPrivCd(inputData);
            if(result.isEmpty()) {
                logger.debug(this.getClass().getName() + " co.err.noAuth");
                throw new BizException("co.err.noAuth");
            }
            if (orgCd.equals("")) {
                Map<String, Object> orgCdMap = result.get(0);
                orgCdMap =  MapUtil.setNullString(orgCdMap) ;
                orgCd = orgCdMap.get("orgCd").toString() ;
            }
            if (privCd.equals("")) {
                Map<String, Object> privCdMap = result.get(0);
                privCdMap =  MapUtil.setNullString(privCdMap) ;
                privCd = privCdMap.get("code").toString() ;
            }
            // 해당 권한의 현장 세션화
            if (WebContext.getRequest().getAttribute("auth") != null) {
                privCd = (String) WebContext.getRequest().getAttribute("auth");
            }
            if (WebContext.getRequest().getAttribute("orgCd") != null) {
                orgCd = (String) WebContext.getRequest().getAttribute("orgCd");
            }
            logger.debug("changePriv privCd from  session :" + privCd);

            LoginInfo loginInfo = new LoginInfo();
            loginInfo.resetMenuList();
            loginInfo.resetUserPriv();
            UserInfo.getUserInfo().setCurPriv(privCd);
            //UserInfo.getUserInfo().setCurPriv("123456");
            String source = StringUtil.getText(inputData.get("source"));

            // 메뉴 Program Name 정보 세션화
            inputData.put("orgCd", orgCd);
            inputData.put("privCd", privCd);
            inputData.put("userId", UserInfo.getUserId());
            inputData.put("today", DateUtil.getCurrentDateString());
            if (source.equals("link")) {
                String menuId = StringUtil.getText(inputData.get("BRANCHPAGE")).replace("undefined", "");
                if(NumberUtils.isNumber(menuId)) {
                    inputData.put("menuId", menuId);
                } else {
                    inputData.put("menuCd", menuId);
                }
            }
            // 메뉴리스트 세션화
            List<Map<String, Object>> menuList = authService.retrieveUserMenuList(inputData);
            int pgmSize = menuList.size();
            String menuArry = "";
            String userPrivArry = "";
            String menuPrivArry = "";
            String privTpArry = "";
            for (int i = 0; i < pgmSize; i++) {
                menuArry += menuList.get(i).get("menuId").toString() + "|";
                userPrivArry += menuList.get(i).get("userPriv").toString() + "|";
                menuPrivArry += menuList.get(i).get("menuPriv").toString() + "|";
                privTpArry += menuList.get(i).get("privTp").toString() + "|";
            }

            loginInfo.addMenuList(menuArry);
            loginInfo.addUserPriv(userPrivArry);
            loginInfo.addMenuPriv(menuPrivArry);
            loginInfo.addPrivTp(privTpArry);
            UserInfo.setLoginInfo(loginInfo);


            //사용자별 개인권한 RETURN
            return result ;
        } catch (Exception se) {
            logger.debug(this.getClass().getName() + "." + "changePriv()" + "=>" + se.getMessage());
            throw new BizException(se.getMessage());
        }
    }
    /**
     * <pre>
     * 권한조회
     * </pre>
     * @param inputData
     * @return
     */
    @SuppressWarnings({ "rawtypes", "unused" })
	public List<Map<String, Object>> retrieveMenu(Map<String, Object> data) {
        String dutySysCd = StringUtil.getText(data.get("dutySysCd")).toString();
        String privCdList =  StringUtil.getText(data.get("privCd")).toString();
        String sysCd = Constants.sysCd ;
        data.put("sysCd", sysCd);

        List roleList = new ArrayList();
        String UserType = UserInfo.getUserTpCd();
        String curPrivCd = UserInfo.getCurPriv() ;

        if (privCdList.equals("")) {
        	data.put("privCd", StringUtil.convertArray(curPrivCd, ","));
        } else {
        	data.put("privCd", StringUtil.convertArray(privCdList, ","));
        }

		boolean isSystemAdmin = false;

		List<Map<String, Object>> result = new ArrayList<Map<String, Object>>();
        String source = StringUtil.getText(data.get("source"));
        if (curPrivCd != null || !privCdList.equals("")) {
            result = menuXPService.retrieveMenu(data);
            if (!isSystemAdmin && !source.equals("imsi")) {
                if (result.isEmpty()) {
                    logger.debug(this.getClass().getName() + "." + "retrieveMenu() is Empty!");
                    throw new BizException(MessageCodes.MSG_ERROR_AUTHORIZE);
                }
            }
        } else {
            if (!isSystemAdmin && !source.equals("imsi")) {
                logger.debug(this.getClass().getName() + "." + "retrieveMenu() roleList is Empty!");
                throw new BizException(MessageCodes.MSG_ERROR_AUTHORIZE);
            }
        }
        return result;
    }

	/**
	 * <pre>
	 * 권한 현장 조회 범위 설정
	 * </pre>
	 *
	 * @param requestMap
	 * @return
	 */
	public List<Map<String, Object>> retrievePrivTpList(Map<String, Object> requestMap) {
		List<Map<String, Object>> mData = new ArrayList<Map<String, Object>>();
        mData = commonDao.queryForMapList("Session.retrievePrivTpList", requestMap);
        String orgCd = StringUtil.getText(UserInfo.getOrgInfo().get("orgCd"));
        String centerOrgCd = StringUtil.getText(UserInfo.getOrgInfo().get("centerOrgCd"));

        for(int i=0;i<mData.size();i++) {
            String qrylang = StringUtil.getText(mData.get(i).get("qrylang")).toString();
            qrylang = qrylang.replace("#orgCd#", "'" + orgCd + "'");
            qrylang = qrylang.replace("#centerOrgCd#", "'" + centerOrgCd + "'");
            mData.get(i).put("qrylang", qrylang);
        }
        return mData ;
	}
}
