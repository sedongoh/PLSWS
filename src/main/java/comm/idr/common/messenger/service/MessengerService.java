package idr.common.messenger.service;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : MessageService
 * Description : 메시지 관리 Service Class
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
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.common.messenger.domain.UcAlert;
import idr.common.utils.HttpUtil;

@Service
public class MessengerService {

	/**
	 * log 처리를 위한 변수 선언
	 */
	private static final Logger logger = LoggerFactory.getLogger(MessengerService.class);

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

	/**
	 * 메세지 목록 조회
	 *
	 * @param input
	 * @return List<Map<String, Object>>
	 */
	public void sendMessage(UcAlert alert) throws Exception{

		if(alert.getRecvID() == null)
			throw new Exception("Receive incoming user does not exist.");

		Map<String, Object> header = new HashMap<String, Object>();
		header.put("charset", "utf-8");

		String messengerUrl = (String) appProperties.get("bqs.messenger.url");

		Map<String, String> params = new HashMap<String, String>();
		params.put("Action", alert.getAction());
		params.put("MsgKey", alert.getMagKey());
		params.put("SystemName", alert.getSystemName());
		params.put("SystemName_Encode", alert.getSystemNameEncoding());
		params.put("SendID", alert.getSendId());
		params.put("SendName", alert.getSendName());
		params.put("SendName_Encode", alert.getSendNameEncoding());
		params.put("Subject", alert.getSubject());
		params.put("Subject_Encode", alert.getSubjectEncoding());
		params.put("Contents", alert.getContents());
		params.put("Contents_Encode", alert.getContentsEncoding());
		params.put("URL", alert.getUrl());
		params.put("URL_Encode", alert.getUrlEncoding());
		params.put("URL_Option", alert.getUrlOption());

		List<String> recvIDs = alert.getRecvID();
		StringBuffer recvBuffer = new StringBuffer();
		for(int i = 0 ; i < recvIDs.size() ; i++){
			if(i > 0 ) recvBuffer.append(",");
			recvBuffer.append(recvIDs.get(i));

		}

		params.put("RecvID", recvBuffer.toString());

		HttpUtil.callUrl(messengerUrl, params, header);
	}

	/**
	 * 메세지 목록 조회
	 *
	 * @param input
	 * @return List<Map<String, Object>>
	 */
	public void sendTestMessage(){
		UcAlert alert = new UcAlert();
		List<String> recvIDs =	new ArrayList<String>();

		alert.setSystemName("TEST");
		alert.setSendId("idrAdmin");
		alert.setSendName("Administrator");
		alert.setSubject("Test 메시지");
		alert.setContents("<p>Test 본문 www.naver.com</p>");

		recvIDs.add("empNo:1000001");
		recvIDs.add("empNo:1000002");
		recvIDs.add("empNo:1000003");

		alert.setRecvID(recvIDs);

		try {
			this.sendMessage(alert);
		} catch (Exception e) {
			logger.error("발송 실패");
		}

	}
}
