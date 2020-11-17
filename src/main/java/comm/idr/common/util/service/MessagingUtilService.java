package idr.common.util.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.common.messenger.domain.UcAlert;
import idr.common.messenger.service.MessengerService;
import idr.common.utils.MailUtil;
import idr.extend.core.exception.BizException;
import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : UtilService
 * Description : Util 처리를 위한 service 클래스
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
public class MessagingUtilService {

	/**
	 * DB처리를 위한 공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

    @Autowired
    private MessengerService messengerService;

    @Autowired
    private MailUtil mailUtil;

	/**
	 * <pre>
	 * 메신저 알림과 메일을 한꺼 번에 처리함
	 *
	 * </pre>
	 *
	 * @param data
	 * 			- sysNm : (String) - 선택 [Default : 프로퍼티(bqs.serverInfo.systemNm)]
	 * 			- userId : (String) - 필수(세션)
	 * 			- email : (String) - 필수(세션)
	 * 			- userNm : (String) - 필수(세션)
	 * 			- toUsers : (List<Map<String, Object>) - 필수키 {userId, email}
	 * 			- title : (String) - 선택
	 * 			- content : (String) - 선택
	 * 			- bodyTemplate : (String) - 선택
	 * 			- inputData : (Map<String, Object>) - 선택
	 * 			- attachs : (Map<String, Object>) - idr.common.mail.Mail.java 참고
	 * 	## 예외 bodyTemplate가 값이 존재할경우 메일의 본문은 bodyTemplate가 되고,
	 *  ##     bodyTemplate가 값이 존재하지 않을 경우 메일 본문은 content가 된다.
	 *
	 * @return @
	 */
	public void sendMessaging(Map<String, Object> data) {

		UcAlert alert = new UcAlert();
		Map<String, Object> mailData = new HashMap<String, Object>();

		String isAllUser = (String) (data.get("isAllUser") == null ? "N" : data.get("isAllUser"));
		List<Map<String, Object>> users = (List<Map<String, Object>>) data.get("toUsers");
		List<String> userIds = new ArrayList<String>();	// 사용자의 환경설정을 가지고 오기 위한 User ID
		List<String> msgUserIds = new ArrayList<String>();	// 메신저 발송인 승인되어 있는 User ID
		StringBuffer emails = new StringBuffer();	// 이메일 발송이 승인 되어 있는 User의 e-Mail Addr
		String userId = StringUtil.getText(data.get("userId"));
		String userNm = StringUtil.getText(data.get("userNm"));
		String email = StringUtil.getText(data.get("email"));

		// 쓰레드 처리로 인해 세션정보가 없을수도 있음
		try{
			userId = userId.equals("") ? StringUtil.getText(UserInfo.getUserNm()): userId;
			userNm = userNm.equals("") ? StringUtil.getText(UserInfo.getUserId()): userNm;
			email = email.equals("") ? StringUtil.getText(UserInfo.getUserInfo().getEmail()): email;
		}catch(Exception e){}

		// 수신자의 상태를 가지고 오기위해 수신자Id를
		for(int i = 0 ; i < users.size(); i++){
			userIds.add(StringUtil.getText(users.get(i).get("userId")));
		}

		/* 개인 환경설정 정보를 호출함.*/
		Map<String, Object> param = new HashMap<String, Object>();
		if(isAllUser.equals("N"))
			param.put("userIds", userIds);
		List<Map<String, Object>> perEnvList = dao.queryForMapList("PerEnvSet.retrievePerEnvSetList", param);

		// 메신저 메시지 발송 시작
		// 시스템명을 입력함.
		if(StringUtil.getText(data.get("sysNm")).equals(""))
			alert.setSystemName(StringUtil.getText(appProperties.get("bqs.serverInfo.systemNm")));
		else
			alert.setSystemName(StringUtil.getText(data.get("sysNm")));

		alert.setSendId(userId);	// 발송자 Id
		alert.setSendName(userNm);	// 발송자명
		alert.setSubject(StringUtil.getText(data.get("title")));	// 메시지제목
		alert.setContents(StringUtil.getText(data.get("content")));	// 메시지 내용

		// 지정된 사용자 정보중 메신저 수신이 승인 되어 있는 사용자를 묶는다.
		for(int i = 0 ; i < perEnvList.size(); i++){
			Map<String, Object> perEnv = null;
			if(isAllUser.equals("Y")){
				perEnv = perEnvList.get(i);
			}else{
				for(int j = 0 ; j < users.size(); j++){
					if(perEnvList.get(i).get("userId").equals(users.get(j).get("userId"))){
						perEnv = perEnvList.get(i);
						break;
					}
				}
			}

			if(perEnv != null){
				if(perEnv.get("msgSendYn").equals("Y"))
					msgUserIds.add(StringUtil.getText(perEnv.get("userId")));
			}
		}

		// 수신받을 사용자가 존재 할경우 메신저로 메시지를 발송함
		if(msgUserIds.size() > 0){
			alert.setRecvID(msgUserIds);

			try {
				messengerService.sendMessage(alert);
			} catch (Exception e) {
				throw new BizException(e.getMessage());
			}
		}
		// 메신저 메시지 발송 종료

		// 이메일 발송 시작
		mailData.put("fromMailId", email);	//발송자의 e-mail주소
		mailData.put("fromMailName", userNm);	// 발송자 명
		mailData.put("mailSubject", StringUtil.getText(data.get("title")));	// e-mail 제목
		mailData.put("attachs", data.get("attachs"));	// 첨부파일

		if(!StringUtil.getText(data.get("bodyTemplate")).equals("")){	// 본문 내용을 템플릿으로 전송함.
			mailData.put("bodyTemplate", StringUtil.getText(data.get("bodyTemplate")));
			Map<String, Object> inputData = (Map<String, Object>) data.get("inputData");
			mailData.putAll(inputData);
		}else{															// 본문 내용을 입력 받은 값으로 전송함
			mailData.put("htmlBody", StringUtil.getText(data.get("content")));
		}

		// 지정된 사용자 정보중 e-mail 수신이 승인 되어 있는 사용자를 묶는다.
		for(int i = 0 ; i < perEnvList.size(); i++){
			Map<String, Object> perEnv = null;
			if(isAllUser.equals("Y")){
				perEnv = perEnvList.get(i);
			}else{
				for(int j = 0 ; j < users.size(); j++){
					if(perEnvList.get(i).get("userId").equals(users.get(j).get("userId"))){
						perEnv = perEnvList.get(i);
						break;
					}
				}
			}

			if(perEnv != null){
				if(perEnv.get("emailSendYn").equals("Y")){
					if(emails.length() > 0)
						emails.append(";");
					emails.append(StringUtil.getText(perEnv.get("email")));
				}
			}
		}

		// 수신받을 사용자가 존재 할경우 e-mail을 발송함
		if(!emails.equals("")){
			mailData.put("mailId", emails);

	        try{
	            mailUtil.sendMail(mailData);
	        }catch(Exception e){
				throw new BizException(e.getMessage());
	        }
		}
        // 이메일 발송 종료

	}
	//retrieve Authority User
	public List<Map<String, Object>> retrievePrivUser(Map<String,Object> inputData) {
	    return dao.queryForMapList("util.retrievePrivUser", inputData);
	}
	//retrieve Authority send Message
	public void sendMessagingPriv(Map<String, Object> data) {
        List<Map<String, Object>> mData = new ArrayList<Map<String, Object>>();
        mData = retrievePrivUser(data);
        data.put("toUsers", mData);

    	sendMessaging(data);
	}
	//retrieve All User
	public List<Map<String, Object>> retrieveAllUser(Map<String,Object> inputData) {
	    return dao.queryForMapList("util.retrieveAllUser", inputData);
	}
	//retrieve All send Message
	public void sendMessagingAllUser(Map<String, Object> data) {
        List<Map<String, Object>> mData = new ArrayList<Map<String, Object>>();
        //mData = retrieveAllUser(data);
        data.put("toUsers", mData);
        data.put("isAllUser", "Y");

    	sendMessaging(data);
	}

	//retrieve User
	public List<Map<String, Object>> retrieveUser(Map<String,Object> inputData) {
	    return dao.queryForMapList("util.retrieveUser", inputData);
	}
	//retrieve All send Message
	public void sendMessagingUser(Map<String, Object> data) {
        List<Map<String, Object>> mData = new ArrayList<Map<String, Object>>();
        mData = retrieveUser(data);
        data.put("toUsers", mData);

    	sendMessaging(data);
	}

	//retrieve Site/Dept. User
	public List<Map<String, Object>> retrieveOrgUser(Map<String,Object> inputData) {
	    return dao.queryForMapList("util.retrieveOrgUser", inputData);
	}
	//retrieve Site/Dept. send Message
	public void sendMessagingOrgUser(Map<String, Object> data) {
        List<Map<String, Object>> mData = new ArrayList<Map<String, Object>>();
        mData = retrieveOrgUser(data);
        data.put("toUsers", mData);

    	sendMessaging(data);
	}
}
