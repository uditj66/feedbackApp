import dbConnection from "@/lib/dbConfig";
import UserModel from "@/models/User";
import { z } from "zod";
import { usernameValidationSchema } from "@/schemas/signUpSchema";
import { NextRequest, NextResponse } from "next/server";

const UsernameQuerySchema = z.object({
  username: usernameValidationSchema,
});
export async function GET(req: NextRequest) {
  await dbConnection();
  try {
    const { searchParams } = new URL(req.url);
    const queryParam = { username: searchParams.get("username") };

    // validate with zod
    const result = UsernameQuerySchema.safeParse(queryParam);
    console.log(result);

    if (!result.success) {
      console.log(result.error);

      const usernameErrors = result.error.format().username?._errors || [];
      console.log(usernameErrors);

      return NextResponse.json(
        {
          success: false,
          message:
            usernameErrors.length > 0
              ? usernameErrors.join(",")
              : "Invalid Query Parameters",
        },
        { status: 400 }
      );
    }
    const { username } = result.data;
    const existingVerifiedUser = await UserModel.findOne({
      username,
      isVerified: true,
    });

    if (existingVerifiedUser) {
      return NextResponse.json(
        {
          success: false,
          message: "UserName is already Taken",
        },
        { status: 400 }
      );
    }
    return NextResponse.json(
      {
        success: true,
        message: "UserName is available",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error checking Username", error);
    return NextResponse.json(
      {
        success: false,
        message: "Error checking Username",
      },
      {
        status: 500,
      }
    );
  }
}
