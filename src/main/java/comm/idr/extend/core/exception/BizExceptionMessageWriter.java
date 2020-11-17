package idr.extend.core.exception;

import java.util.Locale;

import org.apache.commons.lang3.exception.ExceptionUtils;
import org.springframework.context.support.MessageSourceAccessor;
import org.springframework.util.StringUtils;

import idr.basis.core.mvc.BqsExceptionMessageWriter;
import idr.basis.iam.core.common.util.UserInfoHolder;
import idr.extend.core.message.LocaleManager;
import idr.extend.iam.authentication.UserDefinition;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : IDR
 * 프로그램 :
 * 설    명 : 발생한 예외 메세지를 적절한 형태로 가공하여 클라이언트로 전송한다.
 * 작 성 자 : IDR
 * 작성일자 : 2013-12-01
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 * 2013-12-01             최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 * @see idr.core.exception.BizException
 */
public class BizExceptionMessageWriter implements BqsExceptionMessageWriter {

	/**
	 * <pre>
	 * ExceptionMessageWriter에서 처리 가능한 예외를 정의한다.
	 * </pre>
	 *
	 * @param exception 예외
	 */
	public boolean accept(Exception exception) {
		return exception instanceof BizException;
	}

	/**
	 * <pre>
	 * 예외메세지를 생성한다.
	 * </pre>
	 *
	 * @param messageSourceAccessor message resource bundle을 사용하기 위한 편의 클래스
	 * @param exception 예외
	 */
	public String buildExceptionMessage(MessageSourceAccessor messageSourceAccessor, Exception exception) {
		String code = ((BizException) exception).getCode();
		String defaultMessage = ((BizException) exception).getDefaultMessage();
		Object[] arguments = ((BizException) exception).getArgs();
		String message = code;

		// bqs.sysMng.exception.useYn = true
        //SysMngUtil.sendErrorMsg(message, exception);

		if(messageSourceAccessor != null){
			try	{
			    Locale locale = new Locale("ko", "KR");
		        if(UserInfoHolder.getUserInfo(UserDefinition.class) != null) {
		            locale = LocaleManager.getUserLocale();
		        }
				message = messageSourceAccessor.getMessage(code, arguments, locale);
			}catch(Exception mex){
				message = defaultMessage;
			}

			if (!StringUtils.hasText(message)) {
				message = exception.getMessage();
			}
		}

		return String.format("%s//DETAIL//%s", message, ExceptionUtils.getStackTrace(exception));
	}

}
