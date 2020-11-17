package idr.common.lov.domain;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통
 * 설 명 : LovFilterParm 를 위한 domain 클래스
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
public class LovFilterParm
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
     * 필터인자순번
     */
	private String filtrParmSeq;
	/**
     * 표시순번
     */
	private String outSeq;
	/**
     * 인자유형
     */
	private String parmTpCd;
	/**
     * 필터인자값
     */
	private String filtrParmNm;
	/**
     * 기본값
     */
	private String basVal;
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
     * @return the filtrParmSeq
     */
    public String getFiltrParmSeq(){
        return filtrParmSeq;
    }

    /**
     * @param filtrParmSeq the filtrParmSeq to set
     */
    public void setFiltrParmSeq(String filtrParmSeq){
        this.filtrParmSeq = filtrParmSeq;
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
     * @return the parmTpCd
     */
    public String getParmTpCd(){
        return parmTpCd;
    }

    /**
     * @param parmTpCd the parmTpCd to set
     */
    public void setParmTpCd(String parmTpCd){
        this.parmTpCd = parmTpCd;
    }

    /**
     * @return the filtrParmNm
     */
    public String getFiltrParmNm(){
        return filtrParmNm;
    }

    /**
     * @param filtrParmNm the filtrParmNm to set
     */
    public void setFiltrParmNm(String filtrParmNm){
        this.filtrParmNm = filtrParmNm;
    }

    /**
     * @return the basVal
     */
    public String getBasVal(){
        return basVal;
    }

    /**
     * @param basVal the basVal to set
     */
    public void setBasVal(String basVal){
        this.basVal = basVal;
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
