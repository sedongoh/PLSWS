package idr.common.lov.domain;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통
 * 설 명 : LOV 처리를 위한 domain 클래스
 * 작 성 자 : BEQUS
 * 작성일자 :
 * 수정이력
 * --------------------------------------------------------------
 * 수정일                          이 름          사유
 * --------------------------------------------------------------
 *
 * --------------------------------------------------------------
 * </pre>
 *
 * @version 1.0
 */

public class Lov {
	/**
	 * 과거팝업순번
	 */
	private String oldPopupSeq;
	/**
	 * 팝업순번
	 */
	private String popupSeq;
	/**
	 * 팝업명
	 */
	private String popupNm;
	/**
	 * 시스템코드
	 */
	private String sysCd;
	/**
	 * 팝업타이틀
	 */
	private String popupTitle;
	/**
	 * 폭
	 */
	private String popupWidth;
	/**
	 * 높이
	 */
	private String popupHeight;
	/**
	 * X위치
	 */
	private String hrzLoca;
	/**
	 * Y위치
	 */
	private String vtcLoca;
	/**
	 * SQL
	 */
	private String quryCont;
	/**
	 * 접근url
	 */
	private String urlCont;
	/**
	 * 자동읽기여부
	 */
	private String autoReadYn;
	/**
	 * 비고
	 */
	private String rem;
	/**
	 * 등록 일시
	 */
	private String fstRegDt;
	/**
	 * 등록자 ID
	 */
	private String fstRegUserId;
	/**
	 * 최종 수정 일시
	 */
	private String fnlEditDt;
	/**
	 * 최종 수정자 ID
	 */
	private String fnlEditUserId;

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
 
    
    
    public String getSysDt(){
        return sysDt;
    }

    
    public void setSysDt(String sysDt){
        this.sysDt = sysDt;
    }

	/**
	 * @return the oldPopupSeq
	 */
	public String getOldPopupSeq() {
		return oldPopupSeq;
	}

	/**
	 * @param oldPopupSeq the oldPopupSeq to set
	 */
	public void setOldPopupSeq(String oldPopupSeq) {
		this.oldPopupSeq = oldPopupSeq;
	}

	/**
	 * @return the popupSeq
	 */
	public String getPopupSeq() {
		return popupSeq;
	}

	/**
	 * @param popupSeq the popupSeq to set
	 */
	public void setPopupSeq(String popupSeq) {
		this.popupSeq = popupSeq;
	}

	/**
	 * @return the popupNm
	 */
	public String getPopupNm() {
		return popupNm;
	}

	/**
	 * @param popupNm the popupNm to set
	 */
	public void setPopupNm(String popupNm) {
		this.popupNm = popupNm;
	}

	public String getSysCd() {
		return sysCd;
	}

	public void setSysCd(String sysCd) {
		this.sysCd = sysCd;
	}

	/**
	 * @return the popupTitle
	 */
	public String getPopupTitle() {
		return popupTitle;
	}

	/**
	 * @param popupTitle the popupTitle to set
	 */
	public void setPopupTitle(String popupTitle) {
		this.popupTitle = popupTitle;
	}

	/**
	 * @return the popupWidth
	 */
	public String getPopupWidth() {
		return popupWidth;
	}

	/**
	 * @param popupWidth the popupWidth to set
	 */
	public void setPopupWidth(String popupWidth) {
		this.popupWidth = popupWidth;
	}

	/**
	 * @return the popupHeight
	 */
	public String getPopupHeight() {
		return popupHeight;
	}

	/**
	 * @param popupHeight the popupHeight to set
	 */
	public void setPopupHeight(String popupHeight) {
		this.popupHeight = popupHeight;
	}

	/**
	 * @return the hrzLoca
	 */
	public String getHrzLoca() {
		return hrzLoca;
	}

	/**
	 * @param hrzLoca the hrzLoca to set
	 */
	public void setHrzLoca(String hrzLoca) {
		this.hrzLoca = hrzLoca;
	}

	/**
	 * @return the vtcLoca
	 */
	public String getVtcLoca() {
		return vtcLoca;
	}

	/**
	 * @param vtcLoca the vtcLoca to set
	 */
	public void setVtcLoca(String vtcLoca) {
		this.vtcLoca = vtcLoca;
	}

	/**
	 * @return the quryCont
	 */
	public String getQuryCont() {
		return quryCont;
	}

	/**
	 * @param quryCont the quryCont to set
	 */
	public void setQuryCont(String quryCont) {
		this.quryCont = quryCont;
	}

	/**
	 * @return the urlCont
	 */
	public String getUrlCont() {
		return urlCont;
	}

	/**
	 * @param urlCont the urlCont to set
	 */
	public void setUrlCont(String urlCont) {
		this.urlCont = urlCont;
	}

	/**
	 * @return the autoReadYn
	 */
	public String getAutoReadYn() {
		return autoReadYn;
	}

	/**
	 * @param autoReadYn the autoReadYn to set
	 */
	public void setAutoReadYn(String autoReadYn) {
		this.autoReadYn = autoReadYn;
	}

	/**
	 * @return the rem
	 */
	public String getRem() {
		return rem;
	}

	/**
	 * @param rem the rem to set
	 */
	public void setRem(String rem) {
		this.rem = rem;
	}

	/**
	 * @return the fstRegDt
	 */
	public String getFstRegDt() {
		return fstRegDt;
	}

	/**
	 * @param fstRegDt the fstRegDt to set
	 */
	public void setFstRegDt(String fstRegDt) {
		this.fstRegDt = fstRegDt;
	}

	/**
	 * @return the fstRegUserId
	 */
	public String getFstRegUserId() {
		return fstRegUserId;
	}

	/**
	 * @param fstRegUserId the fstRegUserId to set
	 */
	public void setFstRegUserId(String fstRegUserId) {
		this.fstRegUserId = fstRegUserId;
	}

	/**
	 * @return the fnlEditDt
	 */
	public String getFnlEditDt() {
		return fnlEditDt;
	}

	/**
	 * @param fnlEditDt the fnlEditDt to set
	 */
	public void setFnlEditDt(String fnlEditDt) {
		this.fnlEditDt = fnlEditDt;
	}

	/**
	 * @return the fnlEditUserId
	 */
	public String getFnlEditUserId() {
		return fnlEditUserId;
	}

	/**
	 * @param fnlEditUserId the fnlEditUserId to set
	 */
	public void setFnlEditUserId(String fnlEditUserId) {
		this.fnlEditUserId = fnlEditUserId;
	}

	public String getOggCd() {
		return oggCd;
	}

	public void setOggCd(String oggCd) {
		this.oggCd = oggCd;
	}

	public String getOggTime() {
		return oggTime;
	}

	public void setOggTime(String oggTime) {
		this.oggTime = oggTime;
	}

}
