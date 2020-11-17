package com.idr.comm;

import javax.sql.DataSource;

//import org.springframework.boot.jdbc.DataSourceBuilder ;
import org.springframework.boot.autoconfigure.jdbc.DataSourceBuilder;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.context.annotation.PropertySource;

@Configuration
@PropertySource("classpath:/properties/environment-database.properties")
public class DataSourceConfig {
	
	@Primary
	@Bean(name="dataSource1")
	@ConfigurationProperties(prefix="com.bqs.sys.database")
	public DataSource mainDataSource(){
		return DataSourceBuilder.create().build();
	}

//	@Bean(name="dataSource2")
//	@ConfigurationProperties(prefix="com.bplus.sys.database")
//	public DataSource slaveDataSource(){
//		return DataSourceBuilder.create().build();
//	}
}
