package com.idr.comm;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.security.web.authentication.logout.LogoutSuccessHandler;
import org.springframework.security.web.authentication.logout.SimpleUrlLogoutSuccessHandler;
import org.springframework.security.web.context.request.async.WebAsyncManagerIntegrationFilter;

import idr.common.login.support.AuthCryptImpl;
import idr.common.security.service.AddUserInfoServiceImpl;
import idr.extend.core.mvc.context.WebContextFilter;
import idr.extend.iam.authentication.AuthCrypt;
import idr.extend.iam.authentication.UserDefinedAuthentication;
import idr.extend.iam.handler.AuthenSuccessHandler;
import idr.extend.iam.handler.AuthenticationFailureHandler;
import idr.extend.iam.handler.service.AddUserInfoService;
import idr.extend.security.BqsPasswordEncoder;

@Configuration
@EnableWebSecurity
public class WebSecurityConfig extends WebSecurityConfigurerAdapter {
	private final static String[] PERMIT_ALL_PATTERN ={
		"/favicon.ico",								// 파비콘 : 보안확인없음
	    "/*.htm",									// 초기화면 html, htm
	    "/*.html",
	    "/index.jsp",								// 초기화면 : Sso check 를 위한 jsp
	    "/css/**",									// css 파일
	    "/images/**",								// 이미지
	    "/js/**",									// 자바스크립트 js 파일
		"/jsp/comm/error/*",						// error페이지
	    "/jsp/comm/include/*",						// jsp include
	    "/jsp/comm/login/*",						// jsp Login
	    "/jsp/comm/dummy2.jsp",						// 파일 download용 response view
		"/jsp/ssoclient/*",							// sso client
		"/jsp/help/*",								// HELP
		"/login/pwdInitReq.xpl",					// password Init
		"/login/pwdChange.xpl",						// password Change
	    "/login/checkPwd.xpl",						// 인증처리를 위한 servlet
	    "/login/checkPriv.xpl",
	    "/login/existUserId.xpl",
	    "/login/loginPageSvc.xpl",
	    "/login/loginRSAKey.xpl",
	    "/login/proxyLoginCheck.xpl",
	    "/login/proxyOn.xpl",
	    "/login/ssoRequestLogin.xpl",
	    "/login/ssoEmsLogin.xpl",
	    "/login/ssoTmsLogin.xpl",
	    "/jsp/comm/login/proxyLoginXpl.jsp",
	    "/login/login*",							// Login  화면
	    "/message/get*",							// Message get 서비스
	    "/file/downloadUploadedFile.*",				// 파일 다운로드  서비스
	    "/file/downloadFileStream.*"
	};
	private final static String[] ROLE_USER_PATTERN = {
		"/**"
	};

	/*@Autowired
	@Qualifier("authCrypt")
	private AuthCrypt authCrypt;*/

	@Autowired
	@Qualifier("authService")
	private UserDetailsService userDetailsService;

    @Autowired
    public void configureGlobal(AuthenticationManagerBuilder auth) throws Exception {
        auth
        .userDetailsService(userDetailsService)
        .passwordEncoder((PasswordEncoder) createBqsPasswordEncoder());
    }

    @Override
    protected void configure(HttpSecurity http) throws Exception {
        http
        	.addFilterBefore(new WebContextFilter(), WebAsyncManagerIntegrationFilter.class)
            .authorizeRequests()
                .antMatchers(PERMIT_ALL_PATTERN).permitAll()
                .antMatchers(ROLE_USER_PATTERN).hasRole("USER")
                .anyRequest().authenticated()
                .and()
            .formLogin()
            	.successHandler(createSuccessHandler())
            	.failureHandler(createFailureHandler())
            	.usernameParameter("j_username")
            	.passwordParameter("j_password")
            	.loginPage("/index.html")
            	.loginProcessingUrl("/j_spring_security_check")
            	.and()
            .logout()
        		.logoutSuccessHandler(createLogoutSuccessHandler())
            	.logoutUrl("/j_spring_security_checkout")
            	.invalidateHttpSession(true)
            	.and()
            .csrf()
            	.disable();
    }

    @Bean(name="addUserInfoService")
    public AddUserInfoService createAddUserInfoService(){
    	return new AddUserInfoServiceImpl();
    }

    @Bean
    public AuthenticationSuccessHandler createSuccessHandler() throws Exception{
    	AuthenSuccessHandler successHandler = new AuthenSuccessHandler();
    	successHandler.setDefaultTargetUrl("/jsp/frame/frame.jsp");
    	successHandler.setAlwaysUseDefaultTargetUrl(true);
    	successHandler.afterPropertiesSet();
    	return successHandler;
    }

    private AuthenticationFailureHandler createFailureHandler(){
    	AuthenticationFailureHandler failureHandler = new AuthenticationFailureHandler();
    	failureHandler.setDefaultFailureUrl("/login/loginPageSvc.xpl?error=1");
    	return failureHandler;
    }

    private LogoutSuccessHandler createLogoutSuccessHandler(){
    	SimpleUrlLogoutSuccessHandler logoutSuccessHandler = new SimpleUrlLogoutSuccessHandler();
    	logoutSuccessHandler.setAlwaysUseDefaultTargetUrl(true);
    	return logoutSuccessHandler;
    }

    @Bean(name="authService")
    public UserDetailsService createUserDetailsService(){
    	UserDefinedAuthentication userDetailsService = new UserDefinedAuthentication();
    	return userDetailsService;
    }

    @Bean(name="authCrypt")
    public AuthCrypt createAuthCrypt(){
    	AuthCrypt authCrypt = new AuthCryptImpl();
    	return authCrypt;
    }

    @Bean(name="bqsPasswordEncoder")
    public BqsPasswordEncoder createBqsPasswordEncoder(){
    	BqsPasswordEncoder passwordEncoder = new BqsPasswordEncoder();
    	return passwordEncoder;
    }
}
