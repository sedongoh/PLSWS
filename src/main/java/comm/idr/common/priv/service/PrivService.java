package idr.common.priv.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.extend.config.Constants;
import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.util.ObjUtil;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : PrivService
 * Description : 메뉴 및 권한 관리 위한 service 클래스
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
@Service("PrivSysService")
public class PrivService {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(PrivService.class);

    @Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

    /**
     * <pre>
     * User 리스트 조회
     * </pre>
     * @param inputData
     * @return
     */
    public List<Map<String, Object>> retrievePrivList(Map<String,Object> inputData) {
    	inputData.put("sysCd", Constants.sysCd);
        return dao.queryForMapList("priv.retrievePrivList", inputData);
    }

    /**
     * <pre>
     * 권한에 따른 메뉴 리스트 조회
     * </pre>
     * @param inputData
     * @return
     */
    public List<Map<String, Object>> retrievePrivMenuList(Map<String,Object> input) {
    	input.put("sysCd", Constants.sysCd);
    	return dao.queryForMapList("priv.retrievePrivMenuList", input);
    }

    /**
     * <pre>
     * 사용자 리스트를 조회하는 메소드
     * </pre>
     * @param inputData
     * @return
     */
    public List<Map<String, Object>> retrieveUserList(Map<String,Object> inputData) {
        return dao.queryForMapList("priv.retrieveUserList", inputData);
    }

    /**
     * <pre>
     * 사용자 Program Name 리스트 조회
     * </pre>
     * @param inputData
     * @return
     * @throws Exception
     */
    public List<Map<String, Object>> retrieveUserMenuList(Map<String,Object> inputData) {
        String privCd = StringUtil.getText(inputData.get("privCd"));
        String privCdPlus = privCd ;

        inputData.put( "seperator", "?" );
        inputData.put( "privCdPlus", privCdPlus );
        if(!privCd.equals("")) {
            // 현장 권한 여부 확인
            if (!ObjUtil.isNull(inputData.get("privCd"))) {
                inputData.put("privCd", StringUtil.convertArray(inputData.get("privCd").toString(), "+"));
            }
        }
        inputData.put("sysCd", Constants.sysCd);
        return dao.queryForMapList("priv.retrieveUserMenuList", inputData);
    }

    /**
     * <pre>
     * 권한별 메뉴목록
     * </pre>
     * @param inputData
     * @return
     */
    public List<Map<String, Object>> retrieveMenuListByPriv(Map<String,Object> inputData) {
    	inputData.put("sysCd", Constants.sysCd);
    	return dao.queryForMapList("priv.retrieveMenuListByPriv", inputData);
    }

    /**
     * <pre>
     * 권한코드 조회
     * </pre>
     * @param inputData
     * @return
     */
    public List<Map<String, Object>> retrieveMyPrivCd(Map<String,Object> input) {
    	input.put("sysCd", Constants.sysCd);
        return dao.queryForMapList("priv.retrieveMyPrivCd", input);
    }
    /**
     * <pre>
     * 발령사항 조회
     * </pre>
     * @param inputData
     * @return
     */
    public List<Map<String, Object>> retrieveMyAppt(Map<String,Object> input) {
        return dao.queryForMapList("priv.retrieveMyAppt", input);
    }

    /**
     * <pre>
     * 일반 권한 및 현장 권한 모두 추출
     * </pre>
     * @param inputData
     * @return
     */
    public List<Map<String, Object>> retrieveMyAllPrivCd(Map<String,Object> inputData) {
        List<Map<String, Object>> mData2 = new ArrayList<Map<String, Object>>();
        logger.debug("retrieveMyAllPrivCd inputData :" + inputData);
        // 시스템을 분리했기 때문에 자기도메인의 권한과 공통 권한만 조회해야 함

        String dutySysCd = StringUtil.getText(inputData.get("dutySysCd")).toUpperCase();
        if (StringUtil.getText(dutySysCd).equals("")) {
            dutySysCd = "GW" ;
        }

        List<String> dutySysCdList = new ArrayList<String>();

        if(StringUtil.getText(inputData.get("privCdAll")).equals("true")) {
//                dutySysCdList = appConfUtil.getAppSysList();
        } else {
            //dutySysCdList.add( dutySysCd );
        }

        logger.debug("dutySysCdList :" + dutySysCdList);
        inputData.put("dutySysCd", dutySysCd);
        inputData.put("userId", UserInfo.getUserId());
        List<Map<String, Object>> mData = new ArrayList<Map<String, Object>>();
        mData = retrieveMyAppt(inputData);

        List<Map<String, Object>> mData1 = new ArrayList<Map<String, Object>>();
        mData1 = retrieveMyPrivCd(inputData);

        if(inputData.get("dutySysCd") == null) {
            List<String> list = new ArrayList<String>();
            list.add("GW");
            inputData.put("dutySysCd", list);
        }

        // 같은 현장에서 복수의 권한을 갖을 경우 권한의 합으로 처리함
        for(int i=0;i<mData1.size();i++) {      //권한정보 Retrieve
            String orgCd = StringUtil.getText(mData1.get(i).get("orgCd"));
            if(orgCd.equals("")) continue;
            for(int j=0;j<mData1.size();j++) {
                if(j != i
                    && StringUtil.getText(mData1.get(j).get("orgCd")).equals(orgCd)
                    && !StringUtil.getText(mData1.get(i).get("code")).equals("")) {
                        String code = mData1.get(i).get("code").toString() + "+" + mData1.get(j).get("code").toString();
                        mData1.get(i).put("code", code);
                        String value = mData1.get(i).get("value").toString() + "+" + mData1.get(j).get("value").toString();
                        mData1.get(i).put("value", value);
                        mData1.get(j).put("code", "");
                }
            }
        }

        String codeS = "";
        for(int i=mData1.size() - 1;i>=0;i--) { //중복권한 삭제
            if(mData1.get(i).get("code").toString().equals("")) {
                mData1.remove(i);
            }
        }
        mData = mData1 ;
        return mData;
    }

    /**
     * 권한 존재 여부 확인을 하는 메소드
     * @param input
     * @return Map
     */
    public boolean isPrivMenuExist( Map<String,Object> input )  {
        if ( dao.queryForMap("priv.isPrivMenuExist", input) != null )
            return true;
        return false;
    }
}
