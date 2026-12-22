/*
 * 网页版断网也能用。构建完由 scripts/web-post.mjs 把文件清单填进来，写成 dist-web/sw.js。
 *
 * 两份缓存：SHELL 是页面、代码、字体、图标，装的时候一次存齐；AUDIO 是朗读，打开以后在后台慢慢存，不挡着用。
 * 每个文件带着内容的指纹存，没变的下一版直接沿用，不重下。
 * 页面先问网上有没有新版，三秒没回音就用存着的；别的文件先用存着的。
 * 新版装好以后不抢着换，等这次的页面都关了，下次打开才用新的：正在做的题不会被打断。
 */
const VERSION = '8b56d5ee90'
const FILES = [["assets/audio/luoding.wav","d6b3dac491"],["css/10.7daea634d783f147fcd7.css","5d1d07a5eb"],["css/133.4387b83339c75b421b08.css","43b56db8a4"],["css/474.d04d14ba5a3b0ff1b038.css","5d1d07a5eb"],["css/517.18561d88a333b45d2385.css","112148d339"],["css/572.a98b6fd4fd530a01c7a7.css","5d1d07a5eb"],["css/637.883b761263a901787881.css","7f66400028"],["css/679.991e287177d5de346ad1.css","5d1d07a5eb"],["css/784.2d56fa4878bd92af9876.css","5d1d07a5eb"],["css/807.442c600b0e5f657d7de9.css","5d1d07a5eb"],["css/821.4f556c2b56094b24a4c6.css","5d1d07a5eb"],["css/926.e8c6f9df5cb1a6c92ee7.css","d5acd28a19"],["css/950.0d68031ac1e58c33d31e.css","b119b93943"],["css/app.69f29fb36c3f6a62bfcd.css","a4c48facd5"],["icons/icon-180.png","c3f0e84aae"],["icons/icon-192.png","63048f2bd3"],["icons/icon-512.png","12ca5c4445"],["index.html","d8b2d76d1f"],["js/10.7daea634.js","bc4bcb125a"],["js/133.4387b833.js","764eb75661"],["js/169.e45d1e3c.js","116cdbd5c1"],["js/404.69f29fb3.js","c123533559"],["js/474.d04d14ba.js","77b29fc136"],["js/517.18561d88.js","62b6421a32"],["js/572.a98b6fd4.js","54b838bb5b"],["js/637.883b7612.js","ea25a6b43f"],["js/679.991e2871.js","8d3858e5c3"],["js/784.2d56fa48.js","239a09c9e7"],["js/807.442c600b.js","f7a9f6ac53"],["js/821.4f556c2b.js","91033e14f6"],["js/926.e8c6f9df.js","2769875d3d"],["js/950.0d68031a.js","2e0aa91727"],["js/app.69f29fb3.js","3487702e19"],["manifest.webmanifest","52f9645d3b"],["static/images/assets/splash/wordmark-dark.png","28a3ecb18c"],["static/images/assets/splash/wordmark.png","f03f727889"],["static/images/assets/splash/zaozao.png","e5e1ad919b"],["theme.json","0e0ea73bc7"]]
const AUDIO_FILES = [["pkg-tts-7a/a/h08e17663e4.mp3","d160b9238e"],["pkg-tts-7a/a/h09a031e29c.mp3","e4eef82dd1"],["pkg-tts-7a/a/h147dee9610.mp3","d4f85ffab9"],["pkg-tts-7a/a/h15815ca808.mp3","bb6284f149"],["pkg-tts-7a/a/h15e0bdb0e9.mp3","7623c15e81"],["pkg-tts-7a/a/h16a657f005.mp3","f487699b9a"],["pkg-tts-7a/a/h1b37367abf.mp3","74c3909fe2"],["pkg-tts-7a/a/h23115e96e9.mp3","3f8a122762"],["pkg-tts-7a/a/h406841d421.mp3","6a90332d0f"],["pkg-tts-7a/a/h41ec4717d3.mp3","78e646af0a"],["pkg-tts-7a/a/h47c3660228.mp3","a4710df347"],["pkg-tts-7a/a/h47fc2191d5.mp3","c6250a0502"],["pkg-tts-7a/a/h49bac01cf4.mp3","13660f1ee0"],["pkg-tts-7a/a/h4c1c000097.mp3","4b849596f4"],["pkg-tts-7a/a/h4dc42a70df.mp3","4e1f52859f"],["pkg-tts-7a/a/h55dccb39f5.mp3","fc5b480b99"],["pkg-tts-7a/a/h58820bc8ee.mp3","332a21eb35"],["pkg-tts-7a/a/h5926cc2e92.mp3","85da79b206"],["pkg-tts-7a/a/h60426c6ac7.mp3","e0d0d586e5"],["pkg-tts-7a/a/h64fa36c9b1.mp3","ebef52d2c9"],["pkg-tts-7a/a/h6a1415728c.mp3","539ab330c4"],["pkg-tts-7a/a/h70cd894519.mp3","9519f56171"],["pkg-tts-7a/a/h71aea3a39d.mp3","f22307da4c"],["pkg-tts-7a/a/h75f2f12d3f.mp3","24d9b32b6a"],["pkg-tts-7a/a/h7cd6ded802.mp3","2c2a011b43"],["pkg-tts-7a/a/h841c1ea1de.mp3","bbd86d0f4a"],["pkg-tts-7a/a/h8dfabf0ef8.mp3","01a714bcb4"],["pkg-tts-7a/a/h97ca4775bc.mp3","7f03f98bdc"],["pkg-tts-7a/a/h9888058515.mp3","be92af4781"],["pkg-tts-7a/a/h9e0dae44e7.mp3","493eef6059"],["pkg-tts-7a/a/h9f05896870.mp3","8ec38eb949"],["pkg-tts-7a/a/h9f940a621c.mp3","1b8d062cb8"],["pkg-tts-7a/a/ha0ea2679fe.mp3","c36b74cc3d"],["pkg-tts-7a/a/ha1ecd435f3.mp3","3529a8a06d"],["pkg-tts-7a/a/ha285f87180.mp3","1bfc86f24b"],["pkg-tts-7a/a/haad32a63ed.mp3","f19fb64725"],["pkg-tts-7a/a/hac91eec32d.mp3","436cc2639e"],["pkg-tts-7a/a/haca8c3b046.mp3","187d340a0e"],["pkg-tts-7a/a/had003caf80.mp3","9ee5efc43e"],["pkg-tts-7a/a/had25db5d5c.mp3","4ebfe5a184"],["pkg-tts-7a/a/hafe918aa53.mp3","f1fc0b6b6d"],["pkg-tts-7a/a/hb12addfd46.mp3","89c9df1bfb"],["pkg-tts-7a/a/hb48d393ba0.mp3","8f5ff3b88d"],["pkg-tts-7a/a/hbe1bb12b52.mp3","69b7d5622a"],["pkg-tts-7a/a/hbff8d9480b.mp3","1a752d1e2a"],["pkg-tts-7a/a/hd062b14389.mp3","6080f005ac"],["pkg-tts-7a/a/hd7ab550517.mp3","9797f8e99f"],["pkg-tts-7a/a/hdd26b33d4b.mp3","414e6d9500"],["pkg-tts-7a/a/he40077f126.mp3","8b1025fbc5"],["pkg-tts-7a/a/he635f619dc.mp3","02f76e945e"],["pkg-tts-7a/a/he9229dc699.mp3","7999a804f0"],["pkg-tts-7a/a/hef50b2e59e.mp3","e100867a8a"],["pkg-tts-7a/a/hfd500a2dbf.mp3","6fd7420a75"],["pkg-tts-7b/a/h03bd6134c5.mp3","317e91f7b7"],["pkg-tts-7b/a/h05ea4945a4.mp3","e4f010b74e"],["pkg-tts-7b/a/h0cf0b3ce72.mp3","70f42a0af5"],["pkg-tts-7b/a/h0f9cd8dff7.mp3","3295d0267b"],["pkg-tts-7b/a/h1b48bf2497.mp3","47fbce4a91"],["pkg-tts-7b/a/h26cb07ee4e.mp3","821ff4b510"],["pkg-tts-7b/a/h306fadbade.mp3","9ca3f93fda"],["pkg-tts-7b/a/h3e13aae1f2.mp3","0a37eab53f"],["pkg-tts-7b/a/h42889850e5.mp3","005414bd45"],["pkg-tts-7b/a/h50e9ab0246.mp3","4f01b42750"],["pkg-tts-7b/a/h5265337403.mp3","3f30eab720"],["pkg-tts-7b/a/h530ced5505.mp3","dc1a1cc17b"],["pkg-tts-7b/a/h5b10ed0932.mp3","8b96b29922"],["pkg-tts-7b/a/h5fbb550461.mp3","8b8bb90195"],["pkg-tts-7b/a/h661152a64e.mp3","e38bed0a3d"],["pkg-tts-7b/a/h675662bc54.mp3","8504cc3a5a"],["pkg-tts-7b/a/h6c5f0c48f9.mp3","be7a7ba452"],["pkg-tts-7b/a/h729f39fe32.mp3","a65e3de01a"],["pkg-tts-7b/a/h76a5f1aaac.mp3","646ee45049"],["pkg-tts-7b/a/h7e8fbdb850.mp3","92c2fd8491"],["pkg-tts-7b/a/h81b9cfbe87.mp3","86fe8b91e5"],["pkg-tts-7b/a/h86b01d4b84.mp3","89b539f595"],["pkg-tts-7b/a/h97804c8b46.mp3","142cdd760e"],["pkg-tts-7b/a/h97f8aab5a7.mp3","2ef0940e14"],["pkg-tts-7b/a/h986acb1b1f.mp3","8d9c57887d"],["pkg-tts-7b/a/ha051a30e5e.mp3","8dd06be0e9"],["pkg-tts-7b/a/hacc8987d5d.mp3","89d30f9678"],["pkg-tts-7b/a/hb275d4117c.mp3","de27c84c18"],["pkg-tts-7b/a/hb44a09039f.mp3","94f6e43173"],["pkg-tts-7b/a/hb68f7f27f9.mp3","12e3b2b8fb"],["pkg-tts-7b/a/hbb936d778b.mp3","3cc1d8f089"],["pkg-tts-7b/a/hc1967e0e20.mp3","295d8c6a46"],["pkg-tts-7b/a/hcd12d88d3a.mp3","db4792888a"],["pkg-tts-7b/a/hd1b913df8a.mp3","ad6acfa9ee"],["pkg-tts-7b/a/hd87c1d5aa5.mp3","ba8f8bc0d1"],["pkg-tts-7b/a/heff00fa47a.mp3","e11b65b3d8"],["pkg-tts-7b/a/hf5c33ff41f.mp3","0da39c4130"],["pkg-tts-7b/a/hf79cd485a0.mp3","865c63c29f"],["pkg-tts-7b/a/hfaf32bddad.mp3","b548c4e618"],["pkg-tts-8a/a/h020f4fa393.mp3","1640d7696b"],["pkg-tts-8a/a/h04e55eefb9.mp3","4608f3c258"],["pkg-tts-8a/a/h0e573d1f0e.mp3","23b5f8fe8c"],["pkg-tts-8a/a/h1342255507.mp3","547d389d16"],["pkg-tts-8a/a/h1e066015ee.mp3","cfa1f54736"],["pkg-tts-8a/a/h26c43635b0.mp3","f12106b14b"],["pkg-tts-8a/a/h2f1192993b.mp3","a01a1132a0"],["pkg-tts-8a/a/h33016ddb0d.mp3","8b4a9cc32f"],["pkg-tts-8a/a/h4218c88b2d.mp3","b06a773fe0"],["pkg-tts-8a/a/h4c911788e8.mp3","63c6393d3b"],["pkg-tts-8a/a/h54168772a7.mp3","4aff19c07b"],["pkg-tts-8a/a/h6981023c20.mp3","81e7c10207"],["pkg-tts-8a/a/h6cd99a443e.mp3","304b7321df"],["pkg-tts-8a/a/h74988a19a2.mp3","7b547d6459"],["pkg-tts-8a/a/h756a5d2ca5.mp3","dfa75059e8"],["pkg-tts-8a/a/h76a43f5a23.mp3","565bdb5a3e"],["pkg-tts-8a/a/h779687d053.mp3","4d4db87b6d"],["pkg-tts-8a/a/h78423c0229.mp3","c0a5c3bb4f"],["pkg-tts-8a/a/h7c4253828b.mp3","37d1cd085e"],["pkg-tts-8a/a/h7cfa8e1ce7.mp3","4e0dfeae0f"],["pkg-tts-8a/a/h7ff502c279.mp3","555f82d14f"],["pkg-tts-8a/a/h8291bd7866.mp3","3fe91cd816"],["pkg-tts-8a/a/h84ffbb5f9c.mp3","f241ebf611"],["pkg-tts-8a/a/h914f7eae01.mp3","218b57cb32"],["pkg-tts-8a/a/h943bf19d59.mp3","a8b2f0da5d"],["pkg-tts-8a/a/h96807a4ee7.mp3","d6a0033486"],["pkg-tts-8a/a/h9ac142526a.mp3","1b2a51ffb2"],["pkg-tts-8a/a/h9d36e295a7.mp3","5c53870cd3"],["pkg-tts-8a/a/ha079f0315a.mp3","cbf0475897"],["pkg-tts-8a/a/ha73613b8c7.mp3","9beb281708"],["pkg-tts-8a/a/hac10a49df4.mp3","8e7476c890"],["pkg-tts-8a/a/hae121211c3.mp3","092ca18a66"],["pkg-tts-8a/a/hb836425fd8.mp3","260a847c33"],["pkg-tts-8a/a/hbb5e455437.mp3","8dbbe6857a"],["pkg-tts-8a/a/hbd7982a28d.mp3","2e8906eeae"],["pkg-tts-8a/a/hbf7a512758.mp3","c9f7dff203"],["pkg-tts-8a/a/hca06f2bfda.mp3","ae5f8d4a4f"],["pkg-tts-8a/a/hcc706ada0f.mp3","963b7645e6"],["pkg-tts-8a/a/hd66c564d4d.mp3","3389ca3381"],["pkg-tts-8a/a/hdc1a615629.mp3","174014d025"],["pkg-tts-8a/a/he135cb86e1.mp3","3400005a3d"],["pkg-tts-8a/a/he364e085b2.mp3","79d349d871"],["pkg-tts-8a/a/he90b7968ff.mp3","40a006ea26"],["pkg-tts-8a/a/hed3c1969ff.mp3","1394b2a462"],["pkg-tts-8a/a/hefcc7ab516.mp3","c8b4c8557d"],["pkg-tts-8a/a/hf5b52dae05.mp3","0f56c5eab3"],["pkg-tts-8a/a/hf5d53a93d6.mp3","ab41e8a8b8"],["pkg-tts-8a/a/hf88d4e8b00.mp3","27a9fe3d9c"],["pkg-tts-8a/a/hf90a35b18c.mp3","e0eca33229"],["pkg-tts-8a/a/hfa74f5d05a.mp3","addbf2ecee"],["pkg-tts-8a/a/hff47babe36.mp3","46c21f8e4d"],["pkg-tts-8a/a/hff5f45c33f.mp3","76dbef624d"],["pkg-tts-8b/a/h0217a10154.mp3","d0f2567e5b"],["pkg-tts-8b/a/h0594058d04.mp3","fb69058ad1"],["pkg-tts-8b/a/h0777fd32e7.mp3","cc8e6b933e"],["pkg-tts-8b/a/h08296fefe4.mp3","23575bc2c8"],["pkg-tts-8b/a/h0aa25548cb.mp3","aec82575ed"],["pkg-tts-8b/a/h11efb383b9.mp3","1852ddf192"],["pkg-tts-8b/a/h150c3b9d47.mp3","77db27d97c"],["pkg-tts-8b/a/h21521a23ca.mp3","cfc5f376c8"],["pkg-tts-8b/a/h22a74ecf52.mp3","038c846c9d"],["pkg-tts-8b/a/h2505a41168.mp3","1d71e7e56d"],["pkg-tts-8b/a/h25138660e2.mp3","c94dc80e1b"],["pkg-tts-8b/a/h25916c8412.mp3","09cb493940"],["pkg-tts-8b/a/h25b740e7bf.mp3","bc6b9f72ed"],["pkg-tts-8b/a/h28709e72d1.mp3","b6adaca547"],["pkg-tts-8b/a/h2b3e43f220.mp3","c07074297d"],["pkg-tts-8b/a/h3110e1365b.mp3","f7a93bd724"],["pkg-tts-8b/a/h3115b3ec14.mp3","71fbe78947"],["pkg-tts-8b/a/h3cc7d9f798.mp3","96f47fac5f"],["pkg-tts-8b/a/h4148d21a11.mp3","e693a632cc"],["pkg-tts-8b/a/h42ae11bd64.mp3","ad59e07847"],["pkg-tts-8b/a/h450b6f246a.mp3","329cd95488"],["pkg-tts-8b/a/h468b4d9d9e.mp3","b053713046"],["pkg-tts-8b/a/h4a86d6c574.mp3","bd94a29ed7"],["pkg-tts-8b/a/h4dbef6f28c.mp3","f0a2d9cf10"],["pkg-tts-8b/a/h55371d0265.mp3","e43a737891"],["pkg-tts-8b/a/h56247fdae9.mp3","1f2d0a9140"],["pkg-tts-8b/a/h5872b7dc28.mp3","8c89572eac"],["pkg-tts-8b/a/h5ba34cdfff.mp3","b36a651476"],["pkg-tts-8b/a/h5c0aad6a41.mp3","b1e71285d5"],["pkg-tts-8b/a/h5d7ed058cf.mp3","f11b48c4f2"],["pkg-tts-8b/a/h5f77893207.mp3","06473f9f84"],["pkg-tts-8b/a/h611d9a9d45.mp3","580529c104"],["pkg-tts-8b/a/h63d65a79e8.mp3","0b8c256883"],["pkg-tts-8b/a/h64a45777d4.mp3","a3ce573c60"],["pkg-tts-8b/a/h6e596d16ac.mp3","07e99a3ef1"],["pkg-tts-8b/a/h6f8dd48ac0.mp3","cb82a5dd96"],["pkg-tts-8b/a/h72b4a847a4.mp3","194215eb78"],["pkg-tts-8b/a/h74d2da715a.mp3","5fc20dc47b"],["pkg-tts-8b/a/h75ee2c3391.mp3","3f759fdbd6"],["pkg-tts-8b/a/h78137276ca.mp3","9a0609839e"],["pkg-tts-8b/a/h792c87c0eb.mp3","c8bad672fd"],["pkg-tts-8b/a/h79bc5c3e49.mp3","af446be026"],["pkg-tts-8b/a/h828784c812.mp3","0a635bb87e"],["pkg-tts-8b/a/h847fea18bc.mp3","78d03c00ac"],["pkg-tts-8b/a/h84dc23c519.mp3","ed7f5583ac"],["pkg-tts-8b/a/h86d4b79112.mp3","1a9ca60a77"],["pkg-tts-8b/a/h87bf2bafa2.mp3","c22acd01e9"],["pkg-tts-8b/a/h921417ce2d.mp3","43e7c2f32e"],["pkg-tts-8b/a/h95c9f71a20.mp3","96516a71c0"],["pkg-tts-8b/a/h993524198f.mp3","95eb8ab4d0"],["pkg-tts-8b/a/h9a5cf7a924.mp3","e6de150bcb"],["pkg-tts-8b/a/h9aadd00ac6.mp3","5b6faeb49d"],["pkg-tts-8b/a/ha08fd1c52c.mp3","2a6887417e"],["pkg-tts-8b/a/ha27a4d5872.mp3","59e6449ecf"],["pkg-tts-8b/a/ha7b1c02c74.mp3","450bd95094"],["pkg-tts-8b/a/ha8c4585f5c.mp3","6f1920b1a4"],["pkg-tts-8b/a/ha928e84458.mp3","ee780ca809"],["pkg-tts-8b/a/hafb5e6b1cb.mp3","9d98869db9"],["pkg-tts-8b/a/hb0442bb3ac.mp3","01423a9ab9"],["pkg-tts-8b/a/hb8519ad207.mp3","17d8336ab7"],["pkg-tts-8b/a/hbb17c7d4e1.mp3","34509e5c1f"],["pkg-tts-8b/a/hc6f359e016.mp3","0c44e6ae05"],["pkg-tts-8b/a/hcc71c143df.mp3","d59e136645"],["pkg-tts-8b/a/hce37bd548f.mp3","59d5ac8629"],["pkg-tts-8b/a/hcee0d7c8b4.mp3","0e9985b86d"],["pkg-tts-8b/a/hcfbbfc8cd6.mp3","b08837e1a1"],["pkg-tts-8b/a/hd1dbd3b3ad.mp3","ed2d9dae9c"],["pkg-tts-8b/a/hd877107381.mp3","562afa2059"],["pkg-tts-8b/a/hde22cfb737.mp3","55a027ac2c"],["pkg-tts-8b/a/hdee1bd37f5.mp3","6c1daace12"],["pkg-tts-8b/a/hdf2c57ce9a.mp3","c7681458f0"],["pkg-tts-8b/a/he3307bfe07.mp3","bee043a107"],["pkg-tts-8b/a/he4b780e1f7.mp3","0c6287928c"],["pkg-tts-8b/a/he4b8b52bb2.mp3","5247e9f19c"],["pkg-tts-8b/a/hf240df144d.mp3","bd413847e7"],["pkg-tts-8b/a/hf486028b27.mp3","3aff943e6a"],["pkg-tts-8b/a/hfa0848fe0d.mp3","defeaebeda"],["pkg-tts-9a/a/h046f98658d.mp3","db9f3caa77"],["pkg-tts-9a/a/h061a1be3d1.mp3","80779c3fc8"],["pkg-tts-9a/a/h1b03b15ce0.mp3","8475036862"],["pkg-tts-9a/a/h3c0edf2236.mp3","59b9227b54"],["pkg-tts-9a/a/h3dcd67c760.mp3","9f9aaab358"],["pkg-tts-9a/a/h4320128214.mp3","5f0fdb412d"],["pkg-tts-9a/a/h4477bf402b.mp3","fcf8e5b6e3"],["pkg-tts-9a/a/h4782a65afd.mp3","54e36862da"],["pkg-tts-9a/a/h493e4771ab.mp3","9451b3a2ea"],["pkg-tts-9a/a/h5243f6d02f.mp3","728e512370"],["pkg-tts-9a/a/h531fbfdfaa.mp3","1bec251d71"],["pkg-tts-9a/a/h62135c01fa.mp3","0813d626b7"],["pkg-tts-9a/a/h63e3049a98.mp3","a6290d721d"],["pkg-tts-9a/a/h6a4ffd0c1d.mp3","c690ecb804"],["pkg-tts-9a/a/h716a459365.mp3","5320ef91dd"],["pkg-tts-9a/a/h7f842c952f.mp3","f0e932f9a9"],["pkg-tts-9a/a/h89e6cfc843.mp3","197c0603c6"],["pkg-tts-9a/a/h8a015b3368.mp3","125745e9ab"],["pkg-tts-9a/a/h8a8cc3a611.mp3","e79d09d2fd"],["pkg-tts-9a/a/h8a9414a3e9.mp3","bc976041fe"],["pkg-tts-9a/a/h9e94629a8a.mp3","6e523ccba4"],["pkg-tts-9a/a/ha487257f56.mp3","4a29bc8f9b"],["pkg-tts-9a/a/ha7ae1925d7.mp3","2f16e6c026"],["pkg-tts-9a/a/haa1d67cbc7.mp3","130af143e8"],["pkg-tts-9a/a/hbd4b3be14c.mp3","131c56941a"],["pkg-tts-9a/a/hca704eeac3.mp3","6c9e736897"],["pkg-tts-9a/a/hcb7470e8c7.mp3","cf047252f9"],["pkg-tts-9a/a/hd2eda0ad36.mp3","32ed7c09cc"],["pkg-tts-9a/a/hd3c636fb3a.mp3","85623973e1"],["pkg-tts-9a/a/he11ea6f016.mp3","8c40f9fb5e"],["pkg-tts-9a/a/he66ce43e05.mp3","2674b34f46"],["pkg-tts-9a/a/he9e6a4a982.mp3","ab1d93f55b"],["pkg-tts-9a/a/hea83930e5e.mp3","d54806df03"],["pkg-tts-9a/a/heec929adeb.mp3","5dabcb328e"],["pkg-tts-9a/a/hf63478aff0.mp3","f51e2ec092"],["pkg-tts-9a/a/hfb6bd4f527.mp3","256e26899f"],["pkg-tts-9b/a/h0821207f24.mp3","d7f7823731"],["pkg-tts-9b/a/h0b68d226fa.mp3","ac643feced"],["pkg-tts-9b/a/h0f57d5eb17.mp3","8cdf5e00ce"],["pkg-tts-9b/a/h102883eaa8.mp3","bc244cc8bb"],["pkg-tts-9b/a/h1240d92a8f.mp3","c1c37d2b2a"],["pkg-tts-9b/a/h133047aca8.mp3","8a97ee28f9"],["pkg-tts-9b/a/h1369551a76.mp3","ed5fb90c03"],["pkg-tts-9b/a/h193ca47a34.mp3","040c9417d9"],["pkg-tts-9b/a/h2662dab38c.mp3","364f82abbd"],["pkg-tts-9b/a/h289e4c6efc.mp3","be850a3c15"],["pkg-tts-9b/a/h299031d0b8.mp3","71eeb4965d"],["pkg-tts-9b/a/h2b39d4c323.mp3","daec9189da"],["pkg-tts-9b/a/h2b711cb98d.mp3","8b02539312"],["pkg-tts-9b/a/h2b98ca8c3b.mp3","e50a8cec99"],["pkg-tts-9b/a/h2e3fe9d0d0.mp3","72228367da"],["pkg-tts-9b/a/h343a80ccdf.mp3","c9ec04382d"],["pkg-tts-9b/a/h36db571767.mp3","c40a5aa326"],["pkg-tts-9b/a/h376dc45a2a.mp3","467ccde8bf"],["pkg-tts-9b/a/h46a2991072.mp3","51bf2aede8"],["pkg-tts-9b/a/h48ed0e4138.mp3","340162b853"],["pkg-tts-9b/a/h4bcecd4b57.mp3","d22b9f0ac7"],["pkg-tts-9b/a/h4c62ddfb0a.mp3","ad6845c652"],["pkg-tts-9b/a/h4dc8d99c03.mp3","795744d767"],["pkg-tts-9b/a/h501e079f72.mp3","cbe356754c"],["pkg-tts-9b/a/h50cf15fe22.mp3","59d0acea61"],["pkg-tts-9b/a/h51b1e5330d.mp3","e87ee90b30"],["pkg-tts-9b/a/h51bb8bec88.mp3","b18868b131"],["pkg-tts-9b/a/h51d3fc1cd2.mp3","0233a5a567"],["pkg-tts-9b/a/h52d9ef3bcd.mp3","2687f47585"],["pkg-tts-9b/a/h5391595db4.mp3","21042f5ff4"],["pkg-tts-9b/a/h5ab33f4eb9.mp3","06aeea80a4"],["pkg-tts-9b/a/h5d5abd303b.mp3","5c0ca8bc7f"],["pkg-tts-9b/a/h5eaa27971a.mp3","b5ae046f4f"],["pkg-tts-9b/a/h6058cac123.mp3","f9df5ff5a9"],["pkg-tts-9b/a/h6293599e25.mp3","8eaf404800"],["pkg-tts-9b/a/h638c35b123.mp3","57918aa241"],["pkg-tts-9b/a/h668f12170c.mp3","a5ce9b95c5"],["pkg-tts-9b/a/h6a2a7db001.mp3","abf2a2852a"],["pkg-tts-9b/a/h6b737f20b3.mp3","f3011d1f85"],["pkg-tts-9b/a/h6cce8dfd3b.mp3","7e438e3fa9"],["pkg-tts-9b/a/h6e2760a24e.mp3","7fad6fb059"],["pkg-tts-9b/a/h7140ba97b1.mp3","2ca6b02f67"],["pkg-tts-9b/a/h7217581c06.mp3","19125a97e8"],["pkg-tts-9b/a/h7a305cf21f.mp3","c1fe3966cf"],["pkg-tts-9b/a/h891bb3c94c.mp3","7c36e90582"],["pkg-tts-9b/a/h8a9bf03a1a.mp3","a2f466430f"],["pkg-tts-9b/a/h8abf276de1.mp3","7bfbe6fb3a"],["pkg-tts-9b/a/h8d90d64876.mp3","bb8758d616"],["pkg-tts-9b/a/h9037909b93.mp3","081c664dca"],["pkg-tts-9b/a/h91341531ac.mp3","322d37c21d"],["pkg-tts-9b/a/h91b7cdf099.mp3","a4da83323b"],["pkg-tts-9b/a/h94166d38bf.mp3","10374dd274"],["pkg-tts-9b/a/h9879489cf7.mp3","64d558fb14"],["pkg-tts-9b/a/h9d4de81eca.mp3","1b6e77cd98"],["pkg-tts-9b/a/ha08a82bfef.mp3","5d83c84eac"],["pkg-tts-9b/a/hae5405b485.mp3","d3f0e8e2f2"],["pkg-tts-9b/a/hb1442bb93f.mp3","199c2dff1e"],["pkg-tts-9b/a/hc90e5f642d.mp3","018aaedc0d"],["pkg-tts-9b/a/hcf37d03474.mp3","5dc783b28a"],["pkg-tts-9b/a/hd59d9ba418.mp3","afdfa27c11"],["pkg-tts-9b/a/hd8890cb9b0.mp3","023a35581f"],["pkg-tts-9b/a/hd93c71fdeb.mp3","8f7a37766d"],["pkg-tts-9b/a/hdac200d5d4.mp3","563d6bf948"],["pkg-tts-9b/a/hdb840227cd.mp3","b754ed7f96"],["pkg-tts-9b/a/hdf2088e82f.mp3","e4dcee09b2"],["pkg-tts-9b/a/hdf2cdb9141.mp3","033eef4410"],["pkg-tts-9b/a/hdf3f831b5e.mp3","065e6b2359"],["pkg-tts-9b/a/he57421855c.mp3","699082ab5f"],["pkg-tts-9b/a/he735621f61.mp3","aea385b58a"],["pkg-tts-9b/a/he8e2a3d9e5.mp3","9dfe1e597d"],["pkg-tts-9b/a/heb2dae48c0.mp3","b4527e8990"],["pkg-tts-9b/a/hf09a8c8ca2.mp3","55beb8406e"],["pkg-tts-9b/a/hf10c652e5b.mp3","90699fc595"],["pkg-tts-9b/a/hf5d0c29786.mp3","1c99296702"],["pkg-tts-9b/a/hfe7dc3776c.mp3","aa14605e95"],["pkg-tts-9b/a/hff29d5273c.mp3","3b1bf5e1da"],["pkg-tts-9b/a/hff89548833.mp3","ed64275c4e"],["pkg-tts-x/a/h02476c266b.mp3","4b2313549f"],["pkg-tts-x/a/h04d86ad535.mp3","b83c453d47"],["pkg-tts-x/a/h08b39a1b07.mp3","92d5b2fdad"],["pkg-tts-x/a/h11c34212dd.mp3","cc2f6cb286"],["pkg-tts-x/a/h1636f5a98a.mp3","9161c2cfc5"],["pkg-tts-x/a/h170abc94dc.mp3","9d82df5b81"],["pkg-tts-x/a/h2a4ad99900.mp3","0d5c7ca20d"],["pkg-tts-x/a/h2ec5aab7d8.mp3","47a5dc2def"],["pkg-tts-x/a/h33b81af6e8.mp3","29575c74ce"],["pkg-tts-x/a/h45c91ab12b.mp3","a2a4a8466d"],["pkg-tts-x/a/h54faad3b8e.mp3","64cba6a7e7"],["pkg-tts-x/a/h5ba9c8ac48.mp3","7d490c7cc7"],["pkg-tts-x/a/h6ae8750f1a.mp3","b26ea0f106"],["pkg-tts-x/a/h742fba20e6.mp3","097b2b513a"],["pkg-tts-x/a/h78480ee856.mp3","21654a8458"],["pkg-tts-x/a/h79e6d8ee59.mp3","dab75dc8f3"],["pkg-tts-x/a/h7e14e80ed1.mp3","082efbe4d2"],["pkg-tts-x/a/h92de47c00f.mp3","4ed40c3ef8"],["pkg-tts-x/a/ha0d1b1942b.mp3","49fe431ba2"],["pkg-tts-x/a/ha29249432e.mp3","23e9ce679d"],["pkg-tts-x/a/haa219f386c.mp3","9806d710d0"],["pkg-tts-x/a/hc26dc3b793.mp3","6e9a542fe8"],["pkg-tts-x/a/hc6328dfe24.mp3","a7b57984cf"],["pkg-tts-x/a/hca2ba641c9.mp3","a1614615ed"],["pkg-tts-x/a/hce30642778.mp3","addc18e80a"],["pkg-tts-x/a/hd8a0006741.mp3","33b776e426"],["pkg-tts-x/a/he3259086b5.mp3","8674bb2ec4"],["pkg-tts-x/a/he9e5564634.mp3","fa930c6115"],["pkg-tts-x/a/heb803e8e21.mp3","89443f0bb0"],["pkg-tts-x/a/hfcc273fb37.mp3","4078b1046d"]]
const SHELL = 'xushi-shell'
const AUDIO = 'xushi-audio'

