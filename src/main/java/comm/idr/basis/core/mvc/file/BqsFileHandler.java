package idr.basis.core.mvc.file;

import java.util.HashMap;
import java.util.Map;

import idr.basis.core.CoreChnls;
import idr.basis.core.mvc.file.operator.FileOperator;

/**
 *
 * @author IDR
 *
 */
public class BqsFileHandler implements FileHandler {

	private Map<CoreChnls, FileOperator> fileOperators = new HashMap<CoreChnls, FileOperator>();

	public FileOperator getFileOperator(CoreChnls chnl) {
		return fileOperators.get(chnl);
	}

	/**
	 *
	 * XPlatform 파일 처리를 위한 Operator 정의
	 *
	 * @param fileOperator
	 */
	public void setXplatformFileOperator(FileOperator fileOperator) {
		fileOperators.put(CoreChnls.XPLATFORM, fileOperator);
	}

	/**
	 *
	 * 표준웹 파일 처리를 위한 Operator 정의
	 *
	 * @param fileOperator
	 */
	public void setWebFileOperator(FileOperator fileOperator) {
		fileOperators.put(CoreChnls.COMWEB, fileOperator);
	}

}
