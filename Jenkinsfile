pipeline {
  agent any
  environment {
    // ponytail: bind Jenkins Secret Text credential "vercel_token"; Vercel CLI reads VERCEL_TOKEN from env
    VERCEL_TOKEN = credentials('vercel_token')
  }
  stages {
    stage('Install') {
      steps { sh 'npm install' }
    }
    stage('Build') {
      steps { sh 'npm run build --if-present' }
    }
    stage('Deploy') {
      steps { sh 'npx vercel --prod --yes' }
    }
  }
}
