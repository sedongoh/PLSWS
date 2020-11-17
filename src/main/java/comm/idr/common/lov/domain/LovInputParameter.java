package idr.common.lov.domain;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통
 * 설 명 : LOV 관리를 위한 domain 클래스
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

public class LovInputParameter
{
    /**
     * 팝업순번
     */
	private String popupSeq;
	/**
     * 파라메타순번
     */
	private String inputParmSeq;
	/**
     * 출력순번
     */
	private String outSeq;
	/**
     * 파라메타 타입
     */
	private String parmTpCd;
	/**
     * 파라메타명
     */
	private String parmNm;
	/**
     * 기본값
     */
	private String basVal;
	/**
     * 세션변수여부
     */
	private String sessVarUseYn;
	/**
     * 세션변수이름
     */
	private String sessVarNm;
	/**
     * 등록 일시
     */
	private String fstRegDt;
	/**
     * 등록자 ID
     */
	private String fstRegUserId;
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
     * @return the inputParmSeq
     */
    public String getInputParmSeq(){
        return inputParmSeq;
    }

    /**
     * @param inputParmSeq the inputParmSeq to set
     */
    public void setInputParmSeq(String inputParmSeq){
        this.inputParmSeq = inputParmSeq;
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
     * @return the parmNm
     */
    public String getParmNm(){
        return parmNm;
    }

    /**
     * @param parmNm the parmNm to set
     */
    public void setParmNm(String parmNm){
        this.parmNm = parmNm;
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
     * @return the sessVarUseYn
     */
    public String getSessVarUseYn(){
        return sessVarUseYn;
    }

    /**
     * @param sessVarUseYn the sessVarUseYn to set
     */
    public void setSessVarUseYn(String sessVarUseYn){
        this.sessVarUseYn = sessVarUseYn;
    }

    /**
     * @return the sessVarNm
     */
    public String getSessVarNm(){
        return sessVarNm;
    }

    /**
     * @param sessVarNm the sessVarNm to set
     */
    public void setSessVarNm(String sessVarNm){
        this.sessVarNm = sessVarNm;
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
