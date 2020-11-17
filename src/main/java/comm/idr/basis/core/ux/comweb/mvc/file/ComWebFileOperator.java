package idr.basis.core.ux.comweb.mvc.file;

import javax.servlet.http.HttpServletRequest;

import org.apache.commons.fileupload.servlet.ServletFileUpload;

import idr.basis.core.mvc.file.operator.AbstractBqsFileOperator;

/**
 *
 * IDR-FileUpload 모듈을 이용한 기본 파일처리 오퍼레이터
 *
 * @author IDR
 *
 */
public class ComWebFileOperator extends AbstractBqsFileOperator {

    public boolean isMultiPartRequest(HttpServletRequest request){
        return ServletFileUpload.isMultipartContent(request);
    }

}
