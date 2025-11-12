// import {
//   Body,
//   Column,
//   Container,
//   Head,
//   Heading,
//   Html,
//   Img,
//   Link,
//   Preview,
//   Row,
//   Section,
//   Text,
// } from "@react-email/components";

// interface SlackConfirmEmailProps {
//   validationCode?: string;
//   username: string;
// }

// // const baseUrl = process.env.VERCEL_URL
// //   ? `https://${process.env.VERCEL_URL}`
// //   : '';

// export const SlackConfirmEmail = ({
//   validationCode,
//   username,
// }: SlackConfirmEmailProps) => (
//   <Html>
//     <Head />
//     <Body style={main}>
//       <Preview>Verify your Account </Preview>
//       <Container style={container}>
//         <Section style={logoContainer}>
//           <Img
//             // src={`${baseUrl}/static/slack-logo.png`}
//             width="120"
//             height="36"
//             alt="Slack"
//           />
//         </Section>
//         <Heading style={h1}>Hey{username}Verify your Account</Heading>
//         <Text style={heroText}>
//           Your confirmation code is below - enter it to verify your account
//         </Text>

//         <Section style={codeBox}>
//           <Text style={confirmationCodeText}>{validationCode}</Text>
//         </Section>

//         <Text style={text}>
//           If you didn't request the code, there's nothing to worry about, you
//           can safely ignore it.
//         </Text>

//         <Section>
//           <Row style={footerLogos}>
//             <Column style={{ width: "66%" }}>
//               <Img
//                 // src={`${baseUrl}/static/slack-logo.png`}
//                 width="120"
//                 height="36"
//                 alt="Slack"
//               />
//             </Column>
//             <Column>
//               <Section>
//                 <Row>
//                   <Column>
//                     <Link href="/">
//                       <Img
//                         // src={`${baseUrl}/static/slack-twitter.png`}
//                         width="32"
//                         height="32"
//                         alt="Slack"
//                         style={socialMediaIcon}
//                       />
//                     </Link>
//                   </Column>
//                   <Column>
//                     <Link href="/">
//                       <Img
//                         // src={`${baseUrl}/static/slack-facebook.png`}
//                         width="32"
//                         height="32"
//                         alt="Slack"
//                         style={socialMediaIcon}
//                       />
//                     </Link>
//                   </Column>
//                   <Column>
//                     <Link href="/">
//                       <Img
//                         // src={`${baseUrl}/static/slack-linkedin.png`}
//                         width="32"
//                         height="32"
//                         alt="Slack"
//                         style={socialMediaIcon}
//                       />
//                     </Link>
//                   </Column>
//                 </Row>
//               </Section>
//             </Column>
//           </Row>
//         </Section>

//         <Section>
//           <Link
//             style={footerLink}
//             href="https://slackhq.com"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Our blog
//           </Link>
//           &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
//           <Link
//             style={footerLink}
//             href="https://slack.com/legal"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Policies
//           </Link>
//           &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
//           <Link
//             style={footerLink}
//             href="https://slack.com/help"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Help center
//           </Link>
//           &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
//           <Link
//             style={footerLink}
//             href="https://slack.com/community"
//             target="_blank"
//             rel="noopener noreferrer"
//             data-auth="NotApplicable"
//             data-linkindex="6"
//           >
//             Slack Community
//           </Link>
//           <Text style={footerText}>
//             ©2025 Numetry Technologies, LLC, a Salesforce company. <br />
//             500 Howard Street, San Francisco, CA 94105, USA <br />
//             <br />
//             All rights reserved.
//           </Text>
//         </Section>
//       </Container>
//     </Body>
//   </Html>
// );

// SlackConfirmEmail.PreviewProps = {
//   validationCode: "DJZ-TLX",
// } as SlackConfirmEmailProps;

// export default SlackConfirmEmail;

// const footerText = {
//   fontSize: "12px",
//   color: "#b7b7b7",
//   lineHeight: "15px",
//   textAlign: "left" as const,
//   marginBottom: "50px",
// };

// const footerLink = {
//   color: "#b7b7b7",
//   textDecoration: "underline",
// };

// const footerLogos = {
//   marginBottom: "32px",
//   paddingLeft: "8px",
//   paddingRight: "8px",
//   display: "block",
// };

// const socialMediaIcon = {
//   display: "inline",
//   marginLeft: "32px",
// };

// const main = {
//   backgroundColor: "#ffffff",
//   margin: "0 auto",
//   fontFamily:
//     "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
// };

// const container = {
//   margin: "0 auto",
//   padding: "0px 20px",
// };

// const logoContainer = {
//   marginTop: "32px",
// };

// const h1 = {
//   color: "#1d1c1d",
//   fontSize: "36px",
//   fontWeight: "700",
//   margin: "30px 0",
//   padding: "0",
//   lineHeight: "42px",
// };

// const heroText = {
//   fontSize: "20px",
//   lineHeight: "28px",
//   marginBottom: "30px",
// };

// const codeBox = {
//   background: "rgb(245, 244, 245)",
//   borderRadius: "4px",
//   marginBottom: "30px",
//   padding: "40px 10px",
// };

// const confirmationCodeText = {
//   fontSize: "30px",
//   textAlign: "center" as const,
//   verticalAlign: "middle",
// };

// const text = {
//   color: "#000",
//   fontSize: "14px",
//   lineHeight: "24px",
// };


import {
  Html,
  Head,
  Font,
  Preview,
  Heading,
  Row,
  Section,
  Text,
  Button,
} from '@react-email/components';

interface VerificationEmailProps {
  username: string;
  otp: string;
}

export default function VerificationEmail({ username, otp }: VerificationEmailProps) {
  return (
    <Html lang="en" dir="ltr">
      <Head>
        <title>Verification Code</title>
        <Font
          fontFamily="Roboto"
          fallbackFontFamily="Verdana"
          webFont={{
            url: 'https://fonts.gstatic.com/s/roboto/v27/KFOmCnqEu92Fr1Mu4mxKKTU1Kg.woff2',
            format: 'woff2',
          }}
          fontWeight={400}
          fontStyle="normal"
        />
      </Head>
      <Preview>Here&apos;s your verification code: {otp}</Preview>
      <Section>
        <Row>
          <Heading as="h2">Hello {username},</Heading>
        </Row>
        <Row>
          <Text>
            Thank you for registering. Please use the following verification
            code to complete your registration:
          </Text>
        </Row>
        <Row>
          <Text>{otp}</Text> 
        </Row>
        <Row>
          <Text>
            If you did not request this code, please ignore this email.
          </Text>
        </Row>
        {/* <Row>
          <Button
            href={`http://localhost:3000/verify/${username}`}
            style={{ color: '#61dafb' }}
          >
            Verify here
          </Button>
        </Row> */}
      </Section>
    </Html>
  );
}