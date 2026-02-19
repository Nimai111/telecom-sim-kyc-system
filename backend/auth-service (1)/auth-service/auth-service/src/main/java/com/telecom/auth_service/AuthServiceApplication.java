package com.telecom.auth_service;



//import org.springframework.boot.SpringApplication;
//import org.springframework.boot.autoconfigure.SpringBootApplication;
//import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
//
//@SpringBootApplication(scanBasePackages = "com.telecom.auth_service")
//@EnableDiscoveryClient
//public class AuthServiceApplication {
//
//    public static void main(String[] args) {
//        SpringApplication.run(AuthServiceApplication.class, args);
//    }
//}



import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(exclude = {
        org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration.class
})
public class AuthServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(AuthServiceApplication.class, args);
    }
}


