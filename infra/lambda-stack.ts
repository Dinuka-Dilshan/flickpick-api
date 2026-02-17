import * as lambda from "aws-cdk-lib/aws-lambda";
import * as cdk from "aws-cdk-lib/core";
import { Construct } from "constructs";
import path from "path";

type Props = cdk.StackProps & {
  tmdbApiKey: string;
  realDebridClientId: string;
};

export class LambdaStack extends cdk.Stack {
  readonly mediaItemDetailsLambda: lambda.Function;
  readonly searchMediaItemsLambda: lambda.Function;
  readonly realDebridAuthLambda: lambda.Function;

  constructor(scope: Construct, id: string, props: Props) {
    super(scope, id, props);

    const goBuildPath = path.join(__dirname, "..", "api", "build");

    this.mediaItemDetailsLambda = new lambda.Function(this, id, {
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

    this.searchMediaItemsLambda = new lambda.Function(
      this,
      `${id}-lickpick-search-media-items`,
      {
        code: lambda.Code.fromAsset(
          path.join(goBuildPath, "search-media-items"),
        ),
        handler: "bootstrap",
        runtime: lambda.Runtime.PROVIDED_AL2,
        architecture: lambda.Architecture.ARM_64,
        functionName: "flickpick-search-media-items-lambda",
        timeout: cdk.Duration.minutes(1),
      },
    );

    this.realDebridAuthLambda = new lambda.Function(
      this,
      `${id}-flickpick-real-debrid-auth`,
      {
        code: lambda.Code.fromAsset(path.join(goBuildPath, "real-debrid-auth")),
        handler: "bootstrap",
        runtime: lambda.Runtime.PROVIDED_AL2023,
        architecture: lambda.Architecture.ARM_64,
        functionName: "flickpick-real-debrid-auth-lambda",
        timeout: cdk.Duration.minutes(1),
        environment: {
          REAL_DEBRID_CLIENT_ID: props.realDebridClientId,
        },
      },
    );
  }
}
