package idr.common.sysMng.controller;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import java.util.zip.GZIPOutputStream;

import javax.servlet.ServletOutputStream;
import javax.servlet.http.HttpServletResponse;

import org.apache.commons.collections.map.LinkedMap;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.common.sysMng.service.SyncService;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.util.StringUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : 공통
 * 프로그램 : SyncController
 * 설      명 : 분산환경 내 WAS 메모리상에 cache 된 정도 동기화(refresh)
 * 작 성 자 : BEQUS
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
@Controller
@RequestMapping("/sy/common/sysmng/*")
public class SyncController {

    @Autowired
    private SyncService service;

//    @Autowired
//    private TableListService tableListService;

    /**
     * 원격서버(해외Site)의 동기화 대상 Table 정보를 조회한다.
     * @param request
     * @param response
     */
    @RequestMapping("retrieveListFromRemote.*")
    public void retrieveListFromRemote(BqsRequest request, BqsResponse response){
        ServletOutputStream output = null;
        try{
            Map<String, Object> requestMap = request.getParam();

            String dbSpec = StringUtil.getText(requestMap.get("dbSpec"));
            String tableName = StringUtil.getText(requestMap.get("tableName"));

            LinkedMap tableInfo = new LinkedMap();
            String strTableInfo = StringUtil.getText(requestMap.get("tableInfo"));
            String strTmp[] = strTableInfo.split("\\|");
            for(int i=0;i<strTmp.length;i++) {
                tableInfo.put(strTmp[i].split("\\^")[0], strTmp[i].split("\\^")[1]);
            }

            Map<String, Object> input = new HashMap<String, Object>();
            String strInput = StringUtil.getText(requestMap.get("input"));
            strTmp = strInput.split("\\|");
            for(int i=0;i<strTmp.length;i++) {
                if(strTmp[i].split("\\^").length > 1) {
                    input.put(strTmp[i].split("\\^")[0], strTmp[i].split("\\^")[1]);
                }
            }

            String strStr = service.retrieveList2Str(dbSpec, tableName, tableInfo, input);
//            strStr = "가나";

            HttpServletResponse res = WebContext.getResponse();
            output = res.getOutputStream();

            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            GZIPOutputStream gos = new GZIPOutputStream( bos );

            gos.write( strStr.getBytes() );
            gos.finish();
            byte[] comarry = bos.toByteArray();
            res.setContentLength( comarry.length );
            res.addHeader( "Content-Encoding", "gzip" );
            output.write( comarry );
            output.flush();
        }catch(Exception e){
            e.getMessage();
        }finally{
            try{
                output.close();
            }catch(IOException e){
                e.getMessage();
            }
        }
    }

    /**
     * <pre>
     *  동기화 대상 서버 정보를 조회한다.
     * </pre>
     * @param tableId
            siteCd
            oggCd
            oggFilter    -> "Y", ""
            siteFilter   -> "Y", ""
            oggTime
            fstRegDt
            fstRegUserId
            fnlEditDt
            fnlEditUserId
     * @param response
     */
    @RequestMapping("retrieveSyncList.*")
    public void retrieveSyncList(BqsRequest request, BqsResponse response){
        Map<String, Object> input = request.getParam();
//        List<String> aTableList = new ArrayList<String>();
//
//        tableListService.setAppProperties(ConfigUtil.getProperties());
//        if(StringUtil.getText(input.get("allTables")).equals("true")) {
//            aTableList = tableListService.getAllTableList("center");
//        } else if(StringUtil.getText(input.get("oggTables")).equals("true")) {
//            aTableList = tableListService.getAllTableList("center");
//        } else {
//            String tableIds = StringUtil.getText(input.get("tableId")).trim().toUpperCase();
//            String tableArry[] = tableIds.split(",");
//            for(int i=0;i<tableArry.length;i++) {
//                aTableList.add(tableArry[i]);
//            }
//        }
//
//        input.put("oggCd", StringUtil.getText(input.get("oggCd_S")));
//        input.put("siteCd", StringUtil.getText(input.get("siteCd_S")));
//
//        List<String> siteList = new ArrayList<String>();
//        String sites = StringUtil.getText(input.get("siteList")).trim();
//        if(!sites.equals("")) {
//            String siteArry[] = sites.split(",");
//            for(int i=0;i<siteArry.length;i++) {
//                siteList.add(siteArry[i]);
//            }
//        } else {
//            siteList.add("PU450");
//            siteList.add("PN120");
//            siteList.add("PC390");
//            siteList.add("PC380");
//            siteList.add("OPAA1");
//            siteList.add("OPAB1");
//            siteList.add("PC410");
//            siteList.add("OAAC1");
//            siteList.add("PU390");
//            siteList.add("OPAF1");
//            siteList.add("OPAC1");
//            siteList.add("PU320");
//        }
//
//        List<Object> listAll = service.compareSite(aTableList, siteList, input);
//        List<Map<String, Object>> output1 = new ArrayList<Map<String, Object>>();
//        List<Map<String, Object>> output2 = new ArrayList<Map<String, Object>>();
//        for(Iterator p=listAll.iterator(); p.hasNext();){
//            Map<String, Object> holder = (Map<String, Object>)p.next();
//            String siteCd = StringUtil.getText(holder.get("siteCd"));
//            String tableId = StringUtil.getText(holder.get("tableName"));
//            List<Map<String, Object>> list1 = (List<Map<String, Object>>)ObjUtil.deepClone((List<Map<String, Object>>)holder.get("gap1"));
//            for(Map<String, Object> data : list1) {
//                data.put("siteCd", siteCd);
//                data.put("tableId", tableId);
//                output1.add(data);
//            }
//            List<Map<String, Object>> list2 = (List<Map<String, Object>>)ObjUtil.deepClone((List<Map<String, Object>>)holder.get("gap2"));
//            for(Map<String, Object> data : list2) {
//                data.put("siteCd", siteCd);
//                data.put("tableId", tableId);
//                output2.add(data);
//            }
//        }
//        response.setList("output1", output1);
//        response.setList("output2", output2);
    }
}
