package idr.basis.query.core;

import org.springframework.beans.factory.annotation.Autowired;

import idr.extend.query.QueryExecutor;

/**
 *
 * @author IDR
 *
 */
public class QueryExecutorDelegator {

	@Autowired
	private QueryExecutor queryExecutor;

	public void setQueryExecutor(QueryExecutor queryExecutor) {
		this.queryExecutor = queryExecutor;
	}

	public QueryExecutor getQueryExecutor() {
		return queryExecutor;
	}
}
