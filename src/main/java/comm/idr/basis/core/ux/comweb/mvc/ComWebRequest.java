package idr.basis.core.ux.comweb.mvc;

import idr.basis.core.mvc.adaptor.AbstractBqsRequest;
import idr.basis.core.ux.comweb.dataset.ComWebDSReader;

/**
 *
 * @author IDR
 *
 */
public class ComWebRequest extends AbstractBqsRequest {

    public ComWebRequest(ComWebDSReader reader) {
        attachments = reader.getAttachments();
        paramMap = reader.getParamMap();
    }
}
