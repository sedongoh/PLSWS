package idr.common.lov.domain;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통
 * 설 명 : LOV 관리를 위한 domain 클래스
 * 작 성 자 : BEQUS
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
public class LovColumn
{
    /**
     * 팝업순번
     */
	private String popupSeq;
	/**
     * 출력순번
     */
	private String clmnSeq;
	/**
     * 팝업순번
     */
	private String outSeq;
	/**
     * 컬럼명
     */
	private String clmnNm;
	/**
     * 컬럼타이틀
     */
	private String clmnTitle;
	/**
     * 폭
     */
	private String clmnWidth;
	/**
     * 정렬
     */
	private String arrayCd;
	/**
     * 출력형식
     */
	private String outForm;
	/**
     * 표시여부
     */
	private String scrnOutYn;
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
     * @return the clmnSeq
     */
    public String getClmnSeq(){
        return clmnSeq;
    }

    /**
     * @param clmnSeq the clmnSeq to set
     */
    public void setClmnSeq(String clmnSeq){
        this.clmnSeq = clmnSeq;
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
     * @return the clmnNm
     */
    public String getClmnNm(){
        return clmnNm;
    }

    /**
     * @param clmnNm the clmnNm to set
     */
    public void setClmnNm(String clmnNm){
        this.clmnNm = clmnNm;
    }

    /**
     * @return the clmnTitle
     */
    public String getClmnTitle(){
        return clmnTitle;
    }

    /**
     * @param clmnTitle the clmnTitle to set
     */
    public void setClmnTitle(String clmnTitle){
        this.clmnTitle = clmnTitle;
    }

    /**
     * @return the clmnWidth
     */
    public String getClmnWidth(){
        return clmnWidth;
    }

    /**
     * @param clmnWidth the clmnWidth to set
     */
    public void setClmnWidth(String clmnWidth){
        this.clmnWidth = clmnWidth;
    }

    /**
     * @return the arrayCd
     */
    public String getArrayCd(){
        return arrayCd;
    }

    /**
     * @param arrayCd the arrayCd to set
     */
    public void setArrayCd(String arrayCd){
        this.arrayCd = arrayCd;
    }

    /**
     * @return the outForm
     */
    public String getOutForm(){
        return outForm;
    }

    /**
     * @param outForm the outForm to set
     */
    public void setOutForm(String outForm){
        this.outForm = outForm;
    }

    /**
     * @return the scrnOutYn
     */
    public String getScrnOutYn(){
        return scrnOutYn;
    }

    /**
     * @param scrnOutYn the scrnOutYn to set
     */
    public void setScrnOutYn(String scrnOutYn){
        this.scrnOutYn = scrnOutYn;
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
