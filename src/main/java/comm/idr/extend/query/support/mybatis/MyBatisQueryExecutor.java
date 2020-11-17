package idr.extend.query.support.mybatis;

import java.lang.reflect.Field;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Set;

import javax.sql.DataSource;

import org.apache.commons.lang3.exception.ExceptionUtils;
import org.apache.ibatis.session.SqlSession;
import org.apache.ibatis.session.SqlSessionFactory;
import org.apache.poi.ss.formula.functions.T;
import org.mybatis.spring.SqlSessionTemplate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.BeanInitializationException;
import org.springframework.beans.factory.FactoryBean;
import org.springframework.beans.factory.InitializingBean;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.CallableStatementCreator;
import org.springframework.jdbc.core.CallableStatementCreatorFactory;
import org.springframework.jdbc.core.ColumnMapRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.PreparedStatementCallback;
import org.springframework.jdbc.core.ResultSetExtractor;
import org.springframework.jdbc.core.RowCallbackHandler;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.core.SqlParameter;
import org.springframework.jdbc.core.metadata.CallMetaDataContext;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcOperations;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.jdbc.core.namedparam.SqlParameterSource;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.jdbc.support.rowset.SqlRowSet;

import idr.basis.query.core.evaluator.CallMetaData;
import idr.basis.query.core.evaluator.QueryMetaData;
import idr.basis.query.core.evaluator.SqlParameterSourceBuilder;
import idr.basis.query.core.mapper.CamelCaseRowMapper;
import idr.basis.query.core.mapper.ParamRowMapper;
import idr.basis.query.core.mapper.PropertyUtils;
import idr.basis.query.core.mapper.RowMapperResultSetExtractor;
import idr.basis.query.exception.QueryException;
import idr.basis.query.util.QueryUtils;
import idr.extend.query.QueryExecutor;
import idr.extend.util.StringUtil;

public class MyBatisQueryExecutor implements QueryExecutor, InitializingBean {

	private static final Logger logger = LoggerFactory
			.getLogger(MyBatisQueryExecutor.class);

	private DataSource dataSource;

	private NamedParameterJdbcOperations jdbcTemplate;

	private SqlSession sqlSession;

	private boolean userPropertyName = true;

	private Map<String, CallMetaDataContext> procedureCache = new HashMap<String, CallMetaDataContext>();

	public void setDataSource(DataSource dataSource) {
		this.dataSource = dataSource;
		this.jdbcTemplate = new NamedParameterJdbcTemplate(dataSource);
	}

	public void setSqlSession(SqlSessionFactory sqlSessionFactory) throws Exception {
		this.sqlSession = new SqlSessionTemplate(sqlSessionFactory);
	}

	/**
	 *
	 * Template Engine 을 이용하여 쿼리를 생성한다.
	 *
	 * @param statementTemplate
	 * @param param
	 * @return
	 */
	public QueryMetaData getQuery(Object statementTemplate, Object param) {
		QueryMetaData queryMetadata = getQueryEvaluator().evaluate(
				statementTemplate, param);

		 if(logger.isDebugEnabled()){
		     String strQuery = queryMetadata.getStatement().toString();
		     Object parameter = queryMetadata.getSqlParameterSource();
		     Field[] fields = parameter.getClass().getDeclaredFields();
		     StringBuilder parameterList = new StringBuilder();
             logger.debug("[Create SQL Start]==================================");
             for(Field field : fields){
                 try{
                     field.setAccessible(true);
                     Object par = field.get(parameter);
                     if( par instanceof HashMap) {
                         HashMap map = (HashMap)par;
                         Set dataKeySet = map.keySet();
                         Iterator dataIterator = dataKeySet.iterator();
                         while(dataIterator.hasNext()){
                             String dataKey = dataIterator.next().toString();
                             strQuery = strQuery.replaceAll(":" + dataKey, "'" + StringUtil.getText(map.get(dataKey)) + "'");

                             if(parameterList.length() > 0) parameterList.append(", ");
                             parameterList.append(dataKey).append(": [").append(map.get(dataKey)).append("]");
                         }
                         logger.debug("param: { {} }", parameterList.toString());
                     } else {
                         logger.debug("param: { {} }", field.get(parameter).toString());
                     }
                     logger.debug("[Generated Query] {}", strQuery);
                 }catch(Exception e){
                     e.getMessage();
                 }
             }
             logger.debug("[Create SQL End]====================================");
		 }
		return queryMetadata;
	}

