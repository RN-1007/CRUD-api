import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) { }

  async login(user: any) {

    if (user.username !== 'aku' || user.password !== 'ya') {
      throw new UnauthorizedException('Kredensial tidak valid');
    }
    const payload = { username: user.username, sub: 1 };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
