package idr.common.myprcs.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import com.bqs.sys.sysmgmt.service.CommCdService;

import idr.basis.data.GridData;
import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.query.callback.AbstractRowStatusCallback;
import idr.extend.security.SecurityUtil;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : Service
 * Description :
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
public class MyPrcsService {
	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(MyPrcsService.class);

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	public List<Map<String, Object>> retrieveEQ0101P(Map<String, Object> data) {
		// TODO : 사용자 세션값에 회사코드를 추가하여 해당 값을 가져오도록 변경 필요(SDS_221207)
		data.put("companyCd", "IDR");
		return dao.queryForMapList("myprcs.retrieveEQ0101P", data);
	}

	public void saveMyPrcs(GridData<HashMap> gridData) {
		saveMyPrcsS(gridData) ;
	}
	/**
	 * Additional Position List Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveMyPrcsS(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				// TODO : 사용자 세션값에 회사코드를 추가하여 해당 값을 가져오도록 변경 필요(SDS_221207)
				record.put("companyCd", "IDR");

				dao.update("myprcs.insertEQ0101P", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("myprcs.updateEQ0101P", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("myprcs.deleteEQ0101P", record);
			}
		});
	}

}