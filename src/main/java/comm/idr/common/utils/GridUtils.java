package idr.common.utils;

import java.beans.BeanInfo;
import java.beans.IntrospectionException;
import java.beans.Introspector;
import java.beans.PropertyDescriptor;
import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Method;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import idr.basis.core.dataset.DS;
import idr.basis.core.dataset.DSColumn;
import idr.basis.core.dataset.DSImpl;
import idr.basis.core.dataset.DSRow;
import idr.basis.core.dataset.DSRowImpl;
import idr.basis.core.exception.RowStatusException;
import idr.basis.data.GridData;
import idr.basis.data.RowStatus;
import idr.basis.data.RowStatusCallback;

public class GridUtils {

	public List<DSColumn> getColumns(Class clazz){
		List<DSColumn> cols = new ArrayList<DSColumn>();
		BeanInfo info;
		try {
			info = Introspector.getBeanInfo(clazz);
		    for (PropertyDescriptor pd : info.getPropertyDescriptors()) {
		        Method reader = pd.getReadMethod();
		        if (reader != null && !pd.getName().equals("class"))
		        	cols.add(new DSColumn(pd.getName(),  pd.getPropertyType()));
		    }
		} catch (IntrospectionException e) {
		} catch (IllegalArgumentException e) {
		}

		return cols;
	}

	public DSRow baenToDSRow(Object obj, Class clazz){
		DSRow dataSetRow = new DSRowImpl();
		BeanInfo info;
		try {
			info = Introspector.getBeanInfo(clazz);
		    for (PropertyDescriptor pd : info.getPropertyDescriptors()) {
		        Method reader = pd.getReadMethod();
		        if (reader != null && !pd.getName().equals("class"))
		        	dataSetRow.add(pd.getName(), reader.invoke(obj));
		    }
		} catch (IntrospectionException e) {
		} catch (IllegalArgumentException e) {
		} catch (IllegalAccessException e) {
		} catch (InvocationTargetException e) {
			throw new RuntimeException("bean -> map Mapping Error");
		}
		return dataSetRow;
	}

	public <E> GridData<E> toGridData(List<E> list){

		return toGridData(list, null, null);
	}

	public <E> GridData<E> toGridData(List<E> list, List<E> orgList, String[] rowStatus ){
		if(list == null)
			return null;
		else if(list.size() < 1)
			return new TempGridData<E>(null, null);
		else if(orgList != null && orgList.size() > 0 && list.size() != orgList.size())
			throw new RuntimeException("list == orgList 크기가 동일하지 않습니다.");
		else if(rowStatus != null && rowStatus.length > 0 && list.size() != rowStatus.length)
			throw new RuntimeException("list == rowStatus 크기가 동일하지 않습니다.");

		Object obj = list.get(0);
		Class clazz = obj.getClass();
		List<DSColumn> cols = getColumns(clazz);
		List<DSRow> rows = new ArrayList<DSRow>();
		DS dataSet;
		boolean isOrg = orgList != null? true : false;
		boolean isStatus = rowStatus != null? true : false;

		for(int i = 0 ; i < list.size(); i++){

			obj = list.get(i);
			clazz = obj.getClass();
			DSRow dataSetRow = baenToDSRow(obj, clazz);
			if(isStatus)
				dataSetRow.setRowStatus(rowStatus[i]);
			else
				dataSetRow.setRowStatus("NORMAL");

			if(isOrg){
				obj = orgList.get(i);
				DSRow orgDSRow = null;
				if(obj != null){
					clazz = obj.getClass();
					orgDSRow = baenToDSRow(obj, clazz);
					dataSetRow.setOrgDSRow(orgDSRow);
				}
			}

			rows.add(dataSetRow);
		}

		dataSet = new DSImpl(null, cols, rows);

		return (new TempGridData<E>(dataSet, clazz));
	}

