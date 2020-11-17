package idr.basis.query.core.mapper;

import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.jdbc.core.ColumnMapRowMapper;
import org.springframework.jdbc.support.JdbcUtils;
import org.springframework.util.LinkedCaseInsensitiveMap;

/**
 *
 * @author IDR
 *
 */
public class CamelCaseRowMapper extends ColumnMapRowMapper {

    private static final Logger logger = LoggerFactory.getLogger(CamelCaseRowMapper.class);

    private static final Map<String, String> keyMap = new HashMap<String, String>();


	@Override
	public Map<String, Object> mapRow(ResultSet rs, int rowNum) throws SQLException {
		ResultSetMetaData rsmd = rs.getMetaData();
		int columnCount = rsmd.getColumnCount();
		Map<String, Object> mapOfColValues = createColumnMap(columnCount);
		for (int i = 1; i <= columnCount; i++) {
			String key = getColumnKey(JdbcUtils.lookupColumnName(rsmd, i));
			Object obj = getColumnValue(rs, i);
			mapOfColValues.put(key, obj);
		}

        if(logger.isDebugEnabled()){
            logger.debug(PropertyUtils.mapToString(mapOfColValues));
        }
		return mapOfColValues;
	}


	/**
	 * HashMap로 전환.
	 * @param columnCount the column count, to be used as initial
	 * capacity for the Map
	 * @return the new Map instance
	 * @see org.springframework.util.LinkedCaseInsensitiveMap
	 */
	protected Map<String, Object> createColumnMap(int columnCount) {
		return new HashMap<>(columnCount);
	}

    protected String getColumnKey(String columnName){
    	if(keyMap.containsKey(columnName))
    		return keyMap.get(columnName);
    	String name = JdbcUtils.convertUnderscoreNameToPropertyName(columnName);
    	keyMap.put(columnName, name);

    	return name;
    }

}