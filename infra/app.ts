#!/usr/bin/env node
import * as cdk from "aws-cdk-lib/core";
import "dotenv/config";
import { LambdaStack } from "./lambda-stack";

const app = new cdk.App();

new LambdaStack(app, "flickpick-lambda", {
  tmdbApiKey: process.env.TMDB_API_KEY!,
});
