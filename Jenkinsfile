node {

	def mvnHome

    stage('Ready') {
        mvnHome = tool 'maven'
    }

    stage('Checkout') {
        checkout scm
    }

    stage('Maven Build') {

       	sh "${mvnHome}/bin/mvn clean package -D maven.test.skip=false -D deploy-path=./target"

    }

    stage('deploy') {

        def resourceGroup = 'plusworks'
        def webAppName = 'plusworks'
         sh 'mv target/*.war target/ROOT.war'
        azureWebAppPublish azureCredentialsId: 'azure-cli-2020-11-13-00-08-36', publishType: 'file',
                       resourceGroup: resourceGroup, appName: webAppName,
                       filePath: '*.war', sourceDirectory: 'target', targetDirectory: 'webapps'

  }

}
