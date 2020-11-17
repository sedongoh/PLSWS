package idr.basis.core.ux.json.dataset;

import java.util.List;

import idr.basis.core.dataset.DSColumn;
import idr.basis.core.dataset.DSImpl;
import idr.basis.core.dataset.DSRow;

/**
 *
 * @author IDR
 *
 */
public final class JsonDS extends DSImpl {

	public JsonDS(String dataSetId) {
		super(dataSetId, null, null);
	}

	public JsonDS(String dataSetId, List<DSColumn> cols, List<DSRow> rows) {
		super(dataSetId, cols, rows);
	}
}
