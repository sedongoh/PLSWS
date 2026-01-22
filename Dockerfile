FROM tomcat:8

RUN rm -Rf /usr/local/tomcat/webapps/ROOT

COPY target/idrCloud-0.0.1-SNAPSHOT.war /usr/local/tomcat/webapps/ROOT.war

#COPY /var/jenkins_home/workspace/idrMtnr/target/idrWeb-0.0.1-SNAPSHOT.war /usr/local/tomcat/webapps/ROOT.war

#EXPOSE 8080l
#ENV TZ=America/Los_Angeles
ENV TZ=Asia/Seoul
RUN ln -snf /usr/share/zoneinfo/$TZ /etc/localtime && echo $TZ > /etc/timezone
