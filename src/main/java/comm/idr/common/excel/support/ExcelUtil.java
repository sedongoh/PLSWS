package idr.common.excel.support;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : ExcelTemplateManager
 * Description : 엑셀 템플릿 파일을 파싱하거나 생성을 지원하는 유틸
 * Author :
 * Created Date :
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */

import java.io.File;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import idr.common.bridge.excel.ExcelConverter;
import idr.common.file.service.FileDownload;
import idr.extend.config.Constants;
import idr.extend.core.mvc.context.WebContext;

public class ExcelUtil {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(ExcelUtil.class);

    /**
     * List<Map<String, Object>>를 엑셀로 만들기 위한 메소드
     * @param input
     */
    public static void downloadTempExcel( Map<String, Object> input, List<Map<String, Object>> mData ) throws Exception {
        try {
            String working = Constants.workingDir;
            new File(working).mkdirs();
            String fileName = working + "/" + input.get("fileName") + ".xls";
            File file = ExcelConverter.toExcelFile(mData, fileName);
            FileDownload fileDownload = new FileDownload( WebContext.getRequest(), WebContext.getResponse(), "excel" );
            fileDownload.streamTo( file, input.get("fileName") + ".xls" );
            file.delete();
        } catch ( Exception e ) {
            logger.debug( "**** Could not read source file: " + e.getMessage() );
        }
    }
}


