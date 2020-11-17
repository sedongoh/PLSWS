package idr.common.help.service;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 :
 * 프로그램 : HelpService
 * 설    명 : 도움말 관리를 위한 Service 클래스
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

import java.io.File;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import java.util.Properties;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.common.menu.service.support.MenuFactory;
import idr.extend.config.Constants;
import idr.extend.core.mvc.context.WebContext;
import idr.extend.core.persistence.file.CommonPersistenceManager;
import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.util.ConvertCharSet;
import idr.extend.util.FileUtil;
import idr.extend.util.StringUtil;
import idr.extend.util.ZipUtil;

@Service
public class HelpService {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(HelpService.class);

    @Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

    @Autowired
	private CommonPersistenceManager persistence;
    
    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;
    
    /*@Autowired
    private MenuFactory menuFactory;*/
    
    /**
     * 도움말 파일 삭제
     *
     * @param input
     * @throws Exception
     */
    public void deleteHelpFile(Map<String, Object> input){
        if(!StringUtil.getText(input.get("menuHpwrdFileNm")).equals("")){
            String targetPath = WebContext.getSysBase() + StringUtil.getText(appProperties.get("bqs.menu.helpPath"));
            String filePath = targetPath + "/" + input.get("menuHpwrdFileNm");
            File menuHelpFile = new File(filePath);
            if(menuHelpFile.exists()){
                logger.debug(filePath + "(help file) is deleted");
                menuHelpFile.delete();
            }
        }
    }

    /**
     * 도움말 파일 메뉴 정보 추출
     *
     * @param input
     * @throws IOException
     * @throws Exception
     */
    public void extractMenuFromFile(String filePath, String dutySysCd) throws IOException{
        /*File file = new File(filePath);
        File afile[] = file.listFiles();
        for(int i = 0; i < afile.length; i++){
            File file2 = afile[i];
            if(file2.getName().indexOf("slide") > -1 && file2.getName().indexOf("htm") > -1){		//slide파일일경우이고 htm파일일 경우만 update
                String strCont = FileUtil.getFromFile(file2.getAbsolutePath()).toString();
                String menuCdTmp = "tempCd" ;
                if(strCont.indexOf("{$") > -1){
                    Map<String, Object> data = new HashMap<String, Object>() ;
                    String menuCd = strCont.substring(strCont.indexOf("{$") + 2, strCont.indexOf("$}"));
                    data.put("sysCd", Constants.sysCd);
                    data.put("dutySysCd", dutySysCd);
                    data.put("menuCd", menuCd);
                    data.put("menuHpwrdFileNm", file2.getName());
                    if (!menuCd.equals(menuCdTmp)) {	//같은 메뉴에 대한 설명이면 첫페이지가 업데이트 되도록
                        Map<String, Object> data2 = menuFactory.getMenuInfoByCode(UserInfo.getLoclCd(), menuCd);
                        if(!data2.isEmpty()) {
                            data2.put("sysCd", Constants.sysCd);
                            data2.put("loclCd", UserInfo.getLoclCd());
                            data2.put("menuHpwrdFileNm", file2.getName());
                            data2.put("fstRegUserId", UserInfo.getUserId());
                            data2.put("fnlEditUserId", UserInfo.getUserId());
                            cudMenuHelp(data2);
                        }
                    	menuCdTmp = menuCd ;
                    }
                }
            }
        }*/
    }

    /**
     * 도움말 변환
     *  (zip 파일로 저장)
     *  1. zip 압축 해재
     *  2. UTF-8 변환
     *  3. 페이징 정보 변경
     *
     * @param input
     * @throws Exception
     */
    public void convertHelpFile(Map<String, Object> input){
        try{
            String dutySysCd = StringUtil.getText(input.get("dutySysCd"));
            if(!dutySysCd.equals("")){
                String filePathFrom = StringUtil.getText(input.get("fileFullPath"));
                filePathFrom = persistence.getBaseDirectory() + "/" + filePathFrom ;
                String fileName = filePathFrom.substring(filePathFrom.indexOf(dutySysCd), filePathFrom.indexOf("zip")+3); ;
                String filePathTo = StringUtil.getText(appProperties.get("bqs.menu.help.localPath")) + "/" + Constants.pjtCd + "/" + UserInfo.getLoclCd();
                //0. 파일카피
                FileUtil.copyFile(filePathFrom, filePathTo + "/" + fileName);

                // 1. zip 압축 해재
                String jarfile = filePathTo + "/" + fileName;
                ZipUtil.unzip(jarfile, filePathTo, false); 
                
                FileUtil.delete(jarfile);

                // 2. UTF-8 변환
                ConvertCharSet service = new ConvertCharSet();
//                String sArg0 = "euc-kr";
                String sArg0 = "ks_c_5601-1987";
                String sArg1 = "UTF-8";
                service.setInclude("htm,xml,css");
                service.convert(sArg0, sArg1, filePathTo + "/" + dutySysCd.toUpperCase() + ".files");
//                service.convert(sArg0, sArg1, filePathTo + "/" + dutySysCd + ".htm");

                // 3. frame 정보 변경
                filePathTo = filePathTo + "/" + dutySysCd.toUpperCase() + ".files";
                String filePathToFrame = filePathTo + "/" + "frame.htm" ;
                StringBuffer frameHtm = FileUtil.getFromFile(filePathTo + "/" + "frame.htm");
                String contents = StringUtil.replace(frameHtm.toString(), "<frameset cols=\"25%,*\" onload=\"Load()\"",
                        "<frameset cols=\"0%,*\" onload=\"Load()\"");
                FileUtil.write(filePathToFrame, new StringBuffer(contents), "utf-8");

                // 4. 메뉴 정보 추출 후 업데이트
                extractMenuFromFile(filePathTo, dutySysCd);
            }
        }catch(Exception e){
            e.getMessage();
        }
    }

    /**
     * 메뉴 HELP CU
     * @input
     * @return
     * @throws Exception
     */
    public void cudMenuHelp(Map<String, Object> inputData) {
        dao.update("Help.cudMenuHelp", inputData);
    }
}
