package idr.extend.config;

import java.util.Properties;
import javax.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;

import idr.extend.util.config.ConfigUtil;

public class Constants {
	private static final Logger logger = LoggerFactory.getLogger(Constants.class);
	@Autowired
	@Qualifier("appProperties")
	private Properties appProperties;
	public static String drive;
	public static String instcId;
	public static String defaultInstcId;
	public static String sysCd;
	public static String pjtCd;
	public static String systemNm;
	public static String docRoot;
	public static String appRoot;
	public static String workingDir;
	public static String uploadDefault;
	public static String groupId;
	public static String defaultGroupId;
	public static String stage;
	public static String accessLogIpForward;
	public static String initPageEncodingType;
	public static String xpAdlFile;
	public static String xpCabVer;
	public static final String MSG_PREFIX = "co.";
	public static final String SERVLET_ERROR_REQUEST_URI_KEY = "co.servlet.error.request_uri";
	public static final String SERVLET_ERROR_EXCEPTION_KEY = "co.servlet.error.exception";
	public static final String SERVLET_ERROR_CODE_KEY = "co.servlet.error.code";
	public static final String SERVLET_STOPWATCH_KEY = "co.servlet.stopwatch";
	public static final String ERROR_MESSAGE_KEY = "co.servlet.error.message";
	public static final String MSG_SUCCESS_SAVE = "co.suc.save";
	public static final String MSG_SUCCESS_SELECT = "co.suc.retrieve";
	public static final String MSG_SUCCESS_DELETE = "co.suc.delete";
	public static final String MSG_SUCCESS_UPDATE = "co.suc.update";
	public static final String MSG_INFO_NODATA = "co.inf.nodata";
	public static final String MSG_INFO_NOSAVE = "co.inf.nosave";
	public static final String MSG_INFO_NODELETE = "co.inf.nodelete";
	public static final String MSG_INFO_NOSELET = "co.inf.noselect";
	public static final String MSG_ERROR_RETRIEVE = "co.err.retrieve";
	public static final String MSG_ERROR_CREATE = "co.err.create";
	public static final String MSG_ERROR_UPDATE = "co.err.update";
	public static final String MSG_ERROR_DELETE = "co.err.delete";
	public static final String MSG_ERROR_SAVE = "co.err.save";
	public static final String MSG_ERROR_DUPLICATE = "co.warn.dupkey1";
	public static final String MSG_ERROR_DEFAULT = "co.err.desc";
	public static final String MSG_CONFIRM_SAVE = "co.cfm.save";
	public static final String MSG_CONFIRM_DELETE = "co.cfm.delete";
	public static final String MSG_CONFIRM_UPDATE = "co.cfm.update";
	public static final String MSG_WARNING_INPUT = "co.warn.input";
	public static final String MSG_WARNING_REQUIRED = "co.warn.required";
	public static final String MSG_WARNING_SELECT = "co.warn.select";
	public static final String MSG_WARNING_RETRIEVE = "co.warn.retrieve";
	public static final String MSG_WARNING_REQUIRED1 = "co.warn.required1";

	@PostConstruct
	public void init() {
		this.appProperties = ConfigUtil.init(this.appProperties, this);
	}
}