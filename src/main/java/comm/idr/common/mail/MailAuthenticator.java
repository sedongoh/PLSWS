package idr.common.mail;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : MailAuthenticator
 * Description : 메일 인증 처리 지원
 * Author :
 * Created Date :
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */

import javax.mail.Authenticator;

/**
 * <pre>
 * Mail Authenticator
 * </pre>
 */
public class MailAuthenticator extends Authenticator {

    private String id;

    private String pw;

    /**
     * MailAuthenticator 생성자
     *
     * @param id ID
     * @param pw pwd
     */
    public MailAuthenticator(String id, String pw) {
        this.id = id;
        this.pw = pw;
    }

    protected javax.mail.PasswordAuthentication getPwdAuthentication(){
        return new javax.mail.PasswordAuthentication(this.id, this.pw);
    }
}




