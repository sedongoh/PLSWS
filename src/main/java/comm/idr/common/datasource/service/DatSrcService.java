package idr.common.datasource.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.extend.query.CommonDao;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : DatSrcService
 * Description : xplatform의 transaction filtering 하는 서비스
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
@Service
public class DatSrcService {
    @Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

    /**
     * xplatform의 transaction filter 정보 조회
     * @param parameter
     * @return
     */
    public List<Map<String, Object>> retrieveDatSrcList(Map<String, Object> parameter) {
        return dao.queryForMapList("datSrc.retrieveDatSrcList", parameter);
    }
}
