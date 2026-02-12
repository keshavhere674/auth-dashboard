// Simulated database user
const MOCK_USER = {
  email: "admin@test.com",
  password: "123456",
  token: "fake-jwt-token-12345",
};

export const loginUser = async (email, password) => {
  // simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1200));

  if (email === MOCK_USER.email && password === MOCK_USER.password) {
    return { token: MOCK_USER.token };
  }

  throw "Invalid email or password";
};
