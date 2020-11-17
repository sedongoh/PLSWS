package idr.basis.core.exception;

public class BqsException extends RuntimeException {

    /**
     *
     */
    private static final long serialVersionUID = 8737632253185272562L;

    public BqsException() {
        super();
    }

    public BqsException(String msg) {
        super(msg);
    }

    public BqsException(Exception e) {
        super(e);
    }

    public BqsException(String msg, Exception e) {
        super(msg, e);
    }
}
