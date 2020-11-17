package idr.common.lov.domain;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통
 * 설 명 : LOV Sql을 위한 domain 클래스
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

public class LovSql
{
    /**
     * SqlText
     */
	private String sqlText;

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
     * @return the sqlText
     */
    public String getSqlText(){
        return sqlText;
    }

    /**
     * @param sqlText the sqlText to set
     */
    public void setSqlText(String sqlText){
        this.sqlText = sqlText;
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
