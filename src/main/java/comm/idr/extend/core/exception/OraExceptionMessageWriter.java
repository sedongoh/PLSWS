package idr.extend.core.exception;

import java.sql.SQLException;
import java.util.Locale;

import org.apache.commons.lang3.exception.ExceptionUtils;
import org.springframework.context.support.MessageSourceAccessor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.BadSqlGrammarException;
import org.springframework.jdbc.UncategorizedSQLException;

import idr.basis.core.mvc.BqsExceptionMessageWriter;
import idr.basis.iam.core.common.util.UserInfoHolder;
import idr.extend.core.message.LocaleManager;
import idr.extend.iam.authentication.UserDefinition;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : IDR
 * 프로그램 : OraExceptionMessageWriter
 * 설    명 : ORACLE SQL 관련 발생한 예외 메세지를 적절한 형태로 가공하여
 *           클라이언트로 전송한다.
 * 작 성 자 : IDR
 * 작성일자 : 2013-03-15
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 * 2013-03-15    IDR   최초 작성
 * ---------------------------------------------------------------
 * </pre>
 */
public class OraExceptionMessageWriter implements BqsExceptionMessageWriter {

	public boolean accept(Exception exception) {
		return (exception instanceof DataIntegrityViolationException) ||
			   (exception instanceof BadSqlGrammarException) ||
			   (exception instanceof UncategorizedSQLException);
	}


	public String buildExceptionMessage(MessageSourceAccessor messageSourceAccessor, Exception exception) {
	    Locale locale = new Locale("ko", "KR");
	    if(UserInfoHolder.getUserInfo(UserDefinition.class) != null) {
	        locale = LocaleManager.getUserLocale();
	    }

	    Object[] arguments = null;
		String msg = messageSourceAccessor.getMessage("sy.err.db", arguments, locale);

        // bqs.sysMng.exception.useYn = true
        //SysMngUtil.sendErrorMsg(msg, exception);

		if (exception instanceof DataIntegrityViolationException) {
			DataIntegrityViolationException violationException = (DataIntegrityViolationException) exception;
			if (violationException.getRootCause() instanceof SQLException) {
				SQLException sqlException = (SQLException) violationException.getRootCause();

				int code = sqlException.getErrorCode();
				msg = messageSourceAccessor.getMessage("sy.err.db", arguments, locale);
				switch (code) {
				case 1:
				    msg = messageSourceAccessor.getMessage("sy.err.db.dup", arguments, locale);
					break;
				case 904:
				    msg = messageSourceAccessor.getMessage("sy.err.db.identifier", arguments, locale);
					break;
				case 942:
				    msg = messageSourceAccessor.getMessage("sy.err.db.noTable", arguments, locale);
					break;
				case 1400:
				    msg = messageSourceAccessor.getMessage("sy.err.db.required", arguments, locale);
					break;
				case 1438:
				    msg = messageSourceAccessor.getMessage("sy.err.db.maxLength", arguments, locale);
					break;
				case 1861:
				    msg = messageSourceAccessor.getMessage("sy.err.db.format", arguments, locale);
					break;
				case 2291:
				    msg = messageSourceAccessor.getMessage("sy.err.db.foreign", arguments, locale);
					break;
				case 2292:
				    msg = messageSourceAccessor.getMessage("sy.err.db.foreign2", arguments, locale);
					break;
				default:
					break;
				}
				//return String.format("%s//DETAIL//%s", msg, sqlException.getLocalizedMessage());
			}
			return String.format("%s//DETAIL//%s", msg, ExceptionUtils.getStackTrace(exception));
		} else if (exception instanceof BadSqlGrammarException) {
            msg = messageSourceAccessor.getMessage("sy.err.db.grammer", arguments, locale);
			return String.format("%s//DETAIL//%s", msg, ExceptionUtils.getStackTrace(exception));
		} else if (exception instanceof UncategorizedSQLException) {
			UncategorizedSQLException uncategorizedSQLException = (UncategorizedSQLException) exception;
			if (uncategorizedSQLException.getRootCause() instanceof SQLException) {
				SQLException sqlException = (SQLException) uncategorizedSQLException.getRootCause();
				int code = sqlException.getErrorCode();
	            msg = messageSourceAccessor.getMessage("sy.err.db.other", arguments, locale);
				switch (code) {
				case 12899:
	                msg = messageSourceAccessor.getMessage("sy.err.db.maxLength", arguments, locale);
					break;
				default:
					break;
				}
				//return String.format("%s//DETAIL//%s", msg, sqlException.getLocalizedMessage());
			}
			return String.format("%s//DETAIL//%s", msg, ExceptionUtils.getStackTrace(exception));
		}
		return String.format("%s//DETAIL//%s", ((SQLException) exception).getLocalizedMessage(), ExceptionUtils.getStackTrace(exception));
	}

}