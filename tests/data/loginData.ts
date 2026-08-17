export const LOGIN_DATA = {
  baseUrl: 'https://dojo.upexgalaxy.com/',
  loginUrl: 'https://dojo.upexgalaxy.com/login',
  credentials: {
    valid: {
      email: 'curlybeehouse@gmail.com',
      password: 'Mary1234',
    },
    invalidPassword: {
      email: 'curlybeehouse@gmail.com',
      password: 'WrongPassword123',
    },
    nonExistentUser: {
      email: 'usuarionoexistente11@gmail.com',
      password: 'Mary1234',
    },
  },
  expected: {
    demoEmail: 'testuser@upex.dev',
    errorMessage: 'Invalid email or password',
  },
  routes: {
    dashboard: /.*dashboard/,
  },
};