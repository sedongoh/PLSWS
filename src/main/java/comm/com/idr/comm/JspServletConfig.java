package com.idr.comm;

import java.util.ArrayList;
import java.util.Collection;

import javax.servlet.FilterConfig;
import javax.servlet.descriptor.JspConfigDescriptor;
import javax.servlet.descriptor.JspPropertyGroupDescriptor;
import javax.servlet.descriptor.TaglibDescriptor;

import org.apache.catalina.Context;
import org.apache.tomcat.util.descriptor.web.ErrorPage;
import org.apache.tomcat.util.descriptor.web.FilterDef;
import org.apache.tomcat.util.descriptor.web.FilterMap;
import org.apache.tomcat.util.descriptor.web.JspConfigDescriptorImpl;
import org.apache.tomcat.util.descriptor.web.JspPropertyGroup;
import org.apache.tomcat.util.descriptor.web.JspPropertyGroupDescriptorImpl;
import org.apache.tomcat.util.descriptor.web.TaglibDescriptorImpl;
import org.springframework.boot.context.embedded.ConfigurableEmbeddedServletContainer;
import org.springframework.boot.context.embedded.EmbeddedServletContainerCustomizer;
import org.springframework.boot.context.embedded.tomcat.TomcatContextCustomizer;
import org.springframework.boot.context.embedded.tomcat.TomcatEmbeddedServletContainerFactory;
import org.springframework.context.annotation.Configuration;

import idr.extend.core.mvc.context.WebContextFilter;

@Configuration
public class JspServletConfig implements EmbeddedServletContainerCustomizer  {

	@Override
	public void customize(ConfigurableEmbeddedServletContainer container) {

	    if(container instanceof TomcatEmbeddedServletContainerFactory) {
	      final TomcatEmbeddedServletContainerFactory tomcatEmbeddedServletContainerFactory
	          = (TomcatEmbeddedServletContainerFactory) container;

	      tomcatEmbeddedServletContainerFactory.addContextCustomizers(
	        new TomcatContextCustomizer() {
	          @Override
	          public void customize(Context context) {
	            context.addWelcomeFile("index.html");
	            context.addWelcomeFile("index.htm");

	            final ErrorPage throwableErrorPage = new ErrorPage();
	            throwableErrorPage.setExceptionType("java.lang.Throwable");
	            throwableErrorPage.setLocation("/jsp/comm/error/error.jsp");

	            final ErrorPage errorPage403 = new ErrorPage();
	            errorPage403.setErrorCode(403);
	            errorPage403.setLocation("/jsp/comm/error/404.jsp");

	            final ErrorPage errorPage404 = new ErrorPage();
	            errorPage404.setErrorCode(404);
	            errorPage404.setLocation("/jsp/comm/error/404.jsp");

	            final ErrorPage errorPage500 = new ErrorPage();
	            errorPage500.setErrorCode(500);
	            errorPage500.setLocation("/jsp/comm/error/500.jsp");

	            context.addErrorPage(errorPage500);
	            context.addErrorPage(errorPage404);
	            context.addErrorPage(errorPage403);
	            context.addErrorPage(throwableErrorPage);

	            final Collection<JspPropertyGroupDescriptor> jspPropertyGroups = new ArrayList<>();
	            final Collection<TaglibDescriptor> taglibs = new ArrayList<>();

	            final JspPropertyGroup group = new JspPropertyGroup();
	            group.addUrlPattern("*.jsp");
	            group.setPageEncoding("UTF-8");

	            final JspPropertyGroupDescriptor descriptor = new JspPropertyGroupDescriptorImpl(group);

	            jspPropertyGroups.add(descriptor);
	            
	            taglibs.add(new TaglibDescriptorImpl("/WEB-INF/tlds/c.tld", "/c"));
	            taglibs.add(new TaglibDescriptorImpl("/WEB-INF/tlds/fn.tld", "/fn"));
	            taglibs.add(new TaglibDescriptorImpl("/WEB-INF/tlds/ut.tld", "/ut"));
	            taglibs.add(new TaglibDescriptorImpl("/WEB-INF/tlds/fmt.tld", "/fmt"));

	            final JspConfigDescriptor jspConfigDescriptor = new JspConfigDescriptorImpl(jspPropertyGroups, taglibs);
	            context.setJspConfigDescriptor(jspConfigDescriptor);
	          }
	        }
	      );
	    }
	}

}



