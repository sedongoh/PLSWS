package idr.common.refresh.service;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 :
 * 프로그램 : RefreshService
 * 설    명 : 메모리에 캐쉬되는 자원들을 갱신하기 위한 서비스
 * 작 성 자 :
 * 작성일자 :
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 *
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.io.Writer;
import java.net.URL;
import java.net.URLConnection;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;
import java.util.Properties;
import java.util.Set;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.common.refresh.service.support.CacheReloadService;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.query.CommonDao;
import idr.extend.util.ServletUtil;
import idr.extend.util.StringUtil;

@Service
public class RefreshService {

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

    @Autowired
    private CacheReloadService service;

	/**
	 * DB처리를 위한  공통 dao
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao commonDao;

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(RefreshService.class);

    private static Writer out = null;

    private String clientIP = null;

    private String hostIP = null;

    private String types = null;

    /**
     * 메모리에 캐쉬되는 자원들을 갱신하기 위한 메소드
     */
    public void refreshCache(HttpServletRequest request, HttpServletResponse response){
        String userAgent = request.getHeader("User-Agent");
        String crlf = (userAgent != null && userAgent.indexOf("Mozilla") > -1) ? "<BR>\n\r" : "\n\r";
        try{

            String groupIds = StringUtil.getText(request.getParameter("groupIds"));
            String wasIds = StringUtil.getText(request.getParameter("wasIds"));
            hostIP = request.getLocalAddr();
            clientIP = ServletUtil.getRemoteAddr(request);
            types = request.getParameter("types");
            Map<String, Object> input = new HashMap<String, Object>();
            input.put("types", types);
            logger.debug("==hostIP:" + hostIP + "/clientIP:" + clientIP + "/types:" + types);

            WebContext.setRequest(request);
            WebContext.setResponse(response);

            if(out == null){
                // response.setContentType("text/html; charset=utf-8");
                out = response.getWriter();
            }

            String allowed = StringUtil.getText(appProperties.getProperty("bqs.refresh.allowedAddress"));
            if(!isAllowed(clientIP, allowed)){
                out.write("[ERROR] Access Denied for [" + clientIP + "]" + crlf);
                return;
            }

            // WAS관리에서 요청한 경우 자기 자신을 Refresh하지 않기 위해서 처리
            if(groupIds.equals("") && wasIds.equals(""))
            	out.write(refresh(crlf)); // *** 메인 메소드

            // broadcasting로 호출된 경우는 여기서 return 됨
            String passive = request.getParameter("passive");
            if(passive != null)
                return;

            // 본사 운영 서버가 선택되었을 경우만
            String realm = "";
            String subUrl = StringUtil.getText(appProperties.getProperty("bqs.refresh.broadcast.sub.url"));
            String hqGroupId = StringUtil.getText(appProperties.getProperty("bqs.refresh.hq.groupId"));

            // 본사 운영 서버에 대한 Refresh 요청이 있을 경우만 properties에서 broadcast URL을 가져온다.
            if(groupIds.indexOf(hqGroupId) > -1) {
            	// bqs.refresh.hq.broadcast.url
                realm = StringUtil.getText(appProperties.getProperty("bqs.refresh.hq.broadcast.url"));

                String [] realms = realm.split(",");
                realm = "";

                for(int i=0; i<realms.length; i++) {
                	realms[i] = realms[i] + subUrl;
                	realm += realms[i];

                	if(i != (realms.length - 1))
                		realm += ",";
                }
            }

            Map<String, Object> requestMap = new HashMap<String, Object>();
            if(!groupIds.equals("")) {
                // 선택된 Group들의 URL을 가져와서 추가한다.
                String [] groupIdsArr = groupIds.split(",");
                requestMap.put("groupIds", groupIdsArr);
            } else if(!wasIds.equals("")) {
                String [] wasIdsArr = wasIds.split(",");
                requestMap.put("wasIds", wasIdsArr);
            }
            // 운영서버에 대햔 Refresh 요청이 있을 경우는 쿼리에서 운영서버 정보는 안 가져오도록 설정
            if(groupIds.indexOf(hqGroupId) > -1) {
                requestMap.put("hqGroupId", hqGroupId);
            }

//            List<SyWas> wasList = commonDao.queryForList("SYA0707.retrieveSyWas", requestMap, SyWas.class);
//            for(SyWas was : wasList) {
//                Map<String, Object> paramMap = new HashMap<String, Object>();
//                paramMap.put("queryGroupId", was.getGroupId());
//                SyGroup coInsct = commonDao.queryForObject("SYA0702.selectSyGroupList", paramMap, SyGroup.class);
//
//                if(!StringUtil.getText(coInsct.getOprMethCls()).equals("03")) {
//                    String url = was.getSvcUrl() + subUrl;
//                    if(!realm.equals(""))
//                        realm += ",";
//                    realm += url;
//                }
//            }

            if(realm == null || realm.equals("")){
                out.write("[ERROR] No such realm found" + crlf);
                return;
            }

            //System.out.println("realm=========>"+realm);

            input.put("passive", "true");
            broadcast(out, crlf, input, realm);
        }catch(Exception e){
            try{
                out.write("[ERROR] " + e.toString() + crlf);
            }catch(Exception ignored){
                ignored.getMessage();
            }

        }finally{
            try{
                if(out != null){
                    out.flush();
                    out.close();
                    out = null;
                }
            }catch(Exception ignored){
                ignored.getMessage();
            }
        }
    }

