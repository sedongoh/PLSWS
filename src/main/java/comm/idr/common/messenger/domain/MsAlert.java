package idr.common.messenger.domain;

import java.util.List;

public class MsAlert {
	// 동작구분
	private String action = "ALERT"; // ALERT=알림, READ=읽음표시, DELETE=삭제

	// 읽기 혹은 삭제를 위한 키
	private String magKey = ""; //

	// 시스템명
	private String systemName = ""; //

	// 시스템명 Encoding
	private String systemNameEncoding = "euc-kr"; //

	// 발신자 ID
	private String sender = ""; //

	// 발신자명
	private String sendName = ""; //

	//발신자명 Encoding
	private String sendNameEncoding = "euc-kr";

    // 수신자 ID's
    private List<String> receiver = null;   // mailto:test@mail.com,empno:empno1,empno:empno2

    // 수신자 ID's
    private String receivers = null;   // mailto:88888,99999

	// 제목
	private String content_title = "";

	// 제목 Encoding
	private String subjectEncoding = "euc-kr";

    // 내용
    private String contents = "" ;
    // 내용
    private String body = "" ;

	// 내용 Encoding
	private String contentsEncoding = "euc-kr" ;

	// URL
	private String url = "";

	// URL Encoding
	private String urlEncoding = "euc-kr";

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

	public String getSender() {
		return sender;
	}

	public void setSender(String sender) {
		this.sender = sender;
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

    public List<String> getReceiver() {
        return receiver;
    }

    public void setReceiver(List<String> receiver) {
        this.receiver = receiver;
    }

    public String getReceivers() {
        return receivers;
    }

    public void setReceivers(String receivers) {
        this.receivers = receivers;
    }

	public String getContent_title() {
		return content_title;
	}

	public void setContent_title(String content_title) {
		this.content_title = content_title;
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

    public String getBody() {
        return body;
    }

    public void setBody(String body) {
        this.body = body;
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
