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

type Props = cdk.StackProps & {
  mediaItemDetailsLambda: lambda.Function;
  searchMediaItemsLambda: lambda.Function;
  realDebridAuthLambda: lambda.Function;
};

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

    const mediaItemDetailsLambdaIntegration = new HttpLambdaIntegration(
      "flickpick-media-items-lambda-integration",
      props.mediaItemDetailsLambda,
      { payloadFormatVersion: PayloadFormatVersion.VERSION_2_0 },
    );

    const searchMediaItemLambdaIntegration = new HttpLambdaIntegration(
      "flickpick-search-media-items-lambda-integration",
      props.searchMediaItemsLambda,
      { payloadFormatVersion: PayloadFormatVersion.VERSION_2_0 },
    );

    const realDebridAuthLambdaIntegration = new HttpLambdaIntegration(
      "flickpick-real-debrid-auth-lambda-integration",
      props.realDebridAuthLambda,
      { payloadFormatVersion: PayloadFormatVersion.VERSION_2_0 },
    );

    api.addRoutes({
      path: "/api/{mediaType}/{id}",
      integration: mediaItemDetailsLambdaIntegration,
      methods: [HttpMethod.GET],
    });

    api.addRoutes({
      path: "/api/search",
      integration: searchMediaItemLambdaIntegration,
      methods: [HttpMethod.GET],
    });

    api.addRoutes({
      path: "/api/real-debrid/auth",
      integration: realDebridAuthLambdaIntegration,
      methods: [HttpMethod.GET],
    });

    new cdk.CfnOutput(this, "Flickpick-api-url", { value: api.url ?? "" });
  }
}
