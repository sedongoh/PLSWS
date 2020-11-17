package idr.common.lov.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.annotation.Resource;

import org.springframework.beans.factory.InitializingBean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.jdbc.support.rowset.SqlRowSetMetaData;
import org.springframework.stereotype.Service;

import idr.basis.data.GridData;
import idr.basis.query.core.QueryExecutorDelegator;
import idr.common.lov.domain.Lov;
import idr.common.lov.domain.LovColumn;
import idr.common.lov.domain.LovFilter;
import idr.common.lov.domain.LovFilterParm;
import idr.common.lov.domain.LovFilterParmCodeName;
import idr.common.lov.domain.LovFilterRel;
import idr.common.lov.domain.LovInputParameter;
import idr.common.lov.service.support.LovColumnListGenerator;
import idr.common.lov.service.support.LovDataExtractor;
import idr.common.lov.service.support.LovInputParameterGenerator;
import idr.common.query.domain.SimpleResult;
import idr.extend.config.Constants;
import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;
import idr.extend.query.QueryExecutor;
import idr.extend.query.callback.AbstractRowStatusCallback;
import idr.extend.util.SqlInjectionUtil;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통 - LOV 관리
 * 프로그램 : LovService
 * 설 명 : LOV 조회를 위한 공통 service 클래스
 * 작 성 자 : BEQUS
 * 작성일자 : 2013-02-01
 * 수정이력
 * --------------------------------------------------------------
 * 수정일                          이 름          사유
 * --------------------------------------------------------------
 * 2013-02-01                  BEQUS         권한 관련하여 공통화 처리
 * --------------------------------------------------------------
 * </pre>
 * @version 1.0
 *
 */
@Service
public class LovService implements InitializingBean {

    @Autowired
    @Qualifier("mainDB")
    private CommonDao dao;

    @Resource(name = "queryExecutor")
    private QueryExecutor queryExecutor;

    private QueryExecutorDelegator queryDelegator;


    public void afterPropertiesSet() throws Exception{
        this.queryDelegator = new QueryExecutorDelegator();
        this.queryDelegator.setQueryExecutor(queryExecutor);
    }

    /**
     * 목록 조회
     * @param parameter
     * @return
     */
    public List<Lov> retrieveLovList(Map<String, Object> parameter){
        return dao.queryForList("Lov.selectLovList", parameter, Lov.class);
    }

    /**
     * 저장
     * @param mData
     */
    public void saveLovList(GridData<Lov> mData){
        mData.forEachRow(new AbstractRowStatusCallback<Lov>() {

            /** 추가 */

            public void insert(Lov record, int rowNum){
                record.setFstRegUserId(UserInfo.getUserId());// 최초등록자
                record.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
                record.setSysCd(Constants.sysCd);
                dao.update("Lov.createLov", record);
            }

            /** 수정 */

            public void update(Lov updatedRecord, Lov oldRecord, int rowNum){
                updatedRecord.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
                updatedRecord.setSysCd(Constants.sysCd);
                dao.update("Lov.updateLov", updatedRecord);
            }

            /** 삭제 */

            public void delete(Lov record, int rowNum){
                dao.update("Lov.deleteLovFilterRelCasCade", record);
                dao.update("Lov.deleteLovFilterParmCasCade", record);
                dao.update("Lov.deleteLovFilterCasCade", record);
                dao.update("Lov.deleteLovColumnCasCade", record);
                dao.update("Lov.deleteLovInputParameterCasCade", record);
                dao.update("Lov.deleteLov", record);
            }
        });
    }

    /**
     * LOV 복사
     * @param mData
     */
    public void copyLovList(GridData<Lov> mData){
        for(int i = 0; i < mData.size(); i++){
            mData.get(i).setSysCd(Constants.sysCd);
            dao.update("Lov.createLov", mData.get(i));
            dao.update("Lov.copyLovColumn", mData.get(i));
            dao.update("Lov.copyLovFilter", mData.get(i));
            dao.update("Lov.copyLovFilterParm", mData.get(i));
            dao.update("Lov.copyLovFilterRel", mData.get(i));
            dao.update("Lov.copyLovInputParameter", mData.get(i));
        }
    }

    /**
     * Key 조회
     * @param parameter
     * @return
     */
    public List<SimpleResult> retrieveLovKey(Map<String, Object> parameter){
        return dao.queryForList("Lov.selectLovKey", parameter, SimpleResult.class);
    }

    /**
     * LOV 입력 파라메타저장
     * @param mData
     */
    public void saveLovInputParameterList(GridData<LovInputParameter> mData){
        mData.forEachRow(new AbstractRowStatusCallback<LovInputParameter>() {

            /** 추가 */

            public void insert(LovInputParameter record, int rowNum){
                record.setFstRegUserId(UserInfo.getUserId());// 최초등록자
                record.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
                dao.update("Lov.createLovInputParameter", record);
            }

            /** 수정 */

            public void update(LovInputParameter updatedRecord, LovInputParameter oldRecord, int rowNum){
                updatedRecord.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
                dao.update("Lov.updateLovInputParameter", updatedRecord);
            }

            /** 삭제 */

            public void delete(LovInputParameter record, int rowNum){
                dao.update("Lov.deleteLovInputParameter", record);
            }
        });
    }

