package com.bqs.sys.usermgmt.service;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.io.OutputStreamWriter;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.json.JSONArray;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import idr.basis.data.GridData;
import idr.common.util.service.UtilService;
import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.query.callback.AbstractRowStatusCallback;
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
public class ApprReqService {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory.getLogger(ApprReqService.class);

    private static int seqNo = 0;
    private static String v_apprDiv = "";

	/**
	 * (dao) Common for DB treatment
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;
	private UtilService utilService;


	public boolean saveApprReq(final GridData<HashMap> gridData1,  GridData<HashMap> gridData2) {
	//public boolean saveApprReq( GridData<HashMap> gridData) {

		for (int z = 0; z < gridData1.size(); z++) {

			HashMap in_record = new HashMap();
			HashMap<String, Object> map = new HashMap<>();
			map = gridData1.get(z);
			Object tempApprNo = gridData1.get(z).get("apprNo");

			List<Map<String, Object>> apprReqList = dao.queryForMapList("apprReq.retrieveChkApprReq", map);

			if ( apprReqList.size() > 0 ){
				return false;
			} else {
				map.put("fstRegUserId", UserInfo.getUserId());
				map.put("fnlEditUserId", UserInfo.getUserId());

				//AF0101M 해더 table insert
				dao.update("apprReq.saveAF0101MList", map);

				//AF0101A 결재문서 List 입력
				dao.update("apprReq.saveAF0101AList", map);

				//기안자 등록 처리
				in_record.put("apprNo", map.get("apprNo"));
				in_record.put("companyCd", map.get("companyCd"));
				in_record.put("apprSeqNo", 0);
				in_record.put("flowTran", "C");
				in_record.put("flowSts", "A");
				in_record.put("userId", UserInfo.getUserId());
				in_record.put("apprUserId", UserInfo.getUserId());
				in_record.put("fstRegUserId", UserInfo.getUserId());
				in_record.put("fnlEditUserId", UserInfo.getUserId());
				dao.update("apprReq.saveAF0101DetailFirst", in_record);

				v_apprDiv = "";
				seqNo = 0;

				//AF0101D 상세테이블 table insert
				gridData2.forEachRow(new AbstractRowStatusCallback<HashMap>() {

					public void insert(HashMap record, int index) {

						boolean chkFlow = true;

			            if ("GR".equals(v_apprDiv) && "GR".equals(StringUtil.getText(record.get("apprDiv")))){
			            } else {
			            	seqNo++;
			            }

			            record.put("apprSeqNo", seqNo);

						//첫번째 로우 값 체크
						if ("".equals(v_apprDiv)){
							record.put("flowTran", "P");   //처리구분 - 결재대상
							record.put("flowSts", "Z");  //처리상태 - 대기
							chkFlow = true;
						} else {
							if (chkFlow){
								switch (v_apprDiv){
								   case "AP" :
									   record.put("flowTran", "Z");   //처리구분 - 대기
									   record.put("flowSts", "Z");  //처리상태 - 대기
									   chkFlow = false;
								       break;
								   case "NT" :
									   record.put("flowTran", "P");   //처리구분 - 결재대상
									   record.put("flowSts", "Z");  //처리상태 - 대기
									   chkFlow = true;
								       break;

								   case "GR" :
									   if ("GR".equals(StringUtil.getText(record.get("apprDiv")))){
										   record.put("flowTran", "P");   //처리구분 - 결재대상
										   record.put("flowSts", "Z");  //처리상태 - 대기
										   chkFlow = true;
									   } else {
										   record.put("flowTran", "Z");   //처리구분 - 대기
										   record.put("flowSts", "Z");  //처리상태 - 대기
										   chkFlow = false;
									   }
								       break;
							    }
							} else {
							   record.put("flowTran", "Z");   //처리구분 - 대기
							   record.put("flowSts", "Z");    //처리상태 - 대기
							   chkFlow = false;
							}
						}

						record.put("apprNo", tempApprNo);
						record.put("companyCd", in_record.get("companyCd"));
						record.put("fstRegUserId", UserInfo.getUserId());
						record.put("fnlEditUserId", UserInfo.getUserId());

						dao.update("apprReq.saveAF0101Detail", record);

						v_apprDiv = StringUtil.getText(record.get("apprDiv"));
					}

				});

				//결재시 마스터문서의 상태를 변경한다.
				cf_setDocStatus(map, "A");


				//결재 상태 보정 하기(결재가 통보만 있다면 결재승인 상태로 변경한다.
				List<Map<String, Object>> apprLine = dao.queryForMapList("apprReq.retrieveChkApprLine", map);
				if ( apprLine.size() <= 0 ){
					map.put("companyCd", apprLine.get(0).get("companyCd"));
					map.put("apprSts", "APP03");
	            	dao.update("apprReq.updateApprStatus", map);
	            }

				if ("APP03".equals(map.get("apprSts"))){
					cf_setDocStatus(map, "C");
				}
			}


		}
		return true;
	}

	public boolean saveSelfApprReq(final GridData<HashMap> gridData) {
	//public boolean saveApprReq( GridData<HashMap> gridData) {

		for (int z = 0; z < gridData.size(); z++) {

			HashMap<String, Object> map = new HashMap<>();
			map = gridData.get(z);

			List<Map<String, Object>> apprReqList = dao.queryForMapList("apprReq.retrieveChkApprReq", map);

			if ( apprReqList.size() > 0 ){
				return false;
			} else {
				map.put("fstRegUserId", UserInfo.getUserId());
				map.put("fnlEditUserId", UserInfo.getUserId());
				map.put("userId", UserInfo.getUserId());
				map.put("apprUserId", UserInfo.getUserId());
				map.put("apprSts", "APP03");

				//AF0101M 해더 table insert
				dao.update("apprReq.saveAF0101MList", map);

				//AF0101A 결재문서 List 입력
				dao.update("apprReq.saveAF0101AList", map);

				dao.update("apprReq.saveSelfAF0101Flow", map);

				//결재시 마스터문서의 상태를 변경한다.
				cf_setDocStatus(map, "C");

			}
		}
		return true;
	}

	public void cancelAppr(Map<String, Object> data) {
		HashMap record = new HashMap();

		record.put("fstRegUserId", UserInfo.getUserId());
		record.put("fnlEditUserId", UserInfo.getUserId());
		record.put("apprNo", data.get("apprNo"));
		record.put("dutyNo", data.get("dutyNo"));
		record.put("apprTp", data.get("apprTp"));

		//결재자들을 모두 대기상태로 변경처리
		dao.update("apprReq.setApprWfSts", record);
		//취소처리자 입력
		dao.update("apprReq.insertCancelUser", record);
		//기안자에게 반려 통보-취소는 제외
		//dao.update("apprReq.insertNotAppr", record);
		//결재문서 상태 변경(APP05 취소로 변경
		dao.update("apprReq.setApprDocSts", record);

		List<Map<String, Object>> apprDocList = dao.queryForMapList("apprReq.retrieveFindDocNo", record);

		for(int i=0; i< apprDocList.size(); i++){
			//결재시 마스터문서의 상태를 변경한다.
			record.put("dutyNo", apprDocList.get(i).get("dutyNo"));
			cf_setDocStatus(record, "E");
		}

	}

	public void processAppr(Map<String, Object> data) {
		HashMap record = new HashMap();

		record.put("fstRegUserId", UserInfo.getUserId());
		record.put("fnlEditUserId", UserInfo.getUserId());
		record.put("apprNo", data.get("apprNo"));
		record.put("dutyNo", data.get("dutyNo"));
		record.put("apprFlowNo", data.get("apprFlowNo"));
		record.put("apprSeqNo", data.get("apprSeqNo"));
		record.put("flowTran", "C");  //결재처리
		record.put("apprTp", data.get("apprTp"));
		record.put("flowSts", data.get("flowSts"));
		record.put("companyCd", data.get("companyCd"));

		dao.update("apprReq.setApprFlow", record);

		//승인
		if ("C".equals(data.get("flowSts"))){
			//결재중으로 상태변경
			record.put("apprSts", "APP02");
        	dao.update("apprReq.updateApprStatus", record);

        	nextApprprocess(record);
		//반려
		} else if ("D".equals(data.get("flowSts"))){
            /*
             * AF0101D 테이블 에서
             *   - 현재 결재 순번 대기 상태로함(현재 결재자 제외)
             *   - 최초의 기안자에게 통보 처리한다.
             *   - 결재문서 상태를 반려로 한다.
             *   - 마스터 문서에 반려되었음을 호출
             */
			dao.update("apprReq.setDropApprWfSts", record);
			record.put("apprSts", "APP04");
			completeAppr(record);
		}
	}

    /**
     * 다음 결재자의 apprSeqNo, apprDiv 조회
     *   - 다음 결재자가 없다면 결재완료 처리(결재문서:결재상태 승인 으로 변경)
     *   - 통보[NT] : 통보 후 다시 호출
     *   - 결재[AP]/합의[GR] : 다음 결재 대상으로 체크(apprSeqNo로 처리:합의 인경우 대상이 여러명)
     *
     * @param appPrcDetailDTO
     * @param seqNo
     */
	public void nextApprprocess(final Map<String, Object> record){
		List<Map<String, Object>> apprInfoList = dao.queryForMapList("apprReq.getNextApprInfo", record);

		//다른 결재자가 없다면 결재완료 처리
		if ( apprInfoList.size() == 0 ){
			record.put("apprSts", "APP03");  // 승인
			dao.update("apprReq.sendNotApprDoc" , record);
			completeAppr(record);
			return;
		}

		record.put("apprSeqNo", apprInfoList.get(0).get("apprSeqNo"));
		record.put("flowTran", "P");
		dao.update("apprReq.setApprWfTargetSts" , record);

		if ( apprInfoList.size() > 1 ){
		   if ("NT".equals(apprInfoList.get(1).get("apprDiv"))){
			  nextApprprocess(record);
		   }
		}
	}

	public void completeAppr(final Map<String, Object> record){
		// 완료시 최초 기안자에게 승인/반려 통보(취소는 제외:요청자만 취소 가능하므로 통보 필요없음)
		if (!"APP05".equals(record.get("apprSts"))){
			dao.update("apprReq.insertNotAppr", record);
		}
		dao.update("apprReq.updateApprStatus", record);

		List<Map<String, Object>> apprDocList = dao.queryForMapList("apprReq.retrieveFindDocNo", record);

		for(int i=0; i< apprDocList.size(); i++){
			//결재시 마스터문서의 상태를 변경한다.
			record.put("dutyNo", apprDocList.get(i).get("dutyNo"));
			String flowSts = StringUtil.getText(record.get("flowSts"));

			cf_setDocStatus(record, flowSts);

		}
	}

    public void cf_setDocStatus(final Map<String, Object> map,  String flowSts){
    	/*[FLOW_STS] : 결재처리구분
    	 * A : 요청
    	 * C : 승인
    	 * D : 반려
    	 * E : 취소
    	 * F : 통보확인
    	 * Z : 대기
    	 */

    	/*[WO_REQ_STS] : W/O요청상태
    	 * AA : 작업요청
    	 * AR : 요청접수
    	 * AS : 작업요청결재중
    	 * AX : 작업요청취소
    	 * AZ : 작업요청완료
    	 */

    	/*[WO_STS] : W/O작업상태
    	 * BA : 작업계획
    	 * BQ : 계획확정
    	 * BS : 계획결재
    	 * BX : 계획취소
    	 * CA : 작업수행
    	 * CS : 작업결재
    	 * CX : 작업취소
    	 * YZ : 작업완료
    	 */

    	//작업요청
    	if("WOR".equals(map.get("apprTp"))){
           if("A".equals(flowSts)){
              //기안이 되면 요청결재 상태 변경
              map.put("woReqSts", "AS");
              dao.update("apprReq.updateApprDocStsWor", map);
           } else if ("E".equals(flowSts) || "D".equals(flowSts)){
              //작업요청상태로 하여 다시 수정후 다시 기안을 하던가 작업요청취소로 하게 한다.
              map.put("woReqSts", "AA");
              dao.update("apprReq.updateApprDocStsWor", map);
           } else if("C".equals(flowSts)){
              // 작업요청완료 후 작업계획 상태로 한다.
        	  map.put("woReqSts", "AZ");

        	  // 설비상태값 조회(2020.12.01 W/O 생성시 현재 설비상태 추가)
        	  List<Map<String, Object>> eqSts = dao.queryForMapList("apprReq.getEqSts", map);
        	  map.put("eqSts", eqSts.get(0).get("eqSts"));
              dao.update("apprReq.updateApprDocStsWor", map);
              // 작업요청으로 W/O를 생성한다.
              dao.update("apprReq.createWorkOrderWor", map);
           };
    	} else if ("WOP".equals(map.get("apprTp"))){  //작업설계
            if("A".equals(flowSts)){
                //기안이 되면 요청결재 상태 변경
                map.put("woSts", "BS");
                dao.update("apprReq.updateApprDocStsWop", map);
             } else if ("E".equals(flowSts) || "D".equals(flowSts)){
                //작업요청상태로 하여 다시 수정후 다시 기안을 하던가 작업요청취소로 하게 한다.
                map.put("woSts", "BA");
                dao.update("apprReq.updateApprDocStsWop", map);
             } else if("C".equals(flowSts)){
                // 작업계획결재가 끝나면 계획일자에 작업일자에 기본값으로 셋팅한다.
          	    map.put("woSts", "CA");
          	    map.put("fnlEditUserId", UserInfo.getUserId());
          	    // WO0201M 작업상태 UPDATE
                dao.update("apprReq.updateApprDocStsWop", map);
                // 작업
                dao.update("apprReq.insertWoResultJob", map);
                // 인력
                dao.update("apprReq.insertWoResultCraft", map);
                // 자재는 실제 출고시 입력
//                dao.update("apprReq.insertWoResultMaterial", map);
                // 요청된 현상코드를 실적에 입력
                map.put("woDiv", "WO0101");
                dao.update("apprReq.insertWoSymp", map);

             };
        // 작업실적
    	} else if ("WOC".equals(map.get("apprTp"))){
            if("A".equals(flowSts)){
                //결재요청이 되면 상태 변경
                map.put("woSts", "CS");
                map.put("cmplUserId", "");
                dao.update("apprReq.updateApprDocStsWoc", map);
             } else if ("E".equals(flowSts) || "D".equals(flowSts)){
            	// 결재취소가 되면 작업수행 상태 해서 작업취소 또는 수정한후 다시 결재 요청하게 함
                map.put("woSts", "YR");
                map.put("cmplUserId", "");
                dao.update("apprReq.updateApprDocStsWoc", map);
             } else if("C".equals(flowSts)){
          	    map.put("woSts", "YZ");
          	    map.put("cmplUserId", UserInfo.getUserId());
            	// 작업완료 상태로 변경
                dao.update("apprReq.updateApprDocStsWoc", map);

                dao.update("apprReq.updateWoCost", map);

                // 작업완료 상태로 변경된 설비 상태는 '운전'으로 변경한다.
                dao.update("apprReq.updateEqStsWoc", map);
                // 해당 wo_no에 pm No가 있다면
                List<Map<String, Object>> getPmNoWoc = dao.queryForMapList("apprReq.getPmNoWoc", map);

                for(int i=0; i< getPmNoWoc.size(); i++){
                	if (!"".equals(getPmNoWoc.get(i).get("pmNo"))){
                		String pmNo = StringUtil.getText(getPmNoWoc.get(i).get("pmNo"));
                		String pmTp = StringUtil.getText(getPmNoWoc.get(i).get("pmTp"));
                		String dutyNo = StringUtil.getText(map.get("dutyNo"));
                		cf_prevProc(dutyNo, pmNo, pmTp, "YZ");
                	}
                }

                // 결재완료된 작업결과서의 자재 목록을 해당 설비의 BOM 리스트에 추가
                List<Map<String, Object>> wocPartList = dao.queryForMapList("apprReq.retrieveWocPartList", map);
                for(int i=0; i < wocPartList.size(); i++) {

                	String partCd = StringUtil.getText(wocPartList.get(i).get("partCd"));
                	String eqNo = StringUtil.getText(wocPartList.get(i).get("eqNo"));
                	String useQty = StringUtil.getText(wocPartList.get(i).get("useQty"));
//                	String plantCode = StringUtil.getText(wocPartList.get(i).get("plantCode"));
//                	String factoryCode = StringUtil.getText(wocPartList.get(i).get("factoryCode"));
//                	String outYmd = StringUtil.getText(wocPartList.get(i).get("outYmd"));
                	String companyCd = StringUtil.getText(wocPartList.get(i).get("companyCd"));


                	map.put("partCd", partCd);
                	map.put("eqNo", eqNo);
                	map.put("useQty", useQty);
//                	map.put("plantCode", plantCode);
//                	map.put("factoryCode", factoryCode);
//                	map.put("outYmd", outYmd);
                	map.put("companyCd", companyCd);


                	int partCnt = dao.queryForInt("apprReq.retrieveWocPartCnt", map);

                	if(partCnt < 1) {
                		dao.update("apprReq.saveEQ0106BList", map);
                	}
                }

             }
    	} else if ("EQR".equals(map.get("apprTp"))){  // 설비 리비전 적용 결재
    		if("A".equals(flowSts)){
                // 기안이 되면 설비리비전상태 결재중 상태로 변경
                map.put("eqRevSts", "20");
                dao.update("apprReq.updateEQ0101REqRevSts", map);
            } else if ("E".equals(flowSts) || "D".equals(flowSts)){
            	// 반려 취소가 될 경우 설비리비전상태 작성중 상태로 변경
            	map.put("eqRevSts", "10");
            	dao.update("apprReq.updateEQ0101REqRevSts", map);
            } else if("C".equals(flowSts)){
            	// 승인된경우 설비리비전상태 완료 상태로 변경
            	// 완료가 되면 해당 리비전에 작성된 설비정보를 EQ0101M테이블에 UPDATE
            	map.put("eqRevSts", "30");
            	dao.update("apprReq.updateEQ0101REqRevSts", map);
            	List<Map<String, Object>> eqRevMap = dao.queryForMapList("apprReq.retrieveEQ0101R", map);
            	List<Map<String, Object>> eqMap = dao.queryForMapList("apprReq.retrieveEQ0101M", map);
            	if(eqRevMap.size() > 0) {
            		eqRevMap.get(0).put("fstRegUserId", UserInfo.getUserId());
                	eqRevMap.get(0).put("fnlEditUserId", UserInfo.getUserId());
                	dao.update("apprReq.updateEQ0101M", eqRevMap.get(0));

                	// 설비스펙저장
                	List<Map<String, Object>> eq0102RList = dao.queryForMapList("apprReq.retrieveEQ0102R", map);
                	if(eq0102RList.size() > 0 ) {
                		dao.update("apprReq.deleteEQ0102M", eq0102RList.get(0));
                		for(int i=0; i < eq0102RList.size(); i++) {
                			eq0102RList.get(i).put("fstRegUserId", UserInfo.getUserId());
                			eq0102RList.get(i).put("fnlEditUserId", UserInfo.getUserId());
                			dao.update("apprReq.insertEQ0102M", eq0102RList.get(i));
                		}
                	}

                	List<Map<String, Object>> eq0108RMap = dao.queryForMapList("apprReq.retrieveEQ0108R", map);
                	if(eq0108RMap.size() > 0) {
                		eq0108RMap.get(0).put("fstRegUserId", UserInfo.getUserId());
                		eq0108RMap.get(0).put("fnlEditUserId", UserInfo.getUserId());
                		dao.update("apprReq.insertEQ0108M", eq0108RMap.get(0));
                	}
            	}

            }
    	} else if ("MDR".equals(map.get("apprTp"))){  // 설비 리비전 적용 결재
    		if("A".equals(flowSts)){
                // 기안이 되면 설비리비전상태 결재중 상태로 변경
                map.put("eqRevSts", "20");
                dao.update("apprReq.updateEQ0101REqRevSts", map);
            } else if ("E".equals(flowSts) || "D".equals(flowSts)){
            	// 반려 취소가 될 경우 설비리비전상태 작성중 상태로 변경
            	map.put("eqRevSts", "10");
            	dao.update("apprReq.updateEQ0101REqRevSts", map);
            } else if("C".equals(flowSts)){
            	// 승인된경우 설비리비전상태 완료 상태로 변경
            	// 완료가 되면 해당 리비전에 작성된 설비정보를 EQ0101M테이블에 UPDATE
            	map.put("eqRevSts", "30");
            	dao.update("apprReq.updateEQ0101REqRevSts", map);
            	List<Map<String, Object>> eqRevMap = dao.queryForMapList("apprReq.retrieveEQ0101R", map);
            	eqRevMap.get(0).put("fstRegUserId", UserInfo.getUserId());
            	eqRevMap.get(0).put("fnlEditUserId", UserInfo.getUserId());
            	dao.update("apprReq.updateEQ0101M", eqRevMap.get(0));
            	// 설비스펙저장
            	List<Map<String, Object>> eq0102RList = dao.queryForMapList("apprReq.retrieveEQ0102R", map);
            	if(eq0102RList.size() > 0 ) {
            		dao.update("apprReq.deleteEQ0102M", eq0102RList.get(0));
            		for(int i=0; i < eq0102RList.size(); i++) {
            			eq0102RList.get(i).put("fstRegUserId", UserInfo.getUserId());
            			eq0102RList.get(i).put("fnlEditUserId", UserInfo.getUserId());
            			dao.update("apprReq.insertEQ0102M", eq0102RList.get(i));
            		}
            	}
            	List<Map<String, Object>> eq0108RMap = dao.queryForMapList("apprReq.retrieveEQ0108R", map);
            	if(eq0108RMap.size() > 0) {
            		eq0108RMap.get(0).put("fstRegUserId", UserInfo.getUserId());
            		eq0108RMap.get(0).put("fnlEditUserId", UserInfo.getUserId());
            		dao.update("apprReq.insertEQ0108M", eq0108RMap.get(0));
            	}

            }
    	} else if ("CLS".equals(map.get("apprTp"))){  //설비분류 - 리비전 결재
    		if("A".equals(flowSts)){
                map.put("clsRevSts", "20");
                map.put("fnlEditUserId", UserInfo.getUserId());
            	dao.update("apprReq.updateEQ0202M", map);

            } else if ("E".equals(flowSts) || "D".equals(flowSts)){
            	map.put("clsRevSts", "10");
                map.put("fnlEditUserId", UserInfo.getUserId());
            	dao.update("apprReq.updateEQ0202M", map);
            } else if("C".equals(flowSts)){
            	List<Map<String, Object>> clsRevMap = dao.queryForMapList("apprReq.retrieveEqCls", map);
            	map.put("clsRevSts", "30");
            	map.put("fstRegUserId", UserInfo.getUserId());
            	map.put("fnlEditUserId", UserInfo.getUserId());
            	map.put("eqCls", clsRevMap.get(0).get("eqCls"));
            	map.put("clsType", clsRevMap.get(0).get("clsType"));


//            	List<Map<String, Object>> revNoMap = dao.queryForMapList("apprReq.retrieveRevNo", map);
//            	map.put("revNo", revNoMap.get(0).get("revNo"));
            	map.put("revNo", "202011001");

            	dao.update("apprReq.updateEQ0202M", map);
            	dao.update("apprReq.deleteEQ0201M", map);
            	dao.update("apprReq.insertEQ0201M", map);
            }
    	} else if ("PM0101".equals(map.get("apprTp"))){  //예방정비마스터 - 리비전 결재
    		map.put("fstRegUserId", UserInfo.getUserId());
        	map.put("fnlEditUserId", UserInfo.getUserId());
    		if("A".equals(flowSts)){
                map.put("pmRevSts", "20");
                dao.update("apprReq.updateMT0101RPmRevSts", map);
            } else if ("E".equals(flowSts) || "D".equals(flowSts)){
            	map.put("pmRevSts", "10");
            	dao.update("apprReq.updateMT0101RPmRevSts", map);
            } else if("C".equals(flowSts)){
            	map.put("pmRevSts", "30");
            	dao.update("apprReq.updateMT0101RPmRevSts", map);
            	List<Map<String, Object>> pmRevMap = dao.queryForMapList("apprReq.retrieveMT0101RList", map);
            	pmRevMap.get(0).put("fstRegUserId", UserInfo.getUserId());
            	pmRevMap.get(0).put("fnlEditUserId", UserInfo.getUserId());
            	dao.update("apprReq.updateMT0101List", pmRevMap.get(0));

            	// 작업계획-작업그리드 저장
            	List<Map<String, Object>> mt0102jRList = dao.queryForMapList("apprReq.retrieveMT0102JRList", map);
            	if(mt0102jRList.size() > 0 ) {
            		dao.update("apprReq.deleteMT0102J", mt0102jRList.get(0));
            		for(int i=0; i < mt0102jRList.size(); i++) {
            			mt0102jRList.get(i).put("fstRegUserId", UserInfo.getUserId());
            			mt0102jRList.get(i).put("fnlEditUserId", UserInfo.getUserId());
            			dao.update("apprReq.insertMT0102J", mt0102jRList.get(i));
            		}
            	}

            	// 작업계획-인력그리드 저장
            	List<Map<String, Object>> mt0102CRList = dao.queryForMapList("apprReq.retrieveMT0102CRList", map);
            	if(mt0102CRList.size() > 0 ) {
            		dao.update("apprReq.deleteMT0102C", mt0102CRList.get(0));
            		for(int i=0; i < mt0102CRList.size(); i++) {
            			mt0102CRList.get(i).put("fstRegUserId", UserInfo.getUserId());
            			mt0102CRList.get(i).put("fnlEditUserId", UserInfo.getUserId());
            			dao.update("apprReq.insertMT0102C", mt0102CRList.get(i));
            		}
            	}

            	// 작업계획-자재그리드 저장
            	List<Map<String, Object>> mt0102PRList = dao.queryForMapList("apprReq.retrieveMT0102PRList", map);
            	if(mt0102PRList.size() > 0 ) {
            		dao.update("apprReq.deleteMT0102P", mt0102PRList.get(0));
            		for(int i=0; i < mt0102PRList.size(); i++) {
            			mt0102PRList.get(i).put("fstRegUserId", UserInfo.getUserId());
            			mt0102PRList.get(i).put("fnlEditUserId", UserInfo.getUserId());
            			dao.update("apprReq.insertMT0102P", mt0102PRList.get(i));
            		}
            	}

            }

    	} else if ("IN0101".equals(map.get("apprTp"))){  //예방정비마스터 - 리비전 결재
    		map.put("fstRegUserId", UserInfo.getUserId());
        	map.put("fnlEditUserId", UserInfo.getUserId());
    		if("A".equals(flowSts)){
                map.put("chkRevSts", "20");
                dao.update("apprReq.updateIN0201RChkRevSts", map);
            } else if ("E".equals(flowSts) || "D".equals(flowSts)){
            	map.put("chkRevSts", "10");
            	dao.update("apprReq.updateIN0201RChkRevSts", map);
            } else if("C".equals(flowSts)){
            	map.put("chkRevSts", "30");
            	dao.update("apprReq.updateIN0201RChkRevSts", map);
            	List<Map<String, Object>> chkRevMap = dao.queryForMapList("apprReq.retrieveIN0201MRList", map);
            	chkRevMap.get(0).put("fstRegUserId", UserInfo.getUserId());
            	chkRevMap.get(0).put("fnlEditUserId", UserInfo.getUserId());
            	dao.update("apprReq.updateIN0201MList", chkRevMap.get(0));

            	// 점검항목 그리드 저장
            	List<Map<String, Object>> in0201DRList = dao.queryForMapList("apprReq.retrieveIN0201DRList", map);
            	if(in0201DRList.size() > 0 ) {
            		dao.update("apprReq.deleteIN0201D", in0201DRList.get(0));
            		for(int i=0; i < in0201DRList.size(); i++) {
            			in0201DRList.get(i).put("fstRegUserId", UserInfo.getUserId());
            			in0201DRList.get(i).put("fnlEditUserId", UserInfo.getUserId());
            			dao.update("apprReq.insertIN0201D", in0201DRList.get(i));
            			dao.update("apprReq.updateChkDtlNoIN0401M", in0201DRList.get(i));
            		}
            	}

            }
    	}
    };

    public void cf_prevProc(String dutyNo, String pmNo, String pmTp, String woSts){
		HashMap record = new HashMap();

		record.put("fstRegUserId", UserInfo.getUserId());
		record.put("fnlEditUserId", UserInfo.getUserId());
		record.put("dutyNo", dutyNo);
		record.put("pmNo", pmNo);
		record.put("pmTp", pmTp);
		record.put("woSts", woSts);

		//UBM일경우
		if ("U".equals(pmTp)){
			//작업 완료일 경우
			if ("YZ".equals(woSts)){
				//UBM wo_sum 0으로 함
                dao.update("apprReq.updateUbmWoSumWoc", record);
                //PM_MOD 가 UBM 이라면 마지막 작업일자를 update 한다.
                dao.update("apprReq.updateLastPmDateWoc", record);
			}
		}
    }

}