//package com.idr.comm;
//
//import org.apache.catalina.Context;
//import org.apache.tomcat.util.descriptor.web.ErrorPage;
//import org.apache.tomcat.util.descriptor.web.JspConfigDescriptorImpl;
//import org.apache.tomcat.util.descriptor.web.JspPropertyGroup;
//import org.apache.tomcat.util.descriptor.web.JspPropertyGroupDescriptorImpl;
//import org.apache.tomcat.util.descriptor.web.TaglibDescriptorImpl;
//import org.springframework.boot.web.embedded.tomcat.TomcatServletWebServerFactory;
//import org.springframework.boot.web.server.WebServerFactoryCustomizer;
//import org.springframework.context.annotation.Configuration;
//
//import java.util.ArrayList;
//import java.util.Collection;
//
//import javax.servlet.descriptor.JspConfigDescriptor;
//import javax.servlet.descriptor.JspPropertyGroupDescriptor;
//import javax.servlet.descriptor.TaglibDescriptor;
//
//@Configuration
//public class JspServletConfig implements   WebServerFactoryCustomizer<TomcatServletWebServerFactory> {
//	@Override
//	public void customize(TomcatServletWebServerFactory factory) {
//	// TODO Auto-generated method stub
//	((Context) factory).addWelcomeFile("index.html");
//	((Context) factory).addWelcomeFile("index.htm");
//
//      final ErrorPage throwableErrorPage = new ErrorPage();
//      throwableErrorPage.setExceptionType("java.lang.Throwable");
//      throwableErrorPage.setLocation("/jsp/comm/error/error.jsp");
//
//      final ErrorPage errorPage403 = new ErrorPage();
//      errorPage403.setErrorCode(403);
//      errorPage403.setLocation("/jsp/comm/error/404.jsp");
//
//      final ErrorPage errorPage404 = new ErrorPage();
//      errorPage404.setErrorCode(404);
//      errorPage404.setLocation("/jsp/comm/error/404.jsp");
//
//      final ErrorPage errorPage500 = new ErrorPage();
//      errorPage500.setErrorCode(500);
//      errorPage500.setLocation("/jsp/comm/error/500.jsp");
//
//      ((Context) factory).addErrorPage(errorPage500);
//      ((Context) factory).addErrorPage(errorPage404);
//      ((Context) factory).addErrorPage(errorPage403);
//      ((Context) factory).addErrorPage(throwableErrorPage);
//
//      final Collection<JspPropertyGroupDescriptor> jspPropertyGroups = new ArrayList<>();
//      final Collection<TaglibDescriptor> taglibs = new ArrayList<>();
//
//      final JspPropertyGroup group = new JspPropertyGroup();
//      group.addUrlPattern("*.jsp");
//      group.setPageEncoding("UTF-8");
//
//      final JspPropertyGroupDescriptor descriptor = new JspPropertyGroupDescriptorImpl(group);
//
//      jspPropertyGroups.add(descriptor);
//      
//      taglibs.add(new TaglibDescriptorImpl("/WEB-INF/tlds/c.tld", "/c"));
//      taglibs.add(new TaglibDescriptorImpl("/WEB-INF/tlds/fn.tld", "/fn"));
//      taglibs.add(new TaglibDescriptorImpl("/WEB-INF/tlds/ut.tld", "/ut"));
//      taglibs.add(new TaglibDescriptorImpl("/WEB-INF/tlds/fmt.tld", "/fmt"));
//
//      final JspConfigDescriptor jspConfigDescriptor = new JspConfigDescriptorImpl(jspPropertyGroups, taglibs);
//      ((Context) factory).setJspConfigDescriptor(jspConfigDescriptor);
//    }
//}