    /**
     * LOV 컬럼저장
     * @param mData
     */
    public void saveLovColumnList(GridData<LovColumn> mData){
        mData.forEachRow(new AbstractRowStatusCallback<LovColumn>() {

            /** 추가 */

            public void insert(LovColumn record, int rowNum){
                record.setFstRegUserId(UserInfo.getUserId());// 최초등록자
                record.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
                dao.update("Lov.createLovColumn", record);
            }

            /** 수정 */

            public void update(LovColumn updatedRecord, LovColumn oldRecord, int rowNum){
                updatedRecord.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
                dao.update("Lov.updateLovColumn", updatedRecord);
            }

            /** 삭제 */

            public void delete(LovColumn record, int rowNum){
                dao.update("Lov.deleteLovColumn", record);
            }
        });
    }

    /**
     * LOV 저장
     * @param mData
     */
    public void saveLovData(GridData<Lov> mData, GridData<LovInputParameter> mData2, GridData<LovColumn> mData3){
        saveLovList(mData);
        saveLovInputParameterList(mData2);
        saveLovColumnList(mData3);
    }

    /**
     * LOV 입력 파라메타 파싱
     * @param parameter
     * @return
     */
    public List<LovInputParameter> parseInputParameter(GridData<Lov> mData){
        if(mData.size() < 1)
            return new ArrayList<LovInputParameter>();
        return generateInputParameter(mData.get(0));
    }

    /**
     * LOV Filter 입력 파라메타 파싱
     * @param parameter
     * @return
     */
    public List<LovFilterParm> parseFilterInputParameter(GridData<LovFilter> mData){
        if(mData.size() < 1)
            return new ArrayList<LovFilterParm>();
        LovFilter lovFilter = mData.get(0);
        return generateFilterInputParameter(lovFilter);
    }

    /**
     * 입력파라메타를 파싱하여 생성한다.
     * @param lov
     * @return
     */
    private List<LovFilterParm> generateFilterInputParameter(LovFilter lovFilter){
        return (new LovInputParameterGenerator()).extractFilterInputParameterFromParser(lovFilter);
    }

    /**
     * 입력파라메타를 파싱하여 생성한다.
     * @param lov
     * @return
     */
    private List<LovInputParameter> generateInputParameter(Lov lov){
        return (new LovInputParameterGenerator()).extractInputParameterFromParser(lov);
    }

    /**
     * LOV 입력 파라메타 파싱
     * @param parameter
     * @return
     */
    public List<LovColumn> parseColumnList(GridData<Lov> mData){
        if(mData.size() < 1)
            return new ArrayList<LovColumn>();

        return (new LovColumnListGenerator(mData.get(0), getMetaData(mData.get(0)))).generateColumnList();
    }

    /**
     * LOV에서 컬럼 메타 정보를 추출한다.
     * @param lov
     * @return
     */
    private SqlRowSetMetaData getMetaData(Lov lov){
        List<LovInputParameter> params = generateInputParameter(lov);

        HashMap<String, String> inputParams = new HashMap<String, String>();

        for(int i = 0; i < params.size(); i++){
            inputParams.put(params.get(i).getParmNm(), "");
        }

        SqlRowSet rowSet = queryDelegator.getQueryExecutor().queryForRowSet(lov.getQuryCont(), inputParams);

        SqlRowSetMetaData metaData = rowSet.getMetaData();
        return metaData;
    }

    /**
     * LOV 필터 저장
     * @param mData
     */
    public void saveLovFilterData(GridData<LovFilter> mData, GridData<LovFilterParm> mData2){
        saveLovFilterList(mData);
        saveLovFilterParmList(mData2);
    }

    /**
     * <p> LOV 필터  저장 </p>
     * @return
     */
    public void saveLovFilterList(GridData<LovFilter> mData){
        mData.forEachRow(new AbstractRowStatusCallback<LovFilter>() {

            /** 추가 */

            public void insert(LovFilter record, int rowNum){
                record.setFstRegUserId(UserInfo.getUserId());// 최초등록자
                record.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
                dao.update("Lov.insertLovFilter", record);
            }

            /** 수정 */

            public void update(LovFilter updatedRecord, LovFilter oldRecord, int rowNum){
                updatedRecord.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
                dao.update("Lov.updateLovFilter", updatedRecord);
            }

            /** 삭제 */

            public void delete(LovFilter record, int rowNum){
                dao.update("Lov.deleteLovFilter", record);
            }
        });
    }

