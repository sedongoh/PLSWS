package idr.basis.core.dataset.converter;

import idr.basis.core.dataset.DS;

/**
 *
 * @author IDR
 *
 */
public interface DSConverter {

	boolean support(Object object);

	void convert(DS dataSet, Object object);

}
