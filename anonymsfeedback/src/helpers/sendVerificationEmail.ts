import { resend } from "@/lib/resend";

import { ApiResponse } from "@/types/ApiResponse";
import VerificationEmail from "../../emailTemplate/emailTemplate";
export async function sendVerificationEmail(
  email: string,
  username: string,
  verifycode: string
): Promise<ApiResponse> {
  try {
    console.log(resend);
    
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: " FeedBackApp || Verification code",
      react: VerificationEmail({
        otp: verifycode,
        username: username,
      }),
    });

    return { success: true, message: "Verification email send successfully" };
  } catch (error) {
    console.error("Error sending verification email", error);
    return {
      success: false,
      message: "Failed to send verification Email",
    };
  }
}