const urlOf = (path) => new URL(path, self.registration.scope).href
const keyOf = (path, rev) => `${urlOf(path)}?rev=${rev}`
const REV = new Map([...FILES, ...AUDIO_FILES].map(([path, rev]) => [urlOf(path), rev]))

async function store(cache, path, rev) {
  const key = keyOf(path, rev)
  if (await cache.match(key)) return
  const res = await fetch(urlOf(path), { cache: 'no-cache' })
  if (!res.ok) throw new Error(`${path} ${res.status}`)
  await cache.put(key, res)
}

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => Promise.all(FILES.map(([p, r]) => store(c, p, r)))))
})

/** 新版接手以后，把这一版清单里没有的旧文件清掉 */
async function sweep(name, files) {
  const keep = new Set(files.map(([p, r]) => keyOf(p, r)))
  const cache = await caches.open(name)
  for (const req of await cache.keys()) if (!keep.has(req.url)) await cache.delete(req)
}

self.addEventListener('activate', (e) => {
  e.waitUntil(Promise.all([sweep(SHELL, FILES), sweep(AUDIO, AUDIO_FILES), self.clients.claim()]))
})

let saving = null
/** 朗读一句一句存。中途断网就停，下次打开接着存 */
async function saveAudio() {
  const cache = await caches.open(AUDIO)
  for (const [p, r] of AUDIO_FILES) await store(cache, p, r)
}

