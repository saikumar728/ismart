'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"isowhiz_KID_FAVCON.png": "bbad7eb6699f586a6a4b898ad1f6a332",
"index.html": "8dd0c4d7e266c3530909fa93c8cd20bc",
"/": "8dd0c4d7e266c3530909fa93c8cd20bc",
"flutter_bootstrap.js": "b97aa02b6b8e60b32f7e1bf829eb18e3",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"icons/Icon-192.png": "03c6e30e7e417a1c25befbfcae3336fb",
"icons/Icon-maskable-512.png": "03c6e30e7e417a1c25befbfcae3336fb",
"icons/Icon-maskable-192.png": "03c6e30e7e417a1c25befbfcae3336fb",
"icons/Icon-512.png": "03c6e30e7e417a1c25befbfcae3336fb",
"assets/assests/fonts/static/Montserrat-Regular.ttf": "38712903602f88435ddddec98862f8b8",
"assets/assests/images/placeHolder.png": "af4ea119211852b6ccb692ea8e6883bd",
"assets/assests/images/ismart_logo_opacity.png": "a5d34da20a3c1981e86a92313e6ac5f2",
"assets/assests/images/waterIsmart.png": "f70f52b342d7c3f7b725e775f354ba5b",
"assets/assests/images/noDataFound.png": "623228aefd06f4bfb7cd850a2825949a",
"assets/assests/images/emptyImage.jpg": "4895831b9c171942dbd9fa61442c84ae",
"assets/assests/images/celebrationGif.gif": "4dc42e1bea51f33208bc7890dcc0f0a4",
"assets/assests/images/ismartText.png": "3b1d0d20d474b8c055be88073765cf1f",
"assets/assests/images/animationGif.gif": "ad0dd84b511c261b0d0cdedc562ec9ac",
"assets/assests/images/anyTeamImg.png": "2c6ff10cc8776fc05ee5f756f779e01a",
"assets/assests/images/ismart_logo_opacity1.png": "b2db77fb4e753be879264277fca0db03",
"assets/assests/images/isowhizKid.png": "03c6e30e7e417a1c25befbfcae3336fb",
"assets/assests/images/chat_bg.png": "364ab7f309f64195315a126449a0dbcd",
"assets/assests/images/cultBgImg.png": "99594bf59e6f6de808303e3d91f367f9",
"assets/assests/images/phyBgImage.png": "e3c3a6d8a0b86ac29c46b11b51cdc5c3",
"assets/assests/images/ismart.png": "153ff0c3b4ebe4c6c7d120c523e659e1",
"assets/assests/images/faceIdIcon.png": "0bdea43282c52b73d426927e4dea1fbb",
"assets/assests/images/brodCastBgImg.png": "152324ff68dcc55caefbedb95344ff50",
"assets/assests/images/noEventsFound.png": "213296a7955a5c57aec953b66f3071e4",
"assets/fonts/MaterialIcons-Regular.otf": "8a8cf53703613ff37e86f34ddf16c78d",
"assets/AssetManifest.bin.json": "45dd082515f25d0af14e7b0284086f01",
"assets/AssetManifest.bin": "6e0d97ccf32a1bb273d3095bc29b7ffd",
"assets/packages/font_awesome_flutter/lib/fonts/fa-brands-400.ttf": "a5747f16340555b37963d4620c943eb8",
"assets/packages/font_awesome_flutter/lib/fonts/fa-solid-900.ttf": "fabe72eaa78f324abd20d5917ffc8129",
"assets/packages/font_awesome_flutter/lib/fonts/fa-regular-400.ttf": "c515b3c1e19db3f7d62e18d94d1e4a72",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "1666af29f8c8726ac00c6756875cff32",
"assets/FontManifest.json": "8c1ea55f82380fdb9264b33a5115283b",
"assets/NOTICES": "278d33df236f95182b9075242ccd9932",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.json": "a4ae77fc894823e8856869c5e1acc985",
"version.json": "7980747f665152055fcd7616b9b2bf2b",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"manifest.json": "93f055c9374c79a59886e8da61bf5b4a",
"main.dart.js": "17076865ee0289da8ea0971658ec9247",
"favicon.png": "03c6e30e7e417a1c25befbfcae3336fb"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
