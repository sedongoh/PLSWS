package idr.basis.core.mvc.context;

import org.springframework.core.NamedInheritableThreadLocal;

/**
 *
 * @author IDR
 * BqsRequestContext를 주고받는 통신을 Thread로 처리한다.
 */
public class BqsRequestContextHolder {

    private static final String IDR_CONTEXT_NAME = "IDR Request Context";

    private static final ThreadLocal<BqsRequestContext> INHERIABLE_IDR_CONTEXT_HOLDER = new NamedInheritableThreadLocal<BqsRequestContext>(
    		IDR_CONTEXT_NAME);

    private BqsRequestContextHolder() {}

    /**
     * <pre>
     * 현재 쓰레드에 {@link BqsRequestContext}를 바인딩.
     * 만약 현재 쓰레드에 이미 바인딩 되어 있는 객체가 있는 경우에는 덮어쓰게 되니 주의 요망.
     * </pre>
     *
     * @param context
     */
    public static void set(BqsRequestContext context){
        INHERIABLE_IDR_CONTEXT_HOLDER.set(context);
    }

    /**
     * <pre>
     * 현재 쓰레드에 바인딩 되어 있는 {@link BqsRequestContext} 객체 반환.
     * 만약 없을 경우에는 내부적으로 {@link BqsRequestContext}을 생성하여 쓰레드에 바인딩 하고 객체를 반환 함
     * </pre>
     *
     * @return 현재 쓰레드에 바인딩 되어 있는 {@link BqsRequestContext} 객체
     */
    public static BqsRequestContext get(){
        BqsRequestContext bqsRequestContext = INHERIABLE_IDR_CONTEXT_HOLDER.get();

        if(bqsRequestContext == null){
            bqsRequestContext = new BqsRequestContext();
            INHERIABLE_IDR_CONTEXT_HOLDER.set(bqsRequestContext);
        }

        return bqsRequestContext;
    }

    /**
     * ThreadLocal 리소스를 반환
     */
    public static void clear(){
        if(INHERIABLE_IDR_CONTEXT_HOLDER.get() != null){
            INHERIABLE_IDR_CONTEXT_HOLDER.remove();
        }
    }
}