	private QueryEvaluator getQueryEvaluator() {
		QueryEvaluator queryEvaluator = new QueryEvaluator();
		queryEvaluator.setSqlSession(sqlSession);
		return queryEvaluator;
	}

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param clazz
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public <T> List<T> queryForList(Object statementTemplate, Object parameter,
			Class<T> clazz) {
		List<T> list = null;

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			list = (List<T>) jdbcTemplate
					.query(metadata.getStatement(),
							metadata.getSqlParameterSource(),
							new RowMapperResultSetExtractor(getRowMapper(clazz)));
		} catch (DataAccessException e) {
			throw e;
		}

		return list;
	}

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param clazz
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public <T> List<T> queryForList(Object statementTemplate, Object parameter,
			ResultSetExtractor<T> rse) {
		List<T> list = null;

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			list = (List<T>) jdbcTemplate
					.query(metadata.getStatement(),
							metadata.getSqlParameterSource(),
							rse);
		} catch (DataAccessException e) {
			throw e;
		}

		return list;
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	// @Deprecated
	public List<Object> queryForList(Object statementTemplate, Object parameter) {
		List<Object> list = null;

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			list = (List<Object>) jdbcTemplate
					.query(
							metadata.getStatement(),
							metadata.getSqlParameterSource(),
							new RowMapperResultSetExtractor(getRowMapper(metadata.getResultClass())));
		} catch (DataAccessException e) {
			throw e;
		}

		return list;
	}

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param skipRows
	 * @param maxRows
	 * @param clazz
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public <T> List<T> queryForList(Object statementTemplate, Object parameter,
			final int skipRows, final int maxRows, Class<T> clazz) {

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		final List<T> list = new ArrayList<T>();

		try {
			final RowMapper<T> rowMapper = (RowMapper<T>) getRowMapper(clazz);

			jdbcTemplate.query(
					metadata.getStatement(), metadata.getSqlParameterSource(),
					new RowCallbackHandler() {

						int rowCount = 0;

						public void processRow(ResultSet rs)
								throws SQLException {
							if (rowCount >= skipRows
									&& rowCount - skipRows < maxRows) {
								list.add(rowMapper.mapRow(rs, rowCount));
							}

							rowCount++;
						}
					});
		} catch (DataAccessException e) {
			throw e;
		}

		return list;
	}

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param skipRows
	 * @param maxRows
	 * @param clazz
	 * @return
	 */
	// @Deprecated
	public List<Object> queryForList(Object statementTemplate,
			Object parameter, final int skipRows, final int maxRows) {

		final List<Object> list = new ArrayList<Object>();

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			final RowMapper<?> rowMapper = getRowMapper(metadata
					.getResultClass());

			jdbcTemplate.query(
					metadata.getStatement(), metadata.getSqlParameterSource(),
					new RowCallbackHandler() {

						int rowCount = 0;

						public void processRow(ResultSet rs)
								throws SQLException {
							if (rowCount > skipRows
									&& rowCount - skipRows < maxRows) {
								list.add(rowMapper.mapRow(rs, rowCount));
							}

							rowCount++;
						}
					});
		} catch (DataAccessException e) {
			throw e;
		}

		return list;
	}

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param rowMapper
	 * @return
	 */
	public <T> List<T> queryForList(Object statementTemplate, Object parameter,
			RowMapper<T> rowMapper) {

		Object list = null;

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			list = jdbcTemplate.query(
					metadata.getStatement(), metadata.getSqlParameterSource(),
					new RowMapperResultSetExtractor(rowMapper));
		} catch (DataAccessException e) {
			throw e;
		}

		return (List<T>) list;
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	public List<Map<String, Object>> queryForMapList(Object statementTemplate,
			Object parameter) {
		return queryForMapList(statementTemplate, parameter, userPropertyName);
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @param usePropertyName
	 * @return
	 */
	// @Deprecated
	public List<Map<String, Object>> queryForMapList(Object statementTemplate,
			Object parameter, boolean usePropertyName) {

		Object list = null;

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			list = jdbcTemplate.query(
					metadata.getStatement(), metadata.getSqlParameterSource(),
					new RowMapperResultSetExtractor(getRowMapper(usePropertyName)));
		} catch (DataAccessException e) {
			throw e;
		}

		return (List<Map<String, Object>>) list;
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @param usePropertyName
	 * @return
	 */
	// @Deprecated
	public List<Map<String, Object>> queryForMapList(Object statementTemplate,
			Object parameter, ResultSetExtractor<T> rse) {

		Object list = null;

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			list = jdbcTemplate.query(
					metadata.getStatement(), metadata.getSqlParameterSource(),
					rse);
		} catch (DataAccessException e) {
			throw e;
		}

		return (List<Map<String, Object>>) list;
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @param skipRows
	 * @param maxRows
	 * @param usePropertyName
	 * @return
	 */
	// @Deprecated
	public List<Map<String, Object>> queryForMapList(Object statementTemplate,
			Object parameter, final int skipRows, final int maxRows,
			boolean usePropertyName) {

		final List<Map<String, Object>> list = new ArrayList<Map<String, Object>>();

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			final RowMapper<Map<String, Object>> rowMapper = getRowMapper(usePropertyName);

			jdbcTemplate.query(
					metadata.getStatement(), metadata.getSqlParameterSource(),
					new RowCallbackHandler() {

						int rowCount = 0;

						public void processRow(ResultSet rs)
								throws SQLException {
							if (rowCount > skipRows
									&& rowCount - skipRows <= maxRows) {
								list.add(rowMapper.mapRow(rs, rowCount));
							}

							rowCount++;
						}
					});
		} catch (DataAccessException e) {
			throw e;
		}

		return list;
	}

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param clazz
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public <T> T queryForObject(Object statementTemplate, Object parameter,
			Class<T> clazz) {

		Object result = null;

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			result = (T) jdbcTemplate
					.queryForObject(metadata.getStatement(),
							metadata.getSqlParameterSource(),
							getRowMapper(clazz));
			if (result instanceof java.math.BigDecimal) {
				result = Integer.parseInt(result.toString());
			}
		} catch (EmptyResultDataAccessException e) {
			logger.debug("조회된 데이터가 없습니다. - {}",
					ExceptionUtils.getRootCauseMessage(e));
		} catch (DataAccessException e) {
			throw e;
		}

		return (T) result;
	}

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param rowMapper
	 * @return
	 */
	public <T> T queryForObject(Object statementTemplate, Object parameter,
			RowMapper<T> rowMapper) {

		T result = null;

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			result = (T) jdbcTemplate
					.queryForObject(metadata.getStatement(),
							metadata.getSqlParameterSource(), rowMapper);
		} catch (EmptyResultDataAccessException e) {
			logger.debug("조회된 데이터가 없습니다. - {}",
					ExceptionUtils.getRootCauseMessage(e));
		} catch (DataAccessException e) {
			throw e;
		}

		return result;
	}

	/**
	 *
	 * iBatis의 ResultMap을 사용하여 조회함
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	// @Deprecated
	public Object queryForObject(Object statementTemplate, Object parameter) {

		Object result = null;

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			result = jdbcTemplate
					.queryForObject(metadata.getStatement(),
							metadata.getSqlParameterSource(),
							getRowMapper(metadata.getResultClass()));
		} catch (EmptyResultDataAccessException e) {
			logger.debug("조회된 데이터가 없습니다. - {}",
					ExceptionUtils.getRootCauseMessage(e));
		} catch (DataAccessException e) {
			throw e;
		}

		return result;
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	public Map<String, Object> queryForMap(Object statementTemplate,
			Object parameter) {
		return queryForMap(statementTemplate, parameter, userPropertyName);
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @param usePropertyName
	 * @return
	 */
	// @Deprecated
	public Map<String, Object> queryForMap(Object statementTemplate,
			Object parameter, boolean usePropertyName) {

		Map<String, Object> result = null;

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			result = jdbcTemplate
					.queryForObject(metadata.getStatement(),
							metadata.getSqlParameterSource(),
							getRowMapper(usePropertyName));
		} catch (EmptyResultDataAccessException e) {
			logger.debug("조회된 데이터가 없습니다. - {}",
					ExceptionUtils.getRootCauseMessage(e));
		} catch (DataAccessException e) {
			throw e;
		}

		return result;
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	public SqlRowSet queryForRowSet(Object statementTemplate, Object parameter) {

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			return jdbcTemplate
					.queryForRowSet(metadata.getStatement(),
							metadata.getSqlParameterSource());
		} catch (DataAccessException e) {
			throw e;
		}
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	public Integer queryForInt(Object statementTemplate, Object parameter) {

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			return jdbcTemplate.queryForObject(metadata.getStatement(),
					metadata.getSqlParameterSource(), Integer.class);
		} catch (DataAccessException e) {
			throw e;
		}
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	public Long queryForLong(Object statementTemplate, Object parameter) {

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			return jdbcTemplate.queryForObject(metadata.getStatement(),
					metadata.getSqlParameterSource(), Long.class);
		} catch (DataAccessException e) {
			throw e;
		}
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	public Integer update(Object statementTemplate, Object parameter) {

		QueryMetaData metadata = getQuery(statementTemplate, parameter);

		try {
			return jdbcTemplate.update(metadata.getStatement(),
					metadata.getSqlParameterSource());
		} catch (DataAccessException e) {
			throw e;
		}
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameters
	 * @return
	 */
	public int[] batchUpdate(Object statementTemplate, List<?> parameters) {

		SqlParameterSource[] parameterSources = new SqlParameterSource[parameters
				.size()];
		QueryMetaData metadata = null;

		for (int i = 0; i < parameters.size(); ++i) {
			if (i == 0) {
				metadata = getQuery(statementTemplate, parameters.get(i));
			}

			parameterSources[i] = SqlParameterSourceBuilder
					.getSqlParameterSource(parameters.get(i));
		}

		try {
			return jdbcTemplate.batchUpdate(metadata.getStatement(),
					parameterSources);
		} catch (DataAccessException e) {
			throw e;
		}
	}

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param action
	 * @return
	 * @throws DataAccessException
	 */
	// @Deprecated
	public <T> T execute(Object statementTemplate, Object parameter,
			PreparedStatementCallback<T> action) throws DataAccessException {
		QueryMetaData metadata = getQuery(statementTemplate, parameter);
		return jdbcTemplate.execute(
				metadata.getStatement(), metadata.getSqlParameterSource(),
				action);
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	public Map<String, Object> executeCallStatement(Object statementTemplate,
			Object parameter) {

	    //proc 정보 return을 위해 추가
	    Map<String, Object> rtnVal = new HashMap<String, Object>();
	    ArrayList<String> alCallProcParams = new ArrayList<String>();

		QueryMetaData metadata = getQuery(statementTemplate, parameter);
		CallMetaData callMetaData = metadata.getCallMetaData();

		if (callMetaData == null) {
			throw new QueryException(
					"Stored procedure compile error. Call String is "
							+ metadata.getStatement());
		}

		CallMetaDataContext callMetaDataContext = null;

		synchronized (CallMetaDataContext.class) {
			if (procedureCache.containsKey(callMetaData.getSchemaName()
					+ callMetaData.getProcedureName())) {
				callMetaDataContext = procedureCache.get(callMetaData
						.getSchemaName() + callMetaData.getProcedureName());

			} else {
				callMetaDataContext = new CallMetaDataContext();
				callMetaDataContext.setCatalogName(callMetaData.getCatalogName());
				callMetaDataContext.setSchemaName(callMetaData.getSchemaName());
				callMetaDataContext.setProcedureName(callMetaData
						.getProcedureName());
				callMetaDataContext.setFunction(callMetaData.isFunction());
				callMetaDataContext.initializeMetaData(dataSource);
				callMetaDataContext
						.processParameters(new ArrayList<SqlParameter>());

				procedureCache.put(
						callMetaData.getSchemaName()
								+ callMetaData.getProcedureName(),
						callMetaDataContext);
			}
		}

		String callString = callMetaDataContext.createCallString();

		if (logger.isDebugEnabled()) {
			logger.debug("Compiled stored procedure. Call string is ["
					+ callString + "]");
		}

		CallableStatementCreatorFactory callableStatementFactory = new CallableStatementCreatorFactory(
				callString, callMetaDataContext.getCallParameters());
//		callableStatementFactory
//				.setNativeJdbcExtractor(((JdbcTemplate) jdbcTemplate
//						.getJdbcOperations())..getNativeJdbcExtractor());

		Map<String, Object> matchedCallParams = callMetaDataContext
				.matchInParameterValuesWithCallParameters(SqlParameterSourceBuilder
						.getSqlParameterSource(parameter));

		CallableStatementCreator csc = callableStatementFactory
				.newCallableStatementCreator(matchedCallParams);

		if (logger.isDebugEnabled()) {
			logger.debug("The following parameters are used for call "
					+ callString + " with: " + matchedCallParams);
			int i = 1;

			for (SqlParameter p : callMetaDataContext.getCallParameters()) {
			    //proc 파라미터 로그 생성을 위해 추가
			    alCallProcParams.add(StringUtil.getText(matchedCallParams.get(p.getName())).toString());
				logger.debug(i++ + ": " + p.getName() + " SQL Type "
						+ p.getSqlType() + " Type Name " + p.getTypeName()
						+ " " + p.getClass().getName());
			}
		}
		//실생정보와 같이 리턴값에 넘기기 위해 수정
		rtnVal = jdbcTemplate.getJdbcOperations().call(csc,callMetaDataContext.getCallParameters());
		rtnVal.put("CallProc", callString.substring(0, callString.indexOf("(")>0?callString.indexOf("("):callString.length()));
		String[] a = new String[alCallProcParams.size()];
        rtnVal.put("CallProcParams", StringUtil.arrayToStringFlg(alCallProcParams.toArray(a), ",", "'") );
		return rtnVal;
	}

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param clazz
	 * @return
	 */
	public <T> T executeProcedure(Object statementTemplate, Object parameter,
			Class<T> clazz) {
		return new SimpleJdbcCall(dataSource).withProcedureName(
				(String) statementTemplate).executeObject(clazz,
				SqlParameterSourceBuilder.getSqlParameterSource(parameter));
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	public Map<String, Object> executeProcedure(Object statementTemplate,
			Object parameter) {
		return new SimpleJdbcCall(dataSource).withProcedureName(
				(String) statementTemplate).execute(
				SqlParameterSourceBuilder.getSqlParameterSource(parameter));
	}

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param clazz
	 * @return
	 */
	public <T> T executeFunction(Object statementTemplate, Object parameter,
			Class<T> clazz) {
		return new SimpleJdbcCall(dataSource).withFunctionName(
				(String) statementTemplate).executeObject(clazz,
				SqlParameterSourceBuilder.getSqlParameterSource(parameter));
	}

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	public Map<String, Object> executeFunction(Object statementTemplate,
			Object parameter) {
		return new SimpleJdbcCall(dataSource).withFunctionName(
				(String) statementTemplate).execute(
				SqlParameterSourceBuilder.getSqlParameterSource(parameter));
	}

	private <T> RowMapper<?> getRowMapper(Class<T> clazz) {
		RowMapper<?> rowMapper = null;

		if (QueryUtils.isAssignableFromMap(clazz)) {
			rowMapper = new CamelCaseRowMapper();
		} else {
			if (QueryUtils.isPrimitiveType(clazz)) {
				rowMapper = new RowMapper<T>() {
					public T mapRow(ResultSet rs, int rowNum)
							throws SQLException {
						T result = (T) rs.getObject(1);
						if (logger.isDebugEnabled()) {
							logger.debug(PropertyUtils
									.primitiveToString(result));
						}
						return result;
					}
				};
			} else {
				rowMapper = ParamRowMapper.newInstance(clazz);
			}
		}

		return rowMapper;
	}

	private RowMapper<Map<String, Object>> getRowMapper(boolean usePropertyName) {
		RowMapper<Map<String, Object>> rowMapper = null;

		if (usePropertyName) {
			rowMapper = new CamelCaseRowMapper();
		} else {
			rowMapper = new ColumnMapRowMapper();
		}

		return rowMapper;
	}

	public void afterPropertiesSet() throws Exception {
		if (jdbcTemplate == null) {
			throw new BeanInitializationException("");
		}
	}
}