const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/";

const files = [
  "hf_20261112_034551_6394b127-5366-40a8-9c82-3c416f1161f1.png",
  "hf_20261112_034542_a6430ecf-9862-412c-8ef6-5745115bd78c.png",
  "hf_20261112_034738_73282737-acc8-41e9-a822-96c663e27b6c.png",
  "hf_20261112_034742_9a8a92fd-79ae-4163-9ffa-14ae2a68717f.png",
  "hf_20261112_034735_4e352e03-ad2b-44d1-9fcf-4b5b9454dc55.png",
  "hf_20261112_034738_aeb8ea57-6399-4f3c-b54a-4a57d0bd971e.png",
  "hf_20261112_034736_aace5c5f-8c14-4b00-83ba-744dbad2e337.png",
  "hf_20261112_034735_3d9fb69e-b4e0-49f7-a2d4-e592bd616c27.png",
  "hf_20261112_034740_3e3c5ad7-689b-46a2-8e09-c7d36a569b9c.png",
];

function readPngHeader(bytes) {
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
    colorType: bytes[25],
    alpha: bytes[25] === 4 || bytes[25] === 6,
  };
}

function readWebpHeader(bytes) {
  const chunk = bytes.toString("ascii", 12, 16);
  if (chunk === "VP8X") {
    return {
      width: 1 + bytes[24] + (bytes[25] << 8) + (bytes[26] << 16),
      height: 1 + bytes[27] + (bytes[28] << 8) + (bytes[29] << 16),
      alpha: Boolean(bytes[20] & 16),
      chunk,
    };
  }
  return { chunk, alpha: chunk === "VP8L" };
}

for (const file of files) {
  const sourceResponse = await fetch(CDN + file);
  const source = Buffer.from(await sourceResponse.arrayBuffer());
  const resizedUrl = `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(CDN + file)}&w=1000&q=85`;
  const resizedResponse = await fetch(resizedUrl);
  const resized = Buffer.from(await resizedResponse.arrayBuffer());
  console.log(
    JSON.stringify({
      file,
      sourceStatus: sourceResponse.status,
      source: readPngHeader(source),
      resizedStatus: resizedResponse.status,
      resized: readWebpHeader(resized),
      bytes: resized.length,
    }),
  );
}
