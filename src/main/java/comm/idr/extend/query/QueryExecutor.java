package idr.extend.query;

import java.lang.reflect.Field;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.apache.commons.lang3.exception.ExceptionUtils;
import org.apache.poi.ss.formula.functions.T;
import org.springframework.beans.factory.BeanInitializationException;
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
import idr.extend.query.support.mybatis.QueryEvaluator;
import idr.extend.util.StringUtil;

public interface QueryExecutor {


	/**
	 *
	 * Template Engine 을 이용하여 쿼리를 생성한다.
	 *
	 * @param statementTemplate
	 * @param param
	 * @return
	 */
	QueryMetaData getQuery(Object statementTemplate, Object param) ;

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param clazz
	 * @return
	 */
	@SuppressWarnings("unchecked")
	<T> List<T> queryForList(Object statementTemplate, Object parameter,
			Class<T> clazz) ;

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param clazz
	 * @return
	 */
	@SuppressWarnings("unchecked")
	<T> List<T> queryForList(Object statementTemplate, Object parameter,
			ResultSetExtractor<T> rse) ;

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	// @Deprecated
	List<Object> queryForList(Object statementTemplate, Object parameter) ;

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
	<T> List<T> queryForList(Object statementTemplate, Object parameter,
			final int skipRows, final int maxRows, Class<T> clazz) ;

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
	List<Object> queryForList(Object statementTemplate,
			Object parameter, final int skipRows, final int maxRows) ;

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param rowMapper
	 * @return
	 */
	<T> List<T> queryForList(Object statementTemplate, Object parameter,
			RowMapper<T> rowMapper) ;

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	List<Map<String, Object>> queryForMapList(Object statementTemplate,
			Object parameter) ;

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @param usePropertyName
	 * @return
	 */
	// @Deprecated
	List<Map<String, Object>> queryForMapList(Object statementTemplate,
			Object parameter, boolean usePropertyName) ;

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @param usePropertyName
	 * @return
	 */
	// @Deprecated
	List<Map<String, Object>> queryForMapList(Object statementTemplate,
			Object parameter, ResultSetExtractor<T> rse) ;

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
	List<Map<String, Object>> queryForMapList(Object statementTemplate,
			Object parameter, final int skipRows, final int maxRows,
			boolean usePropertyName) ;

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param clazz
	 * @return
	 */
	@SuppressWarnings("unchecked")
	<T> T queryForObject(Object statementTemplate, Object parameter,
			Class<T> clazz) ;

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param rowMapper
	 * @return
	 */
	<T> T queryForObject(Object statementTemplate, Object parameter,
			RowMapper<T> rowMapper);

	/**
	 *
	 * iBatis의 ResultMap을 사용하여 조회함
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	// @Deprecated
	Object queryForObject(Object statementTemplate, Object parameter) ;

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	Map<String, Object> queryForMap(Object statementTemplate,
			Object parameter) ;

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @param usePropertyName
	 * @return
	 */
	// @Deprecated
	Map<String, Object> queryForMap(Object statementTemplate,
			Object parameter, boolean usePropertyName) ;

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	SqlRowSet queryForRowSet(Object statementTemplate, Object parameter);

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	Integer queryForInt(Object statementTemplate, Object parameter) ;

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	Long queryForLong(Object statementTemplate, Object parameter);

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	Integer update(Object statementTemplate, Object parameter);

	/**
	 *
	 * @param statementTemplate
	 * @param parameters
	 * @return
	 */
	int[] batchUpdate(Object statementTemplate, List<?> parameters) ;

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
	<T> T execute(Object statementTemplate, Object parameter,
			PreparedStatementCallback<T> action) throws DataAccessException ;

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	Map<String, Object> executeCallStatement(Object statementTemplate,
			Object parameter) ;

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param clazz
	 * @return
	 */
	<T> T executeProcedure(Object statementTemplate, Object parameter,
			Class<T> clazz) ;

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	Map<String, Object> executeProcedure(Object statementTemplate,
			Object parameter) ;

	/**
	 *
	 * @param <T>
	 * @param statementTemplate
	 * @param parameter
	 * @param clazz
	 * @return
	 */
	<T> T executeFunction(Object statementTemplate, Object parameter,
			Class<T> clazz) ;

	/**
	 *
	 * @param statementTemplate
	 * @param parameter
	 * @return
	 */
	Map<String, Object> executeFunction(Object statementTemplate,
			Object parameter) ;

	void afterPropertiesSet() throws Exception;
}
