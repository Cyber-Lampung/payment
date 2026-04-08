import Router from "express";
import { PaymentGateway } from "../controllers/payment.controller.js";
import { isLoginValidation } from "../middlewares/isLgin.middle.js";

const router = Router();

const payment = new PaymentGateway();

router.post(
  "/create-payment",
  isLoginValidation,
  payment.createPaymentController,
);

router.post("/webhook", payment.callBackWebHookController);

export default router;
