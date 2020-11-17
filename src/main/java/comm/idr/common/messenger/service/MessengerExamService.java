package idr.common.messenger.service;

/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : MessageService
 * Description : 메시지 관리 Service Class
 * Author : DWE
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
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Properties;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

@Service
public class MessengerExamService {
    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

    	private final String USER_AGENT = "Mozilla/5.0";
//        public static void main(String[] args) throws Exception {
//
//            MessengerExamService http = new MessengerExamService();
//
//            //System.out.println("Testing 1 - Send Http GET request");
//            http.sendGet();
//
//        }
        // HTTP GET request
        private void sendGet() throws Exception {

            String url = "http://172.25.4.101:8080/ekp/MesTest.jsp?content_title=테스트&sender=13364&receiver=13364";

            URL obj = new URL(url);
            HttpURLConnection con = (HttpURLConnection) obj.openConnection();

            // optional default is GET
            con.setRequestMethod("GET");

            //add request header
            con.setRequestProperty("User-Agent", USER_AGENT);
            con.connect();

            int responseCode = con.getResponseCode();
            //System.out.println("\nSending 'GET' request to URL : " + url);
            //System.out.println("Response Code : " + responseCode);

            BufferedReader in = new BufferedReader(
                    new InputStreamReader(con.getInputStream()));
            String inputLine;
            StringBuffer response = new StringBuffer();

            while ((inputLine = in.readLine()) != null) {
                response.append(inputLine);
            }
            in.close();

            //print result
            //System.out.println(response.toString());
            con.disconnect() ;

        }
}

