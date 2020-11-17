package idr.common.locale.service;

import java.util.List;
import java.util.Map;
import java.util.Properties;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.basis.data.GridData;
import idr.common.locale.domain.LoclInfo;
import idr.extend.query.CommonDao;
import idr.extend.query.callback.AbstractRowStatusCallback;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : LocaleService
 * Description : 로케일정보를 조회하는 service 클래스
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
@Service
public class LocaleService {

	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(LocaleService.class);

	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

    @Autowired
    @Qualifier("appProperties")
    private Properties properties;

	/**
	 * 조회
	 *
	 * @param input
	 * @return
	 */
	public List<Map<String, Object>> retrieveLocaleList(Map<String, Object> input) {
	    String sysCd = "";
	    if(StringUtil.getText(input.get("sysCd")).equals("")) {
	        sysCd = StringUtil.getText(properties.get("bqs.serverInfo.sysCd"));
	        logger.debug("Constants.sysCd = " + sysCd);
	        input.put("sysCd", StringUtil.getText(properties.get("bqs.serverInfo.sysCd")));
	    }
		return dao.queryForMapList("locale.retrieveLocaleList", input);
	}
	/**
	 * <pre>
	 * User에 LoclCd update
	 * </pre>
	 * @param gridData
	 */
	public void updateUserLocl(GridData<LoclInfo> mData) {
		mData.forEachRow(new AbstractRowStatusCallback<LoclInfo>() {
			
			public void insert(LoclInfo record, int rowNum) {
				dao.update("locale.updateUserLocl", record);
			}
		});
	}

}
