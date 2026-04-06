const request = require('supertest');
const app = require('../src/app');

const userRepository = require('../src/repositories/userRepository');

// MOCK del email
jest.mock('../src/utils/emailService');
const emailService = require('../src/utils/emailService');

describe('Integración completa /users', () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });


  test('STUB:debe guardar usuario correctamente', async () => {

    userRepository.save = jest.fn().mockResolvedValue({
      id: 1,
      email: "test@test.com"
    });

    const { registerUser } = require('../src/services/userService');

    const user = await registerUser({ email: "test@test.com" });

    expect(user.id).toBe(1);
    expect(userRepository.save).toHaveBeenCalled();
  });

  test('MOCK: debe enviar email de bienvenida', async () => {

    userRepository.save = jest.fn().mockResolvedValue({
      id: 1,
      email: "test@test.com"
    });
    const { registerUser } = require('../src/services/userService');

    await registerUser({ email: "test@test.com" });

    expect(emailService.sendWelcomeEmail)
      .toHaveBeenCalledWith("test@test.com");
  });

  test('DRIVER: POST /users debe crear usuario', async () => {
    userRepository.save = jest.fn().mockResolvedValue({
      id: 1,
      email: "test@test.com"
    });

    const response = await request(app)
      .post('/users')
      .send({ email: 'test@test.com' });

    expect(response.statusCode).toBe(201);
    expect(response.body.email).toBe('test@test.com');

    expect(emailService.sendWelcomeEmail).toHaveBeenCalled();
  });


  test('error si no hay email', async () => {
    const response = await request(app)
      .post('/users')
      .send({});

    expect(response.statusCode).toBe(400);
  });
});