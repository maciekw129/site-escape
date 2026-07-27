import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthService {
  async login(email: string, password: string) {
    // SZKIELET: W przyszłości dodamy sprawdzenie hasła w bazie danych z bcrypt
    if (email === 'test@test.com' && password === 'test') {
      return {
        access_token: 'mock-jwt-token-123456',
        user: { email }
      };
    }
    throw new UnauthorizedException('Nieprawidłowe dane logowania');
  }

  async register(email: string, password: string) {
    // SZKIELET: W przyszłości dodamy zapis do bazy przez Prisma
    return {
      message: 'Użytkownik utworzony pomyślnie',
      user: { email }
    };
  }
}
