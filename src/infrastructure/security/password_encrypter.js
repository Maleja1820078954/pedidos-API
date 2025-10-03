import bcrypt from "bcrypt";
//el password sale de una encriptacion
//el hashedPassword sale de la base de datos
export default class PasswordEncrypter {
  constructor() {
    this.saltRounds = 10;
  }

  async hashPassword(password) {
    return await bcrypt.hash(password, this.saltRounds);
  }

  async comparePassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }
}