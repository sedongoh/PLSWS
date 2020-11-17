package idr.common.site.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.extend.config.Constants;
import idr.extend.core.exception.BizException;
import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.util.ObjUtil;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : 공통모듈
 * 프로그램 : SiteService
 * 설    명 :  Site코드 관련 모듈을 담은 서비스 파일
 * 작 성 자 : BEQUS
 * 작성일자 : 2013-12-05
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 * 2013-12-07             최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
@Service
public class SiteService {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(SiteService.class);

    /**
     * DB처리를 위한 공통 dao
     */
    @Autowired
	@Qualifier("mainDB")
	private CommonDao commonDao;

    /**
     * <pre>
     * 권한의합을 ,로 구분하여 만들어준다
     * </pre>
     *
     * @param requestMap
     * @return
     */
    protected List addPriv(List roleList, String roles){
        if(roles.indexOf(",") > -1){
            String excludeSiteArry[] = roles.trim().split(",");
            for(int i = 0; i < excludeSiteArry.length; i++){
                roleList.add(excludeSiteArry[i].trim());
            }
        }else{
            roleList.add(roles.trim());
        }
        return roleList;
    }

    /**
     * <pre>
     * 권한이 있는지 확인
     * </pre>
     *
     * @param requestMap
     * @return
     */
    protected boolean hasPriv(List roleList, String curPriv){
        if(roleList == null){
            return false;
        }
        Iterator it = roleList.iterator();
        while(it.hasNext()){
            Object ojb = it.next();
            if(ojb == null)
                continue;
            String tmpJob = (String)ojb;
            if(tmpJob.indexOf("*") > 0 || tmpJob.startsWith("*")){
                tmpJob = tmpJob.substring(0, tmpJob.indexOf("*", 1));
                if(curPriv.startsWith(tmpJob)){
                    return true;
                }
                if(tmpJob.startsWith("*")){
                    tmpJob = tmpJob.substring(1, tmpJob.length());
                    if((" " + curPriv).indexOf(tmpJob) > 0){
                        return true;
                    }
                }
            }else{
                if(curPriv.equals(tmpJob)){
                    return true;
                }
            }
        }
        return roleList.contains(curPriv);
    }

    /**
     * Site코드 리스트 조회
     *
     * @param input 입력파라미터
     * @return Query를 수행한 결과
     * @see ㅇ 본사 : + 추가 Site 할당 ㅇ Site : - 할당된 Site and 선택된 권한 정보로 Site을 조회
     * @exception Exception
     */
    public Map<String, Object> getPrjCondi(Map<String, Object> input){
        try{
            String authType = "";
            String privCd = StringUtil.getText(input.get("privCd"));
            String siteCd = StringUtil.getText(input.get("siteCd"));

            input.put("siteCd", StringUtil.filterSql(siteCd));
            if(privCd.equals(""))
                privCd = UserInfo.getCurPriv();
            input.put("privCd", privCd);

            String orgCd = StringUtil.getText(UserInfo.getOrgInfo().get("orgCd"));
            String deptCode = StringUtil.getText(UserInfo.getOrgInfo().get("deptCode"));
            String centerOrgCd = StringUtil.getText(UserInfo.getOrgInfo().get("centerOrgCd"));
            String centerDeptCode = StringUtil.getText(UserInfo.getOrgInfo().get("centerDeptCode"));
            //System.out.println("centerOrgCd => " + centerOrgCd);

            input.put("userId", UserInfo.getUserId());
            input.put("privCd", StringUtil.convertArray(input.get("privCd").toString(), ","));

            List<Map<String, Object>> mData = new ArrayList<Map<String, Object>>();
            //Site조회범위 조회 ( privTpCls =  'A'면 자동,'M'면 수동(Site테이블입력))
            input.put("sysCd", Constants.sysCd);
            mData = commonDao.queryForMapList("site.getPrivTp", input);
            UserInfo.getUserInfo().resetSiteWhere();
            String qrylang = "";
            String privTpCd = "";
            String privTpCls = "";
            Map<String, Object> etcInfo = UserInfo.getUserInfo().getEtcInfo();

            if(mData.size() != 0){
                // Site조회범위 자료가 있을경우
                privTpCd = StringUtil.getText(mData.get(0).get("privTpCd")).toString();

                etcInfo.put("privTpCd", privTpCd);
                UserInfo.getUserInfo().setEtcInfo(etcInfo);

                privTpCls = StringUtil.getText(mData.get(0).get("privTpCls")).toString();
                qrylang = StringUtil.getText(mData.get(0).get("qrylang")).toString();

                if(privTpCls.equals("A")){ // Site조회범위가 AUTO일경우
                    qrylang = qrylang.replace("#deptCode#", "'" + deptCode + "'");
                    qrylang = qrylang.replace("#centerDeptCode#", "'" + centerDeptCode + "'");
                }else{ // Site조회범위가 MANU일경우
                    qrylang = "( SELECT ORG_CD FROM SY_PRIV_CTG_SITE WHERE PRIV_TP_CD = '" + privTpCd
                            + "' )";
                }
                qrylang = qrylang.replace("[", "").replace("]", "");
                input.put("privTpCd", privTpCd);
                input.put("privTpCls", privTpCls);
                input.put("qrylang", qrylang);
                UserInfo.getUserInfo().addSiteWhere(qrylang); // Site조회조건을 위한 IN절 선언
            }else{
//                if(siteCd.equals("00000")){
//                    // Site조회범위 자료가 없고 멀티조회일 경우
//                    input.put("privTpCd", "");
//                    input.put("privTpCls", "N");
//                    input.put("qrylang", "");
//                    UserInfo.getUserInfo().addSiteWhere(""); // Site조회조건을 위한 IN절 선언
//                }else{
                    // Site조회범위 자료가 없고 Site권한일경우
                    qrylang = "( '" + siteCd + " ')";
                    qrylang = qrylang.replace("[", "").replace("]", "").replace(" ", "");
                    input.put("privTpCd", "");
                    input.put("privTpCls", "N");
                    input.put("qrylang", qrylang);
                    UserInfo.getUserInfo().addSiteWhere(qrylang); // Site조회조건을 위한 IN절 선언
//                }
            }

            logger.debug(UserInfo.getUserId() + " => privCd:" + privCd + "/authType:" + authType);
            return input;
        }catch(Exception e){
            throw new BizException("sy.err.retrieve");
        }
    }

