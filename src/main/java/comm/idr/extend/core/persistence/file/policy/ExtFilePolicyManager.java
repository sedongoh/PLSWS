package idr.extend.core.persistence.file.policy;

import idr.basis.upload.FileInfo;

public class ExtFilePolicyManager extends FilePolicyManager{
	/*private List<FilePolicyInterceptor> interceptors = new ArrayList();*/

	/*private PathMatcher matcher = new AntPathMatcher();
	private FileNameEvaluator nameEvaluator = new FileNameEvaluator();

	private FilePolicy defaultPolicy = new FilePolicyImpl();*/

	public ExtFilePolicyManager() {
	}

	public void checkFilePolicy(FileInfo fileInfo, FilePolicy policy) {
		if (policy.isDenied(fileInfo.getName())) {
			throw new FilePolicyViolationException(
					"Violate the file management policy(Denied pattern) - pattern={"
							+ policy.getDeniedPattern() + "} fileName={"
							+ fileInfo.getName() + "}");
		}

		if (!policy.isAllowed(fileInfo.getName())) {
			throw new FilePolicyViolationException(
					"Violate the file management policy(Allowed pattern) - pattern={"
							+ policy.getAllowedPattern() + "} fileName={"
							+ fileInfo.getName() + "}");
		}

		if ((fileInfo.getLength() > 0L)
				&& (fileInfo.getLength() > policy.getMaxSize())) {
			throw new FilePolicyViolationException(
					"Exceed acceptable the file size. - maxsize={" + policy.getMaxSize()
							+ "} filesize={" + fileInfo.getLength() + "}");
		}
	}
}
