import dbConnection from "@/lib/dbConfig";
import UserModel from "@/models/User";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  await dbConnection();
  try {
    //   if username is extracted from querystring
    const { code } = await req.json();
    const searchParams = req.nextUrl.searchParams;
    const username = searchParams.get("username");
    console.log(username);

    //    if username is passed in body
    // const { username ,code } = await req.json();
    // const decodedUsername = decodeURIComponent(username);
    // console.log(decodedUsername);
    // const user = await UserModel.findOne({ username: decodedUsername });

    const user = await UserModel.findOne({ username: username });
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 500 }
      );
    }
    const isCodeValid = user.verifyCode === code;
    const isCodeNotExpired = new Date(user.verifyCodeExpiry) > new Date();
    //  when verification code is valid and not expired
    if (isCodeValid && isCodeNotExpired) {
      user.isVerified = true;
      await user.save();

      return NextResponse.json(
        {
          success: true,
          message: "User Account verified successfully",
        },
        {
          status: 200,
        }
      );

      // if verification code is expired
    } else if (!isCodeNotExpired) {
      return NextResponse.json(
        {
          success: false,
          message:
            "User verification code is expired .Please sign-up again to get a new code",
        },
        {
          status: 400,
        }
      );
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "User verification code doesn't matched.",
        },
        {
          status: 400,
        }
      );
    }
  } catch (error) {
    console.error("Error verifying User", error);
    return NextResponse.json(
      {
        success: false,
        message: "Error Verifying User",
      },
      {
        status: 500,
      }
    );
  }
}
