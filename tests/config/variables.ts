process.loadEnvFile()

const USERNAME = process.env.USERNAME;
const PASSWORD = process.env.PASSWORD;
type TestEnv = 'staging' | 'production' | 'development';
const TEST_ENV = process.env.TEST_ENV ?? 'staging';

if (!USERNAME || !PASSWORD ) {
  throw new Error('Missing required environment variables: USERNAME, PASSWORD');
} 

export const user= {
  username: USERNAME,
  password: PASSWORD
};

const envs: Record<TestEnv, { baseUrl: string }> = {
  staging: {
    baseUrl: 'https://dojo.upexgalaxy.com/',
  },
  production: {
    baseUrl: 'https://dojo.upexgalaxy.com/',
  },
  development: {
    baseUrl: 'https://dojo.upexgalaxy.com/',
  },
};
export const enviroment = TEST_ENV as TestEnv;
export const config = envs[enviroment];