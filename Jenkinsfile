node {

	def mvnHome

    stage('Ready') {
        mvnHome = tool 'maven'
    }

    stage('Checkout') {
        checkout scm
    }

    stage('Maven Build') {
       	/*sh "${mvnHome}/bin/mvn clean package -D maven.test.skip=true -D deploy-path=./target"
       	mvn exec:java -Dexec.mainClass=hello.HelloWorld
       	*/

       	sh "${mvnHome}/bin/mvn clean package -D maven.test.skip=false -D deploy-path=./target"

    }

    stage('Docker build') {

    	sh "docker build -t idrplus . "

    }


    stage('Docker run') {

    	sh 'docker ps -f name=idrplus -q | xargs --no-run-if-empty docker container stop'
    	sh 'docker container ls -a -fname=idrplus -q | xargs -r docker container rm'
    	sh 'docker rmi $(docker images -f "dangling=true" -q)'
    	sh 'docker run -p 8010:8080 --name idrplus -d --restart=always idrplus'

    }

    stage('deploy') {
    /*
        def resourceGroup = 'plusworks'
        def webAppName = 'plus-works'
         sh 'mv target/*.war target/ROOT.war'
        azureWebAppPublish azureCredentialsId: 'azure-cli-2020-11-13-00-08-36', publishType: 'file',
                       resourceGroup: resourceGroup, appName: webAppName,
                       filePath: '*.war', sourceDirectory: 'target', targetDirectory: 'webapps'
                       */
  }

}
