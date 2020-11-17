package idr.basis.core.dataset.io;

import idr.basis.core.mvc.BqsDSAccessor;

/**
 *
 * @author IDR
 *
 * DSMap의 data를 반환하여 output stream으로 전송
 */
public interface DSWriter {

    void write();

    void setDSAccessor(BqsDSAccessor accessor);
}
