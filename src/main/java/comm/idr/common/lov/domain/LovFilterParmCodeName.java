package idr.common.lov.domain;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통
 * 설 명 : LovFilterParmCodeName 를 위한 domain 클래스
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
public class LovFilterParmCodeName
{
    /**
     * 입력인자명(코드용)
     */
    private String code;
    /**
     * 입력인자명(명칭용)
     */
	private String name;

	/**
	* oggCd
	*/
	private String oggCd;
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
	* oggTime
	*/
	private String oggTime;

    /**
     * @return the code
     */
    public String getCode(){
        return code;
    }

    /**
     * @param code the code to set
     */
    public void setCode(String code){
        this.code = code;
    }

    /**
     * @return the name
     */
    public String getName(){
        return name;
    }

    /**
     * @param name the name to set
     */
    public void setName(String name){
        this.name = name;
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
