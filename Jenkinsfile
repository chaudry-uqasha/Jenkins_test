node {
    def appDir = '/var/www/node-app'
    }
    stage('Clone') {
        deleteDir()
        git branch: 'main', url: 'https://github.com/farzeen-ali/CICD-Jenkins-AWS'
    }
    stage('Build') {
        sh 'npm ci && npm run build'
    }
    stage('Deploy') {
        sh """
            sudo mkdir -p ${appDir}
            sudo chown -R jenkins:jenkins ${appDir}
            rsync -a --delete --exclude='.git' --exclude='.env*' ./ ${appDir}/
            cd ${appDir}
            export JENKINS_NODE_COOKIE=dontKillMe
            pm2 restart node-app || pm2 start npm --name node-app -- start
            pm2 save
        """
    }
}