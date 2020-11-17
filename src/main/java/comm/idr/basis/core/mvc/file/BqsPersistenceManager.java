package idr.basis.core.mvc.file;

import idr.basis.upload.FileInfo;
import idr.basis.upload.persistence.PersistenceManager;


/**
 * 파일 저장소 관리.
 * <p>
 */
public interface BqsPersistenceManager extends PersistenceManager {


	/**
	 * 파일 이동
	 *
	 * @param sourceFolder
	 * @param sourceFileName
	 * @param targetFolder
	 * @param targetFileName
	 * @return
	 */
	FileInfo moveFile(String sourceFolder, String sourceFileName, String targetFolder, String targetFileName);


}
