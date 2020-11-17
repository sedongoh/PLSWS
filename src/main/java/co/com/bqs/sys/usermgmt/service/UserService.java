package com.bqs.sys.usermgmt.service;

import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import org.apache.poi.hssf.usermodel.DVConstraint;
import org.apache.poi.hssf.usermodel.HSSFDataValidation;
import org.apache.poi.hssf.usermodel.HSSFSheet;
import org.apache.poi.hssf.usermodel.HSSFWorkbook;
import org.apache.poi.ss.usermodel.DataValidation;
import org.apache.poi.ss.util.CellRangeAddressList;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import idr.basis.data.GridData;
import idr.common.code.CodeData;
import idr.extend.core.exception.BizException;
import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.query.callback.AbstractRowStatusCallback;
import idr.extend.security.SecurityUtil;
import idr.extend.util.StringUtil;

/**
*
* </pre>
*
* @version 1.0
*
* <pre>
* ---------------------------------------------------------------
* System Class : User Management
* Program Name : UserService
* Description : User registration / modification / deletion of @Service Class
* Author : Jason PARK
* Created Date : 2013-12-20
* History :
* ---------------------------------------------------------------
* Updated Date          Name    Reason
* ---------------------------------------------------------------
*
* ---------------------------------------------------------------
* </pre>
*
* @version 1.0
*/
@Service
public class UserService {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(UserService.class);

	/**
	 * (dao) Common for DB treatment
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	@Autowired
    @Qualifier("appProperties")
    private Properties appProperties;

	@Autowired
	private CodeData codeData;

	/**
	 * Organization Drop Retrieve
	 * retrieveOrgList
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveOrgDrop(Map<String, Object> data) {
		return dao.queryForMapList("user.retrieveOrgDrop", data);
	}

	/**
	 * The User List Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveUserList(Map<String, Object> data) {
		return dao.queryForMapList("user.retrieveUserList", data);
	}

	/**
	 * User List Save
	 *
	 * @return List<Map<String, Object>>
	 */
	public void saveUser(GridData<HashMap> gridData) {
		gridData.forEachRow(new AbstractRowStatusCallback<HashMap>() {


			public void insert(HashMap record, int index) {
				String pwd = StringUtil.getText(record.get("pwd"));
				String userId = StringUtil.getText(record.get("userId"));
				String email = StringUtil.getText(record.get("email"));
				String idxColor = "#FF2424" ;

				record.put("idxColor", idxColor);
				if (pwd != null && pwd.length() > 0) {
					record.put("pwd", SecurityUtil.makeUniqueKey(pwd)) ;
				}

				record.put("fstRegUserId", UserInfo.getUserId());
				record.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("user.insertUser", record);
//				dao.update("user.insertAddrIdx", record);
				dao.update("user.insertApptP", record);
//				dao.update("user.insertPriv", record);
			}


			public void update(HashMap newRecord, HashMap oldRecord, int arg2) {
                String pwd = StringUtil.getText(newRecord.get("pwd"));
                String pwdOld = StringUtil.getText(oldRecord.get("pwd"));
                if (!pwd.equals(pwdOld)) {
                	newRecord.put("pwdChgYn", "Y");
                }else{
                	newRecord.put("pwdChgYn", "");
                }
				if (pwd != null && pwd.length() > 0) {
					newRecord.put("pwd", SecurityUtil.makeUniqueKey(pwd)) ;
				}
				newRecord.put("fnlEditUserId", UserInfo.getUserId());

				dao.update("user.updateUser", newRecord);
				dao.update("user.updateApptP", newRecord);
//				dao.update("perMgmt.updatePerMgmt", newRecord);
			}


			public void delete(HashMap record, int index) {
				dao.update("user.deleteApptP", record);
//				dao.update("user.deleteAddrIdx", record);
//				dao.update("user.deleteMailOption", record);
//				dao.update("user.deletePriv", record);
				dao.update("user.deleteUser", record);
			}
		});
	}

	/**
	 * <pre>
	 *  User List Retrieve
	 * </pre>
	 * @param request
	 * @param response
	 */
	public List<Map<String, Object>> retrieveUserListFromAddr(Map<String, Object> data) {
		return dao.queryForMapList("user.retrieveUserListFromAddr", data);
	}

