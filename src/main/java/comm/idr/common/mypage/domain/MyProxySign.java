package idr.common.mypage.domain;

/**
 * 부재 및 대결자 정보 Domain
 * @author joonseokko
 *
 */
public class MyProxySign {
	private String userId; /* 사용자 ID */
	private String proxySignUserId; /* 대결자 ID */
	private String proxySignUserNm;
	private String stDt; /* 부재시작일 */
	private String edDt; /* 부재종료일 */

	private String fstRegDt; /* 등록 일시 */
	private String fstRegUserId; /* 등록자 ID */
	private String fnlEditDt; /* 최종 수정 일시 */
	private String fnlEditUserId; /* 최종 수정자 ID */
    /**
    * sysDt
    */
    private String sysDt;
 
    
    
    public String getSysDt(){
        return sysDt;
    }

    
    public void setSysDt(String sysDt){
        this.sysDt = sysDt;
    }

	/**
	* oggCd
	*/
	private String oggCd;

	/**
	* oggTime
	*/
	private String oggTime;

	public void setUserId(String userId){
		this.userId = userId;
	}
	public String getUserId(){
		return this.userId;
	}

	public void setProxySignUserId(String proxySignUserId){
		this.proxySignUserId = proxySignUserId;
	}
	public String getProxySignUserId(){
		return this.proxySignUserId;
	}

	public void setProxySignUserNm(String proxySignUserNm){
		this.proxySignUserNm = proxySignUserNm;
	}
	public String getProxySignUserNm(){
		return this.proxySignUserNm;
	}

	public void setStDt(String stDt){
		this.stDt = stDt;
	}
	public String getStDt(){
		return this.stDt;
	}

	public void setEdDt(String edDt){
		this.edDt = edDt;
	}
	public String getEdDt(){
		return this.edDt;
	}

	public void setFstRegDt(String fstRegDt) {
		this.fstRegDt = fstRegDt;
	}
	public String getFstRegDt() {
		return fstRegDt;
	}

	public void setFstRegUserId(String fstRegUserId) {
		this.fstRegUserId = fstRegUserId;
	}
	public String getFstRegUserId() {
		return fstRegUserId;
	}

	public void setFnlEditUserId(String fnlEditUserId){
		this.fnlEditUserId = fnlEditUserId;
	}
	public String getFnlEditUserId(){
		return this.fnlEditUserId;
	}

	public void setFnlEditDt(String fnlEditDt){
		this.fnlEditDt = fnlEditDt;
	}
	public String getFnlEditDt(){
		return this.fnlEditDt;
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
