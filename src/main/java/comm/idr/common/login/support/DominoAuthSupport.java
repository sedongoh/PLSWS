package idr.common.login.support;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.OutputStreamWriter;
import java.net.HttpURLConnection;
import java.net.MalformedURLException;
import java.net.URL;
import java.util.Map;
import java.util.Properties;

import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServletRequest;

import idr.basis.iam.core.common.util.UserInfoHolder;
import idr.common.utils.ConfigUtil;
import idr.common.utils.HttpUtil;
import idr.extend.core.exception.BizException;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.iam.UserInfo;
import idr.extend.iam.authentication.UserDefinition;
import idr.extend.security.SecurityUtil;
import idr.extend.util.ObjUtil;
import idr.extend.util.StringUtil;
import net.sf.json.JSONObject;

public class DominoAuthSupport {


	public static String gettingDominoAuthCookie(String userId, String password) {
		 // baroNet sso Url 호출
        URL url;
        HttpURLConnection con;
  	    OutputStreamWriter wr = null;
  	    BufferedReader in = null;
  	    JSONObject rsl = new JSONObject();
  	    HttpServletRequest request = WebContext.getRequest();
  	    Cookie[] cookies = request.getCookies();
  	    String cookieStr = "";
  	    //Util.getCookie(request.getCookies(), "bplsInfo");
  	    Properties properties = ConfigUtil.getProperties(null);
  		try {
  			url = new URL(StringUtil.getText(properties.get("bqs.domino.url")));//new URL(StringUtil.getText(appProperties.get("bqs.baronet.url"))+"/gw/portal/portal.nsf/dummy?openpage");

  			con = (HttpURLConnection) url.openConnection();

  			// base64encode id + ":" + password string
  			String authStr = SecurityUtil.base64Encode(userId+":"+SecurityUtil.base64Decode(password));

  			//UserDefinition uInfo 	= UserInfoHolder.getUserInfo(UserDefinition.class);

  			con.setRequestProperty("charset", "utf-8");
  			con.setRequestProperty("Authorization", "Basic " +authStr  );

  			con.setDoOutput(true);
  			con.setUseCaches(false);

  			con.setInstanceFollowRedirects(false);
  			con.connect();


  			if(con.getResponseCode() < HttpURLConnection.HTTP_BAD_REQUEST){
  				cookieStr = HttpUtil.getCookies(con);
  				System.out.println("cookiestr1 = "+ cookieStr);
  				con.disconnect();
  			}


  		} catch (MalformedURLException e) {
			rsl = new JSONObject();
			rsl.put("TYPE", "FAIL");
			rsl.put("MSG_VALUES", "Malformed URL Exception");
		} catch (IOException e) {
			rsl = new JSONObject();
			rsl.put("TYPE", "FAIL");
			rsl.put("MSG_VALUES", "IO Exception");
		} catch (Exception e) {
			rsl = new JSONObject();
			rsl.put("TYPE", "FAIL");
			rsl.put("MSG_VALUES", "IO Exception");
		} finally{
			try {
				wr.close();
			} catch (Exception e) {}
			try {
				in.close();
			} catch (Exception e) {}
		}
  		return cookieStr;
	}

	public static String gettingDominoAuthCookie() throws BizException {
	// baroNet sso Url 호출
       URL url;
       HttpURLConnection con;
 	    OutputStreamWriter wr = null;
 	    BufferedReader in = null;
 	    JSONObject rsl = new JSONObject();
 	    HttpServletRequest request = WebContext.getRequest();
 	    Cookie[] cookies = request.getCookies();
 	    String cookieStr = "";
 	    //Util.getCookie(request.getCookies(), "bplsInfo");
 	    Properties properties = ConfigUtil.getProperties(null);
 		try {

 			url = new URL(StringUtil.getText(properties.get("bqs.domino.url")));//new URL(StringUtil.getText(appProperties.get("bqs.baronet.url"))+"/gw/portal/portal.nsf/dummy?openpage");

 			con = (HttpURLConnection) url.openConnection();

 			// base64encode id + ":" + password string
 			String authStr = SecurityUtil.base64Encode(UserInfo.getUserId()+":"+SecurityUtil.base64Decode(UserInfo.getPasswd()));

 			//UserDefinition uInfo 	= UserInfoHolder.getUserInfo(UserDefinition.class);

 			con.setRequestProperty("charset", "utf-8");
 			con.setRequestProperty("Authorization", "Basic " +authStr  );

 			con.setDoOutput(true);
 			con.setUseCaches(false);

 			con.setInstanceFollowRedirects(false);
 			con.connect();

 			if(con.getResponseCode() < HttpURLConnection.HTTP_BAD_REQUEST){
 				cookieStr = HttpUtil.getCookies(con);
 				System.out.println("cookiestr2 = "+ cookieStr);
 				con.disconnect();
 			}
 			else {
 				throw new BizException( Integer.toString(con.getResponseCode( )) );
 			}

 			UserDefinition uInfo 	= UserInfoHolder.getUserInfo(UserDefinition.class);
 			Map etcInfo = uInfo.getEtcInfo();

 			if ( ObjUtil.isNull(cookieStr) ) {
 				if ( !ObjUtil.isNull(etcInfo.get("domino_authkey"))) {
 	 				return etcInfo.get("domino_authkey").toString();
 	 			}
 				else {
 					throw new BizException ( "co.err.dominoAuthErr" ) ;
 				}
 			}
 			else {
 				etcInfo.put("domino_authkey", cookieStr);
 				uInfo.setEtcInfo(etcInfo);
 			}

 		} catch (MalformedURLException e) {
			rsl = new JSONObject();
			rsl.put("TYPE", "FAIL");
			rsl.put("MSG_VALUES", "Malformed URL Exception");
		} catch (IOException e) {
			rsl = new JSONObject();
			rsl.put("TYPE", "FAIL");
			rsl.put("MSG_VALUES", "IO Exception");
		} catch (BizException e) {
			if ( e.getMessage().equals("co.err.dominoAuthErr"))  {
				throw e;
			}
			rsl = new JSONObject();
			rsl.put("TYPE", "FAIL");
			rsl.put("MSG_VALUES", "Error catched get Authorization : HTTP Error code is "+ e.getMessage());
		} catch (Exception e) {
			rsl = new JSONObject();
			rsl.put("TYPE", "FAIL");
			rsl.put("MSG_VALUES", "IO Exception");
		}
 		finally{
			try {
				wr.close();
			} catch (Exception e) {}
			try {
				in.close();
			} catch (Exception e) {}
		}
 		return cookieStr;
	}


