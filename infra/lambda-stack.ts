import * as lambda from "aws-cdk-lib/aws-lambda";
import * as cdk from "aws-cdk-lib/core";
import { Construct } from "constructs";
import path from "path";

type Props = cdk.StackProps & { tmdbApiKey: string };

export class LambdaStack extends cdk.Stack {
  readonly mediaItemsLambda: lambda.Function;

  constructor(scope: Construct, id: string, props: Props) {
    super(scope, id, props);

    const goBuildPath = path.join(__dirname, "..", "api", "build");

    this.mediaItemsLambda = new lambda.Function(this, id, {
      code: lambda.Code.fromAsset(path.join(goBuildPath, "media-item-details")),
      handler: "bootstrap",
      runtime: lambda.Runtime.PROVIDED_AL2,
      architecture: lambda.Architecture.ARM_64,
      functionName: "flickpick-media-items-lambda",
      timeout: cdk.Duration.minutes(1),
      environment: {
        TMDB_API_KEY: props.tmdbApiKey,
      },
    });
  }
}
