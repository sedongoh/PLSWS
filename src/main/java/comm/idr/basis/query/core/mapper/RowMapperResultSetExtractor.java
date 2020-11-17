package idr.basis.query.core.mapper;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import org.apache.commons.lang3.time.StopWatch;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.jdbc.core.ResultSetExtractor;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.util.Assert;

public class RowMapperResultSetExtractor<T> implements ResultSetExtractor<List<T>> {

	private static final Logger logger = LoggerFactory.getLogger(RowMapperResultSetExtractor.class);
	private final RowMapper<T> rowMapper;
	private final int rowsExpected;

	public RowMapperResultSetExtractor(RowMapper<T> rowMapper) {
		this(rowMapper, 0);
	}

	public RowMapperResultSetExtractor(RowMapper<T> rowMapper, int rowsExpected) {
		Assert.notNull(rowMapper, "RowMapper is required");
		this.rowMapper = rowMapper;
		this.rowsExpected = rowsExpected;
	}

	public List<T> extractData(ResultSet rs) throws SQLException {
		List results = new ArrayList();
		int rowNum = 0;
		int fetchSize = rs.getFetchSize();
		int maxPos = fetchSize;

		while (rs.next()) {
			results.add(this.rowMapper.mapRow(rs, rowNum++));
			if(maxPos <= rowNum){
				fetchSize = (fetchSize * 3)/2 + 1;
				maxPos = maxPos + fetchSize;
				rs.setFetchSize(fetchSize);
			}
		}

		return results;
	}
}