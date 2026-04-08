import type { ApiResponse } from "../types/custom.types.js";
import { Token } from "../utils/token.utils.js";

const users = [
  {
    id: 1,
    email: "admin@gmail.com",
    username: "admin",
    password: "admin",
    role: "admin",
  },
  {
    id: 2,
    email: "user@gmail.com",
    username: "user",
    password: "user",
    role: "user",
  },
];

const token = new Token();

export class AuthService {
  async loginService(email: string, password: string) {
    // type
    type InformationUser = {
      userId: string | number | undefined;
      username: string | undefined;
      role: string | undefined;
    };

    const validasiLogin = users.find((values) => {
      if (email === values.email && password === values.password) {
        return values;
      }
    });

    const informationUser: InformationUser = {
      userId: validasiLogin?.id,
      username: validasiLogin?.username,
      role: validasiLogin?.role,
    };

    // creating token
    const accessToken = await token.creatingAccessToken(informationUser, 15);
    const refreshToken = await token.creatingUUID();

    if (!validasiLogin) {
      return {
        statusCode: 404,
        success: false,
        message: "user tidak ditemukan",
      };
    }

    return {
      statusCode: 200,
      success: true,
      message: "user berhasil ditemukan",
      data: { accessToken: accessToken, refreshToken: refreshToken },
    };
  }
}
