package idr.extend.util.config;

import java.io.File;
import java.io.FileInputStream;
import java.util.Enumeration;
import java.util.Properties;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.util.ReflectionUtils;

import idr.extend.config.Constants;
import idr.extend.util.StringUtil;
import idr.extend.util.UnixUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : 공통
 * 프로그램 : ConfigUtil
 * 설      명 : IDR 설정정보를 로딩하여 메모리에 적재한다.
 * 작 성 자 : IDR
 * 작성일자 : 2013-12-05
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 * 2013-12-07             최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
public class ConfigUtil {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(ConfigUtil.class);

    /**
     * <pre>
     * IDR 설정정보파일을 로딩한다.
     *   - environment-config.properties : IDR 공통 설정파일
     *   - environment-idr-config.properties : IDR 업무 모듈 설정파일
	 *   - environment-database.properties : IDR DB정보
	 *   - environment-spy-database.properties : IDR DB모니터링을 위한 설정정보
     * </pre>
     *
     * @throws Exception
     */
    public static Properties getProperties() {
        Properties appProperties = new Properties();
        try{
            String path = Constants.docRoot +"/WEB-INF/classes/properties";
            File file = new File(path);
            File afile[] = file.listFiles();
            for(int i = 0; i < afile.length; i++){
                if(afile[i].getName().endsWith(".properties")){
                    Properties props = new Properties();
                    props.load(new FileInputStream(afile[i].getAbsoluteFile().toString()));
                    for (Enumeration en = props.propertyNames(); en.hasMoreElements();) {
                        String key = (String) en.nextElement();
                        String value = props.getProperty(key);
                        appProperties.setProperty(key, value);
                    }
                }
            }
//            appProperties = init(appProperties, Constants); // TO-DO
        }catch(Exception e){
            e.getMessage();
            logger.error(e.getMessage());
        }
        return appProperties;
    }

    /**
     * <pre>
     *  IDR 설정정보파일을 로딩한다.
     * </pre>
     *
     * @param appProperties
     * @throws Exception
     */
    public static Properties getProperties(Properties appProperties) {
        try{
            if(appProperties == null){
                appProperties = getProperties();
            }
        }catch(Exception e){
            e.getMessage();
            logger.error(e.getMessage());
        }
        return appProperties;
    }

   public static Properties init(Properties appProperties, Object obj){
        boolean bUnix = UnixUtil.checkUnix();
        String path = obj.getClass().getProtectionDomain().getCodeSource().getLocation().toString();
        path = path.substring(path.indexOf("/") + 1, path.length());

        if(path.indexOf(":") > -1) {
            path = path.substring(0, path.indexOf(":") + 1);
            ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "drive"), obj, path);
        } else {
            ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "drive"), obj, "");
        }
        
        for(Enumeration en = appProperties.propertyNames(); en.hasMoreElements();){
            String fieldNm = (String)en.nextElement();
            String value = appProperties.getProperty(fieldNm);

            if(fieldNm.equals("bqs.serverInfo.docRoot")){
                path = obj.getClass().getProtectionDomain().getCodeSource().getLocation().toString();
                if(path.indexOf("WEB-INF")  > -1) {
                    path = path.substring(path.indexOf("/") + 1, path.indexOf("WEB-INF") - 1);
                } else {
                    path = path.substring(path.indexOf("/") + 1, path.length());
                    path = path.substring(0, path.indexOf(":") + 1);
                    path += "/temp";
                }

                if(bUnix) path = "/" + path;

                value = path;
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "docRoot"), obj, value);
                appProperties.setProperty(fieldNm, value);
            }else if(fieldNm.equals("bqs.serverInfo.appRoot")){
                path = obj.getClass().getProtectionDomain().getCodeSource().getLocation().toString();
                if(path.indexOf("WEB-INF") > -1) {
                    path = path.substring(path.indexOf("/") + 1, path.indexOf("WEB-INF")) + "WEB-INF/classes" + value;
                } else {
                    path = path.substring(path.indexOf("/") + 1, path.indexOf("classes")) + "classes" + value;
                }
                if(bUnix) path = "/" + path;
                value = path;
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "appRoot"), obj, value);
                appProperties.setProperty(fieldNm, value);
            }else if(fieldNm.equals("bqs.serverInfo.pjtCd")){
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "pjtCd"), obj, value);
            }else if(fieldNm.equals("bqs.serverInfo.instcId")){
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "instcId"), obj, value);
            }else if(fieldNm.equals("bqs.serverInfo.working")){
                value = setEnvVal(value);
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "workingDir"), obj, value);
                appProperties.setProperty(fieldNm, value);
            }else if(fieldNm.equals("bqs.serverInfo.groupId")){
                value = setEnvVal(value);
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "groupId"), obj, value);
                appProperties.setProperty(fieldNm, value);
            }
        }

        for(Enumeration en = appProperties.propertyNames(); en.hasMoreElements();){
            String fieldNm = (String)en.nextElement();
            String value = appProperties.getProperty(fieldNm);

            if(value.indexOf("#") > -1){
                value = setEnvVal(value);
            }

            if(fieldNm.equals("bqs.serverInfo.upload.default")){
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "uploadDefault"), obj, value);
            }else if(fieldNm.equals("bqs.serverInfo.sysCd")){
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "sysCd"), obj, value);
            }else if(fieldNm.equals("bqs.serverInfo.systemNm")){
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "systemNm"), obj, value);
            }else if(fieldNm.equals("bqs.serverInfo.groupId")){
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "groupId"), obj, value);
            }else if(fieldNm.equals("bqs.serverInfo.defaultGroupId")){
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "defaultGroupId"), obj, value);
            }else if(fieldNm.equals("bqs.serverInfo.stage")){
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "stage"), obj, value);
            }else if(fieldNm.equals("bqs.accessLog.ipForward")){
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "accessLogIpForward"), obj, value);
            }else if(fieldNm.equals("bqs.initPage.encodingType")){
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "initPageEncodingType"), obj, value);
            }else if(fieldNm.equals("bqs.xp.adlFile")){
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "xpAdlFile"), obj, value);
            }else if(fieldNm.equals("bqs.xp.cabVer")){
                ReflectionUtils.setField(ReflectionUtils.findField(obj.getClass(), "xpCabVer"), obj, value);
            }

            appProperties.setProperty(fieldNm, value);
        }

        return appProperties;
    }

    /**
     * <pre>
     * setEnvVal
     * </pre>
     * @param value
     */
    public static String setEnvVal(String value){
        try{
            if(value.indexOf("#pjtCd") > -1){
                value = StringUtil.replace(value, "#pjtCd", Constants.pjtCd);
            }
            if(value.indexOf("#appRoot") > -1){
                value = StringUtil.replace(value, "#appRoot", Constants.appRoot);
            }
            if(value.indexOf("#docRoot") > -1){
                value = StringUtil.replace(value, "#docRoot", Constants.docRoot);
            }
            if(value.indexOf("#workingDir") > -1){
                value = StringUtil.replace(value, "#workingDir", Constants.workingDir);
            }
            if(value.indexOf("#drive") > -1){
                value = StringUtil.replace(value, "#drive", Constants.drive);
            }
            if(value.indexOf("#groupId") > -1){
                value = StringUtil.replace(value, "#groupId", Constants.groupId);
            }
            return StringUtil.replace(value, "\\", "/");
        }catch(Exception e){
            return "";
        }
    }
}