    /**
     * <p>
     *  LOV 필터 파라메타코드 콤보용 다건 조회
     * </p>
     */
    public List<LovFilterParmCodeName> retrieveLovFilterParmCodeNameList(Map<String, Object> requestMap){
        return dao.queryForList("Lov.selectLovFilterParmCodeNameList", requestMap, LovFilterParmCodeName.class);
    }

    /**
     * <p> LOV 필터 파라메타 저장 </p>
     * @return
     */
    public void saveLovFilterParmList(GridData<LovFilterParm> mData){
        mData.forEachRow(new AbstractRowStatusCallback<LovFilterParm>() {

            /** 추가 */

            public void insert(LovFilterParm record, int rowNum){
                record.setFstRegUserId(UserInfo.getUserId());// 최초등록자
                record.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
                dao.update("Lov.insertLovFilterParm", record);
            }

            /** 수정 */

            public void update(LovFilterParm updatedRecord, LovFilterParm oldRecord, int rowNum){
                updatedRecord.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
                dao.update("Lov.updateLovFilterParm", updatedRecord);
            }

            /** 삭제 */

            public void delete(LovFilterParm record, int rowNum){
                dao.update("Lov.deleteLovFilterParm", record);
            }
        });
    }

    /**
     * LOV 필터 관계저장
     * @param mData
     */
    public void saveLovFilterRelList(GridData<LovFilterRel> mData){
        mData.forEachRow(new AbstractRowStatusCallback<LovFilterRel>() {

            /** 추가 */

            public void insert(LovFilterRel record, int rowNum){
                record.setFstRegUserId(UserInfo.getUserId());// 최초등록자
                record.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
                dao.update("Lov.createLovFilterRel", record);
            }

            /** 수정 */

            public void update(LovFilterRel updatedRecord, LovFilterRel oldRecord, int rowNum){
                updatedRecord.setFnlEditUserId(UserInfo.getUserId());// 최종수정자
                dao.update("Lov.updateLovFilterRel", updatedRecord);
            }

            /** 삭제 */

            public void delete(LovFilterRel record, int rowNum){
                dao.update("Lov.deleteLovFilterRel", record);
            }
        });
    }

    /**
     * LOV 필터관계 저장
     * @param mData
     */
    public void saveLovFilterRelData(GridData<LovFilterRel> mData){
        saveLovFilterRelList(mData);
    }

    /**
     * 단건 조회
     * @param parameter
     * @return
     */
    public List<Lov> retrieveLov(Map<String, Object> parameter){
        return dao.queryForList("Lov.selectLov", parameter, Lov.class);
    }

    /**
     * LOV 입력 파라메타 조회
     * @param parameter
     * @return
     */
    public List<LovInputParameter> retrieveLovInputParameterList(Map<String, Object> parameter){
        return dao.queryForList("Lov.selectLovInputParameterList", parameter, LovInputParameter.class);
    }

    /**
     * LOV 컬럼 조회
     * @param parameter
     * @return
     */
    public List<LovColumn> retrieveLovColumnList(Map<String, Object> parameter){
        return dao.queryForList("Lov.selectLovColumnList", parameter, LovColumn.class);
    }

    /**
     * LOV 필터 관계 조회
     * @param parameter
     * @return
     */
    public List<LovFilterRel> retrieveLovFilterRelList(Map<String, Object> parameter){
        return dao.queryForList("Lov.selectLovFilterRelList", parameter, LovFilterRel.class);
    }

    /**
     * <p>
     *  LOV 필터  다건 조회
     * </p>
     */
    public List<LovFilter> retrieveLovFilterList(Map<String, Object> requestMap){
        return dao.queryForList("Lov.selectLovFilterList", requestMap, LovFilter.class);
    }

    /**
     * <p>
     *  LOV 필터 파라메타 다건 조회
     * </p>
     */
    public List<LovFilterParm> retrieveLovFilterParmList(Map<String, Object> requestMap){
        return dao.queryForList("Lov.selectLovFilterParmList", requestMap, LovFilterParm.class);
    }

    /**
     * LOV SQL 을 실행하여 결과 집합을 리턴한다.
     * @param parameter
     * @return
     */
    public List<Map<String, Object>> retrieveLovDataPeek(String sqlText, Map<String, Object> parameter){
        SqlInjectionUtil.checkInjectionString(parameter);
        SqlRowSet rowSet = queryDelegator.getQueryExecutor().queryForRowSet(sqlText, parameter);
        return (new LovDataExtractor(rowSet.getMetaData())).extractRows(rowSet, 2);
    }

    /**
     * LOV SQL 을 실행하여 결과 집합을 리턴한다.
     * @param parameter
     * @return
     */
    public List<Map<String, Object>> retrieveLovData(String sqlText, Map<String, Object> parameter){
        SqlInjectionUtil.checkInjectionString(parameter);
        return queryDelegator.getQueryExecutor().queryForMapList(sqlText, parameter);
    }

}
