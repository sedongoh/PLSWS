package idr.extend.query;

import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.poi.ss.formula.functions.T;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.ResultSetExtractor;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.support.JdbcUtils;

import idr.extend.query.callback.BatchTransactionCallback;
import idr.extend.util.SqlInjectionUtil;

/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 :
 * 프로그램 :
 * 설    명 : {@link CommonDao}의 구현체
 * 작 성 자 :
 * 작성일자 : 2013-12-01
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 * 2013-12-01             최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
public class CommonDaoImpl implements CommonDao {

    private QueryExecutor queryExecutor;

    /*
     * (non-Javadoc)
     *
     * @see
     * idr.query.CommonDao#queryForObject(Object statementId, Object parameter, Class<T> clazz)
     */
    public <T> T queryForObject(Object statementId, Object parameter, Class<T> clazz){
        SqlInjectionUtil.checkInjectionString(parameter);
        return queryExecutor.queryForObject(statementId, parameter, clazz);
    }

    /*
     * (non-Javadoc)
     *
     * @see
     * idr.query.CommonDao#queryForMap(Object statementId, Object parameter)
     */
    public Map<String, Object> queryForMap(Object statementId, Object parameter){
        SqlInjectionUtil.checkInjectionString(parameter);
        return queryExecutor.queryForMap(statementId, parameter);
    }

    /*
     * (non-Javadoc)
     *
     * @see
     * idr.query.CommonDao#queryForList(Object statementId, Object parameter, Class<T> clazz)
     */
    public <T> List<T> queryForList(Object statementId, Object parameter, Class<T> clazz){
        SqlInjectionUtil.checkInjectionString(parameter);
        return queryExecutor.queryForList(statementId, parameter, clazz);
    }

    /*
     * (non-Javadoc)
     *
     * @see
     * idr.query.CommonDao#queryForList(Object statementId, Object parameter, RowMapper<T> rowMapper)
     */
    public <T> List<T> queryForList(Object statementId, Object parameter, RowMapper<T> rowMapper){
        SqlInjectionUtil.checkInjectionString(parameter);
        return queryExecutor.queryForList(statementId, parameter, rowMapper);
    }

    /*
     * (non-Javadoc)
     *
     * @see
     * idr.query.CommonDao#queryForList(Object statementId, Object parameter, int skipRows, int maxRows, Class<T> clazz)
     */
    public <T> List<T> queryForList(Object statementId, Object parameter, int skipRows, int maxRows, Class<T> clazz){
        SqlInjectionUtil.checkInjectionString(parameter);
        return queryExecutor.queryForList(statementId, parameter, skipRows, maxRows, clazz);
    }

    /*
     * (non-Javadoc)
     *
     * @see
     * idr.query.CommonDao#queryForMapList(Object statementId, Object parameter)
     */
    public List<Map<String, Object>> queryForMapList(Object statementId, Object parameter){
        SqlInjectionUtil.checkInjectionString(parameter);
        return queryExecutor.queryForMapList(statementId, parameter);
    }

    public List<Map<String, Object>> queryForMapList(Object statementId, Object parameter, ResultSetExtractor<T> rse){
        SqlInjectionUtil.checkInjectionString(parameter);
        return queryExecutor.queryForMapList(statementId, parameter, rse);
    }

    /*
     * (non-Javadoc)
     *
     * @see
     * idr.query.CommonDao#queryForMapList(Object statementId, Object parameter, int skipRows, int maxRows)
     */
    public List<Map<String, Object>> queryForMapList(Object statementId, Object parameter, int skipRows, int maxRows){
        SqlInjectionUtil.checkInjectionString(parameter);
        return queryExecutor.queryForMapList(statementId, parameter, skipRows, maxRows, true);
    }

    /*
     * (non-Javadoc)
     *
     * @see
     * idr.query.CommonDao#queryForInt(Object statementId, Object parameter)
     */
    public Integer queryForInt(Object statementId, Object parameter){
        SqlInjectionUtil.checkInjectionString(parameter);
        try{
            return queryExecutor.queryForInt(statementId, parameter);
        }catch(EmptyResultDataAccessException e){
            return 0;
        }
    }

