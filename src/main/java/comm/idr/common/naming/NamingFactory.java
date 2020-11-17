package idr.common.naming;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class : 공통
 * Program Name : NamingFactory
 * Description :
 * <pre>
 * NamingIF를 상속 받은 Naming convention 클래스를 읽어 와서 ResultConverter의 Naming Rule에 반영한다.
 * </pre>
 * Author : DWE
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

import java.util.Observable;
import java.util.Observer;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import idr.extend.util.ClassUtils;

public class NamingFactory implements Observer {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(NamingFactory.class);

    private static NamingIF naming = new DefaultNaming();

    private NamingFactory() {
        init();
    }

    /**
     * idr.common.naming.DefaultNaming을 기본적으로 loading 한다
     */
    public static void init(){
        try {
            naming = (NamingIF)ClassUtils.getClass("idr.common.naming.DefaultNaming").newInstance();
        } catch (Exception e) {
            logger.error(e.getMessage());
        }
    }

    /**
     * loading된 Naming Rule 클래스를 리턴한다.
     * @return NamingIF
     */
    public static NamingIF getNaming(){
        return naming;
    }

    /**
     * Naming Rule 클래스를 갱신
     * @param o the observable object.
     * @param arg notifyObservers method에 전달되어지는 argument.
     */
    public void update(Observable o, Object arg){
        synchronized (this) {
            init();
        }
    }

}



