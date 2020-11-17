package idr.basis.core.dataset.io;

import java.util.List;
import java.util.Map;

import idr.basis.core.dataset.DSColumn;
import idr.basis.core.dataset.DSRow;
import idr.basis.upload.FileInfo;

/**
 *
 * @author IDR
 *
 * HTTP request 에서 data 추출
 *
 */
public interface DSReader {

    /**
     * [GET] Parameter (Variable) 조회
     *
     * @return
     */
    public Map<String, Object> getParamMap();

    /**
     *
     * DS ID 리스트 조회
     *
     * @return
     */
    List<String> getDSIdList();

    /**
     * DSRow list 조회
     * @param dataSetId
     * @return
     */
    List<DSRow> getDSRows(String dataSetId);

    /**
     * DSColumn list 조회
     * @param dataSetId
     * @return
     */
    List<DSColumn> getDSColumns(String dataSetId);

    /**
     * 첨부파일 조회
     *
     * @return
     */
    List<FileInfo> getAttachments();

}