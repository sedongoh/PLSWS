package idr.basis.query.core.evaluator;

import java.lang.reflect.Field;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.SqlParameterSource;

import idr.basis.query.util.QueryUtils;

/**
 *
 * @author IDR
 *
 */
public class SqlParameterSourceBuilder {

    private static final Logger logger = LoggerFactory.getLogger(SqlParameterSourceBuilder.class);

    @SuppressWarnings("unchecked")
    public static SqlParameterSource getSqlParameterSource(Object parameter){
        SqlParameterSource source = new MapSqlParameterSource();

        if(parameter != null){
            if(SqlParameterSource.class.isAssignableFrom(parameter.getClass())){
                source = (SqlParameterSource)parameter;
            }else{
                if(QueryUtils.isAssignableFromMap(parameter.getClass())){
                    source = new MapSqlParameterSource((Map<String, ?>)parameter);
                }else{
                    Field[] fields = parameter.getClass().getDeclaredFields();

                    for(Field field : fields){
                        try{
                            field.setAccessible(true);
                            logger.debug("[SqlParameterSource] Property Name={} Property Value={}", field.getName(),
                                    field.get(parameter));
                            ((MapSqlParameterSource)source).addValue(field.getName(), field.get(parameter));
                        }catch(Exception e){
                            e.getMessage();
                        }
                    }
                }
            }
        }

        return source;
    }

}
