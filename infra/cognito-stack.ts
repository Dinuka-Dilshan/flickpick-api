import * as cognito from "aws-cdk-lib/aws-cognito";
import * as cdk from "aws-cdk-lib/core";
import { Construct } from "constructs";

export class CognitoStack extends cdk.Stack {
  public readonly userPool: cognito.UserPool;
  public readonly googleProvider: cognito.UserPoolIdentityProviderGoogle;

  constructor(scope: Construct, id: string, props: cdk.StackProps) {
    super(scope, id, props);

    this.userPool = new cognito.UserPool(this, "flickpick-user-pool", {
      userPoolName: "flickpick-user-pool",
      email: cognito.UserPoolEmail.withCognito(),
      selfSignUpEnabled: true,
      signInCaseSensitive: false,
      signInAliases: {
        email: true,
        username: false,
      },
      featurePlan: cognito.FeaturePlan.LITE,
      userInvitation: {
        emailSubject: "Verify your email for Flickpick!",
        emailBody: "Your verification code is {####}",
      },
      standardAttributes: {
        email: {
          required: true,
          mutable: false,
        },
        fullname: {
          required: false,
          mutable: true,
        },
      },
      accountRecovery: cognito.AccountRecovery.EMAIL_ONLY,
      autoVerify: {
        email: true,
      },
    });

    this.googleProvider = new cognito.UserPoolIdentityProviderGoogle(
      this,
      "flickpick-google-provider",
      {
        userPool: this.userPool,
        clientId: process.env.GOOGLE_CLIENT_ID || "",
        clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        scopes: ["profile", "email"],
      },
    );
  }
}
