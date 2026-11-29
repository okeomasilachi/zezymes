import { Injectable, BadRequestException } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

@Injectable()
export class LeadsService {
  async createInquiry(data: {
    name: string;
    email: string;
    phone: string;
    division?: string;
    subject?: string;
    message: string;
  }) {
    if (!data.name || !data.email || !data.phone || !data.message) {
      throw new BadRequestException("Name, email, phone, and message are required.");
    }
    return prisma.contactEnquiry.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        division: data.division || "General",
        subject: data.subject || "Product Inquiry",
        message: data.message,
      },
    });
  }

  async createDistributorApplication(data: {
    companyName: string;
    contactName: string;
    email: string;
    phone: string;
    state: string;
    businessType: string;
    yearsInOperation?: number;
    expectedVolume?: string;
    message?: string;
  }) {
    if (!data.companyName || !data.contactName || !data.email || !data.phone || !data.state) {
      throw new BadRequestException("Company name, contact, email, phone, and state are required.");
    }
    return prisma.distributorApplication.create({
      data: {
        companyName: data.companyName,
        contactName: data.contactName,
        email: data.email,
        phone: data.phone,
        state: data.state,
        businessType: data.businessType || "Retailer",
        yearsInOperation: data.yearsInOperation || 1,
        expectedVolume: data.expectedVolume,
        message: data.message,
      },
    });
  }

  async createQuoteRequest(data: {
    name: string;
    email: string;
    phone: string;
    organization?: string;
    productsInterest: string;
    estimatedVolume: string;
    notes?: string;
  }) {
    if (!data.name || !data.email || !data.phone || !data.productsInterest) {
      throw new BadRequestException("Name, email, phone, and products of interest are required.");
    }
    return prisma.quoteRequest.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        organization: data.organization,
        productsInterest: data.productsInterest,
        estimatedVolume: data.estimatedVolume,
        notes: data.notes,
      },
    });
  }

  async subscribeNewsletter(email: string) {
    if (!email || !email.includes("@")) {
      throw new BadRequestException("Valid email address is required.");
    }
    return prisma.newsletterSubscriber.upsert({
      where: { email },
      update: { isActive: true },
      create: { email },
    });
  }

  async saveCookieConsent(data: {
    necessary: boolean;
    analytics: boolean;
    marketing: boolean;
    functional: boolean;
    version?: string;
  }) {
    return prisma.cookieConsent.create({
      data: {
        necessary: data.necessary,
        analytics: data.analytics,
        marketing: data.marketing,
        functional: data.functional,
        version: data.version || "1.0",
      },
    });
  }
}