	public static String makeString4DominoAuth() throws BizException {
		 // baroNet sso Url 호출
		// base64encode id + ":" + password string
		String authStr = "Basic " + SecurityUtil.base64Encode(UserInfo.getUserId()+":"+SecurityUtil.base64Decode(UserInfo.getPasswd()));
		return authStr;

	}



	public static String gettingDominoAuthCookie1() throws BizException {
		 // baroNet sso Url 호출
      URL url;
      HttpURLConnection con;
	    OutputStreamWriter wr = null;
	    BufferedReader in = null;
	    JSONObject rsl = new JSONObject();
	    HttpServletRequest request = WebContext.getRequest();
	    Cookie[] cookies = request.getCookies();
	    String cookieStr = "";
	    //Util.getCookie(request.getCookies(), "bplsInfo");
	    Properties properties = ConfigUtil.getProperties(null);
		try {

			url = new URL(StringUtil.getText(properties.get("bqs.domino.url")));//new URL(StringUtil.getText(appProperties.get("bqs.baronet.url"))+"/gw/portal/portal.nsf/dummy?openpage");

			con = (HttpURLConnection) url.openConnection();

			// base64encode id + ":" + password string
			String authStr = SecurityUtil.base64Encode(UserInfo.getUserId()+":"+SecurityUtil.base64Decode(UserInfo.getPasswd()));

			//UserDefinition uInfo 	= UserInfoHolder.getUserInfo(UserDefinition.class);

			con.setRequestProperty("charset", "utf-8");
			con.setRequestProperty("Authorization", "Basic " +authStr  );

			con.setDoOutput(true);
			con.setUseCaches(false);

			con.setInstanceFollowRedirects(false);
			con.connect();

			if(con.getResponseCode() < HttpURLConnection.HTTP_BAD_REQUEST){
				cookieStr = HttpUtil.getCookies(con);
				System.out.println("cookiestr2 = "+ cookieStr);
				con.disconnect();
			}
			else {
				throw new BizException( Integer.toString(con.getResponseCode( )) );
			}

			/*UserDefinition uInfo 	= UserInfoHolder.getUserInfo(UserDefinition.class);
			Map etcInfo = uInfo.getEtcInfo();

			if ( ObjUtil.isNull(cookieStr) ) {
				if ( !ObjUtil.isNull(etcInfo.get("domino_authkey"))) {
	 				return etcInfo.get("domino_authkey").toString();
	 			}
				else {
					throw new BizException ( "DOMINO_AUTH_ERROR" ) ;
				}
			}
			else {
				etcInfo.put("domino_authkey", cookieStr);
				uInfo.setEtcInfo(etcInfo);
			}*/

		} catch (MalformedURLException e) {
			rsl = new JSONObject();
			rsl.put("TYPE", "FAIL");
			rsl.put("MSG_VALUES", "Malformed URL Exception");
		} catch (IOException e) {
			rsl = new JSONObject();
			rsl.put("TYPE", "FAIL");
			rsl.put("MSG_VALUES", "IO Exception");
		} catch (BizException e) {
			if ( e.getMessage().equals("DOMINO_AUTH_ERROR"))  {
				throw e;
			}
			rsl = new JSONObject();
			rsl.put("TYPE", "FAIL");
			rsl.put("MSG_VALUES", "Error catched get Authorization : HTTP Error code is "+ e.getMessage());
		} catch (Exception e) {
			rsl = new JSONObject();
			rsl.put("TYPE", "FAIL");
			rsl.put("MSG_VALUES", "IO Exception");
		}
		finally{
			try {
				wr.close();
			} catch (Exception e) {}
			try {
				in.close();
			} catch (Exception e) {}
		}
		return cookieStr;
	}
}
