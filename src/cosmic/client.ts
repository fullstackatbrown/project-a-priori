import { createBucketClient } from '@cosmicjs/sdk';

const cosmic = createBucketClient({
  bucketSlug: process.env.BUCKET_SLUG || process.env.NEXT_PUBLIC_BUCKET_SLUG || '',
  readKey: process.env.BUCKET_READ_KEY || process.env.NEXT_PUBLIC_BUCKET_READ_KEY || '',
});

export default cosmic;
