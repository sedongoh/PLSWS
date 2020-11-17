package com.idr.comm;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ImportResource;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication(scanBasePackages={"com.idr.comm", "idr.common", "com.bqs.sys", "idr.extend.security"})
@EnableScheduling
public class IDRApplication {

	public static void main(String[] args) {
		SpringApplication.run(IDRApplication.class, args);
	}
} 
