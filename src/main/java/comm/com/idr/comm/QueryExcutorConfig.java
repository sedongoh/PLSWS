package com.idr.comm;

import javax.sql.DataSource;

import org.apache.ibatis.session.SqlSessionFactory;
import org.mybatis.spring.SqlSessionFactoryBean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.core.io.Resource;
import org.springframework.core.io.support.ResourceArrayPropertyEditor;
import org.springframework.jdbc.support.lob.DefaultLobHandler;

import idr.extend.query.CommonDao;
import idr.extend.query.CommonDaoImpl;
import idr.extend.query.QueryExecutor;
import idr.extend.query.support.ibatis.IBatisQueryExecutor;
import idr.extend.query.support.ibatis.loader.RefreshableSqlMapClientFactoryBean;
import idr.extend.query.support.ibatis.loader.SqlMapClientFactoryBean;
import idr.extend.query.support.mybatis.MyBatisQueryExecutor;

@Configuration
@EnableConfigurationProperties
public class QueryExcutorConfig {
	
	private final static ResourceArrayPropertyEditor resourceEditor = new ResourceArrayPropertyEditor();
	
	private final static String[] MAIN_PATH = {
		"classpath*:com/bqs/**/sqlmap/*Sqlmap.xml",
		"classpath*:idr/common/**/sqlmap/*Sqlmap.xml",
		"classpath*:com/bplus/**/sqlmap/*Sqlmap.xml"
	};
	
	@Primary
	@Bean(name="mainDB")
	public CommonDao mainDao(@Qualifier("queryExecutor") QueryExecutor executor) throws Exception{
		CommonDaoImpl commonDao = new CommonDaoImpl();
		commonDao.setQueryExecutor(executor);
		return commonDao;
		
	}
	@Bean(name="sessionFactory")
	public SqlSessionFactory sessionFactory(@Qualifier("dataSource1") DataSource dataSource) throws Exception{
		SqlSessionFactoryBean sessionFactoryBean = new SqlSessionFactoryBean();
		sessionFactoryBean.setDataSource(dataSource);
		resourceEditor.setValue(MAIN_PATH);		
		
		sessionFactoryBean.setMapperLocations((Resource[]) resourceEditor.getValue());
		return sessionFactoryBean.getObject();
		
	}
	@Bean(name="queryExecutor")
	public QueryExecutor queryExecutor(
			@Qualifier("dataSource1") DataSource dataSource,
			@Qualifier("sessionFactory") SqlSessionFactory sessionFactory) throws Exception{
		

		MyBatisQueryExecutor executor = new MyBatisQueryExecutor();
		executor.setDataSource(dataSource);
		executor.setSqlSession(sessionFactory); //(new SqlSessionTemplate((SqlSessionFactory) sessionFactoryBean.getObject()));
		
		return executor;
		
	}
	
//	@Bean(name="2ndDB")
//	public CommonDao commonDao2(@Qualifier("dataSource2") DataSource dataSource) throws Exception{
//		SqlMapClientFactoryBean factoryBean = new RefreshableSqlMapClientFactoryBean();
//		factoryBean.setDataSource(dataSource);
//		factoryBean.setLobHandler(new DefaultLobHandler());
//		resourceEditor.setValue(new String[]{"classpath*:com/bqs/**/sqlmap/*Sqlmap.xml"});
//		factoryBean.setMappingLocations((Resource[]) resourceEditor.getValue());
//		
//		IBatisQueryExecutor queryExecutor = new IBatisQueryExecutor();
//		queryExecutor.setDataSource(dataSource);
//		queryExecutor.setSqlMapClient(factoryBean.getObject());
//		
//		CommonDaoImpl commonDao = new CommonDaoImpl();
//		commonDao.setQueryExecutor(queryExecutor);
//		return commonDao;
//		
//	}
}
