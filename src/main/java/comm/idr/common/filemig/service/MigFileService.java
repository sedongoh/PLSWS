package idr.common.filemig.service;

import java.util.List;
import java.util.Map;
import java.util.Properties;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 :
 * 프로그램 : MigFileController
 * 설    명 : File Migration을 처리하기위한 서비스
 * 작 성 자 : BEQUS
 * 작성일자 : 2013.04.17
 * 수정이력 :
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 * 2013.04.12    BEQUS    최초  작성1
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
@Service
public class MigFileService {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(MigFileService.class);

	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

/*	@Autowired
	@Qualifier("6thDB")
	private CommonDao xvarmDao;*/

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;


	/**
	 * Mig 대상 첨부 목록 조회
	 *
	 * @param  Map
	 * @return List<Map<String, Object>>
	 * @exception Exception
	 */
	public List<Map<String, Object>> retrieveMigFileList(Map<String, Object> input) {
		return dao.queryForMapList("migFiles.retrieveMigFileList", input);
	}

	/**
	 * test 용
	 *
	 * @param  Map
	 * @return List<Map<String, Object>>
	 * @exception Exception
	 */
	public List<Map<String, Object>> retrieveXvarmList(Map<String, Object> input) {
		return null; //xvarmDao.queryForMapList("xvarmFiles.retrieveXvarmList", input);
	}

	/**
	 * xvarm 정보 update
	 *
	 * @param List<Map<String, Object>>
	 * @exception Exception
	 */
	public void updateMigXvarmInfo (List<Map<String, String>> mData) {
		String userId = StringUtil.getText(UserInfo.getUserId());

		if (userId == null || userId.equals("")) {
			userId = "MIG";
		}

		for (int i = 0; i < mData.size(); ++i) {
			Map<String, String> input = mData.get(i);
			input.put("fnlEditUserId", userId);
			int updResult = 1;//xvarmDao.update("xvarmFiles.updateXvarmFileInfo", input);

			if ( updResult != 1) {
				//System.out.println(" can't update file info ");
			}
		}
	}


}