	public <E> GridData<E> toGridData(List<Map<String, Object>> list, Class<E> clazz ){
		if(list == null)
			return null;
		else if(list.size() < 1)
			return new TempGridData<E>(null, null);

		String[] columns = (String[]) list.get(0).keySet().toArray(new String[list.get(0).size()]);
		List<DSColumn> cols = new ArrayList<DSColumn>();
		List<DSRow> rows = new ArrayList<DSRow>();
		DS dataSet;
		for(String col : columns){
			Object val = list.get(0).get(col);
			cols.add(new DSColumn(col, (val != null) ? val.getClass() : String.class));
		}

		for(Map<String, Object> row : list){
			DSRow dataSetRow = new DSRowImpl();
			dataSetRow.setRowStatus("NORMAL");
			for(String col : columns){
				Object val = row.get(col);
				if(col.equals("ROW_STATUS"))
					dataSetRow.setRowStatus((String) val);
				else if(col.equals("ORG_DATA_ROW"))
					dataSetRow.setOrgDSRow(getMapToDSRow(columns, (Map<String, Object>) val));
				else
					dataSetRow.add(col, val);
			}
			rows.add(dataSetRow);
		}


		dataSet = new DSImpl(null, cols, rows);

		return (new TempGridData<E>(dataSet, clazz));
	}

	private DSRow getMapToDSRow(String[] columns, Map<String, Object> map) {
		DSRow dataSetRow = new DSRowImpl();
		for(String col : columns){
			Object val = map.get(col);
			dataSetRow.add(col, val);
		}
		return dataSetRow;
	}

	/*public static void main(String[] args) {
		GridUtils gridUtils = new GridUtils();
		List<Sign> signs = new ArrayList<Sign>();
		List<Map<String, Object>> list = new ArrayList<Map<String, Object>>();
		Sign sign = new Sign();
		Map<String, Object> map = new HashMap<String, Object>();
		sign.setApperOrgCd("aaa");
		map.put("aaa", "AAA");
		list.add(map);
		GridData<Sign> gridData = gridUtils.toGridData(list, Sign.class);
		System.out.println(gridData);

	}*/

	class TempGridData<T> implements GridData<T>{
		private List<T> list;
		private List<T> orgList;
		private List<RowStatus> rowStatusList;

		public TempGridData(DS dataSet, Class<T> clazz) {
			this.list = new ArrayList<T>();
			this.orgList = new ArrayList<T>();
			this.rowStatusList = new ArrayList<RowStatus>();

			if (dataSet != null)
			  for (int i = 0; i < dataSet.getRowCount(); ++i) {
			    Object bean = dataSet.getBean(clazz, i);


			    this.list.add((T) bean);
			    this.orgList.add(dataSet.getOrgDataBean(clazz, i));

			    RowStatus rowStatus = dataSet.getRowStatus(i);

			    if ((rowStatus == null) &&
			      (rowStatus == null)) {
			      throw new RowStatusException("DS={" + dataSet.getId() + "}의 rowStatus가 누락 되었습니다.");
			    }

			    this.rowStatusList.add(dataSet.getRowStatus(i));
			  }
		}

		
		public T get(int paramInt) {
			return this.list.get(paramInt);
		}

		
		public List<T> getList() {
			return this.list;
		}

		
		public RowStatus getStatusOf(int paramInt) {
			return ((RowStatus)this.rowStatusList.get(paramInt));
		}

		
		public int size() {
			return ((this.list == null) ? 0 : this.list.size());
		}

		
		public void forEachRow(RowStatusCallback<T> callback) {

			for (int i = 0; i < this.list.size(); ++i){
				if(rowStatusList.get(i).ordinal() == RowStatus.INSERT.ordinal()){
					  callback.insert(get(i), i);
				}else if(rowStatusList.get(i).ordinal() == RowStatus.DELETE.ordinal()){
					   callback.delete(get(i), i);
				}else if(rowStatusList.get(i).ordinal() == RowStatus.UPDATE.ordinal()){
					   callback.update(get(i), this.orgList.get(i), i);
				}else{
					   callback.normal(get(i), i);
				}
			}
		}

	}
}
