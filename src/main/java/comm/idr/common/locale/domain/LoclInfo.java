package idr.common.locale.domain;


/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name :
 * Description : 사용자 정보  q정의 (CO_USER 사용자 정보를 참조 한다.)
 * Author :
 * Created Date : 2012-06-25
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 * 2012-06-25             최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
public class LoclInfo {

    private String userId; //사용자ID

    private String loclCd; //로케일 CD

	public String getUserId() {
		return userId;
	}

	public void setUserId(String userId) {
		this.userId = userId;
	}

	public String getLoclCd() {
		return loclCd;
	}

	public void setLoclCd(String loclCd) {
		this.loclCd = loclCd;
	}

}
