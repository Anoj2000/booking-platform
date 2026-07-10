import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// Apply this with @UseGuards(JwtAuthGuard) on any route that requires login
// (e.g. all /services routes). Bookings stay public per the assignment spec.
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
