package idr.extend.core.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

import idr.basis.core.exception.CoreBizException;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : IDR
 * 프로그램 :
 * 설    명 : 일반적인 비즈니스 예외를 던지는 경우 사용하는 예외 클래스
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
@ResponseStatus(HttpStatus.OK)
public class BizException extends CoreBizException {
	public BizException(String code) {
		super(code);
	}

	public BizException(String code, Exception ex) {
		super(code, ex);
	}

	public BizException(String code, Object[] arguments) {
		super(code, arguments);
	}

	public BizException(String code, Object[] arguments, Exception ex) {
		super(code, arguments, ex);
	}

	public BizException(String code, String defaultMessage, Object[] arguments) {
		super(code, defaultMessage, arguments);
	}

	public BizException(String code, String defaultMessage, Object[] arguments, Exception ex) {
		super(code, defaultMessage, arguments, ex);
	}

	public String getCode() {
		return this.code;
	}

	public String getDefaultMessage() {
		return this.defaultMessage;
	}

	public Object[] getArgs() {
		return this.arguments;
	}
}