	/**
	 * @param args
	 * @throws IOException
	 */
	public void exportExcel(Map<String, Object> data) throws IOException {
//		HSSFWorkbook wb = new HSSFWorkbook();
//		HSSFSheet sheet = wb.createSheet("sheet1");
////		/* password required for locks to become effective */
//		sheet.protectSheet("secretPassword");
//
//		/* cell style for locking */
//		CellStyle lockedCellStyle = wb.createCellStyle();
//		lockedCellStyle.setLocked(true);
//		/* cell style for editable cells */
//		CellStyle unlockedCellStyle = wb.createCellStyle();
//		unlockedCellStyle.setLocked(false);
//
//		/* cell which will be locked */
//		Cell lockedCell = sheet.createRow(0).createCell(0);
//		lockedCell.setCellValue("Hi, I'm locked...");
//		lockedCell.setCellStyle(lockedCellStyle);
//		sheet.getRow(0).getCell(0).getCellStyle().setLocked(false);
//
//		/* unlocked cell */
//		Cell unlockedCell = sheet.createRow(1).createCell(0);
//		unlockedCell.setCellValue("Just edit me...");
//		unlockedCell.setCellStyle(unlockedCellStyle);
//
//		sheet.getRow(1).getCell(0).getCellStyle().setLocked(true);
//
//		FileOutputStream fileOut = new FileOutputStream("c:\\test.xls");
//		wb.write(fileOut);
//		fileOut.close();

		String filePath = StringUtil.getText(appProperties.get("bqs.serverInfo.upload.default"));
		filePath +=  "/" + (String) data.get("filePath") ;

		FileInputStream fis = null;
		FileOutputStream fileOut = null;
		String[] codeValues = null;
		try {
			fis = new FileInputStream(filePath);
			HSSFWorkbook wb = new HSSFWorkbook(fis);
//			Workbook wb = WorkbookFactory.create(fis);

			HSSFSheet sheet1 = wb.getSheetAt(0);
			int firstRow = sheet1.getFirstRowNum();
			int lastRow  = sheet1.getLastRowNum();
			int colCnt = sheet1.getRow(firstRow).getLastCellNum();
			CellRangeAddressList addressList = null;
			DVConstraint dvConstraint = null ;
			DataValidation dataValidation = null ;
			//Cell Control
//			CellStyle lockedCell = wb.createCellStyle();
//			Cell cell = null ;
//			sheet1.protectSheet("secretPassword");

			for(int i = 0 ; i < colCnt; i++){
				if (i==9) { //Nationality
//				    List<Map<String, Object>> mData = codeData.codeList("SM005");
//				    codeValues = listToStringArr(mData) ;
//				    addressList = new CellRangeAddressList(firstRow+1, lastRow, i, i);
//				    dvConstraint = DVConstraint.createExplicitListConstraint(codeValues);
//				    dataValidation = new HSSFDataValidation(addressList, dvConstraint);
//				    dataValidation.setSuppressDropDownArrow(false);
//				    sheet1.addValidationData(dataValidation);
//					for (int j = 1 ; j < lastRow+1; j++){
//						lockedCell = sheet1.getRow(j).getCell(i);
//						lockedCell.setCellStyle(lockedCellStyle);
//						sheet1.getRow(j).getCell(i).getCellStyle().setLocked(false);
//					}
				}else if (i==10) {
				    List<Map<String, Object>> mData = codeData.codeList("HR005");
				    codeValues = listToStringArr(mData) ;
				    addressList = new CellRangeAddressList(firstRow+1, lastRow, i, i);
				    dvConstraint = DVConstraint.createExplicitListConstraint(codeValues);
				    dataValidation = new HSSFDataValidation(addressList, dvConstraint);
				    dataValidation.setSuppressDropDownArrow(false);
				    sheet1.addValidationData(dataValidation);
//					for (int j = 1 ; j < lastRow+1; j++){
//						lockedCell = sheet1.getRow(j).getCell(i);
//						lockedCell.setCellStyle(lockedCellStyle);
//						sheet1.getRow(j).getCell(i).getCellStyle().setLocked(false);
//					}
				}else if (i==11) {
				    List<Map<String, Object>> mData = codeData.codeList("HR025");
				    codeValues = listToStringArr(mData) ;
				    addressList = new CellRangeAddressList(firstRow+1, lastRow, i, i);
				    dvConstraint = DVConstraint.createExplicitListConstraint(codeValues);
				    dataValidation = new HSSFDataValidation(addressList, dvConstraint);
				    dataValidation.setSuppressDropDownArrow(false);
				    sheet1.addValidationData(dataValidation);
//					for (int j = 1 ; j < lastRow+1; j++){
//						lockedCell = sheet1.getRow(j).getCell(i);
//						lockedCell.setCellStyle(lockedCellStyle);
//						sheet1.getRow(j).getCell(i).getCellStyle().setLocked(false);
//					}
				}else if (i==12) { //Job Title
//				    List<Map<String, Object>> mData = codeData.codeList("HR003");
//				    codeValues = listToStringArr(mData) ;
//				    addressList = new CellRangeAddressList(firstRow+1, lastRow, i, i);
//				    dvConstraint = DVConstraint.createExplicitListConstraint(codeValues);
//				    dataValidation = new HSSFDataValidation(addressList, dvConstraint);
//				    dataValidation.setSuppressDropDownArrow(false);
//				    sheet1.addValidationData(dataValidation);
//					for (int j = 1 ; j < lastRow+1; j++){
//						lockedCell = sheet1.getRow(j).getCell(i);
//						lockedCell.setCellStyle(lockedCellStyle);
//						sheet1.getRow(j).getCell(i).getCellStyle().setLocked(false);
//					}
				}else if (i==13) {
					List<Map<String, Object>> mData = codeData.codeList("SM001");
				    codeValues = listToStringArr(mData) ;
				    addressList = new CellRangeAddressList(firstRow+1, lastRow, i, i);
				    dvConstraint = DVConstraint.createExplicitListConstraint(codeValues);
				    dataValidation = new HSSFDataValidation(addressList, dvConstraint);
				    dataValidation.setSuppressDropDownArrow(false);
				    sheet1.addValidationData(dataValidation);
//					for (int j = 1 ; j < lastRow+1; j++){
//						lockedCell = sheet1.getRow(j).getCell(i);
//						lockedCell.setCellStyle(lockedCellStyle);
//						sheet1.getRow(j).getCell(i).getCellStyle().setLocked(false);
//					}
				}else if (i==14) {
					List<Map<String, Object>> mData = codeData.codeList("SM009");
				    codeValues = listToStringArr(mData) ;
				    addressList = new CellRangeAddressList(firstRow+1, lastRow, i, i);
				    dvConstraint = DVConstraint.createExplicitListConstraint(codeValues);
				    dataValidation = new HSSFDataValidation(addressList, dvConstraint);
				    dataValidation.setSuppressDropDownArrow(false);
				    sheet1.addValidationData(dataValidation);
				}else if (i==15) {
					List<Map<String, Object>> mData = codeData.codeList("SM009");
				    codeValues = listToStringArr(mData) ;
				    addressList = new CellRangeAddressList(firstRow+1, lastRow, i, i);
				    dvConstraint = DVConstraint.createExplicitListConstraint(codeValues);
				    dataValidation = new HSSFDataValidation(addressList, dvConstraint);
				    dataValidation.setSuppressDropDownArrow(false);
				    sheet1.addValidationData(dataValidation);
				}
			}

		    fileOut = new FileOutputStream(filePath);
		    wb.write(fileOut);
		    fileOut.close();

		} catch (FileNotFoundException e) {
			throw new BizException(e.getMessage());
		} catch (IOException e) {
			throw new BizException(e.getMessage());
		} catch (Exception e) {
			throw new BizException(e.getMessage());
		} finally{
			fileOut = null;
		}
	}

	public String[] listToStringArr(List<Map<String, Object>> mData) {
		String[] codeValues = null;
	    codeValues =new String[mData.size()];
	    int i = 0 ;
	    for(Map<String, Object> codeMap : mData) {
	    	codeValues[i++] = (String) codeMap.get("value");
	    }
		return codeValues;
	}
	/**
	 * Appointment Management Procedure Call
	 *
	 * @param request
	 * @param response
	 */
	@Scheduled(cron = "0 0 1 * * *") // seconds(0~59), minutes(0~59), hours(0~23), day of month(1~31), month(1~12), day of week(1~7 : 1-Sunday, 7-Saturday), years(optional)
	public void spHrConv() {
		Map<String, Object> map = new HashMap<String, Object>();
		logger.info("############  CallspHrConv Start !!  ############");
		System.out.println(" ===== user.CallspHrConv =====");
		map.put("P_DEC_EMP_NO", "*");
		map.put("P_DATE", "*");

		dao.executeCallStatement("user.CallspHrConv", map);
		System.out.println("############  CallspHrConv End !!  ############");
	}

}
