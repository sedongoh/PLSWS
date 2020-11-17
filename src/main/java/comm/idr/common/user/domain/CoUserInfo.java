package idr.common.user.domain;
/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class : 공통
 * Description : 사용자 정보 조회를 위한 domain 클래스
 * Author : BEQUS
 * Created Date : 2011-12-01
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
public class CoUserInfo {

  	/**
 	 * 사용자ID
 	 */
 	private String userId;
  	/**
 	 * 조직코드
 	 */
 	private String orgCd;
  	/**
 	 * 사용자유형코드
 	 */
 	private String userTpCd;
  	/**
 	 * 사용자영문명
 	 */
 	private String userNm;
  	/**
 	 * 사용여부
 	 */
 	private String useYn;
  	/**
 	 * 조직명
 	 */
	private String orgNm;

  	/**
 	 * 휴대폰 번호
 	 */
	private String mphoneNo;

	/**
	* oggCd
	*/
	private String oggCd;

	/**
	* oggTime
	*/
	private String oggTime;

	private String userPositCd;

	public String getUserPositCd() {
		return userPositCd;
	}

	public void setUserPositCd(String userPositCd) {
		this.userPositCd = userPositCd;
	}

	/**
 	 * 사용자ID getter
 	 * @return userId
 	 */
    public String getUserId() {
       return userId;
    }

 	/**
 	 * 사용자ID setter
 	 * @param userId
 	 */
    public void setUserId(String userId) {
       this.userId = userId;
    }

 	/**
 	 * 조직코드 getter
 	 * @return orgCd
 	 */
    public String getOrgCd() {
       return orgCd;
    }

 	/**
 	 * 조직코드 setter
 	 * @param orgCd
 	 */
    public void setOrgCd(String orgCd) {
       this.orgCd = orgCd;
    }

 	/**
 	 * 사용자유형코드 getter
 	 * @return userTpCd
 	 */
    public String getUserTpCd() {
       return userTpCd;
    }

 	/**
 	 * 사용자유형코드 setter
 	 * @param userTpCd
 	 */
    public void setUserTpCd(String userTpCd) {
       this.userTpCd = userTpCd;
    }

 	public String getUserNm() {
		return userNm;
	}

	public void setUserNm(String userNm) {
		this.userNm = userNm;
	}

	/**
 	 * 사용여부 getter
 	 * @return useYn
 	 */
    public String getUseYn() {
       return useYn;
    }

 	/**
 	 * 사용여부 setter
 	 * @param useYn
 	 */
    public void setUseYn(String useYn) {
       this.useYn = useYn;
    }

    /**
 	 * 조직명 getter
 	 * @return orgNm
 	 */
	public String getOrgNm() {
		return orgNm;
	}
 	/**
 	 * 조직명 setter
 	 * @param orgNm
 	 */
	public void setOrgNm(String orgNm) {
		this.orgNm = orgNm;
	}

 	public String getMphoneNo() {
		return mphoneNo;
	}

	public void setMphoneNo(String mphoneNo) {
		this.mphoneNo = mphoneNo;
	}

	/**
	* oggCd getter
	* @return oggCd
	*/
	public String getOggCd() {
		return oggCd;
	}

	/**
	* oggCd setter
	* @param oggCd
	*/
	public void setOggCd(String oggCd) {
		this.oggCd = oggCd;
	}

	/**
	* oggTime getter
	* @return oggTime
	*/
	public String getOggTime() {
		return oggTime;
	}

	/**
	* oggTime setter
	* @param oggTime
	*/
	public void setOggTime(String oggTime) {
		this.oggTime = oggTime;
	}
}