    /**
     * 설정 파일에 적용되어 있는 address들로 broad casting 하기 위한 method
     *
     * @param out
     * @param crlf
     * @param addresses
     * @throws IOException
     */
    private void broadcast(Writer out, String crlf, Map<String, Object> input, String realm) throws IOException{
        String url = "";
        HttpServletRequest req = WebContext.getRequest();
        String curUrl = ServletUtil.serverURL(req).toString();
        String curIpUrl = req.getScheme() + "://" + req.getLocalAddr() + ":" + req.getServerPort();
        realm = StringUtil.LRTrim(realm);
        String addresses[] = realm.split(",");
        for(int i = 0; i < addresses.length; i++){
            url = addresses[i].trim();
            if(!url.startsWith(curUrl) && !url.startsWith(curIpUrl)){
//                //System.out.println("broadcast url : " + url);
                out.write(invokeURL(url, crlf, input));
            }
        }
    }

    /**
     * URL을 호출 하는 method
     *
     * @param address
     * @param crlf
     * @return
     */
    private String invokeURL(String address, String crlf, Map<String, Object> input){
        StringBuffer result = new StringBuffer("");
        BufferedReader br = null;
        try{
            URL url = new URL(address);

            URLConnection httpConnection = url.openConnection();
            httpConnection.setDoOutput(true);
            httpConnection.setUseCaches(false);

            String requestParameter = "";

            PrintWriter requestWriter = new PrintWriter(httpConnection.getOutputStream());
            Set dataKeySet = input.keySet();
            Iterator dataIterator = dataKeySet.iterator();
            while(dataIterator.hasNext()){
                String dataKey = dataIterator.next().toString();
                String str = StringUtil.getText(input.get(dataKey));
                requestParameter += dataKey + "=" + str + "&";
            }
            requestWriter.write(requestParameter);

            requestWriter.flush();
            requestWriter.close();

            br = new BufferedReader(new InputStreamReader(httpConnection.getInputStream()));
            String line = "";
            while((line = br.readLine()) != null){
                result.append(line);
                result.append(crlf);
            }

        }catch(Exception se){
            //System.out.println(se.getStackTrace());
            result.append("[FAIL] Connect to " + address);
            result.append(crlf);
            result.append(se.getMessage());
            result.append(crlf);
        }finally{
            try{
                if(br != null){
                    br.close();
                }
            }catch(Exception e){
                e.getMessage();
                // do nothing
            }

        }
        return result.toString();
    }

    /**
     * 설정 파일에 기록되어 있는 ip만 refresh 할 수 있도록 IP를 filtering 하는 method
     *
     * @param ip
     * @param ips
     * @return
     */
    private boolean isAllowed(String ip, String allowed){
        boolean isAllowed = false;
        if(ip == null || allowed == null)
            return false;
        String ips[] = allowed.split(",");
        for(int i = 0; i < ips.length; i++){
            String value = ips[i].trim();
            if("*".equals(value))
                return true;
            if(ip.startsWith(value))
                return true;
        }
        return isAllowed;
    }

    /**
     * refresh를 실행하는 method
     *
     * @param crlf
     * @return
     * @throws IOException
     */
    private String refresh(String crlf) throws IOException{
        StringBuffer sb = new StringBuffer();

        sb.append("<div align='center'>");
        sb.append("<table width='550' border='0' cellspacing='0' cellpadding='1' bgcolor='#6666FF'>");
        sb.append("  <tr>");
        sb.append("    <td>");
        sb.append("      <table width='550' border='0' cellspacing='0' cellpadding='5' bgcolor='white'>");
        sb.append("        <tr>");
        sb.append("          <td>");
        sb.append("            <table width='100%' border='1' cellspacing='3' cellpadding='3'>");
        sb.append("              <tr>");
        sb.append("                <td bgcolor='#0000FF'>");
        sb.append("                  <div align='center'><font color='#FFFFFF'><b>bqs Resource(Configuration,Message,Query,DCO)</b></font></div>");
        sb.append("                </td>");
        sb.append("              </tr>");
        sb.append("            </table>");
        sb.append("          </td>");
        sb.append("        </tr>");
        sb.append("      </table>");
        sb.append("    </td>");
        sb.append("  </tr>");
        sb.append("</table>");
        sb.append("<BR>");

        sb.append("[HOST-ADDRESS] " + hostIP).append(crlf + "<BR>");
        sb.append("[REMOTE-ADDRESS] " + clientIP).append(crlf + "<BR>");
        logger.debug("============== 1111");

        Map<String, Object> input = new HashMap<String, Object>();
        input.put("types", types);
        // 최종적으로 호출되는 메인 메소드
        sb = service.refreshInfos(sb, input);

        sb.append("</div>");

        return sb.toString();
    }

}
