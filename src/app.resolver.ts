import { Args, Float, Int, Query, Resolver } from '@nestjs/graphql';
import { AppService } from './app.service';
import { AwsService } from './aws/aws.service';

@Resolver()
export class AppResolver {
  constructor(
    private readonly appService: AppService,
    private readonly awsService: AwsService,
  ) {}

  @Query(() => String)
  hello(): string {
    return this.appService.getHello();
  }

  @Query(() => Float, { name: 'random_number' })
  getRandomNumber(): number {
    return Math.random() * 100;
  }

  @Query(() => Int, { name: 'getRandomNumberTo' })
  getRandomNumberBetween1and10(
    @Args('to', { type: () => Int }) to: number): number {
    return Math.floor(Math.random() * to);
  }

  @Query(() => [String], { name: 'aws_buckets' })
  awsBuckets(): Promise<string[]> {
    return this.awsService.listBucketNames();
  }
}