    /**
     * Site코드 리스트 조회
     *
     * @param input 입력파라미터
     * @return Query를 수행한 결과
     * @exception Exception
     */
    public List<Map<String, Object>> retrievePrjCode(Map<String, Object> input){
    	String qrylang = StringUtil.getText(UserInfo.getUserInfo().getSiteWhere());
//        String privSiteCd = StringUtil.getText(StringUtil.getText(UserInfo.getUserInfo().getEtcInfo().get("privSiteCd")));
        String siteCd = StringUtil.getText(StringUtil.getText(UserInfo.getOrgCdChg()));

        if (qrylang.equals("")||qrylang.equals("[]")) {
            UserInfo.getUserInfo().resetSiteWhere();
            qrylang = "('" + siteCd + "')";
            UserInfo.getUserInfo().addSiteWhere(qrylang);
        }
        input.put("qrylang", ObjUtil.getSiteSql());
        return commonDao.queryForMapList("site.retrieveSite", input);
    }

    /**
     * 나의 Site코드 리스트 조회
     *
     * @param input 입력파라미터
     * @return Query를 수행한 결과
     */
    public List<Map<String, Object>> retrieveMySite(Map<String, Object> input){
        input = getPrjCondi(input);
        return commonDao.queryForMapList("site.retrieveMySite", input);
    }

    /**
     * 본부 Site코드 리스트 조회
     *
     * @param input 입력파라미터
     * @return Query를 수행한 결과
     */
    public List<Map<String, Object>> retrieveHqSite(Map<String, Object> input){
        return commonDao.queryForMapList("site.retrieveHqSite", input);
    }

    /**
     * Site코드 리스트 조회
     *
     * @param input 입력파라미터
     * @return Query를 수행한 결과
     */
    public String getPrjQuery(Map<String, Object> input){
        input = getPrjCondi(input);
        return commonDao.queryForObject("site.getPrjQuery", input, String.class);
    }

    /**
     * Site코드 세션에 기록
     *
     * @param input 입력파라미터
     */
    public Map<String, Object> changeSite(Map<String, Object> input){
        List<Map<String, Object>> result = retrievePrjCode(input);
        if(result.size() > 0){
            UserInfo.getUserInfo().setCurSite((HashMap<String, Object>)result.get(0));
            return (HashMap<String, Object>)result.get(0);
        }else{
            return new HashMap<String, Object>();
        }
    }

    /**
     * Site코드 정보 조회
     *
     * @param input 입력파라미터
     * @return Query를 수행한 결과
     */
    public List<Map<String, Object>> retrieveSiteInfo(Map<String, Object> input){
        return commonDao.queryForMapList("site.retrieveSiteInfo", input);
    }

    /**
     * 데이터 권한 정보 조회
     *
     * @param input 입력파라미터
     */
    public List<Map<String, Object>> retrieveDataPrivList(Map<String, Object> input){
        return commonDao.queryForMapList("/select/bqs/ext/system/dataPriv/retrieveDataPrivList", input);
    }

    /**
     * 데이터 권한 정보 조회
     *
     * @param input 입력파라미터
     * @exception Exception
     */
    public String getDataPrivList(List<Map<String, Object>> mData, String authType){
        String authList = "";
        for(int i = 0; i < mData.size(); i++){
            if(mData.get(i).get("authType").toString().equals(authType)){
                authList += mData.get(i).get("authType").toString() + ",";
            }
        }
        if(authList.length() > 0)
            authList = authList.substring(0, authList.length() - 1);
        return authList;
    }

}
