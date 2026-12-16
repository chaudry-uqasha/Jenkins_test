
node {
    def appDir = '/var/www/phshing_app'

    stage('Making Folder') {
        sh """
            sudo mkdir -p ${appDir}
            sudo chown -R jenkins:jenkins ${appDir}
        """
    }

    stage('Clone') {
        deleteDir()
        git branch: 'main', url: 'https://github.com/chaudry-uqasha/Jenkins_test'
    }

    stage('Install Dependencies') {
        sh 'npm ci'
    }

    stage('Deploy') {
        sh """
            rsync -a --delete --exclude='.git' --exclude='.env*' ./ ${appDir}/

            cd ${appDir}

            export JENKINS_NODE_COOKIE=dontKillMe

            pm2 restart node-app || pm2 start npm --name node-app -- start

            pm2 save
        """
    }
}
