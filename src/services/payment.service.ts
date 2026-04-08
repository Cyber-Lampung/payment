import { Token } from "../utils/token.utils.js";

const token = new Token();

export class PaymentGatewayService {
  async createPaymentService(userId: string, data: object) {
    // creating proses Id
    const processId = await token.creatingUUID();
    const API_KEY = process.env.API_KEY_XENDIT;

    // fetching api xendit
    const kirimInvoice = await fetch("https://api.xendit.co/v2/invoices", {
      method: "POST",
      headers: {
        Authorization: "Basic " + Buffer.from(API_KEY + ":").toString("base64"),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        external_id: processId,
        amount: 10000,
        payer_email: "user@gmail.com",
        description: "test",
      }),
    });

    const invoices = await kirimInvoice.json();

    return invoices;
  }
}
