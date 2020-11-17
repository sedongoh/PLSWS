package idr.extend.query.support.ibatis.loader;


public interface SqlMapClientRefreshable {

	void refresh() throws Exception;


	void setCheckInterval(int ms);

}
