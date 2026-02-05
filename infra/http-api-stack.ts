import {
  CorsHttpMethod,
  HttpApi,
  HttpMethod,
  PayloadFormatVersion,
} from "aws-cdk-lib/aws-apigatewayv2";
import { HttpLambdaIntegration } from "aws-cdk-lib/aws-apigatewayv2-integrations";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as cdk from "aws-cdk-lib/core";
import { Construct } from "constructs";

type Props = cdk.StackProps & { mediaItemsLambda: lambda.Function };

export class HttpApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: Props) {
    super(scope, id, props);

    const api = new HttpApi(this, id, {
      apiName: "flickpick-api",
      corsPreflight: {
        allowOrigins: ["*"],
        allowMethods: [CorsHttpMethod.ANY],
        allowHeaders: ["*"],
      },
    });

    const mediaItemsLambdaIntegration = new HttpLambdaIntegration(
      "flickpick-media-items-lambda-integration",
      props.mediaItemsLambda,
      { payloadFormatVersion: PayloadFormatVersion.VERSION_2_0 },
    );

    api.addRoutes({
      path: "/{mediaType}/{id}",
      integration: mediaItemsLambdaIntegration,
      methods: [HttpMethod.ANY],
    });

    new cdk.CfnOutput(this, "Flickpick-api-url", { value: api.url ?? "" });
  }
}
