package com.idr.comm;

import java.util.Arrays;
import java.util.List;

import javax.servlet.Filter;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.web.method.support.HandlerMethodArgumentResolver;
import org.springframework.web.servlet.HandlerExceptionResolver;
import org.springframework.web.servlet.ViewResolver;
import org.springframework.web.servlet.config.annotation.DefaultServletHandlerConfigurer;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurerAdapter;
import org.springframework.web.servlet.mvc.WebContentInterceptor;
import org.springframework.web.servlet.view.InternalResourceViewResolver;

import idr.basis.core.mvc.resolver.BqsExceptionViewResolver;
import idr.basis.core.mvc.resolver.BqsViewResolver;
import idr.basis.core.mvc.view.BqsView;
import idr.basis.core.ux.comweb.mvc.ComMethodArgResolver;
import idr.basis.core.ux.comweb.mvc.interceptor.ComWebDSHandlerInterceptor;
import idr.basis.core.ux.json.mvc.JsonMethodArgResolver;
import idr.basis.core.ux.json.mvc.interceptor.JsonDSHandlerInterceptor;
import idr.common.sysMng.service.support.TimeLogInterceptor;
import idr.extend.core.exception.BizExceptionMessageWriter;
import idr.extend.core.exception.OraExceptionMessageWriter;
import idr.extend.core.mvc.context.WebContextFilter;

@Configuration
@EnableWebMvc
public class MvcConfig extends WebMvcConfigurerAdapter {
	@Override
	public void configureDefaultServletHandling(DefaultServletHandlerConfigurer configurer) {
		configurer.enable();
	}

	@Override
	public void addInterceptors(InterceptorRegistry registry) {
		WebContentInterceptor webContentInterceptor = new WebContentInterceptor();
		webContentInterceptor.setCacheSeconds(0);

		registry.addInterceptor(new ComWebDSHandlerInterceptor());
		registry.addInterceptor(new JsonDSHandlerInterceptor());
		registry.addInterceptor(webContentInterceptor);
		registry.addInterceptor(new TimeLogInterceptor());
	}

	@Override
	public void addArgumentResolvers(List<HandlerMethodArgumentResolver> argumentResolvers) {
		argumentResolvers.add(new ComMethodArgResolver());
		argumentResolvers.add(new JsonMethodArgResolver());
	}

	@Bean(name="bqsViewResolver")
	public ViewResolver getBqsViewResolver(@Qualifier("pageViewResolver") InternalResourceViewResolver pageViewResolver){
		BqsViewResolver viewResolver = new BqsViewResolver();

		viewResolver.setDefaultView(new BqsView());
		viewResolver.setPageViewResolver(pageViewResolver);
		viewResolver.setOrder(1);

		return viewResolver;
	}

	@Bean(name="pageViewResolver")
	public InternalResourceViewResolver getPageViewResolver(){
		InternalResourceViewResolver internalResourceViewResolver = new InternalResourceViewResolver();
		internalResourceViewResolver.setOrder(2);
		internalResourceViewResolver.setPrefix("");
		internalResourceViewResolver.setSuffix("");

		return internalResourceViewResolver;
	}

	/*@Override
	public void configureViewResolvers(ViewResolverRegistry registry) {
		BqsViewResolver viewResolver = new BqsViewResolver();
		InternalResourceViewResolver internalResourceViewResolver = new InternalResourceViewResolver();
		internalResourceViewResolver.setOrder(2);
		internalResourceViewResolver.setPrefix("");
		internalResourceViewResolver.setSuffix("");

		viewResolver.setDefaultView(new BqsView());
		viewResolver.setPageViewResolver(internalResourceViewResolver);
		viewResolver.setOrder(1);
		//super.configureViewResolvers(registry);
		registry.viewResolver(viewResolver);
	}*/

	@Override
	public void extendHandlerExceptionResolvers(List<HandlerExceptionResolver> exceptionResolvers) {
		BqsExceptionViewResolver viewResolver = new BqsExceptionViewResolver();
		viewResolver.setExceptionStatusCode(HttpStatus.OK);
		viewResolver.setOrder(1);
		viewResolver.setExceptionMessageWriters(Arrays.asList(
			new BizExceptionMessageWriter(),
			new OraExceptionMessageWriter()
		));

		exceptionResolvers.add(viewResolver);
	}

	@Bean(name="webContextFilter")
	public Filter getWebContextFilter(){
		WebContextFilter filter = new WebContextFilter();
		return filter;
	}

	@Bean
	public FilterRegistrationBean filterRegistrationBean () {

		WebContextFilter webContextFilter = new WebContextFilter();

	    FilterRegistrationBean registrationBean = new FilterRegistrationBean();

	    registrationBean.setFilter(webContextFilter);

	    return registrationBean;
	}
}
