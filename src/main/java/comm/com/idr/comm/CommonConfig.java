package com.idr.comm;

import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Map.Entry;
import java.util.Properties;
import java.util.Set;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.config.PropertiesFactoryBean;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.DependsOn;
import org.springframework.context.annotation.PropertySource;
import org.springframework.context.support.MessageSourceAccessor;
import org.springframework.core.io.Resource;
import org.springframework.core.io.support.ResourceArrayPropertyEditor;

import idr.extend.config.Constants;
import idr.extend.core.message.DatabaseMessageSource;
import idr.extend.core.persistence.file.CommonPersistenceManager;
import idr.extend.core.persistence.file.policy.FilePolicyImpl;
import idr.extend.core.persistence.file.policy.FilePolicyInterceptor;
import idr.extend.core.persistence.file.policy.FilePolicyManager;

@Configuration
@PropertySource("classpath:/properties/environment-config.properties")
public class CommonConfig {

	private final static ResourceArrayPropertyEditor resourceEditor = new ResourceArrayPropertyEditor();
	private final static String[] PROPERTIE_LIST = {
		"classpath:/properties/environment-database.properties", 
		"classpath:/properties/environment-spy-database.properties", 
		"classpath:/properties/environment-config.properties"	
	};

	@Bean(name="constants")
	@DependsOn("appProperties")
	public Constants createConstants() throws IOException{
		Constants constants = new Constants();
		return constants;
	}

	@Bean(name="appProperties")
	public Properties createProperties() throws IOException{
		PropertiesFactoryBean factoryBean = new PropertiesFactoryBean();
		resourceEditor.setValue(PROPERTIE_LIST);
		
		factoryBean.setLocations((Resource[]) resourceEditor.getValue());
		factoryBean.setIgnoreResourceNotFound(true);
		factoryBean.setLocalOverride(true);
		factoryBean.afterPropertiesSet();
		return factoryBean.getObject();
	}
	

	@Bean(name="filePersistenceManager")
	public CommonPersistenceManager createFilePersistenceManager(@Qualifier("appProperties") Properties properties){
		CommonPersistenceManager persistenceManager = new CommonPersistenceManager();
		persistenceManager.setBaseDirectory(properties.getProperty("bqs.serverInfo.upload.default"));
		return persistenceManager;
	}
	

	@Bean(name="messageSourceAccessor")
	public MessageSourceAccessor createMessageSourceAccessor(){
		MessageSourceAccessor messageSourceAccessor = new MessageSourceAccessor(new DatabaseMessageSource(), new Locale("ko_KR"));
		return messageSourceAccessor;
	}
	
	@Bean(name="policyManager")
	public FilePolicyManager createFilePolicyManager(Config config){
		FilePolicyManager filePolicyManager = new FilePolicyManager();
		List<FilePolicyInterceptor> policyInterceptors = new ArrayList<>();
		Set<Entry<String, Map<String, String>>> policySet = config.getPolicy().entrySet();
		
		for (Entry<String, Map<String, String>> policy : policySet) {
			Map<String, String> policyMap = policy.getValue();
			
			FilePolicyImpl filePolicy = new FilePolicyImpl();
			filePolicy.setRenamePattern(policyMap.get("renamePattern"));
			filePolicy.setDenied(policyMap.get("denied"));
			filePolicy.setAllowed(policyMap.get("allowed"));
			filePolicy.setOverriding(Boolean.parseBoolean(policyMap.get("overriding")));
			filePolicy.setMaxSize(Long.parseLong(policyMap.get("maxSize")));
			filePolicy.setSubDirectory(policyMap.get("subDirectory"));
			
			policyInterceptors.add(new FilePolicyInterceptor(policyMap.get("pattern"), filePolicy));
		}
		
		filePolicyManager.setInterceptors(policyInterceptors);
		
		return filePolicyManager;
	}

	@Configuration
	@ConfigurationProperties(prefix="bqs.file")
	class Config{
		public Map<String, Map<String, String>> policy = new HashMap<>();
		public Map<String, Map<String, String>> getPolicy(){
			return policy;
		}
		public void setPolicy(Map<String, Map<String, String>> policy) {
			this.policy = policy;
		}
		
	}
}
