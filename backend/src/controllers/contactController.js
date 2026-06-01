import Contact from "../models/Contact.js";
import NewsletterSubscriber from "../models/NewsletterSubscriber.js";
import { sendEmail } from "../utils/email.js";

export async function createContact(req, res, next) {
  try {
    const contact = await Contact.create(req.body);
    await sendEmail({ to: process.env.MAIL_FROM, subject: "New Shancom enquiry", text: `${req.body.name}: ${req.body.message}` });
    res.status(201).json(contact);
  } catch (error) {
    next(error);
  }
}

export async function subscribe(req, res, next) {
  try {
    const subscriber = await NewsletterSubscriber.findOneAndUpdate({ email: req.body.email }, req.body, { upsert: true, new: true, setDefaultsOnInsert: true });
    res.status(201).json(subscriber);
  } catch (error) {
    next(error);
  }
}
