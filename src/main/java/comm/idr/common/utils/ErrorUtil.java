package idr.common.utils;

import idr.extend.core.message.MessageCodes;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class : 공통
 * Program Name : ErrorUtil
 * 설      명 : Error Code 처리를 위한 Utility Class.
 * Author : 홍두희
 * Created Date : 2012-12-05
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 * 2011-12-07             최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
public class ErrorUtil {

    /**
     * <pre>
     * 에러 발생시 에러 코드를 리턴함
     * </pre>
     * @param se
     * @return errorCode
     */
	public static String getDetailErrorCode(Exception se) {
        String errorCause = se.getMessage();
        return getDetailErrorCode(errorCause);
	}

	/**
	 * <pre>
	 * 에러 발생시 에러 코드를 리턴함
	 * </pre>
	 * @param errorCause
	 * @return errorCode
	 */
    public static String getDetailErrorCode(String errorCause) {
        String errorCode = "";
        try {
            if (errorCause.indexOf("ORA-02292") != -1) {
                errorCode = "자식 레코드가 발견되었습니다";
            } else if (errorCause.indexOf("ORA-00001") != -1) {
                errorCode = MessageCodes.MSG_INFO_DUPLICATE;
            } else  if (errorCause.indexOf("FRM_NAV_001") != -1) {
                errorCode = "co.err.bqs.nav001"; //duplicate action found (@) for spec (@) \r\n@\r\n@
            } else if (errorCause.indexOf("FRM_MSG_008") != -1) {
                errorCode = "co.err.bqs.msg008"; //Can't find such a Message Code in Message File.
            } else if (errorCause.indexOf("FRM_QRY_006") != -1) {
                errorCode = "co.err.bqs.qry006"; //Can't process xml file(@).
            } else if (errorCause.indexOf("FRM_QRY_007") != -1) {
                errorCode = "co.err.bqs.qry007"; //Can't load the file(@).
            } else if (errorCause.indexOf("FRM_QRY_009") != -1) {
                errorCode = "co.err.bqs.qry009"; //Can't make a query : @ \r\nStatement[@] type=@, condition=@, id=@, value=@, iterate=@, startswith=@, endswith=@, conjunction=@
            }
        } catch (Exception e) {
            return errorCode;
        }
        return errorCode;
    }

//    /**
//     * 에러 발생시 상세 에러 메시지를 리턴함
//     * @param se
//     * @param req
//     * @return
//     */
//	public static String getDetailErrorMsg(Exception se) {
//        StringBuffer sb = new StringBuffer();
//        try {
//            sb.append("\n[").append(Message.getInstance().getMessage(getDetailErrorCode(se))).append("]");
//        } catch (Exception e) {
//            return "";
//        }
//        return sb.toString();
//	}
}


