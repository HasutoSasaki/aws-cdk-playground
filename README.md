# AWS CDK Playground

このリポジトリは AWS CDK (Cloud Development Kit) の学習・実験用のプレイグラウンドです。

## 概要

AWS CDK を使って様々な AWS リソースを定義し、Infrastructure as Code (IaC) のベストプラクティスを学習するためのリポジトリです。

## セットアップ

### 前提条件
- Node.js (v18以上)
- AWS CLI の設定
- AWS アカウント

### 初回セットアップ
1. 依存関係のインストール
   ```bash
   npm install
   ```

2. CDK Bootstrap（初回のみ）
   ```bash
   cdk bootstrap
   ```
   
   ※ Bootstrap は AWS アカウント/リージョンごとに1回だけ実行する必要があります

## 主要コマンド

### 開発
- `npm run build` - TypeScript のコンパイル
- `npm run watch` - ファイル変更の監視とコンパイル
- `npm run test` - Jest によるユニットテスト実行

### CDK操作
- `cdk synth` - CloudFormation テンプレートの生成
- `cdk diff` - デプロイ済みスタックとの差分確認
- `cdk deploy` - AWS にスタックをデプロイ
- `cdk destroy` - デプロイしたスタックを削除
- `cdk list` - 利用可能なスタック一覧表示

## 学習トピック

このリポジトリで扱う予定のトピック：
- [ ] 基本的な AWS リソース（S3, Lambda, DynamoDB など）
- [ ] API Gateway + Lambda の REST API
- [ ] VPC とネットワーク設定
- [ ] IAM ロールとポリシー
- [ ] CloudWatch によるモニタリング
- [ ] CDK Constructs の作成
- [ ] マルチスタック構成
- [ ] 環境別設定管理

## 注意事項

⚠️ **このリポジトリは学習目的です**
- 本番環境での使用は想定していません
- AWS リソースを作成するため、料金が発生する可能性があります
- 不要なリソースは `cdk destroy` で削除してください

## リソース

- [AWS CDK 公式ドキュメント](https://docs.aws.amazon.com/cdk/)
- [CDK TypeScript API リファレンス](https://docs.aws.amazon.com/cdk/api/v2/typescript/)
- [AWS CDK Examples](https://github.com/aws-samples/aws-cdk-examples)
