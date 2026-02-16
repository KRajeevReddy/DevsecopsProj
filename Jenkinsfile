pipeline {
    agent any

    stages {
        stage('git checkout') {
            steps {
                echo 'checking out the code VCS'
                checkout poll: false, scm: scmGit(branches: [[name: '*/main']],
                 extensions: [],
                  userRemoteConfigs: [[url: 'https://github.com/KRajeevReddy/DevsecopsProj.git']])

                echo 'check out succeded'
            }
        }
    }
}