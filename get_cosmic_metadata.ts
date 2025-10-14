// A runnable file to get Cosmic metadata
// `npx tsx --env-file=.env.prod get_cosmic_metadata.ts`
import { createBucketClient } from '@cosmicjs/sdk';

async function getCosmicMetadata() {
  if (!process.env.BUCKET_SLUG || !process.env.BUCKET_READ_KEY) {
    throw new Error('Please set BUCKET_SLUG and BUCKET_READ_KEY in your environment variables.');
  }

  const cosmic = createBucketClient({
    bucketSlug: process.env.BUCKET_SLUG,
    readKey: process.env.BUCKET_READ_KEY,
  });

  const objectTypes = await cosmic.objectTypes.find();
  console.log('Object Types:', objectTypes);

  const { objects: articles } = await cosmic.objects.find({type: 'articles'});
  console.log('Articles:', articles);

  const { objects: volumes } = await cosmic.objects.find({type: 'volumes'});
  console.log('Volumes:', volumes);
}

getCosmicMetadata().catch(console.error);
