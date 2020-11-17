package idr.common.mlang.service;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class : 공통
 * Program Name : MlangService
 * Description : 다국어 정보를 관리하는 서비스
 * Author : DWE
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

import java.util.List;
import java.util.Map;
import java.util.Properties;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.extend.query.CommonDao;
import idr.extend.util.StringUtil;

@Service
public class MlangService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(MlangService.class);

	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

	/**
	 * 조회
	 *
	 * @param parameter
	 * @return
	 */
	public List<Map<String, Object>> retrieveMlangList(Map<String, Object> parameter) {
		logger.debug("Constants.sysCd=" + StringUtil.getText(appProperties.get("bqs.serverInfo.sysCd")));
		parameter.put("sysCd", StringUtil.getText(appProperties.get("bqs.serverInfo.sysCd")));
		return dao.queryForMapList("mlang.retrieveMlangList", parameter);
	}
}
