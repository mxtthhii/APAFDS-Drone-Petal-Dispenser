# Demonstration video

`APAFDS_Showcase.mp4` is too large for a normal GitHub upload (GitHub blocks files over 100 MB in a regular
push; the web uploader limit is 25 MB). Host it externally and link it from the main README.

## Recommended: YouTube (unlisted or public)

1. Upload the MP4 to YouTube and set visibility to **Unlisted** (or Public).
2. Copy the video URL.
3. In the main `README.md`, replace every `VIDEO_URL_HERE` with that URL.
4. Optional: use the video thumbnail as a clickable image, as the README already does with
   `https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg` (replace `VIDEO_ID`).

## Alternatives

- **Google Drive**: set sharing to "Anyone with the link" and link it. Works, but no inline player.
- **GitHub Release asset**: files up to 2 GB are allowed as release assets. Create a release (for example
  `v1.0`) and attach `APAFDS_Showcase.mp4`; link to that asset from the README.
- **Git LFS**: possible, but it has storage and bandwidth quotas on the free plan and is not worth it for one video.

If you keep a copy in the repository, compress it to a short clip under 25 MB (for example with
`ffmpeg -i APAFDS_Showcase.mp4 -vf scale=1280:-2 -crf 28 -preset veryfast APAFDS_Showcase_small.mp4`) and put it in this folder.
