
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

export enum UserRole {
  FORMATEUR = 'FORMATEUR',
  APPRENANT = 'APPRENANT',
}

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  nom: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, minlength: 6 })
  password: string;

  @Prop({
    required: true,
    enum: UserRole,
  })
  role: UserRole;
}

export const UserSchema = SchemaFactory.createForClass(User);
