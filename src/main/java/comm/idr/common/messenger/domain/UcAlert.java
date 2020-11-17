package idr.common.messenger.domain;

import java.util.List;

public class UcAlert {
	// 동작구분
	private String action = "ALERT"; // ALERT=알림, READ=읽음표시, DELETE=삭제
	
	// 읽기 혹은 삭제를 위한 키
	private String magKey = ""; //

	// 시스템명
	private String systemName = ""; //

	// 시스템명 Encoding
	private String systemNameEncoding = "UTF-8"; //

	// 발신자 ID
	private String sendId = ""; //

	// 발신자명
	private String sendName = ""; //
	
	//발신자명 Encoding
	private String sendNameEncoding = "UTF-8";
	
	// 수신자 ID's
	private List<String> recvID = null;	// mailto:test@mail.com,empno:empno1,empno:empno2
	
	// 제목
	private String subject = "";
	
	// 제목 Encoding
	private String subjectEncoding = "UTF-8";
	
	// 내용
	private String contents = "" ; 
	
	// 내용 Encoding
	private String contentsEncoding = "UTF-8" ;
	
	// URL
	private String url = "";
	
	// URL Encoding
	private String urlEncoding = "UTF-8";
	
	// 브라우저 옵션
	private String UrlOption = "";

	public String getAction() {
		return action;
	}

	public void setAction(String action) {
		this.action = action;
	}

	public String getMagKey() {
		return magKey;
	}

	public void setMagKey(String magKey) {
		this.magKey = magKey;
	}

	public String getSystemName() {
		return systemName;
	}

	public void setSystemName(String systemName) {
		this.systemName = systemName;
	}

	public String getSystemNameEncoding() {
		return systemNameEncoding;
	}

	public void setSystemNameEncoding(String systemNameEncoding) {
		this.systemNameEncoding = systemNameEncoding;
	}

	public String getSendId() {
		return sendId;
	}

	public void setSendId(String sendId) {
		this.sendId = sendId;
	}

	public String getSendName() {
		return sendName;
	}

	public void setSendName(String sendName) {
		this.sendName = sendName;
	}

	public String getSendNameEncoding() {
		return sendNameEncoding;
	}

	public void setSendNameEncoding(String sendNameEncoding) {
		this.sendNameEncoding = sendNameEncoding;
	}

	public List<String> getRecvID() {
		return recvID;
	}

	public void setRecvID(List<String> recvID) {
		this.recvID = recvID;
	}

	public String getSubject() {
		return subject;
	}

	public void setSubject(String subject) {
		this.subject = subject;
	}

	public String getSubjectEncoding() {
		return subjectEncoding;
	}

	public void setSubjectEncoding(String subjectEncoding) {
		this.subjectEncoding = subjectEncoding;
	}

	public String getContents() {
		return contents;
	}

	public void setContents(String contents) {
		this.contents = contents;
	}

	public String getContentsEncoding() {
		return contentsEncoding;
	}

	public void setContentsEncoding(String contentsEncoding) {
		this.contentsEncoding = contentsEncoding;
	}

	public String getUrl() {
		return url;
	}

	public void setUrl(String url) {
		this.url = url;
	}

	public String getUrlEncoding() {
		return urlEncoding;
	}

	public void setUrlEncoding(String urlEncoding) {
		this.urlEncoding = urlEncoding;
	}

	public String getUrlOption() {
		return UrlOption;
	}

	public void setUrlOption(String urlOption) {
		UrlOption = urlOption;
	}
}
