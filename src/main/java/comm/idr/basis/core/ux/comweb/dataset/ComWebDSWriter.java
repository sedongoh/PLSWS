package idr.basis.core.ux.comweb.dataset;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import idr.basis.core.dataset.io.DSWriter;
import idr.basis.core.mvc.BqsDSAccessor;
import idr.basis.core.mvc.file.operator.FileOperator;

/**
 *
 * {@link DSWriter} 의 표준웹 구현체
 *
 * @author IDR
 *
 */
public class ComWebDSWriter implements DSWriter {

    private HttpServletRequest request;

    private HttpServletResponse response;

    private FileOperator fileOperator;

    private BqsDSAccessor accessor;

    public ComWebDSWriter(HttpServletRequest request, HttpServletResponse response, FileOperator fileOperator,
            BqsDSAccessor accessor) {
        this.request = request;
        this.response = response;
        this.fileOperator = fileOperator;
        this.accessor = accessor;
    }

    /**
     * {@inheritDoc}
     */
    public void write(){
        if(accessor != null && accessor.isFileProcessing()){
            fileOperator.sendFileStream(request, response, accessor.getDownloadFile());
        }
    }

    /**
     * {@inheritDoc}
     */
    public void setDSAccessor(BqsDSAccessor accessor){
        this.accessor = accessor;
    }
}
