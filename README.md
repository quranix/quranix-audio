# quranix-audio

[Quranix](https://github.com/quranix/quranix.github.io) অ্যাপের বাংলা সূরা অডিও।

## ফোল্ডার

- `audio/`: ১১৪টি সূরার mp3
- `audio/surah-audio-manifest.json`: সূরার নম্বর, ফাইলের নাম ও আকার

## যাচাই

```
node tools/check-audio.mjs
```

প্রতিটি pull request-এ এই যাচাই নিজে থেকে চলে। mp3 বদলালে manifest-এর `bytes`-ও বদলাতে হবে।

## উৎস ও অনুমতি

এই অডিওর মূল উৎস, পাঠক ও স্বত্বাধিকারী এখনো জানা যায়নি। পুনঃপ্রচারের অনুমতি যাচাই হয়নি।
এই রিপো অডিও ব্যবহারের কোনো license দেয় না।
