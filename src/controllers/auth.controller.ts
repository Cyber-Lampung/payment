import { type Request, type Response, type NextFunction } from "express";
import { AuthService } from "../services/auth.service";
import { CustomError } from "../utils/CustomError.utils";

// export async function loginController() {}

const auth = new AuthService();

export class AuthController {
  async loginController(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;

      if (!email) {
        throw new CustomError(400, "error email is not found");
      }

      const responseService = await auth.loginService(email, password);

      if (!responseService.success) {
        return res.status(responseService.statusCode).json({
          success: responseService.success,
          message: responseService.message,
        });
      }

      if (
        typeof responseService.data === "object" &&
        "accessToken" in responseService.data &&
        "refreshToken" in responseService.data
      ) {
        res.cookie("accessToken", responseService.data.accessToken, {
          httpOnly: true,
          secure: false, // dev
          // sameSite: "lax" // dev
          maxAge: 15 * 60 * 1000,
          path: "/",
        });

        res.cookie("refreshToken", responseService.data.refreshToken, {
          httpOnly: true,
          secure: false, // dev
          // sameSite: "lax" // dev
          maxAge: 7 * 24 * 60 * 60 * 1000,
          path: "/",
        });
      }

      return res.status(responseService.statusCode).json({
        success: responseService.success,
        message: responseService.message,
      });
    } catch (error: any) {
      console.log(error);
      return next(new CustomError(400, "bad request"));
    }
  }
}