    /*
     * (non-Javadoc)
     *
     * @see
     * idr.query.CommonDao#queryForLong(Object statementId, Object parameter)
     */
    public Long queryForLong(Object statementId, Object parameter){
        SqlInjectionUtil.checkInjectionString(parameter);
        try{
            return queryExecutor.queryForLong(statementId, parameter);
        }catch(EmptyResultDataAccessException e){
            return Long.parseLong("0");
        }
    }

    /*
     * (non-Javadoc)
     *
     * @see
     * idr.query.CommonDao#update(Object statementId, Object parameter)
     */
    public Integer update(Object statementId, Object parameter){
        return queryExecutor.update(statementId, parameter);
    }

    /*
     * (non-Javadoc)
     *
     * @see
     * idr.query.CommonDao#batchUpdate(Object statementId, List<?> parameter)
     */
    public int[] batchUpdate(Object statementId, List<?> parameter){
        return queryExecutor.batchUpdate(statementId, parameter);
    }

    /*
     * (non-Javadoc)
     *
     * @see
     * idr.query.CommonDao#batchUpdate(List<T> parameter, BatchTransactionCallback<T> callback)
     */
    public <T> int[] batchUpdate(List<T> parameter, BatchTransactionCallback<T> callback){
        List<Object> seeds = new ArrayList<Object>(callback.getBatchSize());
        int[] batchResult = new int[parameter.size()];
        int loop = 0;
        for(T record : parameter){
            seeds.add(callback.doInTransaction(record));
            if(seeds.size() == callback.getBatchSize()){
                int[] local = queryExecutor.batchUpdate(callback.getStatementId(), seeds);
                System.arraycopy(local, 0, batchResult, loop++ * callback.getBatchSize(), callback.getBatchSize());
                seeds.clear();
            }
        }
        if(seeds.size() > 0){
            System.arraycopy(queryExecutor.batchUpdate(callback.getStatementId(), seeds), 0, batchResult, loop
                    * callback.getBatchSize(), callback.getBatchSize());
        }
        return batchResult;
    }

    /*
     * (non-Javadoc)
     *
     * @see
     * idr.query.CommonDao#queryAndBatchUpdate(String statementId, Object parameter, Class<T> clazz, final BatchTransactionCallback<T> callback)
     */
    public <T> void queryAndBatchUpdate(String statementId, Object parameter, Class<T> clazz,
            final BatchTransactionCallback<T> callback){
        //
        //        final BeanRowMapper<T> mapper = new BeanRowMapper<T>(clazz);
        //        final List<Object> seeds = new ArrayList<Object>(callback.getBatchSize());
        //
        //        queryExecutor.queryForList(statementId, parameter, new RowMapper<T>() {
        //
        //            public T mapRow(ResultSet rs, int rowNum) throws SQLException{
        //
        //                seeds.add(callback.doInTransaction(mapper.mapRow(rs, rowNum)));
        //
        //                if(seeds.size() == callback.getBatchSize()){
        //                    queryExecutor.batchUpdate(callback.getStatementId(), seeds);
        //                    seeds.clear();
        //                }
        //
        //                return null;
        //            }
        //        });
        //
        //        if(seeds.size() > 0){
        //            queryExecutor.batchUpdate(callback.getStatementId(), seeds);
        //        }
    }

    /*
     * (non-Javadoc)
     *
     * @see
     * idr.query.CommonDao#executeCallStatement(Object statementId, Object parameter)
     */
    public Map<String, Object> executeCallStatement(Object statementId, Object parameter){
        return queryExecutor.executeCallStatement(statementId, parameter);
    }

    public void setQueryExecutor(QueryExecutor queryExecutor){
        this.queryExecutor = queryExecutor;
    }

    /*
     * (non-Javadoc)
     * @see idr.query.CommonDao#queryForMapStringValueList(java.lang.Object, java.lang.Object)
     */
    public List<Map<String, String>> queryForMapStringValueList(Object statementId, Object parameter){
        return queryExecutor.queryForList(statementId, parameter, new RowMapper<Map<String, String>>() {

            public Map<String, String> mapRow(ResultSet rs, int rowNum) throws SQLException{
                Map<String, String> map = new HashMap<String, String>();
                ResultSetMetaData rsmd = rs.getMetaData();
                int columnCount = rsmd.getColumnCount();
                for(int i = 1; i <= columnCount; i++){
                    map.put(JdbcUtils.convertUnderscoreNameToPropertyName(rsmd.getColumnName(i)), rs.getString(i));
                }
                return map;
            }
        });
    }
}
