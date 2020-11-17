package idr.common.lov.domain;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통
 * 설 명 : LovFilterRel 를 위한 domain 클래스
 * 작 성 자 :
 * 작성일자 :
 * 수정이력
 * --------------------------------------------------------------
 * 수정일                          이 름          사유
 * --------------------------------------------------------------
 *
 * --------------------------------------------------------------
 * </pre>
 * @version 1.0
 *
 */

public class LovFilterRel
{
    /**
     * 팝업순번
     */
	private String popupSeq;
	/**
     * 필터관계순번
     */
	private String filtrRltSeq;
	/**
     * 표시순번
     */
	private String outSeq;
	/**
     * 부모필터
     */
	private String prntFiltrSeq;
	/**
     * 자식필터
     */
	private String childFiltrSeq;
	/**
     * 최초등록일자
     */
	private String fstRegDt;
	/**
     * 최초등록사용자ID
     */
	private String fstRegUserId;
	/**
     * 최종수정일자
     */
	private String fnlEditDt;
	/**
     * 최종수정사용자ID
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
     * @return the popupSeq
     */
    public String getPopupSeq(){
        return popupSeq;
    }

    /**
     * @param popupSeq the popupSeq to set
     */
    public void setPopupSeq(String popupSeq){
        this.popupSeq = popupSeq;
    }

    /**
     * @return the filtrRltSeq
     */
    public String getFiltrRltSeq(){
        return filtrRltSeq;
    }

    /**
     * @param filtrRltSeq the filtrRltSeq to set
     */
    public void setFiltrRltSeq(String filtrRltSeq){
        this.filtrRltSeq = filtrRltSeq;
    }

    /**
     * @return the outSeq
     */
    public String getOutSeq(){
        return outSeq;
    }

    /**
     * @param outSeq the outSeq to set
     */
    public void setOutSeq(String outSeq){
        this.outSeq = outSeq;
    }

    /**
     * @return the prntFiltrSeq
     */
    public String getPrntFiltrSeq(){
        return prntFiltrSeq;
    }

    /**
     * @param prntFiltrSeq the prntFiltrSeq to set
     */
    public void setPrntFiltrSeq(String prntFiltrSeq){
        this.prntFiltrSeq = prntFiltrSeq;
    }

    /**
     * @return the childFiltrSeq
     */
    public String getChildFiltrSeq(){
        return childFiltrSeq;
    }

    /**
     * @param childFiltrSeq the childFiltrSeq to set
     */
    public void setChildFiltrSeq(String childFiltrSeq){
        this.childFiltrSeq = childFiltrSeq;
    }

    /**
     * @return the fstRegDt
     */
    public String getFstRegDt(){
        return fstRegDt;
    }

    /**
     * @param fstRegDt the fstRegDt to set
     */
    public void setFstRegDt(String fstRegDt){
        this.fstRegDt = fstRegDt;
    }

    /**
     * @return the fstRegUserId
     */
    public String getFstRegUserId(){
        return fstRegUserId;
    }

    /**
     * @param fstRegUserId the fstRegUserId to set
     */
    public void setFstRegUserId(String fstRegUserId){
        this.fstRegUserId = fstRegUserId;
    }

    /**
     * @return the fnlEditDt
     */
    public String getFnlEditDt(){
        return fnlEditDt;
    }

    /**
     * @param fnlEditDt the fnlEditDt to set
     */
    public void setFnlEditDt(String fnlEditDt){
        this.fnlEditDt = fnlEditDt;
    }

    /**
     * @return the fnlEditUserId
     */
    public String getFnlEditUserId(){
        return fnlEditUserId;
    }

    /**
     * @param fnlEditUserId the fnlEditUserId to set
     */
    public void setFnlEditUserId(String fnlEditUserId){
        this.fnlEditUserId = fnlEditUserId;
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
