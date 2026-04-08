import type { Request, Response, NextFunction } from "express";
import { PaymentGatewayService } from "../services/payment.service.js";

const payment = new PaymentGatewayService();

export class PaymentGateway {
  async createPaymentController(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const userId = req.userId as string;
    const { data } = req.body;

    const responseService = await payment.createPaymentService(userId, data);

    return res.status(200).json({
      success: true,
      message: "payment proses.....",
      invoice_url: responseService.invoice_url,
    });

    // const
  }

  async callBackWebHookController(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    console.log(req.body);
  }
}
