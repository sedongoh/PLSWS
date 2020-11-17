package idr.basis.core.ux.json.mvc;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import idr.basis.core.dataset.DS;
import idr.basis.core.mvc.adaptor.AbstractBqsResponse;
import idr.basis.core.ux.json.dataset.JsonDS;

public class JsonResponse extends AbstractBqsResponse {

	private Map<String, Boolean> srcDataTypeMap = new HashMap<String, Boolean>();

	
	public DS createUxDS(String datasetId) {
		return new JsonDS(datasetId);
	}

	public <E> void set(String datasetId, E bean) {
		super.set(datasetId, bean);
		srcDataTypeMap.put(datasetId, false);
	}

	public <E> void setList(String datasetId, List<E> listOfModel) {
		super.setList(datasetId, listOfModel);
		srcDataTypeMap.put(datasetId, true);
	}

	public boolean isFromCollection(String datasetId)	{
		return srcDataTypeMap.get(datasetId);
	}
}
