import { parseBlob } from "music-metadata-browser";

export const readMetadata = async (file) => {
  try {
    const metadata = await parseBlob(file);

    let coverUrl = null;

    const picture =
      metadata.common.picture?.[0];

    if (picture) {
      const blob = new Blob(
        [picture.data],
        { type: picture.format }
      );

      coverUrl = URL.createObjectURL(blob);
    }

    return {
      title:
        metadata.common.title ||
        file.name,

      artist:
        metadata.common.artist ||
        "Unknown Artist",

      album:
        metadata.common.album ||
        "Unknown Album",

      coverUrl,
    };
  } catch (err) {
    console.error(err);

    return {
      title: file.name,
      artist: "Unknown Artist",
      album: "Unknown Album",
      coverUrl: null,
    };
  }
};