self.addEventListener('message', (e) => {
  if (e.data !== 'save-audio' || saving !== null) return
  saving = saveAudio()
    .catch(() => {})
    .finally(() => {
      saving = null
    })
  e.waitUntil(saving)
})

/** iPhone 放音频是一段一段要的，整份给它会放不出来，照它要的那一段切给它 */
async function slice(res, range) {
  const m = /^bytes=(\d+)-(\d*)$/.exec(range)
  if (m === null) return res
  const body = await res.arrayBuffer()
  const from = Number(m[1])
  const to = m[2] === '' ? body.byteLength - 1 : Math.min(Number(m[2]), body.byteLength - 1)
  if (from > to) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${body.byteLength}` } })
  return new Response(body.slice(from, to + 1), {
    status: 206,
    headers: {
      'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${from}-${to}/${body.byteLength}`,
      'Content-Length': String(to - from + 1),
      'Accept-Ranges': 'bytes'
    }
  })
}

async function cached(url) {
  const rev = REV.get(url)
  return rev === undefined ? undefined : caches.match(`${url}?rev=${rev}`)
}

async function page(req) {
  const home = urlOf('index.html')
  try {
    // 不用 AbortSignal.timeout：iOS 16 以前没有它，会一直走到下面，永远拿不到新版
    const res = await Promise.race([fetch(req), new Promise((_, no) => setTimeout(no, 3000))])
    if (res.ok) return res
  } catch {
    // 没网，或者太慢
  }
  return (await cached(home)) || Response.error()
}

self.addEventListener('fetch', (e) => {
  const { request } = e
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  if (request.mode === 'navigate') {
    e.respondWith(page(request))
    return
  }
  const url = request.url.split(/[?#]/)[0]
  if (!REV.has(url)) return
  e.respondWith(
    cached(url).then(async (hit) => {
      const range = request.headers.get('range')
      if (hit) return range === null ? hit : slice(hit, range)
      return fetch(request)
    })
  )
})
