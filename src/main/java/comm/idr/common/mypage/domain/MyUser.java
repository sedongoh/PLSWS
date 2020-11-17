package idr.common.mypage.domain;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : 공통
 * 설    명 : 사용자 정보 처리를 위한 domain 클래스
 * 작 성 자 : BEQUS
 * 작성일자 : 2013-12-01
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
public class MyUser {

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
 	 * 사용자명 = 사용자한글명
 	 */
 	private String userName;
    /**
     * 사용자한글명
     */
    private String userKnm;
  	/**
 	 * 사용자영문명
 	 */
 	private String userEnm;
  	/**
 	 * 비밀번호
 	 */
 	private String pwd;
  	/**
 	 * 비밀번호변경일시
 	 */
 	private String pwdChgDt;
  	/**
 	 * 이메일
 	 */
 	private String email;
  	/**
 	 * 전화번호
 	 */
 	private String telno;
  	/**
 	 * 휴대폰번호
 	 */
 	private String mphoneNo;
  	/**
 	 * 팩스번호
 	 */
 	private String faxno;
  	/**
 	 * 우편번호
 	 */
 	private String zipcd;
  	/**
 	 * 기본주소
 	 */
 	private String basAddr;
  	/**
 	 * 상세주소
 	 */
 	private String dtlAddr;
  	/**
 	 * 국가코드
 	 */
 	private String natCd;
  	/**
 	 * 로케일코드
 	 */
 	private String loclCd;
    /**
 	 * 사용여부
 	 */
 	private String useYn;
  	/**
 	 * 최초등록일시
 	 */
 	private String fstRegDt;
  	/**
 	 * 최초등록사용자ID
 	 */
 	private String fstRegUserId;
  	/**
 	 * 최종수정일시
 	 */
 	private String fnlEditDt;
  	/**
 	 * 최종수정사용자ID
 	 */
 	private String fnlEditUserId;
  	/**
 	 * 조직명
 	 */
	private String orgNm;
  	/**
 	 * 직위
 	 */
	private String userPositCd ;
  	/**
 	 * 직책
 	 */
	private String userRpswrkCd ;
  	/**
 	 * 직종
 	 */
	private String userJobspCd ;
  	/**
 	 * 패스워드변경여부
 	 */
	private String pwdChgYn ;

	/**
	* oggCd
	*/
	private String oggCd;

	/**
	* oggTime
	*/
	private String oggTime;
    /**
    * sysDt
    */
    private String sysDt;
 
    /**
    * sysDt
    */
    private String dateFormat;
 
       
    public String getDateFormat(){
        return dateFormat;
    }


    
    public void setDateFormat(String dateFormat){
        this.dateFormat = dateFormat;
    }


