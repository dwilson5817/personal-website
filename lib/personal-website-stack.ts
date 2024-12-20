import * as cdk from 'aws-cdk-lib';
import * as path from 'node:path';
import { Construct } from 'constructs';
import * as asset from 'aws-cdk-lib/aws-s3-assets';
import * as certificatemanager from 'aws-cdk-lib/aws-certificatemanager';
import * as deployment from 'aws-cdk-lib/aws-s3-deployment';
import { CloudFrontToS3 } from '@aws-solutions-constructs/aws-cloudfront-s3';
import {
  CERTIFICATE_ARN,
  DOMAIN_NAMES,
} from './constants';

export class PersonalWebsiteStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const certificate = certificatemanager.Certificate.fromCertificateArn(this, 'Certificate', CERTIFICATE_ARN);

    const cloudFrontToS3 = new CloudFrontToS3(this, 'Website', {
      cloudFrontDistributionProps: {
        certificate: certificate,
        domainNames: [ ...DOMAIN_NAMES ],
      },
    });

    const deploymentAsset = new asset.Asset(this, 'BundledAsset', {
      path: path.join(__dirname, '../personal-website'),
      bundling: {
        image: cdk.DockerImage.fromRegistry('node:20-alpine'),
        command: [
          'sh', '-c', 'npm i && npm run build && cp -au dist/. /asset-output',
        ],
        outputType: cdk.BundlingOutput.NOT_ARCHIVED,
      },
    });

    new deployment.BucketDeployment(this, 'WebsiteBucketDeployment', {
      sources: [ deployment.Source.bucket(deploymentAsset.bucket, deploymentAsset.s3ObjectKey) ],
      destinationBucket: cloudFrontToS3.s3BucketInterface,
    });
  }
}
