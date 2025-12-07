import { IsNumberString } from 'class-validator';

export class UserParamsDto {
  @IsNumberString()
  id: string;
}
