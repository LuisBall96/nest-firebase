import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ListBucketsCommand, S3Client } from '@aws-sdk/client-s3';

@Injectable()
export class AwsService {
  private readonly s3: S3Client;

  constructor(private readonly config: ConfigService) {
    this.s3 = new S3Client({
      region: this.config.getOrThrow<string>('AWS_REGION'),
      credentials: {
        accessKeyId: this.config.getOrThrow<string>('AWS_ACCESS_KEY_ID'),
        secretAccessKey: this.config.getOrThrow<string>('AWS_SECRET_ACCESS_KEY'),
      },
    });
  }

  async listBucketNames(): Promise<string[]> {
    const result = await this.s3.send(new ListBucketsCommand({}));

    console.log('hola');


    return (result.Buckets ?? [])
      .map((bucket) => bucket.Name)
      .filter((name): name is string => name !== undefined);
  }
}
