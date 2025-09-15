#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { AwsCdkPlaygroundStack } from '../lib/aws-cdk-playground-stack';

const app = new cdk.App();
new AwsCdkPlaygroundStack(app, 'AwsCdkPlaygroundStack', {
  env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },
});