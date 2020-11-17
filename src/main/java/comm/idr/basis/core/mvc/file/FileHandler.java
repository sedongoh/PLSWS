package idr.basis.core.mvc.file;

import idr.basis.core.CoreChnls;
import idr.basis.core.mvc.file.operator.FileOperator;

/**
 *
 * @author IDR
 *
 */
public interface FileHandler {

	/**
	 *
	 * 채널별 File 처리를 위한 Operator를 반환한다.
	 *
	 * @param chnl
	 * @return
	 */
	FileOperator getFileOperator(CoreChnls chnl);

}
