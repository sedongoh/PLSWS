package idr.common.lov.domain;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통
 * 설 명 : LovFilter를 위한 domain 클래스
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
public class LovFilter
{
    /**
     * 팝업순번
     */
    private String popupSeq;
    /**
     * 필터순번
     */
	private String filtrSeq;
	/**
     * 표시순번
     */
	private String outSeq;
	/**
     * 필터명
     */
	private String filtrNm;
	/**
     * 필터유형
     */
	private String filtrTp;
	/**
     * 날짜유형
     */
	private String ymdTp;
	/**
     * 기본값입력인자명
     */
	private String basValInputParmNm;
	/**
     * 결과값입력인자명
     */
	private String outcomValInputParmNm;
	/**
     * 라벨명
     */
	private String labelNm;
	/**
     * 라벨넓이
     */
	private String labelWidth;
	/**
     * 박스넓이
     */
	private String boxWidth;
	/**
     * 쿼리내용
     */
	private String quryCont;
	/**
     * 표시컬럼명
     */
	private String outClmnNm;
	/**
     * 값컬럼명
     */
	private String valClmnNm;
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
     * @return the filtrSeq
     */
    public String getFiltrSeq(){
        return filtrSeq;
    }

    /**
     * @param filtrSeq the filtrSeq to set
     */
    public void setFiltrSeq(String filtrSeq){
        this.filtrSeq = filtrSeq;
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
     * @return the filtrNm
     */
    public String getFiltrNm(){
        return filtrNm;
    }

    /**
     * @param filtrNm the filtrNm to set
     */
    public void setFiltrNm(String filtrNm){
        this.filtrNm = filtrNm;
    }

    /**
     * @return the filtrTp
     */
    public String getFiltrTp(){
        return filtrTp;
    }

    /**
     * @param filtrTp the filtrTp to set
     */
    public void setFiltrTp(String filtrTp){
        this.filtrTp = filtrTp;
    }

    /**
     * @return the ymdTp
     */
    public String getYmdTp(){
        return ymdTp;
    }

    /**
     * @param ymdTp the ymdTp to set
     */
    public void setYmdTp(String ymdTp){
        this.ymdTp = ymdTp;
    }

    /**
     * @return the basValInputParmNm
     */
    public String getBasValInputParmNm(){
        return basValInputParmNm;
    }

    /**
     * @param basValInputParmNm the basValInputParmNm to set
     */
    public void setBasValInputParmNm(String basValInputParmNm){
        this.basValInputParmNm = basValInputParmNm;
    }

    /**
     * @return the outcomValInputParmNm
     */
    public String getOutcomValInputParmNm(){
        return outcomValInputParmNm;
    }

    /**
     * @param outcomValInputParmNm the outcomValInputParmNm to set
     */
    public void setOutcomValInputParmNm(String outcomValInputParmNm){
        this.outcomValInputParmNm = outcomValInputParmNm;
    }

    /**
     * @return the labelNm
     */
    public String getLabelNm(){
        return labelNm;
    }

    /**
     * @param labelNm the labelNm to set
     */
    public void setLabelNm(String labelNm){
        this.labelNm = labelNm;
    }

    /**
     * @return the labelWidth
     */
    public String getLabelWidth(){
        return labelWidth;
    }

    /**
     * @param labelWidth the labelWidth to set
     */
    public void setLabelWidth(String labelWidth){
        this.labelWidth = labelWidth;
    }

    /**
     * @return the boxWidth
     */
    public String getBoxWidth(){
        return boxWidth;
    }

    /**
     * @param boxWidth the boxWidth to set
     */
    public void setBoxWidth(String boxWidth){
        this.boxWidth = boxWidth;
    }

    /**
     * @return the quryCont
     */
    public String getQuryCont(){
        return quryCont;
    }

    /**
     * @param quryCont the quryCont to set
     */
    public void setQuryCont(String quryCont){
        this.quryCont = quryCont;
    }

    /**
     * @return the outClmnNm
     */
    public String getOutClmnNm(){
        return outClmnNm;
    }

    /**
     * @param outClmnNm the outClmnNm to set
     */
    public void setOutClmnNm(String outClmnNm){
        this.outClmnNm = outClmnNm;
    }

    /**
     * @return the valClmnNm
     */
    public String getValClmnNm(){
        return valClmnNm;
    }

    /**
     * @param valClmnNm the valClmnNm to set
     */
    public void setValClmnNm(String valClmnNm){
        this.valClmnNm = valClmnNm;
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
