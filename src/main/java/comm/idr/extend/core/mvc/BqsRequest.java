package idr.extend.core.mvc;

import idr.basis.core.mvc.adaptor.BqsRequestAdapter;
import idr.basis.core.mvc.adaptor.BqsRequestIF;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : IDR
 * 프로그램 :
 * 설    명 : IDR Request Adapter
 * 작 성 자 : IDR
 * 작성일자 : 2013-02-01
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 * 2013-02-01             최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
public class BqsRequest extends BqsRequestAdapter {

	/**
	 * <pre>
	 *  생성자
	 * </pre>
	 * @param request bqs request
	 */
	public BqsRequest(BqsRequestIF request) {
		super(request);
	}

}
