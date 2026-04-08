import jwt from "jsonwebtoken";
import { v4 } from "uuid";

export class Token {
  // creating accessToken
  async creatingAccessToken(informationUser: object, expiresTime: number) {
    // secret key

    const secretKey = process.env.SECRET_KEY as string;

    const accessToken = await jwt.sign(informationUser, secretKey, {
      algorithm: "HS256",
      expiresIn: `${expiresTime} M`,
    });

    return accessToken;
  }

  // creating refreshToken
  async creatingUUID() {
    const refreshToken = await v4();

    return refreshToken;
  }

  // verifikasi token
  async validasiTokenExpired(token: string) {
    const SECRET_KEY = process.env.SECRET_KEY as string;

    //
    const validasiExpired = await jwt.verify(token, SECRET_KEY);

    if (validasiExpired === " TokenExpiredError: jwt expired") {
      return { success: true };
    } else {
      return { success: false, data: validasiExpired };
    }

    // const expiredTimeToken = Math.floor(Date.now() / 1000);
  }
}
