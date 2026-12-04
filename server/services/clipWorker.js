import {
  AutoTokenizer,
  AutoProcessor,
  CLIPTextModelWithProjection,
  CLIPVisionModelWithProjection,
  RawImage,
} from '@xenova/transformers';

const MODEL_NAME = 'Xenova/clip-vit-base-patch32';
const [, , mode, input] = process.argv;

async function run() {
  let vector;
  if (mode === 'text') {
    const tokenizer = await AutoTokenizer.from_pretrained(MODEL_NAME);
    const textModel = await CLIPTextModelWithProjection.from_pretrained(MODEL_NAME);
    const text_inputs = tokenizer(input, { padding: true, truncation: true });
    const { text_embeds } = await textModel(text_inputs);
    vector = Array.from(text_embeds.data);
  } else if (mode === 'image') {
    const processor = await AutoProcessor.from_pretrained(MODEL_NAME);
    const visionModel = await CLIPVisionModelWithProjection.from_pretrained(MODEL_NAME);
    const image = await RawImage.fromURL(input);
    const image_inputs = await processor(image);
    const { image_embeds } = await visionModel(image_inputs);
    vector = Array.from(image_embeds.data);
  }
  process.stdout.write('\n__VECTOR__' + JSON.stringify(vector));
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});