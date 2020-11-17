package idr.extend.query.support.mybatis;

import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.ibatis.executor.ErrorContext;
import org.apache.ibatis.executor.ExecutorException;
import org.apache.ibatis.mapping.BoundSql;
import org.apache.ibatis.mapping.MappedStatement;
import org.apache.ibatis.mapping.ParameterMapping;
import org.apache.ibatis.mapping.ParameterMode;
import org.apache.ibatis.reflection.MetaObject;
import org.apache.ibatis.reflection.property.PropertyTokenizer;
import org.apache.ibatis.scripting.xmltags.ForEachSqlNode;
import org.apache.ibatis.session.Configuration;
import org.apache.ibatis.session.SqlSession;
import org.apache.ibatis.type.TypeHandler;
import org.apache.ibatis.type.TypeHandlerRegistry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.jdbc.core.namedparam.BeanPropertySqlParameterSource;
import org.springframework.jdbc.core.namedparam.EmptySqlParameterSource;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.SqlParameterSource;

import idr.basis.query.core.evaluator.CallMetaData;
import idr.basis.query.core.evaluator.CallMetaDataBuilder;
import idr.basis.query.core.evaluator.QueryMetaData;
import idr.basis.query.core.evaluator.SqlParameterSourceBuilder;
import idr.basis.query.exception.QueryException;

/**
 *
 * @author IDR
 *
 */
public class QueryEvaluator {

    private static final Logger logger = LoggerFactory.getLogger(QueryEvaluator.class);

    private SqlSession sqlSession;

    public void setSqlSession(SqlSession sqlSession){
        this.sqlSession = sqlSession;
    }

    public QueryMetaData evaluate(Object statementTemplate, Object param){
        MappedStatement mappedStatement = null;

        try{
            if(((String)statementTemplate).indexOf(" ") > -1){ // 직접 쿼리를 넘겼을 경우
                return new QueryMetaData((String)statementTemplate,
                        SqlParameterSourceBuilder.getSqlParameterSource(param), null);
            }
            mappedStatement = sqlSession.getConfiguration().getMappedStatement((String)statementTemplate);
        }catch(Exception e){
            if(logger.isDebugEnabled()){
                logger.error("[MY-BATIS] 쿼리 생성 실패! - {}", e.getMessage());
            }

            throw new QueryException("myBatis 쿼리 생성 실패!", e);
        }

        //SessionScope sessionScope = beginSessionScope();
        //StatementScope statementScope = beginStatementScope(sessionScope, mappedStatement);

        /**
         *
         */
		
		BoundSql boundSql = mappedStatement.getBoundSql(param);
		List<ParameterMapping> parameterMappings = boundSql.getParameterMappings();
		
        String queryTemplate = boundSql.getSql().replaceAll("\\t", " ").trim(); //       SELECT * FROM USERINFO WHERE ID = ? AND ID = ? AND ID = ?
        
        StringBuilder statement = new StringBuilder();

        
        int fromIndex = 0;
        int toIndex = 0;
        Map<String, Object> newParams = new HashMap<>();

        for(ParameterMapping mapping : parameterMappings){
            if((toIndex = queryTemplate.indexOf("?", fromIndex)) >= fromIndex){
            	statement.append(queryTemplate.substring(fromIndex, toIndex));
            	statement.append(":");
            	statement.append(mapping.getProperty());

                fromIndex = toIndex + 1;
            }else{
                break;
            }
        }

        if(fromIndex < queryTemplate.length()){
        	statement.append(queryTemplate.substring(fromIndex));//      SELECT * FROM USERINFO WHERE ID = :value AND ID = :id AND ID = :value  
        }
        
        try {
			setParameters(newParams, mappedStatement, boundSql, param);
		} catch (SQLException e) {
			logger.error("parameter paser Error!!!", e);
		}
        
        SqlParameterSource parameterSource;
        if(param == null)
        	parameterSource = new EmptySqlParameterSource();
        else if(Arrays.asList(newParams.getClass().getInterfaces()).contains(java.util.Map.class))
        	parameterSource = new MapSqlParameterSource((Map<String, ?>) newParams);
        else
        	parameterSource = new BeanPropertySqlParameterSource(newParams);

        Class<?> resultMapClass = null;
        if(mappedStatement.getResultMaps().size() > 0){
            //resultMapClass = mappedSql.getResultMap(statementScope, param).getResultClass();
            resultMapClass = mappedStatement.getResultMaps().get(0).getType();
        }

        CallMetaData callMetaData = null;

        if(CallMetaDataBuilder.isCallStatement(queryTemplate)){
            callMetaData = CallMetaDataBuilder.buildCallMataData(queryTemplate);
        }

        return new QueryMetaData(statement.toString(), parameterSource, resultMapClass, callMetaData);
    }
    
    private void setParameters(Map<String, Object> map, MappedStatement mappedStatement, BoundSql boundSql, Object parameterObject) throws SQLException {
        ErrorContext.instance().activity("setting parameters")
                .object(mappedStatement.getParameterMap().getId());
        List<ParameterMapping> parameterMappings = boundSql
                .getParameterMappings();
        if (parameterMappings != null) {
            Configuration configuration = mappedStatement
                    .getConfiguration();
            TypeHandlerRegistry typeHandlerRegistry = configuration
                    .getTypeHandlerRegistry();
            MetaObject metaObject = parameterObject == null ? null
                    : configuration.newMetaObject(parameterObject);
            for (int i = 0; i < parameterMappings.size(); i++) {
                ParameterMapping parameterMapping = parameterMappings
                        .get(i);
                if (parameterMapping.getMode() != ParameterMode.OUT) {
                    Object value;
                    String propertyName = parameterMapping.getProperty();
                    PropertyTokenizer prop = new PropertyTokenizer(
                            propertyName);
                    if (parameterObject == null) {
                        value = null;
                    } else if (typeHandlerRegistry
                            .hasTypeHandler(parameterObject.getClass())) {
                        value = parameterObject;
                    } else if (boundSql
                            .hasAdditionalParameter(propertyName)) {
                        value = boundSql
                                .getAdditionalParameter(propertyName);
                    } else if (propertyName
                            .startsWith(ForEachSqlNode.ITEM_PREFIX)
                            && boundSql.hasAdditionalParameter(prop
                                    .getName())) {
                        value = boundSql.getAdditionalParameter(prop
                                .getName());
                        if (value != null) {
                            value = configuration.newMetaObject(value)
                                    .getValue(
                                            propertyName.substring(prop
                                                    .getName().length()));
                        }
                    } else {
                        value = metaObject == null ? null : metaObject
                                .getValue(propertyName);
                    }
                    map.put(propertyName, value);
                }
            }
        }
    }
}