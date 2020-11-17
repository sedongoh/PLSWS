package idr.basis.core.ux.json.mvc;

import java.util.List;

import idr.basis.core.mvc.adaptor.AbstractBqsRequest;
import idr.basis.core.ux.json.dataset.JsonDS;
import idr.basis.core.ux.json.dataset.JsonDSReader;

/**
 *
 * @author IDR
 *
 */
public final class JsonRequest extends AbstractBqsRequest {

	public JsonRequest(JsonDSReader reader) {
		List<String> dataSetIdList = reader.getDSIdList();

		boolean bDS = true;
		for (String dataSetId : dataSetIdList) {
		    if(reader.getDSColumns(dataSetId) == null) {
		        bDS = false;
		        break;
	        }
			dataSetMap.put(dataSetId, new JsonDS(dataSetId, reader.getDSColumns(dataSetId), reader.getDSRows(dataSetId)));
		}

		paramMap = reader.getParamMap();

		if(!bDS) {
		    paramMap = reader.getParamMap(paramMap);
		}
	}
}
