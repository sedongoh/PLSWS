package idr.common.accessLog.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.Vector;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import idr.extend.query.CommonDao;
import net.sf.json.JSONArray;
import net.sf.json.JSONObject;

@Service
public class AccessPageService {

    /**
     * log 처리를 위한 변수 선언
     */
    private static final Logger logger = LoggerFactory.getLogger(AccessPageService.class);

    @Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;
	
	private static List<Map<String, Object>> accessTables = new Vector<Map<String, Object>>(); 
    
	@Async
	public void addAccessTable(Map accessTable, String menuArr) {
		saveAccessTable();

		menuArr = menuArr.replaceAll("`", ",").substring(0, menuArr.lastIndexOf(";"));
		JSONArray menuJsonArr =  JSONArray.fromObject(menuArr);
		List<JSONObject> eqUriList = new ArrayList<JSONObject>();
		
		for(int i = 0; i < menuJsonArr.size(); i++){
			JSONObject row = menuJsonArr.getJSONObject(i);
			if(row.getString("menuUrl").equals(accessTable.get("uri")))
				eqUriList.add(row);
		}
		
		if(eqUriList.size() > 1){
			for(int i = 0; i < eqUriList.size(); i++){
				JSONObject row = eqUriList.get(i);
				if(row.getString("menuVar").endsWith((String) accessTable.get("queryStr"))
					|| eqUriList.size()-1 == i){
					accessTable.put("menuCd", row.getString("menuCd"));
					break;
				}
			}
			accessTables.add(accessTable);
			
			logger.debug("accessPage Map : " + accessTable);
			
		}else if(eqUriList.size() == 1){
			accessTable.put("menuCd", eqUriList.get(0).getString("menuCd"));
			accessTables.add(accessTable);

			logger.debug("accessPage Map : " + accessTable);
		}

	}
	
	private synchronized void saveAccessTable() {
		if(accessTables.size() < 50)
			return;
		runSaveAccessTable();
	}
	public synchronized void runSaveAccessTable() {
		
		List<Map<String, Object>> saveTables = accessTables;
		accessTables = new Vector<Map<String, Object>>(); 
		
		for(int i = 0 ; i< saveTables.size() ; i++){
			Map<String, Object> saveTable = saveTables.get(i);

			saveTable.put("fstRegUserId", saveTable.get("userId"));
			saveTable.put("fnlEditUserId", saveTable.get("userId"));

			dao.update("accessLog.insertAccessLog", saveTable);
		}
	}
}
