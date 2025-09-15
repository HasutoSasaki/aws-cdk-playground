# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is an AWS CDK playground repository for experimenting with AWS Cloud Development Kit constructs and infrastructure as code. The repository is currently in its initial state and will be set up as a TypeScript-based CDK project.

## Expected Project Structure

Once initialized, this CDK project will likely follow the standard AWS CDK structure:
- `lib/` - CDK stack definitions and constructs
- `bin/` - CDK app entry points
- `test/` - Unit and integration tests
- `cdk.json` - CDK configuration file
- `package.json` - Node.js dependencies and scripts

## Common CDK Commands

When the project is properly initialized, these will be the standard commands:

### Project Setup
- `npm install` - Install dependencies
- `cdk bootstrap` - Bootstrap CDK environment (first time setup)

### Development
- `npm run build` - Compile TypeScript to JavaScript
- `npm run watch` - Watch for changes and compile
- `npm test` - Run unit tests
- `cdk synth` - Synthesize CloudFormation template
- `cdk diff` - Compare deployed stack with current state
- `cdk deploy` - Deploy stack to AWS
- `cdk destroy` - Destroy deployed stack

### Code Quality
- `npm run lint` - Run ESLint (if configured)
- `npm run test` - Run tests

## Development Notes

- This repository uses TypeScript for CDK development
- The .gitignore is configured for Node.js/TypeScript projects
- AWS credentials should be configured via AWS CLI or environment variables
- Never commit AWS credentials or sensitive configuration to the repository