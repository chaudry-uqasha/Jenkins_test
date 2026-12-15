pipeline {
  agent any
  environment {
    VERCEL_TOKEN = "${env.vercel_token}"
  }
  stages {
    stage('Install') {
      steps {
        sh 'npm install'
      }
    }
    stage('Build') {
      steps {
        sh 'npm run build --if-present'
      }
    }
    stage('Deploy') {
      steps {
        sh 'npx vercel --prod --yes --token=$VERCEL_TOKEN'
      }
    }
  }
}
