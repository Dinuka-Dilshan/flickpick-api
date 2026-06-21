import * as lambda from "aws-cdk-lib/aws-lambda";
import { NodejsFunction } from "aws-cdk-lib/aws-lambda-nodejs";
import * as cdk from "aws-cdk-lib/core";
import { Construct } from "constructs";
import path from "path";

type Props = cdk.StackProps & {
  tmdbApiKey: string;
};

export class LambdaStack extends cdk.Stack {
  readonly mediaItemDetailsLambda: lambda.Function;

  constructor(scope: Construct, id: string, props: Props) {
    super(scope, id, props);

    this.mediaItemDetailsLambda = new NodejsFunction(this, id, {
      entry: path.join(__dirname, "..", "app", "lambda.ts"),
      handler: "handler",
      environment: {
        TMDB_API_KEY: props.tmdbApiKey,
      },
      functionName: "flickpick-media-items",
      runtime: lambda.Runtime.NODEJS_LATEST,
      memorySize: 256,
      timeout: cdk.Duration.seconds(30),
      architecture: lambda.Architecture.ARM_64,
    });
  }
}
