#!/usr/bin/env node
import * as cdk from "aws-cdk-lib/core";
import "dotenv/config";
import { HttpApiStack } from "./http-api-stack";
import { LambdaStack } from "./lambda-stack";

const app = new cdk.App();

const lambdaStack = new LambdaStack(app, "flickpick-lambda", {
  tmdbApiKey: process.env.TMDB_API_KEY!,
  realDebridClientId: process.env.REAL_DEBRID_CLIENT_ID!,
});

new HttpApiStack(app, "flickpick-http-api", {
  mediaItemDetailsLambda: lambdaStack.mediaItemDetailsLambda,
  searchMediaItemsLambda: lambdaStack.searchMediaItemsLambda,
  realDebridAuthLambda: lambdaStack.realDebridAuthLambda,
});