    public String getSysDt(){
        return sysDt;
    }

    
    public void setSysDt(String sysDt){
        this.sysDt = sysDt;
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

 	/**
 	 * 사용자한글명 getter
 	 * @return userKnm
 	 */
    public String getUserKnm() {
       return userKnm;
    }

 	/**
 	 * 사용자한글명 setter
 	 * @param userKnm
 	 */
    public void setUserKnm(String userKnm) {
       this.userKnm = userKnm;
    }

 	/**
 	 * 사용자영문명 getter
 	 * @return userEnm
 	 */
    public String getUserEnm() {
       return userEnm;
    }

 	/**
 	 * 사용자영문명 setter
 	 * @param userEnm
 	 */
    public void setUserEnm(String userEnm) {
       this.userEnm = userEnm;
    }

 	/**
 	 * 비밀번호 getter
 	 * @return pwd
 	 */
    public String getPwd() {
       return pwd;
    }

 	/**
 	 * 비밀번호 setter
 	 * @param pwd
 	 */
    public void setPwd(String pwd) {
       this.pwd = pwd;
    }

 	/**
 	 * 비밀번호변경일시 getter
 	 * @return pwdChgDt
 	 */
    public String getPwdChgDt() {
       return pwdChgDt;
    }

 	/**
 	 * 비밀번호변경일시 setter
 	 * @param pwdChgDt
 	 */
    public void setPwdChgDt(String pwdChgDt) {
       this.pwdChgDt = pwdChgDt;
    }

 	/**
 	 * 이메일 getter
 	 * @return email
 	 */
    public String getEmail() {
       return email;
    }

 	/**
 	 * 이메일 setter
 	 * @param email
 	 */
    public void setEmail(String email) {
       this.email = email;
    }

 	/**
 	 * 전화번호 getter
 	 * @return telno
 	 */
    public String getTelno() {
       return telno;
    }

 	/**
 	 * 전화번호 setter
 	 * @param telno
 	 */
    public void setTelno(String telno) {
       this.telno = telno;
    }

 	/**
 	 * 휴대폰번호 getter
 	 * @return mphoneNo
 	 */
    public String getMphoneNo() {
       return mphoneNo;
    }

 	/**
 	 * 휴대폰번호 setter
 	 * @param mphoneNo
 	 */
    public void setMphoneNo(String mphoneNo) {
       this.mphoneNo = mphoneNo;
    }

 	/**
 	 * 팩스번호 getter
 	 * @return faxno
 	 */
    public String getFaxno() {
       return faxno;
    }

 	/**
 	 * 팩스번호 setter
 	 * @param faxno
 	 */
    public void setFaxno(String faxno) {
       this.faxno = faxno;
    }

 	/**
 	 * 우편번호 getter
 	 * @return zipcd
 	 */
    public String getZipcd() {
       return zipcd;
    }

 	/**
 	 * 우편번호 setter
 	 * @param zipcd
 	 */
    public void setZipcd(String zipcd) {
       this.zipcd = zipcd;
    }

 	/**
 	 * 기본주소 getter
 	 * @return basAddr
 	 */
    public String getBasAddr() {
       return basAddr;
    }

 	/**
 	 * 기본주소 setter
 	 * @param basAddr
 	 */
    public void setBasAddr(String basAddr) {
       this.basAddr = basAddr;
    }

 	/**
 	 * 상세주소 getter
 	 * @return dtlAddr
 	 */
    public String getDtlAddr() {
       return dtlAddr;
    }

 	/**
 	 * 상세주소 setter
 	 * @param dtlAddr
 	 */
    public void setDtlAddr(String dtlAddr) {
       this.dtlAddr = dtlAddr;
    }

 	/**
 	 * 국가코드 getter
 	 * @return natCd
 	 */
    public String getNatCd() {
       return natCd;
    }

 	/**
 	 * 국가코드 setter
 	 * @param natCd
 	 */
    public void setNatCd(String natCd) {
       this.natCd = natCd;
    }

 	/**
 	 * 로케일코드 getter
 	 * @return loclCd
 	 */
    public String getLoclCd() {
       return loclCd;
    }

 	/**
 	 * 로케일코드 setter
 	 * @param loclCd
 	 */
    public void setLoclCd(String loclCd) {
       this.loclCd = loclCd;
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
 	 * 최초등록일시 getter
 	 * @return fstRegDt
 	 */
    public String getFstRegDt() {
       return fstRegDt;
    }

 	/**
 	 * 최초등록일시 setter
 	 * @param fstRegDt
 	 */
    public void setFstRegDt(String fstRegDt) {
       this.fstRegDt = fstRegDt;
    }

 	/**
 	 * 최초등록사용자ID getter
 	 * @return fstRegUserId
 	 */
    public String getFstRegUserId() {
       return fstRegUserId;
    }

 	/**
 	 * 최초등록사용자ID setter
 	 * @param fstRegUserId
 	 */
    public void setFstRegUserId(String fstRegUserId) {
       this.fstRegUserId = fstRegUserId;
    }

 	/**
 	 * 최종수정일시 getter
 	 * @return fnlEditDt
 	 */
    public String getFnlEditDt() {
       return fnlEditDt;
    }

 	/**
 	 * 최종수정일시 setter
 	 * @param fnlEditDt
 	 */
    public void setFnlEditDt(String fnlEditDt) {
       this.fnlEditDt = fnlEditDt;
    }

 	/**
 	 * 최종수정사용자ID getter
 	 * @return fnlEditUserId
 	 */
    public String getFnlEditUserId() {
       return fnlEditUserId;
    }

 	/**
 	 * 최종수정사용자ID setter
 	 * @param fnlEditUserId
 	 */
    public void setFnlEditUserId(String fnlEditUserId) {
       this.fnlEditUserId = fnlEditUserId;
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
 	/**
 	 * 사용자명 setter
 	 * @param userName
 	 */
    public void setUserName(String userName){
        this.userName = userName;
    }
    /**
 	 * 사용자명 getter
 	 * @return userName
 	 */
    public String getUserName(){
        return userName;
    }

    public String getUserPositCd() {
		return userPositCd;
	}

	public void setUserPositCd(String userPositCd) {
		this.userPositCd = userPositCd;
	}

	public String getUserRpswrkCd() {
		return userRpswrkCd;
	}

	public void setUserRpswrkCd(String userRpswrkCd) {
		this.userRpswrkCd = userRpswrkCd;
	}

	public String getUserJobspCd() {
		return userJobspCd;
	}

	public void setUserJobspCd(String userJobspCd) {
		this.userJobspCd = userJobspCd;
	}

	public String getPwdChgYn() {
		return pwdChgYn;
	}

	public void setPwdChgYn(String pwdChgYn) {
		this.pwdChgYn = pwdChgYn;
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
