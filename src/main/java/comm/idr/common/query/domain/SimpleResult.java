package idr.common.query.domain;

/**
 * <pre>
 * --------------------------------------------------------------
 * System Class : 공통
 * 설 명 : 단순 리턴
 * Author :
 * Created Date :
 * History
 * --------------------------------------------------------------
 * Updated Date                          이 름          Reason
 * --------------------------------------------------------------
 *
 * --------------------------------------------------------------
 * </pre>
 *
 * @version 1.0
 */
public class SimpleResult {
	/**
	 * result
	 */
	private String result;

	/**
	 * oggCd
	 */
	private String oggCd;

	/**
	 * oggTime
	 */
	private String oggTime;

	/**
	 * @return the result
	 */
	public String getResult() {
		return result;
	}

	/**
	 * @param result the result to set
	 */
	public void setResult(String result) {
		this.result = result;
	}

	/**
	 * oggCd getter
	 *
	 * @return oggCd
	 */
	public String getOggCd() {
		return oggCd;
	}

	/**
	 * oggCd setter
	 *
	 * @param oggCd
	 */
	public void setOggCd(String oggCd) {
		this.oggCd = oggCd;
	}

	/**
	 * oggTime getter
	 *
	 * @return oggTime
	 */
	public String getOggTime() {
		return oggTime;
	}

	/**
	 * oggTime setter
	 *
	 * @param oggTime
	 */
	public void setOggTime(String oggTime) {
		this.oggTime = oggTime;
	}
}
