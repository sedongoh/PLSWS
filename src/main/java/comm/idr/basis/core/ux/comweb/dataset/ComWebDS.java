package idr.basis.core.ux.comweb.dataset;

import java.util.List;

import idr.basis.core.dataset.DSColumn;
import idr.basis.core.dataset.DSImpl;
import idr.basis.core.dataset.DSRow;

/**
 *
 * @author IDR
 *
 */
public class ComWebDS extends DSImpl {

    public ComWebDS(String datasetId) {
        super(datasetId, null, null);
    }

    public ComWebDS(String dataSetId, List<DSColumn> dataSetColumns, List<DSRow> dataSetRows) {
        super(dataSetId, dataSetColumns, dataSetRows);
    }
}
