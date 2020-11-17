package idr.basis.core.mvc;

import java.util.List;
import java.util.Map;

import org.springframework.web.servlet.ModelAndView;

import idr.basis.core.dataset.DS;
import idr.basis.core.dataset.converter.DSConverter;
import idr.basis.upload.FileInfo;

/**
 *
 * response 에서 데이터를 추출하기 위한 interface
 * @author IDR
 *
 */
public interface BqsDSAccessor {

    /**
     *
     * @return
     */
    Map<String, DS> getDSMap();

    /**
     *
     * @return
     */
    Map<String, String> getParams();

    /**
     *
     * @return
     */
    List<String> getSuccessMessags();

    /**
     *
     * @return
     */
    String getExceptionMessage();

    /**
     *
     * @param exceptionMessage
     */
    void setExceptionMessage(String exceptionMessage);

    /**
     *
     * @return
     */
    ModelAndView getModelAndView();

    /**
     *
     * @return
     */
    FileInfo getDownloadFile();

    /**
     *
     * @return
     */
    boolean isFileProcessing();

    /**
     *
     * @param converter
     */
    void setDSConverter(DSConverter converter);
}
