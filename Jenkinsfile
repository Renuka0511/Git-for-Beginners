pipeline {
    agent any

    parameters {
        choice(
            name: 'TEST_TYPE',
            choices: [
                'ALL',
                'SPECIFIC',
                'TEST_FOLDER'
            ],
            description: 'Select which tests to execute'
        )

        string(
            name: 'TEST_FILE',
            defaultValue: 'tests/login.spec.ts',
            description: 'Test file path for specific execution'
        )
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
                bat 'npx playwright install chromium'
            }
        }

        stage('Execute Tests') {
            steps {
                script {
                    if (params.TEST_TYPE == 'ALL') {
                        bat 'npx playwright test'
                    }
                    else if (params.TEST_TYPE == 'SPECIFIC') {
                        def testFile = params.TEST_FILE.trim()

                        if (!(testFile ==~ /[A-Za-z0-9_\/.-]+/) ||
                            testFile.contains('..') ||
                            !testFile.startsWith('tests/')) {
                            error('Enter a valid test path inside tests/')
                        }

                        bat "npx playwright test \"${testFile}\""
                    }
                    else if (params.TEST_TYPE == 'TEST_FOLDER') {
                        bat 'npx playwright test tests/'
                    }
                }
            }
        }
    }

    post {
        success {
            echo 'Tests executed successfully!'
        }

        failure {
            echo 'Test execution failed!'
        }
    }
}