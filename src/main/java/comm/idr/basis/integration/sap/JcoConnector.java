package idr.basis.integration.sap;

import java.util.Properties;

import javax.annotation.PostConstruct;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import com.sap.mw.jco.IFunctionTemplate;
import com.sap.mw.jco.IRepository;
import com.sap.mw.jco.JCO;

import idr.extend.util.StringUtil;

@Service
public class JcoConnector {

    private static Logger logger = LoggerFactory.getLogger(JcoConnector.class);
    private String SID = "bqs";

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

    /**
     * JCo Client를 초기화 한다.
     *
     */
    @PostConstruct
    public void init() throws Exception{

        try{

            String sapClient = StringUtil.getText(appProperties.get(SID + ".sap.client"));
            String userid = StringUtil.getText(appProperties.get(SID + ".sap.user"));
            String pwd = StringUtil.getText(appProperties.get(SID + ".sap.password"));
            String language = StringUtil.getText(appProperties.get(SID + ".sap.lang"));
            String asHost = StringUtil.getText(appProperties.get(SID + ".sap.ashost"));
            String msHost = StringUtil.getText(appProperties.get(SID + ".sap.mshost"));
            String sysnr = StringUtil.getText(appProperties.get(SID + ".sap.sysnr"));
            String r3Name = StringUtil.getText(appProperties.get(SID + ".sap.r3name"));
            String groupName = StringUtil.getText(appProperties.get(SID + ".sap.group"));
            String connMax = StringUtil.getText(appProperties.get(SID + ".sap.connectMax"));
            //System.out.println("####################  Dev asHost : "+asHost+", userid : "+userid+", r3Name :"+r3Name);

            if(connMax.equals(""))
                connMax = "1000";

            int max = Integer.parseInt(connMax);
            JCO.Pool pool = JCO.getClientPoolManager().getPool(SID);

            if (pool == null) {
                JCO.addClientPool(
                        SID, // Alias for this pool
                        max, // Max. number of connections
                        sapClient, // SAP client
                        userid, // userid
                        pwd, // pwd
                        language, // language
                        msHost, // host name
                        r3Name,
                        groupName
                        );
            }

            if(pool != null){
                pool.setMaxWaitTime(3000);
                pool.setResetOnRelease(true);
            }

        }catch(Exception e){
            throw e;
        }
    }

    /***
     * Pool을 통해 관리되는 SAP Connection을 반환한다.
     *
     * @param sid
     * @return
     */
    public JCO.Client getClient(String sid){
        return JCO.getClient(sid);
    }

    /**
    * SAP RFC를 생성한다.
    */
    public JCO.Function createFunction(String sid, String ftname) throws Exception{

        IFunctionTemplate function = null;

        try {
            IRepository oRepository = JCO.createRepository("MYRepository", sid);
            function = oRepository.getFunctionTemplate(ftname.toUpperCase());
        } catch (Exception e) {
            e.getMessage();
            throw e;
        }

        return function.getFunction();
    }

    /**
    * 해당 JCO Client를 해제한다.
    */
    public void releaseClient(JCO.Client client){
        try{
            if(client != null)
                JCO.releaseClient(client);

        }catch(Exception e){
            e.getMessage();
        }
    }

}
